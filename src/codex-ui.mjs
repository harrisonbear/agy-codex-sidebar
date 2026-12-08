const SVG = {
  search: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  folderClosed: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`,
  folderOpen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>`,
  newChat: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  newFolder: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>`,
  plus: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  pin: `<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  pinFilled: `<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>`,
  dots: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>`,
  chevDown: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  chevRight: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
  refresh: `<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`,
};

const ICON_OPTIONS = ['', '🎓', '📊', '💻', '📚', '🔬', '🚀', '🎨', '📝', '🌐'];

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function mountCodexSidebar(rootEl, bridge) {
  const ui = {
    data: null,
    tab: 'projects', // 'projects' | 'running' | 'archived' | 'automations' | 'skills'
    query: '',
    projectsSectionCollapsed: false,
    busy: false,
    toast: null,
    modal: null, // { type: 'create-project' | 'edit-project' | 'compose-thread' | 'rename-thread' | 'move-thread' | 'send-msg' | 'edit-root', ... }
    menu: null, // { x, y, items: [{ label, danger, onClick }] }
    openFilesProjectId: null,
    selectedIcon: '',
  };

  let toastTimer = null;
  function showToast(msg, isError = false) {
    ui.toast = { msg, isError };
    render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      ui.toast = null;
      render();
    }, 2600);
  }

  async function dispatch(action, payload = {}, { silent = false } = {}) {
    if (!silent) {
      ui.busy = true;
      render();
    }
    try {
      const res = await bridge.call(action, payload);
      if (res?.error || res?.isError) {
        showToast(res.error || '操作失败', true);
        return null;
      }
      if (res?.state && Array.isArray(res.state.projects)) {
        ui.data = res.state;
      } else if (Array.isArray(res?.projects)) {
        ui.data = res;
      }
      return res;
    } catch (err) {
      if (!silent) showToast(err?.message || '请求失败', true);
      return null;
    } finally {
      if (!silent) {
        ui.busy = false;
        render();
      } else {
        render();
      }
    }
  }

  function isInteracting() {
    return Boolean(ui.modal || ui.menu || document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA');
  }

  async function quickStartThread(projectId, projectName = '') {
    const res = await dispatch('createThread', {
      projectId,
      model: 'flash',
    });
    const newConvId = res?.createdConversationId;
    if (!newConvId) return;
    if (bridge.hasNativeJump) {
      bridge.openConversation(newConvId);
      showToast(projectName ? `已在「${projectName}」开启新对话` : '已开启新对话');
    } else {
      showToast('已创建新对话（打开左侧/右侧 Sidecar 视图可一键直跳）');
    }
  }

  function openContextMenu(clientX, clientY, items) {
    const x = Math.min(clientX, Math.max(8, window.innerWidth - 205));
    const y = Math.min(clientY, Math.max(8, window.innerHeight - (items.length * 31 + 24)));
    ui.menu = { x, y, items };
    render();
  }

  function renderThreadRow(t) {
    const activeCls = t.isActive ? 'active' : '';
    return `
      <div class="cx-thread-row ${activeCls}" data-role="thread" data-conv-id="${esc(t.id)}" title="${esc(t.preview || t.title)}">
        <div class="cx-thread-title">
          ${t.isRunning ? '<span class="cx-live-dot" title="Agent 正在运行中"></span>' : ''}
          ${t.starred ? '<span title="星标">⭐</span>' : ''}
          <span>${esc(t.title)}</span>
        </div>
        ${
          t.pinned && !t.isActive
            ? `<span class="cx-pin-always" data-role="pin-thread" data-conv-id="${esc(t.id)}" data-pinned="1" title="已置顶（点击取消）">${SVG.pinFilled}</span>`
            : ''
        }
        <div class="cx-row-actions">
          <button class="cx-icon-btn ghost" data-role="pin-thread" data-conv-id="${esc(t.id)}" data-pinned="${t.pinned ? '1' : '0'}" title="${t.pinned ? '取消置顶' : '置顶对话'}">
            ${t.pinned ? SVG.pinFilled : SVG.pin}
          </button>
          <button class="cx-icon-btn ghost" data-role="thread-menu" data-conv-id="${esc(t.id)}" title="更多操作">
            ${SVG.dots}
          </button>
        </div>
      </div>
    `;
  }

  function renderProjectGroup(p, isExternal = false) {
    const q = ui.query.trim().toLowerCase();
    const matchesProj =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q);
    const visibleThreads = q && !matchesProj
      ? (p.threads || []).filter((t) => t.title.toLowerCase().includes(q) || (t.preview || '').toLowerCase().includes(q))
      : (p.threads || []);

    if (q && !matchesProj && visibleThreads.length === 0) return '';

    const collapsed = q ? false : Boolean(p.collapsed);
    const folderGlyph = p.icon
      ? `<span>${esc(p.icon)}</span>`
      : (collapsed ? SVG.folderClosed : SVG.folderOpen);

    const showingFiles = ui.openFilesProjectId === p.id;

    return `
      <div class="cx-project-group" data-project-id="${esc(p.id)}">
        <div class="cx-project-row" data-role="toggle-project" data-project-id="${esc(p.id)}" data-external="${isExternal ? '1' : '0'}">
          <span class="cx-folder-icon">${folderGlyph}</span>
          <div class="cx-project-title">
            <span>${esc(p.name)}</span>
            ${p.pinned ? `<span class="cx-pin-always" title="置顶项目">${SVG.pinFilled}</span>` : ''}
            ${p.runningCount > 0 ? '<span class="cx-live-dot" title="有并行对话正在运行"></span>' : ''}
            ${!p.existsOnDisk ? '<span class="cx-warn-pill">目录缺失</span>' : ''}
          </div>
          <div class="cx-row-actions">
            <button class="cx-icon-btn ghost" data-role="quick-new-thread" data-project-id="${esc(p.id)}" data-project-name="${esc(p.name)}" title="在此项目下直接新建对话">
              ${SVG.plus}
            </button>
            <button class="cx-icon-btn ghost" data-role="project-menu" data-project-id="${esc(p.id)}" data-external="${isExternal ? '1' : '0'}" title="项目操作菜单">
              ${SVG.dots}
            </button>
          </div>
        </div>

        ${
          showingFiles && Array.isArray(p.files)
            ? `
              <div class="cx-files-box">
                <div class="cx-card-title" style="font-size:11.5px;padding:2px 4px;">
                  <span>真实目录文件 (${p.files.length})</span>
                  <button class="cx-inline-link" data-role="close-files">收起</button>
                </div>
                ${
                  p.files.length === 0
                    ? `<div class="cx-sub" style="padding:2px 6px;">空文件夹</div>`
                    : p.files
                        .map(
                          (f) => `
                            <div class="cx-file-item" data-role="open-file" data-path="${esc(f.path)}" data-is-dir="${f.isDir ? '1' : '0'}">
                              <span>${f.isDir ? '📁' : '📄'}</span>
                              <span>${esc(f.name)}</span>
                            </div>
                          `,
                        )
                        .join('')
                }
              </div>
            `
            : ''
        }

        ${
          !collapsed
            ? `
              <div class="cx-thread-list">
                ${
                  visibleThreads.length > 0
                    ? visibleThreads.map(renderThreadRow).join('')
                    : `
                      <div class="cx-thread-empty">
                        <span>暂无对话</span>
                        <button class="cx-inline-link" data-role="quick-new-thread" data-project-id="${esc(p.id)}" data-project-name="${esc(p.name)}">+ 开始对话</button>
                      </div>
                    `
                }
              </div>
            `
            : ''
        }
      </div>
    `;
  }

  function renderModalCard() {
    const m = ui.modal;
    if (!m) return '';

    if (m.type === 'create-project') {
      return `
        <form class="cx-card" data-form="create-project">
          <div class="cx-card-title">
            <span>新建项目（同步创建真实文件夹）</span>
          </div>
          <div class="cx-emoji-row">
            ${ICON_OPTIONS.map(
              (ic) => `
                <button type="button" class="cx-emoji-opt ${ui.selectedIcon === ic ? 'selected' : ''}" data-role="pick-icon" data-icon="${esc(ic)}" title="${ic ? ic : '默认文件夹图标'}">
                  ${ic ? esc(ic) : SVG.folderClosed}
                </button>
              `,
            ).join('')}
          </div>
          <input class="cx-input" name="name" placeholder="项目名称，例如：亚太数模、留学、多啦项目" required autofocus />
          <input class="cx-input" name="description" placeholder="可选：项目备注说明" />
          <textarea class="cx-textarea" name="instructions" placeholder="可选：项目专属指令（Codex Project Instructions，在此项目新建对话时自动生效）"></textarea>
          <label class="cx-check-row">
            <input type="checkbox" name="createReadme" checked />
            <span>自动生成 README.md</span>
          </label>
          <label class="cx-check-row">
            <input type="checkbox" name="initGit" />
            <span>初始化 Git 仓库 (git init)</span>
          </label>
          <label class="cx-check-row">
            <input type="checkbox" name="startChatNow" checked />
            <span>创建后立即在该项目下开启新对话</span>
          </label>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary" ${ui.busy ? 'disabled' : ''}>创建项目</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'edit-project') {
      const p = m.project;
      return `
        <form class="cx-card" data-form="edit-project" data-project-id="${esc(p.id)}">
          <div class="cx-card-title"><span>项目设置 · ${esc(p.name)}</span></div>
          <div class="cx-emoji-row">
            ${ICON_OPTIONS.map(
              (ic) => `
                <button type="button" class="cx-emoji-opt ${ui.selectedIcon === ic ? 'selected' : ''}" data-role="pick-icon" data-icon="${esc(ic)}">
                  ${ic ? esc(ic) : SVG.folderClosed}
                </button>
              `,
            ).join('')}
          </div>
          <input class="cx-input" name="name" value="${esc(p.name)}" placeholder="项目名称（同步重命名真实文件夹）" required />
          <input class="cx-input" name="description" value="${esc(p.description || '')}" placeholder="项目备注" />
          <textarea class="cx-textarea" name="instructions" placeholder="项目专属提示词 / 规则">${esc(p.instructions || '')}</textarea>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary">保存更改</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'compose-thread') {
      const projects = ui.data?.projects || [];
      return `
        <form class="cx-card" data-form="compose-thread">
          <div class="cx-card-title">
            <span>发起并行对话 ${m.projectName ? `· ${esc(m.projectName)}` : ''}</span>
          </div>
          <select class="cx-select" name="projectId">
            <option value="" ${!m.projectId ? 'selected' : ''}>不绑定项目（独立对话）</option>
            ${projects
              .map(
                (p) => `<option value="${esc(p.id)}" ${m.projectId === p.id ? 'selected' : ''}>📁 ${esc(p.name)}</option>`,
              )
              .join('')}
          </select>
          <select class="cx-select" name="model">
            <option value="flash">模型：Flash（快速响应）</option>
            <option value="pro">模型：Pro（深度推理）</option>
            <option value="flash_lite">模型：Flash Lite（轻量极速）</option>
          </select>
          <input class="cx-input" name="title" value="${esc(m.defaultTitle || '')}" placeholder="可选：自定义对话标题" />
          <textarea class="cx-textarea" name="prompt" placeholder="可选：输入首条任务指令（留空则直接创建空白对话并切入主界面）">${esc(m.defaultPrompt || '')}</textarea>
          <label class="cx-check-row">
            <input type="checkbox" name="jumpAfter" checked />
            <span>创建后立即切入该对话窗口（取消勾选则在后台并行执行）</span>
          </label>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary" ${ui.busy ? 'disabled' : ''}>开始对话</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'rename-thread') {
      return `
        <form class="cx-card" data-form="rename-thread" data-conv-id="${esc(m.convId)}">
          <div class="cx-card-title"><span>重命名对话</span></div>
          <input class="cx-input" name="title" value="${esc(m.title)}" required autofocus />
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary">保存</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'move-thread') {
      const projects = ui.data?.projects || [];
      return `
        <form class="cx-card" data-form="move-thread" data-conv-id="${esc(m.convId)}">
          <div class="cx-card-title"><span>移动对话到项目</span></div>
          <select class="cx-select" name="targetProjectId">
            <option value="">移出项目（放入未归类对话）</option>
            ${projects
              .map(
                (p) => `<option value="${esc(p.id)}" ${m.currentProjectId === p.id ? 'selected' : ''}>📁 ${esc(p.name)}</option>`,
              )
              .join('')}
          </select>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary">确认移动</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'send-msg') {
      return `
        <form class="cx-card" data-form="send-msg" data-conv-id="${esc(m.convId)}">
          <div class="cx-card-title"><span>后台追加消息 · ${esc(m.title)}</span></div>
          <textarea class="cx-textarea" name="message" placeholder="输入发往该线程的指令..." required autofocus></textarea>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary">发送</button>
          </div>
        </form>
      `;
    }

    if (m.type === 'edit-root') {
      return `
        <form class="cx-card" data-form="edit-root">
          <div class="cx-card-title"><span>更改本地真实文件夹同步根目录</span></div>
          <input class="cx-input" name="rootDir" value="${esc(ui.data?.rootDir || '')}" required />
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">取消</button>
            <button type="submit" class="cx-btn primary">保存并同步</button>
          </div>
        </form>
      `;
    }

    return '';
  }

  function renderMainContent() {
    const data = ui.data;
    if (!data) {
      return `<div class="cx-sub" style="text-align:center;padding:30px 10px;">正在加载项目与对话列表...</div>`;
    }

    const q = ui.query.trim().toLowerCase();

    if (ui.tab === 'running') {
      const list = data.runningThreads || [];
      if (list.length === 0) {
        return `<div class="cx-sub" style="text-align:center;padding:28px 10px;">当前没有正在后台运行的并行对话</div>`;
      }
      return `<div class="cx-projects">${list.map(renderThreadRow).join('')}</div>`;
    }

    if (ui.tab === 'archived') {
      const list = (data.archivedThreads || []).filter(
        (t) => !q || t.title.toLowerCase().includes(q) || (t.virtualProjectName || '').toLowerCase().includes(q),
      );
      if (list.length === 0) {
        return `<div class="cx-sub" style="text-align:center;padding:28px 10px;">归档箱为空</div>`;
      }
      return `
        <div class="cx-projects">
          ${list
            .map(
              (t) => `
                <div class="cx-list-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span style="font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;" data-role="thread" data-conv-id="${esc(t.id)}">${esc(t.title)}</span>
                    <div style="display:flex;gap:4px;flex-shrink:0;">
                      <button class="cx-btn" style="padding:2px 7px;font-size:11px;" data-role="unarchive-thread" data-conv-id="${esc(t.id)}">恢复</button>
                      <button class="cx-btn danger" style="padding:2px 7px;font-size:11px;" data-role="delete-thread" data-conv-id="${esc(t.id)}">删除</button>
                    </div>
                  </div>
                  ${t.virtualProjectName ? `<div class="cx-sub">所属项目：${esc(t.virtualProjectName)}</div>` : ''}
                </div>
              `,
            )
            .join('')}
        </div>
      `;
    }

    if (ui.tab === 'automations') {
      const autos = data.automations || [];
      return `
        <div class="cx-projects" style="gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px;">
            <span class="cx-sub">定时后台自动化任务 (${autos.length})</span>
            <button class="cx-btn primary" style="padding:3px 9px;font-size:11.5px;" data-role="new-automation-chat">+ 新建自动化</button>
          </div>
          ${
            autos.length === 0
              ? `<div class="cx-sub" style="text-align:center;padding:22px 10px;">暂无定时自动化任务，点击右上角可通过 /automation 向导创建</div>`
              : autos
                  .map(
                    (a) => `
                      <div class="cx-list-card">
                        <div style="font-weight:600;font-size:13px;">⏱️ ${esc(a.name)}</div>
                        ${a.cron ? `<div class="cx-sub">计划：<code>${esc(a.cron)}</code></div>` : ''}
                        ${a.description ? `<div class="cx-sub">${esc(a.description)}</div>` : ''}
                      </div>
                    `,
                  )
                  .join('')
          }
        </div>
      `;
    }

    if (ui.tab === 'skills') {
      const skills = (data.skills || []).filter(
        (s) => !q || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q),
      );
      return `
        <div class="cx-projects" style="gap:6px;">
          <div class="cx-sub" style="padding:0 4px;">已安装技能 (${skills.length}) · 点击可在项目下发起技能对话</div>
          ${skills
            .map(
              (s) => `
                <div class="cx-list-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span style="font-weight:600;font-size:12.5px;">🧩 ${esc(s.name)}</span>
                    <button class="cx-btn" style="padding:2px 8px;font-size:11px;" data-role="use-skill" data-skill="${esc(s.name)}">发起对话</button>
                  </div>
                  <div class="cx-sub">${esc(s.description || s.source)}</div>
                </div>
              `,
            )
            .join('')}
        </div>
      `;
    }

    // Default tab: 'projects' (Codex main sidebar tree)
    const projectsHtml = (data.projects || []).map((p) => renderProjectGroup(p, false)).join('');
    const extProjects = data.showExternalProjects ? data.externalProjects || [] : [];
    const unassigned = (data.unassignedThreads || []).filter(
      (t) => !q || t.title.toLowerCase().includes(q) || (t.preview || '').toLowerCase().includes(q),
    );

    return `
      <div>
        <div class="cx-sec-header">
          <button class="cx-sec-toggle" data-role="toggle-projects-sec">
            <span>项目</span>
            <span>${ui.projectsSectionCollapsed ? SVG.chevRight : SVG.chevDown}</span>
          </button>
          <div class="cx-sec-actions">
            <button class="cx-icon-btn ghost" data-role="open-create-project" title="新建虚拟项目并同步真实文件夹">${SVG.plus}</button>
          </div>
        </div>
        ${
          !ui.projectsSectionCollapsed
            ? `
              <div class="cx-projects">
                ${
                  projectsHtml ||
                  `<div class="cx-sub" style="padding:10px 8px;">暂无项目，点击右上角新建虚拟项目并同步本地文件夹</div>`
                }
              </div>
            `
            : ''
        }
      </div>

      ${
        extProjects.length > 0
          ? `
            <div>
              <div class="cx-sec-header">
                <button class="cx-sec-toggle" data-role="toggle-ext-sec">
                  <span>其他工作区项目 (${extProjects.length})</span>
                  <span>${data.externalCollapsed ? SVG.chevRight : SVG.chevDown}</span>
                </button>
              </div>
              ${
                !data.externalCollapsed
                  ? `<div class="cx-projects">${extProjects.map((ep) => renderProjectGroup(ep, true)).join('')}</div>`
                  : ''
              }
            </div>
          `
          : ''
      }

      ${
        unassigned.length > 0
          ? `
            <div>
              <div class="cx-sec-header">
                <button class="cx-sec-toggle" data-role="toggle-unassigned-sec">
                  <span>独立对话 (${unassigned.length})</span>
                  <span>${data.unassignedCollapsed ? SVG.chevRight : SVG.chevDown}</span>
                </button>
              </div>
              ${
                !data.unassignedCollapsed
                  ? `<div class="cx-projects" style="gap:1px;">${unassigned.map(renderThreadRow).join('')}</div>`
                  : ''
              }
            </div>
          `
          : ''
      }
    `;
  }

  function render() {
    const data = ui.data;
    const runningCount = data?.runningThreads?.length || 0;
    const archivedCount = data?.archivedThreads?.length || 0;

    rootEl.innerHTML = `
      <div class="codex-shell">
        <div class="cx-top">
          <div class="cx-search-box">
            <span class="cx-search-icon">${SVG.search}</span>
            <input id="cx-search" class="cx-search-input" type="search" value="${esc(ui.query)}" placeholder="搜索项目与对话..." />
          </div>
          <button class="cx-icon-btn" data-role="open-create-project" title="新建项目（同步创建真实文件夹）">
            ${SVG.newFolder}
          </button>
          <button class="cx-icon-btn" data-role="open-compose-thread" title="发起新对话 / 并行线程">
            ${SVG.newChat}
          </button>
          <button class="cx-icon-btn" data-role="refresh" title="同步本地文件夹与会话状态">
            ${SVG.refresh}
          </button>
        </div>

        <div class="cx-tabs">
          <button class="cx-tab ${ui.tab === 'projects' ? 'active' : ''}" data-role="tab" data-tab="projects">项目</button>
          <button class="cx-tab ${ui.tab === 'running' ? 'active' : ''}" data-role="tab" data-tab="running">
            ${runningCount > 0 ? '<span class="cx-live-dot"></span>' : ''}
            <span>运行中</span>
            ${runningCount > 0 ? `<span class="cx-count">${runningCount}</span>` : ''}
          </button>
          <button class="cx-tab ${ui.tab === 'archived' ? 'active' : ''}" data-role="tab" data-tab="archived">
            <span>归档</span>
            ${archivedCount > 0 ? `<span class="cx-count">${archivedCount}</span>` : ''}
          </button>
          <button class="cx-tab ${ui.tab === 'automations' ? 'active' : ''}" data-role="tab" data-tab="automations">自动化</button>
          <button class="cx-tab ${ui.tab === 'skills' ? 'active' : ''}" data-role="tab" data-tab="skills">技能</button>
        </div>

        ${renderModalCard()}

        <div class="cx-scroll">
          ${renderMainContent()}
        </div>

        <div class="cx-footer">
          <span class="cx-footer-path" title="${esc(data?.rootDir || '')}">📁 ${esc(data?.rootDir || '加载中...')}</span>
          <button class="cx-inline-link" data-role="open-root-finder" title="在访达中打开根目录">访达</button>
          <span>·</span>
          <button class="cx-inline-link" data-role="edit-root">根目录</button>
        </div>

        ${
          ui.menu
            ? `
              <div class="cx-menu-backdrop" data-role="close-menu"></div>
              <div class="cx-menu" style="left:${ui.menu.x}px;top:${ui.menu.y}px;">
                ${ui.menu.items
                  .map((it, i) =>
                    it.sep
                      ? `<div class="cx-menu-sep"></div>`
                      : `<button class="cx-menu-item ${it.danger ? 'danger' : ''}" data-menu-idx="${i}">${esc(it.label)}</button>`,
                  )
                  .join('')}
              </div>
            `
            : ''
        }

        ${ui.toast ? `<div class="cx-toast ${ui.toast.isError ? 'error' : ''}">${esc(ui.toast.msg)}</div>` : ''}
      </div>
    `;

    const searchEl = rootEl.querySelector('#cx-search');
    if (searchEl) {
      searchEl.addEventListener('input', (ev) => {
        ui.query = ev.target.value;
        render();
        const next = rootEl.querySelector('#cx-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }
  }

  function findThreadById(convId) {
    if (!ui.data) return null;
    for (const p of ui.data.projects || []) {
      const hit = (p.threads || []).find((t) => t.id === convId);
      if (hit) return hit;
    }
    for (const ep of ui.data.externalProjects || []) {
      const hit = (ep.threads || []).find((t) => t.id === convId);
      if (hit) return hit;
    }
    return (
      (ui.data.unassignedThreads || []).find((t) => t.id === convId) ||
      (ui.data.archivedThreads || []).find((t) => t.id === convId) ||
      null
    );
  }

  rootEl.addEventListener('click', async (e) => {
    const menuBtn = e.target.closest('[data-menu-idx]');
    if (menuBtn && ui.menu) {
      const item = ui.menu.items[Number(menuBtn.dataset.menuIdx)];
      ui.menu = null;
      render();
      if (item?.onClick) await item.onClick();
      return;
    }

    const roleEl = e.target.closest('[data-role]');
    if (!roleEl) return;
    const role = roleEl.dataset.role;

    if (role === 'close-menu') {
      ui.menu = null;
      render();
      return;
    }

    if (role === 'close-modal') {
      ui.modal = null;
      render();
      return;
    }

    if (role === 'tab') {
      ui.tab = roleEl.dataset.tab;
      render();
      return;
    }

    if (role === 'refresh') {
      const res = await dispatch('getState');
      if (res) showToast('已同步本地文件夹与对话');
      return;
    }

    if (role === 'open-create-project') {
      ui.selectedIcon = '';
      ui.modal = { type: 'create-project' };
      render();
      return;
    }

    if (role === 'open-compose-thread') {
      const firstProj = ui.data?.projects?.[0];
      ui.modal = {
        type: 'compose-thread',
        projectId: firstProj?.id || '',
        projectName: firstProj?.name || '',
      };
      render();
      return;
    }

    if (role === 'pick-icon') {
      ui.selectedIcon = roleEl.dataset.icon || '';
      rootEl.querySelectorAll('.cx-emoji-opt').forEach((b) => {
        b.classList.toggle('selected', (b.dataset.icon || '') === ui.selectedIcon);
      });
      return;
    }

    if (role === 'toggle-projects-sec') {
      ui.projectsSectionCollapsed = !ui.projectsSectionCollapsed;
      render();
      return;
    }

    if (role === 'toggle-ext-sec') {
      await dispatch('setUiPrefs', { externalCollapsed: !ui.data?.externalCollapsed });
      return;
    }

    if (role === 'toggle-unassigned-sec') {
      await dispatch('setUiPrefs', { unassignedCollapsed: !ui.data?.unassignedCollapsed });
      return;
    }

    if (role === 'quick-new-thread') {
      e.stopPropagation();
      await quickStartThread(roleEl.dataset.projectId, roleEl.dataset.projectName);
      return;
    }

    if (role === 'project-menu') {
      e.stopPropagation();
      const pid = roleEl.dataset.projectId;
      const isExt = roleEl.dataset.external === '1';
      const proj = isExt
        ? (ui.data?.externalProjects || []).find((p) => p.id === pid)
        : (ui.data?.projects || []).find((p) => p.id === pid);
      if (!proj) return;

      const items = [
        {
          label: '＋ 直接开启新对话',
          onClick: () => quickStartThread(proj.id, proj.name),
        },
        {
          label: '⚡ 指定模型 / 输入首句发起...',
          onClick: () => {
            ui.modal = { type: 'compose-thread', projectId: proj.id, projectName: proj.name };
            render();
          },
        },
        { sep: true },
        {
          label: ui.openFilesProjectId === proj.id ? '收起目录文件浏览' : '📄 浏览真实目录文件',
          onClick: () => {
            ui.openFilesProjectId = ui.openFilesProjectId === proj.id ? null : proj.id;
            render();
          },
        },
        {
          label: '📂 在访达 (Finder) 中打开',
          onClick: () => dispatch('openLocal', { folderPath: proj.folderPath, target: 'finder' }),
        },
        {
          label: '⌨️ 在终端 (Terminal) 中打开',
          onClick: () => dispatch('openLocal', { folderPath: proj.folderPath, target: 'terminal' }),
        },
        {
          label: '📋 复制本地真实路径',
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(proj.folderPath);
              showToast('已复制路径');
            } catch {
              showToast(proj.folderPath);
            }
          },
        },
      ];

      if (!isExt) {
        if (!proj.existsOnDisk) {
          items.push({
            label: '🔧 一键补建真实文件夹',
            onClick: () => dispatch('ensureFolder', { id: proj.id }),
          });
        }
        items.push(
          { sep: true },
          {
            label: proj.pinned ? '取消置顶项目' : '📌 置顶项目',
            onClick: () => dispatch('updateProject', { id: proj.id, pinned: !proj.pinned }),
          },
          {
            label: '↑ 上移项目顺序',
            onClick: () => dispatch('moveProjectOrder', { id: proj.id, direction: 'up' }),
          },
          {
            label: '↓ 下移项目顺序',
            onClick: () => dispatch('moveProjectOrder', { id: proj.id, direction: 'down' }),
          },
          {
            label: '✎ 项目设置与专属指令...',
            onClick: () => {
              ui.selectedIcon = proj.icon || '';
              ui.modal = { type: 'edit-project', project: proj };
              render();
            },
          },
          {
            label: '🗄️ 归档项目下已完成对话',
            onClick: () => dispatch('archiveCompletedInProject', { projectId: proj.id }),
          },
          { sep: true },
          {
            label: '从侧边栏移除（保留真实文件夹）',
            danger: true,
            onClick: () => dispatch('removeProject', { id: proj.id }),
          },
        );
      }
      openContextMenu(e.clientX, e.clientY, items);
      return;
    }

    if (role === 'toggle-project') {
      const pid = roleEl.dataset.projectId;
      const isExt = roleEl.dataset.external === '1';
      if (isExt) {
        const ep = (ui.data?.externalProjects || []).find((p) => p.id === pid);
        if (ep) {
          ep.collapsed = !ep.collapsed;
          render();
        }
      } else {
        const proj = (ui.data?.projects || []).find((p) => p.id === pid);
        if (proj) {
          await dispatch('updateProject', { id: pid, collapsed: !proj.collapsed }, { silent: true });
        }
      }
      return;
    }

    if (role === 'close-files') {
      ui.openFilesProjectId = null;
      render();
      return;
    }

    if (role === 'open-file') {
      const filePath = roleEl.dataset.path;
      const isDir = roleEl.dataset.isDir === '1';
      if (isDir) {
        await dispatch('openLocal', { folderPath: filePath, target: 'finder' });
      } else if (bridge.openFile) {
        const ok = await bridge.openFile(filePath);
        if (!ok) await dispatch('openLocal', { folderPath: filePath, target: 'finder' });
      }
      return;
    }

    if (role === 'pin-thread') {
      e.stopPropagation();
      const convId = roleEl.dataset.convId;
      const pinned = roleEl.dataset.pinned === '1';
      await dispatch('updateThread', { conversationId: convId, pinned: !pinned });
      return;
    }

    if (role === 'thread-menu') {
      e.stopPropagation();
      const convId = roleEl.dataset.convId;
      const t = findThreadById(convId);
      if (!t) return;

      openContextMenu(e.clientX, e.clientY, [
        {
          label: t.pinned ? '取消置顶对话' : '📌 置顶对话',
          onClick: () => dispatch('updateThread', { conversationId: convId, pinned: !t.pinned }),
        },
        {
          label: '✎ 重命名对话...',
          onClick: () => {
            ui.modal = { type: 'rename-thread', convId, title: t.title };
            render();
          },
        },
        {
          label: t.starred ? '取消星标' : '⭐ 标为星标',
          onClick: () => dispatch('updateThread', { conversationId: convId, starred: !t.starred }),
        },
        {
          label: '💬 后台追加发送指令...',
          onClick: () => {
            ui.modal = { type: 'send-msg', convId, title: t.title };
            render();
          },
        },
        {
          label: '📁 移动到其他项目...',
          onClick: () => {
            ui.modal = { type: 'move-thread', convId, currentProjectId: t.virtualProjectId || '' };
            render();
          },
        },
        {
          label: '📋 复制对话链接',
          onClick: async () => {
            const link = `conversation://${convId}`;
            try {
              await navigator.clipboard.writeText(link);
              showToast('已复制对话链接');
            } catch {
              showToast(link);
            }
          },
        },
        { sep: true },
        {
          label: t.archived ? '↩️ 取消归档' : '🗄️ 归档对话',
          onClick: () => dispatch('updateThread', { conversationId: convId, archived: !t.archived }),
        },
        {
          label: '🗑️ 删除对话',
          danger: true,
          onClick: () => dispatch('deleteThread', { conversationId: convId }),
        },
      ]);
      return;
    }

    if (role === 'thread') {
      const convId = roleEl.dataset.convId;
      if (!convId) return;
      if (bridge.hasNativeJump) {
        bridge.openConversation(convId);
        if (ui.data) {
          ui.data.activeConversationId = convId;
          for (const p of ui.data.projects || []) {
            for (const t of p.threads || []) t.isActive = t.id === convId;
          }
          for (const ep of ui.data.externalProjects || []) {
            for (const t of ep.threads || []) t.isActive = t.id === convId;
          }
          for (const t of ui.data.unassignedThreads || []) t.isActive = t.id === convId;
          render();
        }
      } else {
        try {
          await navigator.clipboard.writeText(`conversation://${convId}`);
        } catch {}
        showToast('请在左侧导航栏「Codex 项目栏」视图中点击以毫秒级直接切换对话');
      }
      return;
    }

    if (role === 'unarchive-thread') {
      await dispatch('updateThread', { conversationId: roleEl.dataset.convId, archived: false });
      showToast('已恢复对话');
      return;
    }

    if (role === 'delete-thread') {
      await dispatch('deleteThread', { conversationId: roleEl.dataset.convId });
      showToast('已删除对话');
      return;
    }

    if (role === 'open-root-finder') {
      await dispatch('openLocal', { target: 'finder' });
      return;
    }

    if (role === 'edit-root') {
      ui.modal = { type: 'edit-root' };
      render();
      return;
    }

    if (role === 'new-automation-chat') {
      const firstProj = ui.data?.projects?.[0];
      ui.modal = {
        type: 'compose-thread',
        projectId: firstProj?.id || '',
        projectName: firstProj?.name || '',
        defaultTitle: '创建定时自动化任务',
        defaultPrompt: '请使用 /automation 技能帮我为当前项目设计并创建一个定时后台自动化任务。',
      };
      render();
      return;
    }

    if (role === 'use-skill') {
      const sk = roleEl.dataset.skill;
      const firstProj = ui.data?.projects?.[0];
      ui.tab = 'projects';
      ui.modal = {
        type: 'compose-thread',
        projectId: firstProj?.id || '',
        projectName: firstProj?.name || '',
        defaultTitle: `使用 ${sk}`,
        defaultPrompt: `请加载并使用技能 ${sk} 帮我处理以下任务：`,
      };
      render();
    }
  });

  rootEl.addEventListener('submit', async (e) => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const kind = form.dataset.form;
    const fd = new FormData(form);

    if (kind === 'create-project') {
      const name = String(fd.get('name') || '').trim();
      const description = String(fd.get('description') || '').trim();
      const instructions = String(fd.get('instructions') || '').trim();
      const createReadme = fd.get('createReadme') === 'on';
      const initGit = fd.get('initGit') === 'on';
      const startChatNow = fd.get('startChatNow') === 'on';
      const res = await dispatch('createProject', {
        name,
        icon: ui.selectedIcon,
        description,
        instructions,
        createReadme,
        initGit,
      });
      if (res) {
        ui.modal = null;
        showToast(`已创建「${name}」并同步真实文件夹`);
        if (startChatNow && res.createdProject?.id) {
          await quickStartThread(res.createdProject.id, name);
        } else {
          render();
        }
      }
      return;
    }

    if (kind === 'edit-project') {
      const id = form.dataset.projectId;
      const res = await dispatch('updateProject', {
        id,
        name: String(fd.get('name') || '').trim(),
        icon: ui.selectedIcon,
        description: String(fd.get('description') || '').trim(),
        instructions: String(fd.get('instructions') || '').trim(),
        syncFolderRename: true,
      });
      if (res) {
        ui.modal = null;
        showToast('项目设置已更新');
      }
      return;
    }

    if (kind === 'compose-thread') {
      const projectId = String(fd.get('projectId') || '').trim();
      const model = String(fd.get('model') || 'flash').trim();
      const title = String(fd.get('title') || '').trim();
      const prompt = String(fd.get('prompt') || '').trim();
      const jumpAfter = fd.get('jumpAfter') === 'on';

      const res = await dispatch('createThread', {
        projectId,
        model,
        title,
        prompt,
      });
      if (res?.createdConversationId) {
        ui.modal = null;
        if (jumpAfter && bridge.hasNativeJump) {
          bridge.openConversation(res.createdConversationId);
          showToast('已开启并切入新对话');
        } else {
          showToast(prompt ? '已在后台启动并行对话' : '新对话已创建');
        }
        render();
      }
      return;
    }

    if (kind === 'rename-thread') {
      const convId = form.dataset.convId;
      const title = String(fd.get('title') || '').trim();
      const res = await dispatch('updateThread', { conversationId: convId, title });
      if (res) {
        ui.modal = null;
        showToast('对话已重命名');
      }
      return;
    }

    if (kind === 'move-thread') {
      const convId = form.dataset.convId;
      const targetProjectId = String(fd.get('targetProjectId') || '').trim();
      const res = await dispatch('moveThreadToProject', { conversationId: convId, targetProjectId });
      if (res) {
        ui.modal = null;
        showToast('已移动对话');
      }
      return;
    }

    if (kind === 'send-msg') {
      const convId = form.dataset.convId;
      const message = String(fd.get('message') || '').trim();
      const res = await dispatch('sendMessageToThread', { conversationId: convId, message });
      if (res) {
        ui.modal = null;
        showToast('已发送到后台线程');
      }
      return;
    }

    if (kind === 'edit-root') {
      const rootDir = String(fd.get('rootDir') || '').trim();
      const res = await dispatch('setRootDir', { rootDir });
      if (res) {
        ui.modal = null;
        showToast('同步根目录已更新');
      }
    }
  });

  return {
    setData(data) {
      ui.data = data;
      render();
    },
    async refreshSilent() {
      if (isInteracting() || ui.busy) return;
      await dispatch('getState', {}, { silent: true });
    },
    render,
  };
}
