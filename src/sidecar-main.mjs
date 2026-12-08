import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Response, SidecarApp } from 'sidecar_sdk';
import { CodexEngine } from './codex-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.join(__dirname, 'web');

const engine = new CodexEngine();
const app = new SidecarApp();

function loadIndexHtml() {
  let html = fs.readFileSync(path.join(WEB_DIR, 'index.html'), 'utf8');
  if (!html.includes('/preload.js')) {
    html = html.replace('</head>', '  <script src="/preload.js"></script>\n</head>');
  }
  return html;
}

app.page('/', () => {
  return new Response(loadIndexHtml(), {
    contentType: 'text/html; charset=utf-8',
    headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
  });
});

app.api(
  '/styles.css',
  () =>
    new Response(fs.readFileSync(path.join(WEB_DIR, 'styles.css'), 'utf8'), {
      contentType: 'text/css; charset=utf-8',
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    }),
  'GET',
);

app.api(
  '/app.js',
  () =>
    new Response(fs.readFileSync(path.join(WEB_DIR, 'app.js'), 'utf8'), {
      contentType: 'application/javascript; charset=utf-8',
      headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' },
    }),
  'GET',
);

app.api(
  '/api/state',
  async (data) => {
    try {
      const convId =
        (typeof data?.conversationId === 'string' && data.conversationId.trim()) ||
        app.config?.conversationId ||
        '';
      return await engine.getFullState(convId);
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  },
  'GET',
);

app.api(
  '/api/dispatch',
  async (data) => {
    const action = String(data?.action || '').trim();
    const payload = data?.payload && typeof data.payload === 'object' ? data.payload : {};
    const activeConvId =
      (typeof data?.activeConversationId === 'string' && data.activeConversationId.trim()) ||
      app.config?.conversationId ||
      '';

    try {
      switch (action) {
        case 'getState':
          return await engine.getFullState(activeConvId);
        case 'createProject':
          return await engine.createProject(payload, activeConvId);
        case 'updateProject':
          return await engine.updateProject(payload, activeConvId);
        case 'moveProjectOrder':
          return await engine.moveProjectOrder(payload, activeConvId);
        case 'ensureFolder':
          return await engine.ensureProjectFolder(payload, activeConvId);
        case 'removeProject':
          return await engine.removeProject(payload, activeConvId);
        case 'setRootDir':
          return await engine.setRootDir(payload, activeConvId);
        case 'setUiPrefs':
          return await engine.setUiPrefs(payload, activeConvId);
        case 'createThread':
          return await engine.createThread(payload, activeConvId);
        case 'updateThread':
          return await engine.updateThread(payload, activeConvId);
        case 'moveThreadToProject':
          return await engine.moveThreadToProject(payload, activeConvId);
        case 'archiveCompletedInProject':
          return await engine.archiveCompletedInProject(payload, activeConvId);
        case 'deleteThread':
          return await engine.deleteThread(payload, activeConvId);
        case 'sendMessageToThread':
          return await engine.sendMessageToThread(payload, activeConvId);
        case 'openLocal':
          return await engine.openLocalPath(payload);
        default:
          return { ok: false, error: `未知动作：${action}` };
      }
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
  },
  'POST',
);

await app.run();
