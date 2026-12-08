// src/sidecar-main.mjs
import fs2 from "node:fs";
import path2 from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
import { Response, SidecarApp } from "sidecar_sdk";

// src/codex-engine.mjs
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { execFile, execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
var HOME = os.homedir();
var DEFAULT_APP_DATA_DIR = path.join(HOME, ".gemini", "antigravity");
var DEFAULT_PLUGIN_DATA_DIR = path.join(DEFAULT_APP_DATA_DIR, "plugin_data", "project-sync");
var DEFAULT_ROOT_DIR = path.join(HOME, "Documents", "antigravity");
var PY_READ_SUMMARIES = `
import json, os, sqlite3, sys

db_path = sys.argv[1]
if not os.path.exists(db_path):
    print("[]")
    sys.exit(0)

conn = None
for suffix in ("mode=ro", "mode=ro&immutable=1"):
    try:
        conn = sqlite3.connect(f"file:{db_path}?{suffix}", uri=True, timeout=0.4)
        conn.execute("PRAGMA query_only = ON;")
        conn.execute("SELECT 1 FROM sqlite_master LIMIT 1;").fetchone()
        break
    except Exception:
        if conn:
            try: conn.close()
            except Exception: pass
        conn = None

if conn is None:
    print("[]")
    sys.exit(0)

try:
    cols = {r[1] for r in conn.execute("PRAGMA table_info(conversation_summaries);").fetchall()}
    if "conversation_id" not in cols:
        print("[]")
        sys.exit(0)
    wanted = [
        "conversation_id",
        "title",
        "preview",
        "status",
        "not_fully_idle",
        "parent_conversation_id",
        "nesting_depth",
        "workspace_uris",
        "project_id",
        "last_modified_time",
    ]
    exprs = [c if c in cols else f"'' AS {c}" for c in wanted]
    order_col = "last_modified_time" if "last_modified_time" in cols else "rowid"
    rows = conn.execute(f"SELECT {', '.join(exprs)} FROM conversation_summaries ORDER BY {order_col} DESC LIMIT 300;").fetchall()
    out = []
    for r in rows:
        out.append({
            "id": str(r[0] or "").strip(),
            "title": str(r[1] or "").strip(),
            "preview": str(r[2] or "").strip(),
            "status": str(r[3] or "").strip(),
            "notFullyIdle": bool(r[4]),
            "parentConversationId": str(r[5] or "").strip(),
            "nestingDepth": int(r[6] or 0) if str(r[6] or "").isdigit() else 0,
            "workspaceUrisRaw": str(r[7] or "").strip(),
            "projectId": str(r[8] or "").strip(),
            "lastModifiedRaw": r[9],
        })
    print(json.dumps(out, ensure_ascii=False))
except Exception:
    print("[]")
finally:
    try: conn.close()
    except Exception: pass
`.trim();
function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}
function normalizePath(p) {
  if (!p || typeof p !== "string") return "";
  let raw = p.trim();
  if (!raw) return "";
  if (raw.startsWith("file://")) {
    try {
      raw = fileURLToPath(raw);
    } catch {
      raw = decodeURIComponent(raw.replace(/^file:\/\//, ""));
    }
  } else if (raw.startsWith("~")) {
    raw = raw.replace(/^~(?=\/|$)/, HOME);
  }
  return path.resolve(raw).replace(/\/+$/, "");
}
function parseWorkspaceUris(raw) {
  if (!raw || typeof raw !== "string") return [];
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[")) {
    try {
      const arr = JSON.parse(trimmed);
      if (Array.isArray(arr)) return arr.map(normalizePath).filter(Boolean);
    } catch {
    }
  }
  const single = normalizePath(trimmed);
  return single ? [single] : [];
}
function parseTimeMs(raw) {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    if (raw > 1e14) return Math.floor(raw / 1e3);
    if (raw > 1e11) return Math.floor(raw);
    if (raw > 1e8) return Math.floor(raw * 1e3);
  }
  if (typeof raw === "string" && raw.trim()) {
    const n = Number(raw);
    if (Number.isFinite(n) && n > 0) return parseTimeMs(n);
    const d = Date.parse(raw);
    if (Number.isFinite(d)) return d;
  }
  return 0;
}
function sanitizeFolderName(rawName) {
  const name = String(rawName ?? "").trim();
  if (!name) throw new Error("\u9879\u76EE\u540D\u79F0\u4E0D\u80FD\u4E3A\u7A7A");
  if (name === "." || name === ".." || name.includes("/") || name.includes("\\") || name.includes("\0")) {
    throw new Error("\u9879\u76EE\u540D\u79F0\u4E0D\u80FD\u5305\u542B / \u6216 \\ \u7B49\u8DEF\u5F84\u5206\u9694\u7B26");
  }
  return name;
}
function resolveInsideRoot(rootDir, folderName) {
  const resolvedRoot = path.resolve(rootDir);
  const target = path.resolve(resolvedRoot, folderName);
  if (target !== resolvedRoot && !target.startsWith(resolvedRoot + path.sep)) {
    throw new Error("\u76EE\u6807\u6587\u4EF6\u5939\u8D85\u51FA\u540C\u6B65\u6839\u76EE\u5F55\u8303\u56F4");
  }
  return target;
}
var CodexEngine = class {
  constructor(opts = {}) {
    this.appDataDir = opts.appDataDir || process.env.ANTIGRAVITY_SIDECAR_APP_DATA_DIR || DEFAULT_APP_DATA_DIR;
    this.dataDir = opts.dataDir || DEFAULT_PLUGIN_DATA_DIR;
    this.defaultRoot = normalizePath(opts.defaultRoot || DEFAULT_ROOT_DIR) || DEFAULT_ROOT_DIR;
    this.stateFile = path.join(this.dataDir, "state.json");
    this.bridgeFile = path.join(this.dataDir, "ls_bridge.json");
    this.summariesDbPath = path.join(this.appDataDir, "conversation_summaries.db");
    this._dbMtime = 0;
    this._dbRows = [];
  }
  captureEnvBridge() {
    const address = (process.env.ANTIGRAVITY_LS_ADDRESS || "").trim();
    const token = (process.env.ANTIGRAVITY_CSRF_TOKEN || "").trim();
    if (address && token) {
      try {
        ensureDir(this.dataDir);
        const tmp = `${this.bridgeFile}.tmp`;
        fs.writeFileSync(
          tmp,
          JSON.stringify({ address, token, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, null, 2),
          { mode: 384 }
        );
        fs.renameSync(tmp, this.bridgeFile);
      } catch {
      }
    }
  }
  getLsCredentials() {
    const envAddr = (process.env.ANTIGRAVITY_LS_ADDRESS || "").trim();
    const envTok = (process.env.ANTIGRAVITY_CSRF_TOKEN || "").trim();
    if (envAddr && envTok) {
      return { address: envAddr, token: envTok };
    }
    try {
      if (fs.existsSync(this.bridgeFile)) {
        const parsed = JSON.parse(fs.readFileSync(this.bridgeFile, "utf8"));
        if (parsed?.address && parsed?.token) {
          return { address: String(parsed.address).trim(), token: String(parsed.token).trim() };
        }
      }
    } catch {
    }
    return null;
  }
  async callConversationService(method, body = {}) {
    this.captureEnvBridge();
    const creds = this.getLsCredentials();
    if (!creds) {
      throw new Error("\u672A\u68C0\u6D4B\u5230 Language Server \u8FDE\u63A5\u51ED\u8BC1\uFF0C\u8BF7\u5148\u5728\u4EFB\u610F\u5BF9\u8BDD\u53D1\u9001\u4E00\u6761\u6D88\u606F\u4EE5\u81EA\u52A8\u540C\u6B65\u8FDE\u63A5");
    }
    const url = `http://${creds.address}/product.v1.ConversationService/${method}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8e3);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Connect-Protocol-Version": "1",
          "x-antigravity-csrf-token": creds.token
        },
        body: JSON.stringify(body),
        signal: controller.signal
      });
      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        data = { raw: text };
      }
      if (!res.ok) {
        const msg = data?.message || data?.error || `ConversationService.${method} HTTP ${res.status}`;
        throw new Error(msg);
      }
      return data;
    } finally {
      clearTimeout(timer);
    }
  }
  loadState() {
    ensureDir(this.dataDir);
    const fallback = {
      rootDir: this.defaultRoot,
      projects: [],
      conversationBindings: {},
      // convId -> projectId (virtual project id)
      injectedConversations: {},
      // convId -> true (used by hook)
      localAnnotations: {},
      // convId -> { pinned, archived, starred, title } fallback cache
      showExternalProjects: true,
      externalCollapsed: false,
      unassignedCollapsed: false
    };
    if (!fs.existsSync(this.stateFile)) {
      this.saveState(fallback);
      return fallback;
    }
    try {
      const raw = JSON.parse(fs.readFileSync(this.stateFile, "utf8"));
      return {
        ...fallback,
        ...raw,
        rootDir: normalizePath(raw?.rootDir) || this.defaultRoot,
        projects: Array.isArray(raw?.projects) ? raw.projects : [],
        conversationBindings: raw?.conversationBindings && typeof raw.conversationBindings === "object" ? raw.conversationBindings : {},
        injectedConversations: raw?.injectedConversations && typeof raw.injectedConversations === "object" ? raw.injectedConversations : {},
        localAnnotations: raw?.localAnnotations && typeof raw.localAnnotations === "object" ? raw.localAnnotations : {}
      };
    } catch {
      return fallback;
    }
  }
  saveState(state) {
    ensureDir(this.dataDir);
    const tmp = `${this.stateFile}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(state, null, 2), "utf8");
    fs.renameSync(tmp, this.stateFile);
  }
  readDbSummaries() {
    let mt = 0;
    try {
      if (fs.existsSync(this.summariesDbPath)) {
        mt = Math.max(mt, fs.statSync(this.summariesDbPath).mtimeMs);
      }
      const wal = `${this.summariesDbPath}-wal`;
      if (fs.existsSync(wal)) {
        mt = Math.max(mt, fs.statSync(wal).mtimeMs);
      }
    } catch {
    }
    if (mt === 0) return [];
    if (mt === this._dbMtime && this._dbRows.length > 0) {
      return this._dbRows;
    }
    try {
      const pyBin = fs.existsSync("/usr/bin/python3") ? "/usr/bin/python3" : "python3";
      const out = execFileSync(pyBin, ["-c", PY_READ_SUMMARIES, this.summariesDbPath], {
        encoding: "utf8",
        timeout: 2500,
        maxBuffer: 8 * 1024 * 1024
      });
      const parsed = JSON.parse(out || "[]");
      if (Array.isArray(parsed)) {
        this._dbRows = parsed;
        this._dbMtime = mt;
        return parsed;
      }
    } catch {
    }
    return this._dbRows;
  }
  async fetchLiveConversations() {
    try {
      const res = await this.callConversationService("ListConversations", {
        pageSize: 100,
        includeArchived: true,
        parentConversationId: ""
      });
      return {
        lsConnected: true,
        conversations: Array.isArray(res?.conversations) ? res.conversations : []
      };
    } catch {
      return {
        lsConnected: false,
        conversations: []
      };
    }
  }
  listProjectFiles(folderPath, limit = 25) {
    try {
      if (!fs.existsSync(folderPath)) return [];
      const entries = fs.readdirSync(folderPath, { withFileTypes: true });
      return entries.filter((e) => !e.name.startsWith(".")).sort((a, b) => {
        if (a.isDirectory() !== b.isDirectory()) return a.isDirectory() ? -1 : 1;
        return a.name.localeCompare(b.name);
      }).slice(0, limit).map((e) => ({
        name: e.name,
        isDir: e.isDirectory(),
        path: path.join(folderPath, e.name)
      }));
    } catch {
      return [];
    }
  }
  scanAutomations() {
    const results = [];
    const scanDir = (baseDir, prefix = "") => {
      if (!fs.existsSync(baseDir)) return;
      let entries = [];
      try {
        entries = fs.readdirSync(baseDir, { withFileTypes: true });
      } catch {
        return;
      }
      for (const entry of entries) {
        if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
        const scFile = path.join(baseDir, entry.name, "sidecar.json");
        if (!fs.existsSync(scFile)) continue;
        try {
          const sc = JSON.parse(fs.readFileSync(scFile, "utf8"));
          if (sc.builtin === "schedule" || Array.isArray(sc.args) && sc.args.includes("new-conversation")) {
            const cron = Array.isArray(sc.args) ? sc.args[0] || "" : "";
            const prompt = Array.isArray(sc.args) ? sc.args[sc.args.length - 1] || "" : "";
            results.push({
              id: prefix ? `${prefix}/${entry.name}` : entry.name,
              name: sc.display_name || entry.name,
              description: sc.description || "",
              cron,
              prompt,
              filePath: scFile
            });
          }
        } catch {
        }
      }
    };
    scanDir(path.join(HOME, ".gemini", "config", "sidecars"));
    const pluginsDir = path.join(HOME, ".gemini", "config", "plugins");
    if (fs.existsSync(pluginsDir)) {
      try {
        for (const p of fs.readdirSync(pluginsDir, { withFileTypes: true })) {
          if (p.isDirectory()) {
            scanDir(path.join(pluginsDir, p.name, "sidecars"), p.name);
          }
        }
      } catch {
      }
    }
    return results;
  }
  scanSkills() {
    const skills = [];
    const seen = /* @__PURE__ */ new Set();
    const parseFrontmatter = (filePath, sourceLabel) => {
      try {
        const txt = fs.readFileSync(filePath, "utf8");
        const m = /^---\s*\n([\s\S]*?)\n---/.exec(txt);
        const nameMatch = m ? /^name:\s*(.+)$/m.exec(m[1]) : null;
        const descMatch = m ? /^description:\s*>?-?\s*\n?([\s\S]*?)(?:\n[a-zA-Z0-9_-]+:|$)/m.exec(m[1]) : null;
        const folderName = path.basename(path.dirname(filePath));
        const name = (nameMatch ? nameMatch[1].trim() : folderName).replace(/^['"]|['"]$/g, "");
        if (seen.has(name)) return;
        seen.add(name);
        const rawDesc = descMatch ? descMatch[1].replace(/\s+/g, " ").trim() : "";
        skills.push({
          name,
          description: rawDesc.replace(/^['"]|['"]$/g, "").slice(0, 140),
          source: sourceLabel,
          path: filePath
        });
      } catch {
      }
    };
    const scanSkillsRoot = (dir, sourceLabel) => {
      if (!fs.existsSync(dir)) return;
      try {
        for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
          if (!e.isDirectory() || e.name.startsWith(".")) continue;
          const sk = path.join(dir, e.name, "SKILL.md");
          if (fs.existsSync(sk)) parseFrontmatter(sk, sourceLabel);
        }
      } catch {
      }
    };
    scanSkillsRoot(path.join(HOME, ".agents", "skills"), "\u7528\u6237\u6280\u80FD");
    scanSkillsRoot(path.join(HOME, ".gemini", "config", "skills"), "\u5168\u5C40\u6280\u80FD");
    const pluginsDir = path.join(HOME, ".gemini", "config", "plugins");
    if (fs.existsSync(pluginsDir)) {
      try {
        for (const p of fs.readdirSync(pluginsDir, { withFileTypes: true })) {
          if (p.isDirectory()) {
            scanSkillsRoot(path.join(pluginsDir, p.name, "skills"), `\u63D2\u4EF6:${p.name}`);
          }
        }
      } catch {
      }
    }
    return skills.sort((a, b) => a.name.localeCompare(b.name));
  }
  async getFullState(activeConversationId = "") {
    this.captureEnvBridge();
    const state = this.loadState();
    const rootDir = normalizePath(state.rootDir) || this.defaultRoot;
    let rootExists = fs.existsSync(rootDir);
    if (!rootExists) {
      try {
        ensureDir(rootDir);
        rootExists = true;
      } catch {
        rootExists = false;
      }
    }
    let stateChanged = false;
    if (rootExists) {
      const entries = fs.readdirSync(rootDir, { withFileTypes: true });
      const known = new Set(state.projects.map((p) => p.folderName));
      const now = (/* @__PURE__ */ new Date()).toISOString();
      for (const entry of entries) {
        if (!entry.isDirectory() || entry.name.startsWith(".")) continue;
        if (!known.has(entry.name)) {
          state.projects.push({
            id: crypto.randomUUID(),
            name: entry.name,
            folderName: entry.name,
            icon: "",
            description: "",
            instructions: "",
            pinned: false,
            collapsed: false,
            order: state.projects.length,
            antigravityProjectId: "",
            createdAt: now,
            updatedAt: now
          });
          known.add(entry.name);
          stateChanged = true;
        }
      }
    }
    const dbRows = this.readDbSummaries();
    const { lsConnected, conversations: liveConvs } = await this.fetchLiveConversations();
    const dbById = /* @__PURE__ */ new Map();
    const pathToAgyProjectId = /* @__PURE__ */ new Map();
    const agyProjectIdToPaths = /* @__PURE__ */ new Map();
    for (const row of dbRows) {
      if (!row.id) continue;
      const paths = parseWorkspaceUris(row.workspaceUrisRaw);
      dbById.set(row.id, { ...row, paths });
      if (row.projectId && row.projectId !== "default-cli-project") {
        for (const p of paths) {
          if (!pathToAgyProjectId.has(p)) {
            pathToAgyProjectId.set(p, row.projectId);
          }
        }
        if (paths.length > 0 && !agyProjectIdToPaths.has(row.projectId)) {
          agyProjectIdToPaths.set(row.projectId, paths);
        }
      }
    }
    for (const proj of state.projects) {
      const folderPath = resolveInsideRoot(rootDir, proj.folderName);
      const detectedProjId = pathToAgyProjectId.get(folderPath);
      if (detectedProjId && proj.antigravityProjectId !== detectedProjId) {
        proj.antigravityProjectId = detectedProjId;
        stateChanged = true;
      }
    }
    const convMap = /* @__PURE__ */ new Map();
    for (const c of liveConvs) {
      if (!c?.id) continue;
      if (c.metadata?.parentConversationId) continue;
      const dbRow = dbById.get(c.id);
      const localAnn = state.localAnnotations[c.id] || {};
      const allTags = [
        ...Array.isArray(c.metadata?.tags) ? c.metadata.tags : [],
        ...Array.isArray(c.annotations?.tags) ? c.annotations.tags : []
      ];
      const title = c.annotations?.title || localAnn.title || c.state?.summary || dbRow?.title || "\u65B0\u5BF9\u8BDD";
      const preview = c.state?.summary || dbRow?.preview || "";
      const runState = c.state?.runState || "";
      const isRunning = runState === "RUN_STATE_RUNNING" || Boolean(dbRow?.notFullyIdle);
      const updateTimeMs = parseTimeMs(c.state?.updateTime) || parseTimeMs(c.metadata?.createTime) || parseTimeMs(dbRow?.lastModifiedRaw) || Date.now();
      convMap.set(c.id, {
        id: c.id,
        title,
        preview,
        projectId: c.metadata?.projectId || dbRow?.projectId || "",
        paths: dbRow?.paths || agyProjectIdToPaths.get(c.metadata?.projectId || "") || [],
        tags: allTags,
        pinned: Boolean(c.annotations?.pinned ?? localAnn.pinned),
        starred: Boolean(c.annotations?.starred ?? localAnn.starred),
        archived: Boolean(c.annotations?.archived ?? localAnn.archived),
        groupId: c.annotations?.conversationGroupId || "",
        isRunning,
        isActive: c.id === activeConversationId,
        updateTimeMs,
        updateTimeIso: new Date(updateTimeMs).toISOString()
      });
    }
    for (const [id, row] of dbById.entries()) {
      if (convMap.has(id)) continue;
      if (row.parentConversationId || row.nestingDepth > 0) continue;
      const localAnn = state.localAnnotations[id] || {};
      const updateTimeMs = parseTimeMs(row.lastModifiedRaw) || 0;
      convMap.set(id, {
        id,
        title: localAnn.title || row.title || row.preview || "\u65B0\u5BF9\u8BDD",
        preview: row.preview || "",
        projectId: row.projectId || "",
        paths: row.paths || [],
        tags: [],
        pinned: Boolean(localAnn.pinned),
        starred: Boolean(localAnn.starred),
        archived: Boolean(localAnn.archived),
        groupId: "",
        isRunning: Boolean(row.notFullyIdle),
        isActive: id === activeConversationId,
        updateTimeMs,
        updateTimeIso: updateTimeMs ? new Date(updateTimeMs).toISOString() : ""
      });
    }
    const projById = /* @__PURE__ */ new Map();
    const projByFolder = /* @__PURE__ */ new Map();
    const projByPath = /* @__PURE__ */ new Map();
    const projByAgyId = /* @__PURE__ */ new Map();
    const enrichedProjects = state.projects.map((p, idx) => {
      const folderPath = resolveInsideRoot(rootDir, p.folderName);
      const existsOnDisk = fs.existsSync(folderPath) && fs.statSync(folderPath).isDirectory();
      const hasGit = existsOnDisk && fs.existsSync(path.join(folderPath, ".git"));
      const files = existsOnDisk ? this.listProjectFiles(folderPath, 30) : [];
      const item = {
        ...p,
        order: typeof p.order === "number" ? p.order : idx,
        folderPath,
        existsOnDisk,
        hasGit,
        fileCount: files.length,
        files,
        threads: [],
        archivedThreadCount: 0,
        runningCount: 0
      };
      projById.set(item.id, item);
      projByFolder.set(item.folderName, item);
      projByPath.set(folderPath, item);
      if (item.antigravityProjectId) {
        projByAgyId.set(item.antigravityProjectId, item);
      }
      return item;
    });
    const externalBuckets = /* @__PURE__ */ new Map();
    const unassignedThreads = [];
    const archivedThreads = [];
    const runningThreads = [];
    for (const thread of convMap.values()) {
      let matchedProj = null;
      const boundId = state.conversationBindings[thread.id];
      if (boundId && projById.has(boundId)) {
        matchedProj = projById.get(boundId);
      }
      if (!matchedProj && Array.isArray(thread.tags)) {
        for (const t of thread.tags) {
          if (t.startsWith("codex-project:")) {
            const pid = t.slice("codex-project:".length);
            if (projById.has(pid)) {
              matchedProj = projById.get(pid);
              break;
            }
          } else if (t.startsWith("codex-folder:")) {
            const fname = t.slice("codex-folder:".length);
            if (projByFolder.has(fname)) {
              matchedProj = projByFolder.get(fname);
              break;
            }
          }
        }
      }
      if (!matchedProj && thread.paths.length > 0) {
        for (const tp of thread.paths) {
          if (projByPath.has(tp)) {
            matchedProj = projByPath.get(tp);
            break;
          }
          for (const [pPath, cand] of projByPath.entries()) {
            if (tp.startsWith(pPath + path.sep)) {
              matchedProj = cand;
              break;
            }
          }
          if (matchedProj) break;
        }
      }
      if (!matchedProj && thread.projectId && projByAgyId.has(thread.projectId)) {
        matchedProj = projByAgyId.get(thread.projectId);
      }
      const threadWithProject = {
        ...thread,
        virtualProjectId: matchedProj ? matchedProj.id : "",
        virtualProjectName: matchedProj ? matchedProj.name : "",
        folderPath: matchedProj ? matchedProj.folderPath : thread.paths[0] || ""
      };
      if (threadWithProject.isRunning && !threadWithProject.archived) {
        runningThreads.push(threadWithProject);
      }
      if (threadWithProject.archived) {
        if (matchedProj) matchedProj.archivedThreadCount += 1;
        archivedThreads.push(threadWithProject);
        continue;
      }
      if (matchedProj) {
        matchedProj.threads.push(threadWithProject);
        if (threadWithProject.isRunning) matchedProj.runningCount += 1;
      } else if (thread.paths.length > 0) {
        const extPath = thread.paths[0];
        if (!externalBuckets.has(extPath)) {
          externalBuckets.set(extPath, {
            id: `ext:${extPath}`,
            isExternal: true,
            name: path.basename(extPath) || extPath,
            folderPath: extPath,
            antigravityProjectId: thread.projectId || "",
            existsOnDisk: fs.existsSync(extPath),
            threads: [],
            runningCount: 0
          });
        }
        const bucket = externalBuckets.get(extPath);
        bucket.threads.push(threadWithProject);
        if (threadWithProject.isRunning) bucket.runningCount += 1;
      } else {
        unassignedThreads.push(threadWithProject);
      }
    }
    const sortThreads = (arr) => arr.sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      return (b.updateTimeMs || 0) - (a.updateTimeMs || 0);
    });
    for (const p of enrichedProjects) {
      sortThreads(p.threads);
    }
    const externalProjects = Array.from(externalBuckets.values()).map((b) => {
      sortThreads(b.threads);
      return b;
    });
    sortThreads(unassignedThreads);
    archivedThreads.sort((a, b) => (b.updateTimeMs || 0) - (a.updateTimeMs || 0));
    runningThreads.sort((a, b) => (b.updateTimeMs || 0) - (a.updateTimeMs || 0));
    enrichedProjects.sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
      if (a.order !== b.order) return a.order - b.order;
      const aLatest = a.threads[0]?.updateTimeMs || parseTimeMs(a.updatedAt);
      const bLatest = b.threads[0]?.updateTimeMs || parseTimeMs(b.updatedAt);
      return bLatest - aLatest;
    });
    if (stateChanged) {
      this.saveState(state);
    }
    return {
      ok: true,
      lsConnected: Boolean(lsConnected || this.getLsCredentials()),
      activeConversationId,
      rootDir,
      rootExists,
      showExternalProjects: state.showExternalProjects !== false,
      externalCollapsed: Boolean(state.externalCollapsed),
      unassignedCollapsed: Boolean(state.unassignedCollapsed),
      projects: enrichedProjects,
      externalProjects,
      unassignedThreads,
      archivedThreads,
      runningThreads,
      automations: this.scanAutomations(),
      skills: this.scanSkills(),
      syncedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  }
  async createProject(args = {}, activeConvId = "") {
    const state = this.loadState();
    const name = sanitizeFolderName(args.name);
    const icon = typeof args.icon === "string" ? args.icon.trim() : "";
    const description = typeof args.description === "string" ? args.description.trim() : "";
    const instructions = typeof args.instructions === "string" ? args.instructions.trim() : "";
    const createReadme = args.createReadme !== false;
    const initGit = Boolean(args.initGit);
    const folderPath = resolveInsideRoot(state.rootDir, name);
    ensureDir(state.rootDir);
    ensureDir(folderPath);
    if (createReadme) {
      const readme = path.join(folderPath, "README.md");
      if (!fs.existsSync(readme)) {
        fs.writeFileSync(readme, `# ${name}

${description ? `${description}
` : ""}`, "utf8");
      }
    }
    if (instructions) {
      const rulesDir = path.join(folderPath, ".agents", "rules");
      ensureDir(rulesDir);
      fs.writeFileSync(path.join(rulesDir, "project-instructions.md"), instructions + "\n", "utf8");
    }
    if (initGit && !fs.existsSync(path.join(folderPath, ".git"))) {
      try {
        execFileSync("git", ["init"], { cwd: folderPath, stdio: "ignore", timeout: 4e3 });
      } catch {
      }
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    let project = state.projects.find((p) => p.folderName === name || p.name === name);
    if (project) {
      project.name = name;
      if (icon) project.icon = icon;
      if (description) project.description = description;
      if (instructions) project.instructions = instructions;
      project.updatedAt = now;
    } else {
      const minOrder = state.projects.reduce((m, p) => Math.min(m, typeof p.order === "number" ? p.order : 0), 0);
      project = {
        id: crypto.randomUUID(),
        name,
        folderName: name,
        icon,
        description,
        instructions,
        pinned: Boolean(args.pinned),
        collapsed: false,
        order: minOrder - 1,
        antigravityProjectId: "",
        createdAt: now,
        updatedAt: now
      };
      state.projects.unshift(project);
    }
    this.saveState(state);
    const fullState = await this.getFullState(activeConvId);
    return {
      createdProject: fullState.projects.find((p) => p.id === project.id) || project,
      folderPath,
      state: fullState
    };
  }
  async updateProject(args = {}, activeConvId = "") {
    const state = this.loadState();
    const project = state.projects.find((p) => p.id === args.id);
    if (!project) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
    if (typeof args.name === "string" && args.name.trim() && args.name.trim() !== project.name) {
      const nextName = sanitizeFolderName(args.name);
      if (args.syncFolderRename !== false) {
        const oldPath = resolveInsideRoot(state.rootDir, project.folderName);
        const newPath = resolveInsideRoot(state.rootDir, nextName);
        if (oldPath !== newPath) {
          if (fs.existsSync(newPath)) throw new Error(`\u672C\u5730\u5DF2\u5B58\u5728\u540C\u540D\u6587\u4EF6\u5939\uFF1A${nextName}`);
          if (fs.existsSync(oldPath)) fs.renameSync(oldPath, newPath);
          else ensureDir(newPath);
        }
        project.folderName = nextName;
      }
      project.name = nextName;
    }
    if (typeof args.icon === "string") project.icon = args.icon.trim();
    if (typeof args.description === "string") project.description = args.description.trim();
    if (typeof args.instructions === "string") {
      project.instructions = args.instructions.trim();
      const folderPath = resolveInsideRoot(state.rootDir, project.folderName);
      if (fs.existsSync(folderPath) && project.instructions) {
        const rulesDir = path.join(folderPath, ".agents", "rules");
        ensureDir(rulesDir);
        fs.writeFileSync(path.join(rulesDir, "project-instructions.md"), project.instructions + "\n", "utf8");
      }
    }
    if (typeof args.pinned === "boolean") project.pinned = args.pinned;
    if (typeof args.collapsed === "boolean") project.collapsed = args.collapsed;
    project.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async moveProjectOrder(args = {}, activeConvId = "") {
    const state = this.loadState();
    const { id, direction } = args;
    const target = state.projects.find((p) => p.id === id);
    if (!target) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
    const sameGroup = state.projects.filter((p) => Boolean(p.pinned) === Boolean(target.pinned)).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    sameGroup.forEach((p, i) => {
      p.order = i;
    });
    const idx = sameGroup.findIndex((p) => p.id === id);
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (idx !== -1 && swapIdx >= 0 && swapIdx < sameGroup.length) {
      const tmp = sameGroup[idx].order;
      sameGroup[idx].order = sameGroup[swapIdx].order;
      sameGroup[swapIdx].order = tmp;
    }
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async ensureProjectFolder(args = {}, activeConvId = "") {
    const state = this.loadState();
    const project = state.projects.find((p) => p.id === args.id);
    if (!project) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
    const folderPath = resolveInsideRoot(state.rootDir, project.folderName);
    ensureDir(folderPath);
    project.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async removeProject(args = {}, activeConvId = "") {
    const state = this.loadState();
    const idx = state.projects.findIndex((p) => p.id === args.id);
    if (idx === -1) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
    state.projects.splice(idx, 1);
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async setRootDir(args = {}, activeConvId = "") {
    const nextRoot = normalizePath(args.rootDir);
    if (!nextRoot) throw new Error("\u6839\u76EE\u5F55\u8DEF\u5F84\u4E0D\u80FD\u4E3A\u7A7A");
    ensureDir(nextRoot);
    const state = this.loadState();
    state.rootDir = nextRoot;
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async setUiPrefs(args = {}, activeConvId = "") {
    const state = this.loadState();
    if (typeof args.showExternalProjects === "boolean") state.showExternalProjects = args.showExternalProjects;
    if (typeof args.externalCollapsed === "boolean") state.externalCollapsed = args.externalCollapsed;
    if (typeof args.unassignedCollapsed === "boolean") state.unassignedCollapsed = args.unassignedCollapsed;
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  /**
   * Starts a real Antigravity conversation directly inside a virtual project (or external/general)!
   */
  async createThread(args = {}, activeConvId = "") {
    const state = this.loadState();
    const projectId = String(args.projectId || "").trim();
    const rawPrompt = typeof args.prompt === "string" ? args.prompt.trim() : "";
    const customTitle = typeof args.title === "string" ? args.title.trim() : "";
    const model = typeof args.model === "string" && args.model.trim() ? args.model.trim() : "flash";
    let virtualProj = null;
    let folderPath = "";
    let agyProjectId = "";
    const tags = [];
    if (projectId && projectId.startsWith("ext:")) {
      folderPath = projectId.slice(4);
      const dbRows = this.readDbSummaries();
      for (const r of dbRows) {
        const paths = parseWorkspaceUris(r.workspaceUrisRaw);
        if (paths.includes(folderPath) && r.projectId) {
          agyProjectId = r.projectId;
          break;
        }
      }
    } else if (projectId) {
      virtualProj = state.projects.find((p) => p.id === projectId);
      if (!virtualProj) throw new Error("\u672A\u627E\u5230\u76EE\u6807\u9879\u76EE");
      folderPath = resolveInsideRoot(state.rootDir, virtualProj.folderName);
      ensureDir(folderPath);
      virtualProj.collapsed = false;
      virtualProj.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
      agyProjectId = virtualProj.antigravityProjectId || "";
      tags.push(`codex-project:${virtualProj.id}`, `codex-folder:${virtualProj.folderName}`);
    }
    let effectivePrompt = rawPrompt;
    if (rawPrompt && folderPath && !agyProjectId) {
      const instr = virtualProj?.instructions ? `
\u9879\u76EE\u4E13\u5C5E\u8981\u6C42\uFF1A${virtualProj.instructions}` : "";
      effectivePrompt = `[\u5F53\u524D\u9879\u76EE\uFF1A${virtualProj?.name || path.basename(folderPath)} | \u672C\u5730\u771F\u5B9E\u5DE5\u4F5C\u76EE\u5F55\uFF1A${folderPath}]${instr}

${rawPrompt}`;
    }
    const reqBody = {
      model
    };
    if (agyProjectId) reqBody.projectId = agyProjectId;
    if (customTitle) reqBody.title = customTitle;
    if (tags.length > 0) reqBody.tags = tags;
    if (effectivePrompt) reqBody.prompt = [{ text: effectivePrompt }];
    const res = await this.callConversationService("CreateConversation", reqBody);
    const createdConv = res?.conversation;
    const newConvId = createdConv?.id;
    if (!newConvId) {
      throw new Error("\u521B\u5EFA\u5BF9\u8BDD\u5931\u8D25\uFF1A\u672A\u8FD4\u56DE conversationId");
    }
    if (virtualProj) {
      state.conversationBindings[newConvId] = virtualProj.id;
      if (effectivePrompt) {
        state.injectedConversations[newConvId] = true;
      }
      this.saveState(state);
    }
    const fullState = await this.getFullState(newConvId);
    return {
      createdConversationId: newConvId,
      conversation: createdConv,
      folderPath,
      state: fullState
    };
  }
  async updateThread(args = {}, activeConvId = "") {
    const convId = String(args.conversationId || "").trim();
    if (!convId) throw new Error("\u7F3A\u5C11 conversationId");
    const annotations = {};
    if (typeof args.title === "string") annotations.title = args.title.trim();
    if (typeof args.pinned === "boolean") annotations.pinned = args.pinned;
    if (typeof args.starred === "boolean") annotations.starred = args.starred;
    if (typeof args.archived === "boolean") annotations.archived = args.archived;
    if (Object.keys(annotations).length > 0) {
      await this.callConversationService("UpdateConversation", {
        conversationId: convId,
        annotations
      });
      const state = this.loadState();
      state.localAnnotations[convId] = {
        ...state.localAnnotations[convId] || {},
        ...annotations
      };
      this.saveState(state);
    }
    return this.getFullState(activeConvId);
  }
  async moveThreadToProject(args = {}, activeConvId = "") {
    const convId = String(args.conversationId || "").trim();
    const targetProjectId = String(args.targetProjectId || "").trim();
    if (!convId) throw new Error("\u7F3A\u5C11 conversationId");
    const state = this.loadState();
    if (!targetProjectId) {
      delete state.conversationBindings[convId];
    } else {
      const proj = state.projects.find((p) => p.id === targetProjectId);
      if (!proj) throw new Error("\u76EE\u6807\u9879\u76EE\u4E0D\u5B58\u5728");
      state.conversationBindings[convId] = proj.id;
      proj.collapsed = false;
      try {
        await this.callConversationService("UpdateConversation", {
          conversationId: convId,
          annotations: {
            tags: [`codex-project:${proj.id}`, `codex-folder:${proj.folderName}`]
          }
        });
      } catch {
      }
    }
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async archiveCompletedInProject(args = {}, activeConvId = "") {
    const full = await this.getFullState(activeConvId);
    const proj = full.projects.find((p) => p.id === args.projectId) || full.externalProjects.find((p) => p.id === args.projectId);
    if (!proj) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
    for (const t of proj.threads) {
      if (!t.isRunning && !t.pinned && t.id !== activeConvId) {
        try {
          await this.callConversationService("UpdateConversation", {
            conversationId: t.id,
            annotations: { archived: true }
          });
        } catch {
        }
      }
    }
    return this.getFullState(activeConvId);
  }
  async deleteThread(args = {}, activeConvId = "") {
    const convId = String(args.conversationId || "").trim();
    if (!convId) throw new Error("\u7F3A\u5C11 conversationId");
    await this.callConversationService("DeleteConversation", { conversationId: convId });
    const state = this.loadState();
    delete state.conversationBindings[convId];
    delete state.injectedConversations[convId];
    delete state.localAnnotations[convId];
    this.saveState(state);
    return this.getFullState(activeConvId);
  }
  async sendMessageToThread(args = {}, activeConvId = "") {
    const convId = String(args.conversationId || "").trim();
    const message = String(args.message || "").trim();
    if (!convId || !message) throw new Error("\u5BF9\u8BDD ID \u548C\u6D88\u606F\u5185\u5BB9\u4E0D\u80FD\u4E3A\u7A7A");
    const agentApiBin = path.join(this.appDataDir, "bin", "agentapi");
    const cmd = fs.existsSync(agentApiBin) ? agentApiBin : "agentapi";
    await new Promise((resolve, reject) => {
      execFile(cmd, ["send-message", "--as-user", convId, message], { timeout: 1e4 }, (err) => {
        if (err) reject(new Error(`\u53D1\u9001\u6D88\u606F\u5931\u8D25\uFF1A${err.message}`));
        else resolve();
      });
    });
    return this.getFullState(activeConvId);
  }
  openLocalPath(args = {}) {
    const state = this.loadState();
    let targetPath = state.rootDir;
    if (args.folderPath) {
      targetPath = normalizePath(args.folderPath);
    } else if (args.id) {
      const proj = state.projects.find((p) => p.id === args.id);
      if (!proj) throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u9879\u76EE");
      targetPath = resolveInsideRoot(state.rootDir, proj.folderName);
      ensureDir(targetPath);
    } else {
      ensureDir(targetPath);
    }
    if (!fs.existsSync(targetPath)) {
      throw new Error(`\u672C\u5730\u76EE\u5F55\u4E0D\u5B58\u5728\uFF1A${targetPath}`);
    }
    if (process.platform === "darwin") {
      const openArgs = args.target === "terminal" ? ["-a", "Terminal", targetPath] : [targetPath];
      const child = spawn("/usr/bin/open", openArgs, { detached: true, stdio: "ignore" });
      child.unref();
      return { ok: true, openedPath: targetPath };
    }
    return new Promise((resolve, reject) => {
      execFile("xdg-open", [targetPath], (err) => {
        if (err) reject(err);
        else resolve({ ok: true, openedPath: targetPath });
      });
    });
  }
};

// src/sidecar-main.mjs
var __dirname = path2.dirname(fileURLToPath2(import.meta.url));
var WEB_DIR = path2.join(__dirname, "web");
var engine = new CodexEngine();
var app = new SidecarApp();
function loadIndexHtml() {
  let html = fs2.readFileSync(path2.join(WEB_DIR, "index.html"), "utf8");
  if (!html.includes("/preload.js")) {
    html = html.replace("</head>", '  <script src="/preload.js"></script>\n</head>');
  }
  return html;
}
app.page("/", () => {
  return new Response(loadIndexHtml(), {
    contentType: "text/html; charset=utf-8",
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" }
  });
});
app.api(
  "/styles.css",
  () => new Response(fs2.readFileSync(path2.join(WEB_DIR, "styles.css"), "utf8"), {
    contentType: "text/css; charset=utf-8",
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" }
  }),
  "GET"
);
app.api(
  "/app.js",
  () => new Response(fs2.readFileSync(path2.join(WEB_DIR, "app.js"), "utf8"), {
    contentType: "application/javascript; charset=utf-8",
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" }
  }),
  "GET"
);
app.api(
  "/api/state",
  async (data) => {
    try {
      const convId = typeof data?.conversationId === "string" && data.conversationId.trim() || app.config?.conversationId || "";
      return await engine.getFullState(convId);
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  },
  "GET"
);
app.api(
  "/api/dispatch",
  async (data) => {
    const action = String(data?.action || "").trim();
    const payload = data?.payload && typeof data.payload === "object" ? data.payload : {};
    const activeConvId = typeof data?.activeConversationId === "string" && data.activeConversationId.trim() || app.config?.conversationId || "";
    try {
      switch (action) {
        case "getState":
          return await engine.getFullState(activeConvId);
        case "createProject":
          return await engine.createProject(payload, activeConvId);
        case "updateProject":
          return await engine.updateProject(payload, activeConvId);
        case "moveProjectOrder":
          return await engine.moveProjectOrder(payload, activeConvId);
        case "ensureFolder":
          return await engine.ensureProjectFolder(payload, activeConvId);
        case "removeProject":
          return await engine.removeProject(payload, activeConvId);
        case "setRootDir":
          return await engine.setRootDir(payload, activeConvId);
        case "setUiPrefs":
          return await engine.setUiPrefs(payload, activeConvId);
        case "createThread":
          return await engine.createThread(payload, activeConvId);
        case "updateThread":
          return await engine.updateThread(payload, activeConvId);
        case "moveThreadToProject":
          return await engine.moveThreadToProject(payload, activeConvId);
        case "archiveCompletedInProject":
          return await engine.archiveCompletedInProject(payload, activeConvId);
        case "deleteThread":
          return await engine.deleteThread(payload, activeConvId);
        case "sendMessageToThread":
          return await engine.sendMessageToThread(payload, activeConvId);
        case "openLocal":
          return await engine.openLocalPath(payload);
        default:
          return { ok: false, error: `\u672A\u77E5\u52A8\u4F5C\uFF1A${action}` };
      }
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  },
  "POST"
);
await app.run();
