import { mountCodexSidebar } from './codex-ui.mjs';

const params = new URLSearchParams(window.location.search);

function getActiveConvId() {
  return (window.sidecar?.conversationId || params.get('conversationId') || '').trim();
}

function getFetch() {
  return window.sidecar?.fetch ? window.sidecar.fetch.bind(window.sidecar) : window.fetch.bind(window);
}

const bridge = {
  get hasNativeJump() {
    return Boolean(window.sidecar?.ui?.toggleConversation);
  },
  openConversation(convId) {
    if (!convId) return false;
    if (window.sidecar?.ui?.toggleConversation) {
      window.sidecar.ui.toggleConversation(convId, { openSidePanel: false });
      return true;
    }
    return false;
  },
  async openFile(filePath) {
    if (window.sidecar?.ui?.toggleAuxPane) {
      window.sidecar.ui.toggleAuxPane({
        tabType: 'fileView',
        uri: 'file://' + encodeURI(filePath),
      });
      return true;
    }
    return false;
  },
  async call(action, payload = {}) {
    const f = getFetch();
    if (action === 'getState') {
      const qs = encodeURIComponent(getActiveConvId());
      const res = await f(`/api/state?conversationId=${qs}`, {
        method: 'GET',
        headers: { 'X-Sidecar-Background-Poll': '1' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    }
    const res = await f('/api/dispatch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action,
        payload,
        activeConversationId: getActiveConvId(),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.error) {
      throw new Error(data?.error || `HTTP ${res.status}`);
    }
    return data;
  },
};

const rootEl = document.getElementById('app');
const controller = mountCodexSidebar(rootEl, bridge);

// Listen for Antigravity host theme changes
window.addEventListener('message', (event) => {
  if (event.data?.type === 'theme-change') {
    const vars = event.data.payload?.cssVariables || {};
    for (const [k, v] of Object.entries(vars)) {
      document.documentElement.style.setProperty(k, v);
    }
    if (event.data.payload?.theme) {
      document.documentElement.dataset.theme = event.data.payload.theme;
    }
  }
});

(async () => {
  try {
    const initial = await bridge.call('getState');
    controller.setData(initial);
  } catch {
    controller.render();
  }
  setInterval(() => {
    controller.refreshSilent();
  }, 3500);
})();
