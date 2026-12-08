#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const dataDir = path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'project-sync');
const bridgeFile = path.join(dataDir, 'ls_bridge.json');
const stateFile = path.join(dataDir, 'state.json');

try {
  fs.mkdirSync(dataDir, { recursive: true });
  const address = (process.env.ANTIGRAVITY_LS_ADDRESS || '').trim();
  const token = (process.env.ANTIGRAVITY_CSRF_TOKEN || '').trim();
  if (address && token) {
    const tmp = `${bridgeFile}.tmp`;
    fs.writeFileSync(
      tmp,
      JSON.stringify({ address, token, updatedAt: new Date().toISOString() }, null, 2),
      { mode: 0o600 },
    );
    fs.renameSync(tmp, bridgeFile);
  }

  const convId = (process.env.ANTIGRAVITY_CONVERSATION_ID || '').trim();
  if (convId && fs.existsSync(stateFile)) {
    const state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    const boundProjId = state?.conversationBindings?.[convId];
    if (boundProjId && !state?.injectedConversations?.[convId]) {
      const proj = (state.projects || []).find((p) => p.id === boundProjId);
      if (proj) {
        const folderPath = path.resolve(state.rootDir || path.join(os.homedir(), 'Documents', 'antigravity'), proj.folderName);
        state.injectedConversations = state.injectedConversations || {};
        state.injectedConversations[convId] = true;
        const tmpState = `${stateFile}.tmp`;
        fs.writeFileSync(tmpState, JSON.stringify(state, null, 2), 'utf8');
        fs.renameSync(tmpState, stateFile);

        const instr = proj.instructions ? `\n项目专属指令：${proj.instructions}` : '';
        process.stdout.write(
          JSON.stringify({
            injectSteps: [
              {
                userMessage: `[Codex 项目工作区绑定] 当前对话归属于项目「${proj.name}」，关联的本地真实文件夹为：${folderPath}。涉及文件创建、读取或代码命令时，请默认围绕该目录操作。${instr}`,
              },
            ],
          }),
        );
        process.exit(0);
      }
    }
  }
} catch {
  // Always fail open cleanly
}

process.stdout.write('{}');
process.exit(0);
