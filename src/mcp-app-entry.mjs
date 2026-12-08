import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps';
import { z } from 'zod';
import { mountCodexSidebar } from './codex-ui.mjs';

const app = new App({ name: 'Codex 项目栏', version: '2.0.0' }, {});

const bridge = {
  hasNativeJump: false,
  openConversation() {
    return false;
  },
  async openFile(filePath) {
    try {
      const res = await app.request(
        {
          method: 'com.google.antigravity/toggle-aux-pane',
          params: { tabType: 'fileView', uri: 'file://' + encodeURI(filePath) },
        },
        z.object({ isError: z.boolean().optional() }).passthrough(),
      );
      return !res?.isError;
    } catch {
      return false;
    }
  },
  async call(action, payload = {}) {
    const res = await app.callServerTool({
      name: 'app_dispatch',
      arguments: { action, payload },
    });
    if (res?.isError) {
      throw new Error(res.content?.[0]?.text || '操作失败');
    }
    return res?.structuredContent || {};
  },
};

const rootEl = document.getElementById('app');
const controller = mountCodexSidebar(rootEl, bridge);

function syncTheme(ctx) {
  if (!ctx) return;
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme);
    document.documentElement.dataset.theme = ctx.theme;
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables);
  }
}

app.ontoolresult = (result) => {
  if (result?.structuredContent && Array.isArray(result.structuredContent.projects)) {
    controller.setData(result.structuredContent);
  }
};

app.onhostcontextchanged = (ctx) => syncTheme(ctx);

(async () => {
  controller.render();
  await app.connect();
  syncTheme(app.getHostContext());
  const data = await bridge.call('getState');
  if (data) controller.setData(data);
})();
