(()=>{var v={search:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',folderClosed:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>',folderOpen:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/></svg>',newChat:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',newFolder:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',plus:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',pin:'<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',pinFilled:'<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',dots:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>',chevDown:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',chevRight:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',refresh:'<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>'},I=["","\u{1F393}","\u{1F4CA}","\u{1F4BB}","\u{1F4DA}","\u{1F52C}","\u{1F680}","\u{1F3A8}","\u{1F4DD}","\u{1F310}"];function c(u){return String(u??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function P(u,f){let e={data:null,tab:"projects",query:"",projectsSectionCollapsed:!1,busy:!1,toast:null,modal:null,menu:null,openFilesProjectId:null,selectedIcon:""},x=null;function p(t,r=!1){e.toast={msg:t,isError:r},l(),clearTimeout(x),x=setTimeout(()=>{e.toast=null,l()},2600)}async function d(t,r={},{silent:i=!1}={}){i||(e.busy=!0,l());try{let n=await f.call(t,r);return n?.error||n?.isError?(p(n.error||"\u64CD\u4F5C\u5931\u8D25",!0),null):(n?.state&&Array.isArray(n.state.projects)?e.data=n.state:Array.isArray(n?.projects)&&(e.data=n),n)}catch(n){return i||p(n?.message||"\u8BF7\u6C42\u5931\u8D25",!0),null}finally{i||(e.busy=!1),l()}}function g(){return!!(e.modal||e.menu||document.activeElement?.tagName==="INPUT"||document.activeElement?.tagName==="TEXTAREA")}async function w(t,r=""){let n=(await d("createThread",{projectId:t,model:"flash"}))?.createdConversationId;n&&(f.hasNativeJump?(f.openConversation(n),p(r?`\u5DF2\u5728\u300C${r}\u300D\u5F00\u542F\u65B0\u5BF9\u8BDD`:"\u5DF2\u5F00\u542F\u65B0\u5BF9\u8BDD")):p("\u5DF2\u521B\u5EFA\u65B0\u5BF9\u8BDD\uFF08\u6253\u5F00\u5DE6\u4FA7/\u53F3\u4FA7 Sidecar \u89C6\u56FE\u53EF\u4E00\u952E\u76F4\u8DF3\uFF09"))}function k(t,r,i){let n=Math.min(t,Math.max(8,window.innerWidth-205)),a=Math.min(r,Math.max(8,window.innerHeight-(i.length*31+24)));e.menu={x:n,y:a,items:i},l()}function j(t){return`
      <div class="cx-thread-row ${t.isActive?"active":""}" data-role="thread" data-conv-id="${c(t.id)}" title="${c(t.preview||t.title)}">
        <div class="cx-thread-title">
          ${t.isRunning?'<span class="cx-live-dot" title="Agent \u6B63\u5728\u8FD0\u884C\u4E2D"></span>':""}
          ${t.starred?'<span title="\u661F\u6807">\u2B50</span>':""}
          <span>${c(t.title)}</span>
        </div>
        ${t.pinned&&!t.isActive?`<span class="cx-pin-always" data-role="pin-thread" data-conv-id="${c(t.id)}" data-pinned="1" title="\u5DF2\u7F6E\u9876\uFF08\u70B9\u51FB\u53D6\u6D88\uFF09">${v.pinFilled}</span>`:""}
        <div class="cx-row-actions">
          <button class="cx-icon-btn ghost" data-role="pin-thread" data-conv-id="${c(t.id)}" data-pinned="${t.pinned?"1":"0"}" title="${t.pinned?"\u53D6\u6D88\u7F6E\u9876":"\u7F6E\u9876\u5BF9\u8BDD"}">
            ${t.pinned?v.pinFilled:v.pin}
          </button>
          <button class="cx-icon-btn ghost" data-role="thread-menu" data-conv-id="${c(t.id)}" title="\u66F4\u591A\u64CD\u4F5C">
            ${v.dots}
          </button>
        </div>
      </div>
    `}function C(t,r=!1){let i=e.query.trim().toLowerCase(),n=!i||t.name.toLowerCase().includes(i)||(t.description||"").toLowerCase().includes(i),a=i&&!n?(t.threads||[]).filter(h=>h.title.toLowerCase().includes(i)||(h.preview||"").toLowerCase().includes(i)):t.threads||[];if(i&&!n&&a.length===0)return"";let s=i?!1:!!t.collapsed,o=t.icon?`<span>${c(t.icon)}</span>`:s?v.folderClosed:v.folderOpen,m=e.openFilesProjectId===t.id;return`
      <div class="cx-project-group" data-project-id="${c(t.id)}">
        <div class="cx-project-row" data-role="toggle-project" data-project-id="${c(t.id)}" data-external="${r?"1":"0"}">
          <span class="cx-folder-icon">${o}</span>
          <div class="cx-project-title">
            <span>${c(t.name)}</span>
            ${t.pinned?`<span class="cx-pin-always" title="\u7F6E\u9876\u9879\u76EE">${v.pinFilled}</span>`:""}
            ${t.runningCount>0?'<span class="cx-live-dot" title="\u6709\u5E76\u884C\u5BF9\u8BDD\u6B63\u5728\u8FD0\u884C"></span>':""}
            ${t.existsOnDisk?"":'<span class="cx-warn-pill">\u76EE\u5F55\u7F3A\u5931</span>'}
          </div>
          <div class="cx-row-actions">
            <button class="cx-icon-btn ghost" data-role="quick-new-thread" data-project-id="${c(t.id)}" data-project-name="${c(t.name)}" title="\u5728\u6B64\u9879\u76EE\u4E0B\u76F4\u63A5\u65B0\u5EFA\u5BF9\u8BDD">
              ${v.plus}
            </button>
            <button class="cx-icon-btn ghost" data-role="project-menu" data-project-id="${c(t.id)}" data-external="${r?"1":"0"}" title="\u9879\u76EE\u64CD\u4F5C\u83DC\u5355">
              ${v.dots}
            </button>
          </div>
        </div>

        ${m&&Array.isArray(t.files)?`
              <div class="cx-files-box">
                <div class="cx-card-title" style="font-size:11.5px;padding:2px 4px;">
                  <span>\u771F\u5B9E\u76EE\u5F55\u6587\u4EF6 (${t.files.length})</span>
                  <button class="cx-inline-link" data-role="close-files">\u6536\u8D77</button>
                </div>
                ${t.files.length===0?'<div class="cx-sub" style="padding:2px 6px;">\u7A7A\u6587\u4EF6\u5939</div>':t.files.map(h=>`
                            <div class="cx-file-item" data-role="open-file" data-path="${c(h.path)}" data-is-dir="${h.isDir?"1":"0"}">
                              <span>${h.isDir?"\u{1F4C1}":"\u{1F4C4}"}</span>
                              <span>${c(h.name)}</span>
                            </div>
                          `).join("")}
              </div>
            `:""}

        ${s?"":`
              <div class="cx-thread-list">
                ${a.length>0?a.map(j).join(""):`
                      <div class="cx-thread-empty">
                        <span>\u6682\u65E0\u5BF9\u8BDD</span>
                        <button class="cx-inline-link" data-role="quick-new-thread" data-project-id="${c(t.id)}" data-project-name="${c(t.name)}">+ \u5F00\u59CB\u5BF9\u8BDD</button>
                      </div>
                    `}
              </div>
            `}
      </div>
    `}function A(){let t=e.modal;if(!t)return"";if(t.type==="create-project")return`
        <form class="cx-card" data-form="create-project">
          <div class="cx-card-title">
            <span>\u65B0\u5EFA\u9879\u76EE\uFF08\u540C\u6B65\u521B\u5EFA\u771F\u5B9E\u6587\u4EF6\u5939\uFF09</span>
          </div>
          <div class="cx-emoji-row">
            ${I.map(r=>`
                <button type="button" class="cx-emoji-opt ${e.selectedIcon===r?"selected":""}" data-role="pick-icon" data-icon="${c(r)}" title="${r||"\u9ED8\u8BA4\u6587\u4EF6\u5939\u56FE\u6807"}">
                  ${r?c(r):v.folderClosed}
                </button>
              `).join("")}
          </div>
          <input class="cx-input" name="name" placeholder="\u9879\u76EE\u540D\u79F0\uFF0C\u4F8B\u5982\uFF1A\u4E9A\u592A\u6570\u6A21\u3001\u7559\u5B66\u3001\u591A\u5566\u9879\u76EE" required autofocus />
          <input class="cx-input" name="description" placeholder="\u53EF\u9009\uFF1A\u9879\u76EE\u5907\u6CE8\u8BF4\u660E" />
          <textarea class="cx-textarea" name="instructions" placeholder="\u53EF\u9009\uFF1A\u9879\u76EE\u4E13\u5C5E\u6307\u4EE4\uFF08Codex Project Instructions\uFF0C\u5728\u6B64\u9879\u76EE\u65B0\u5EFA\u5BF9\u8BDD\u65F6\u81EA\u52A8\u751F\u6548\uFF09"></textarea>
          <label class="cx-check-row">
            <input type="checkbox" name="createReadme" checked />
            <span>\u81EA\u52A8\u751F\u6210 README.md</span>
          </label>
          <label class="cx-check-row">
            <input type="checkbox" name="initGit" />
            <span>\u521D\u59CB\u5316 Git \u4ED3\u5E93 (git init)</span>
          </label>
          <label class="cx-check-row">
            <input type="checkbox" name="startChatNow" checked />
            <span>\u521B\u5EFA\u540E\u7ACB\u5373\u5728\u8BE5\u9879\u76EE\u4E0B\u5F00\u542F\u65B0\u5BF9\u8BDD</span>
          </label>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary" ${e.busy?"disabled":""}>\u521B\u5EFA\u9879\u76EE</button>
          </div>
        </form>
      `;if(t.type==="edit-project"){let r=t.project;return`
        <form class="cx-card" data-form="edit-project" data-project-id="${c(r.id)}">
          <div class="cx-card-title"><span>\u9879\u76EE\u8BBE\u7F6E \xB7 ${c(r.name)}</span></div>
          <div class="cx-emoji-row">
            ${I.map(i=>`
                <button type="button" class="cx-emoji-opt ${e.selectedIcon===i?"selected":""}" data-role="pick-icon" data-icon="${c(i)}">
                  ${i?c(i):v.folderClosed}
                </button>
              `).join("")}
          </div>
          <input class="cx-input" name="name" value="${c(r.name)}" placeholder="\u9879\u76EE\u540D\u79F0\uFF08\u540C\u6B65\u91CD\u547D\u540D\u771F\u5B9E\u6587\u4EF6\u5939\uFF09" required />
          <input class="cx-input" name="description" value="${c(r.description||"")}" placeholder="\u9879\u76EE\u5907\u6CE8" />
          <textarea class="cx-textarea" name="instructions" placeholder="\u9879\u76EE\u4E13\u5C5E\u63D0\u793A\u8BCD / \u89C4\u5219">${c(r.instructions||"")}</textarea>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary">\u4FDD\u5B58\u66F4\u6539</button>
          </div>
        </form>
      `}if(t.type==="compose-thread"){let r=e.data?.projects||[];return`
        <form class="cx-card" data-form="compose-thread">
          <div class="cx-card-title">
            <span>\u53D1\u8D77\u5E76\u884C\u5BF9\u8BDD ${t.projectName?`\xB7 ${c(t.projectName)}`:""}</span>
          </div>
          <select class="cx-select" name="projectId">
            <option value="" ${t.projectId?"":"selected"}>\u4E0D\u7ED1\u5B9A\u9879\u76EE\uFF08\u72EC\u7ACB\u5BF9\u8BDD\uFF09</option>
            ${r.map(i=>`<option value="${c(i.id)}" ${t.projectId===i.id?"selected":""}>\u{1F4C1} ${c(i.name)}</option>`).join("")}
          </select>
          <select class="cx-select" name="model">
            <option value="flash">\u6A21\u578B\uFF1AFlash\uFF08\u5FEB\u901F\u54CD\u5E94\uFF09</option>
            <option value="pro">\u6A21\u578B\uFF1APro\uFF08\u6DF1\u5EA6\u63A8\u7406\uFF09</option>
            <option value="flash_lite">\u6A21\u578B\uFF1AFlash Lite\uFF08\u8F7B\u91CF\u6781\u901F\uFF09</option>
          </select>
          <input class="cx-input" name="title" value="${c(t.defaultTitle||"")}" placeholder="\u53EF\u9009\uFF1A\u81EA\u5B9A\u4E49\u5BF9\u8BDD\u6807\u9898" />
          <textarea class="cx-textarea" name="prompt" placeholder="\u53EF\u9009\uFF1A\u8F93\u5165\u9996\u6761\u4EFB\u52A1\u6307\u4EE4\uFF08\u7559\u7A7A\u5219\u76F4\u63A5\u521B\u5EFA\u7A7A\u767D\u5BF9\u8BDD\u5E76\u5207\u5165\u4E3B\u754C\u9762\uFF09">${c(t.defaultPrompt||"")}</textarea>
          <label class="cx-check-row">
            <input type="checkbox" name="jumpAfter" checked />
            <span>\u521B\u5EFA\u540E\u7ACB\u5373\u5207\u5165\u8BE5\u5BF9\u8BDD\u7A97\u53E3\uFF08\u53D6\u6D88\u52FE\u9009\u5219\u5728\u540E\u53F0\u5E76\u884C\u6267\u884C\uFF09</span>
          </label>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary" ${e.busy?"disabled":""}>\u5F00\u59CB\u5BF9\u8BDD</button>
          </div>
        </form>
      `}if(t.type==="rename-thread")return`
        <form class="cx-card" data-form="rename-thread" data-conv-id="${c(t.convId)}">
          <div class="cx-card-title"><span>\u91CD\u547D\u540D\u5BF9\u8BDD</span></div>
          <input class="cx-input" name="title" value="${c(t.title)}" required autofocus />
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary">\u4FDD\u5B58</button>
          </div>
        </form>
      `;if(t.type==="move-thread"){let r=e.data?.projects||[];return`
        <form class="cx-card" data-form="move-thread" data-conv-id="${c(t.convId)}">
          <div class="cx-card-title"><span>\u79FB\u52A8\u5BF9\u8BDD\u5230\u9879\u76EE</span></div>
          <select class="cx-select" name="targetProjectId">
            <option value="">\u79FB\u51FA\u9879\u76EE\uFF08\u653E\u5165\u672A\u5F52\u7C7B\u5BF9\u8BDD\uFF09</option>
            ${r.map(i=>`<option value="${c(i.id)}" ${t.currentProjectId===i.id?"selected":""}>\u{1F4C1} ${c(i.name)}</option>`).join("")}
          </select>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary">\u786E\u8BA4\u79FB\u52A8</button>
          </div>
        </form>
      `}return t.type==="send-msg"?`
        <form class="cx-card" data-form="send-msg" data-conv-id="${c(t.convId)}">
          <div class="cx-card-title"><span>\u540E\u53F0\u8FFD\u52A0\u6D88\u606F \xB7 ${c(t.title)}</span></div>
          <textarea class="cx-textarea" name="message" placeholder="\u8F93\u5165\u53D1\u5F80\u8BE5\u7EBF\u7A0B\u7684\u6307\u4EE4..." required autofocus></textarea>
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary">\u53D1\u9001</button>
          </div>
        </form>
      `:t.type==="edit-root"?`
        <form class="cx-card" data-form="edit-root">
          <div class="cx-card-title"><span>\u66F4\u6539\u672C\u5730\u771F\u5B9E\u6587\u4EF6\u5939\u540C\u6B65\u6839\u76EE\u5F55</span></div>
          <input class="cx-input" name="rootDir" value="${c(e.data?.rootDir||"")}" required />
          <div class="cx-btn-row">
            <button type="button" class="cx-btn" data-role="close-modal">\u53D6\u6D88</button>
            <button type="submit" class="cx-btn primary">\u4FDD\u5B58\u5E76\u540C\u6B65</button>
          </div>
        </form>
      `:""}function L(){let t=e.data;if(!t)return'<div class="cx-sub" style="text-align:center;padding:30px 10px;">\u6B63\u5728\u52A0\u8F7D\u9879\u76EE\u4E0E\u5BF9\u8BDD\u5217\u8868...</div>';let r=e.query.trim().toLowerCase();if(e.tab==="running"){let s=t.runningThreads||[];return s.length===0?'<div class="cx-sub" style="text-align:center;padding:28px 10px;">\u5F53\u524D\u6CA1\u6709\u6B63\u5728\u540E\u53F0\u8FD0\u884C\u7684\u5E76\u884C\u5BF9\u8BDD</div>':`<div class="cx-projects">${s.map(j).join("")}</div>`}if(e.tab==="archived"){let s=(t.archivedThreads||[]).filter(o=>!r||o.title.toLowerCase().includes(r)||(o.virtualProjectName||"").toLowerCase().includes(r));return s.length===0?'<div class="cx-sub" style="text-align:center;padding:28px 10px;">\u5F52\u6863\u7BB1\u4E3A\u7A7A</div>':`
        <div class="cx-projects">
          ${s.map(o=>`
                <div class="cx-list-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span style="font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:pointer;" data-role="thread" data-conv-id="${c(o.id)}">${c(o.title)}</span>
                    <div style="display:flex;gap:4px;flex-shrink:0;">
                      <button class="cx-btn" style="padding:2px 7px;font-size:11px;" data-role="unarchive-thread" data-conv-id="${c(o.id)}">\u6062\u590D</button>
                      <button class="cx-btn danger" style="padding:2px 7px;font-size:11px;" data-role="delete-thread" data-conv-id="${c(o.id)}">\u5220\u9664</button>
                    </div>
                  </div>
                  ${o.virtualProjectName?`<div class="cx-sub">\u6240\u5C5E\u9879\u76EE\uFF1A${c(o.virtualProjectName)}</div>`:""}
                </div>
              `).join("")}
        </div>
      `}if(e.tab==="automations"){let s=t.automations||[];return`
        <div class="cx-projects" style="gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px;">
            <span class="cx-sub">\u5B9A\u65F6\u540E\u53F0\u81EA\u52A8\u5316\u4EFB\u52A1 (${s.length})</span>
            <button class="cx-btn primary" style="padding:3px 9px;font-size:11.5px;" data-role="new-automation-chat">+ \u65B0\u5EFA\u81EA\u52A8\u5316</button>
          </div>
          ${s.length===0?'<div class="cx-sub" style="text-align:center;padding:22px 10px;">\u6682\u65E0\u5B9A\u65F6\u81EA\u52A8\u5316\u4EFB\u52A1\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u53EF\u901A\u8FC7 /automation \u5411\u5BFC\u521B\u5EFA</div>':s.map(o=>`
                      <div class="cx-list-card">
                        <div style="font-weight:600;font-size:13px;">\u23F1\uFE0F ${c(o.name)}</div>
                        ${o.cron?`<div class="cx-sub">\u8BA1\u5212\uFF1A<code>${c(o.cron)}</code></div>`:""}
                        ${o.description?`<div class="cx-sub">${c(o.description)}</div>`:""}
                      </div>
                    `).join("")}
        </div>
      `}if(e.tab==="skills"){let s=(t.skills||[]).filter(o=>!r||o.name.toLowerCase().includes(r)||o.description.toLowerCase().includes(r));return`
        <div class="cx-projects" style="gap:6px;">
          <div class="cx-sub" style="padding:0 4px;">\u5DF2\u5B89\u88C5\u6280\u80FD (${s.length}) \xB7 \u70B9\u51FB\u53EF\u5728\u9879\u76EE\u4E0B\u53D1\u8D77\u6280\u80FD\u5BF9\u8BDD</div>
          ${s.map(o=>`
                <div class="cx-list-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span style="font-weight:600;font-size:12.5px;">\u{1F9E9} ${c(o.name)}</span>
                    <button class="cx-btn" style="padding:2px 8px;font-size:11px;" data-role="use-skill" data-skill="${c(o.name)}">\u53D1\u8D77\u5BF9\u8BDD</button>
                  </div>
                  <div class="cx-sub">${c(o.description||o.source)}</div>
                </div>
              `).join("")}
        </div>
      `}let i=(t.projects||[]).map(s=>C(s,!1)).join(""),n=t.showExternalProjects?t.externalProjects||[]:[],a=(t.unassignedThreads||[]).filter(s=>!r||s.title.toLowerCase().includes(r)||(s.preview||"").toLowerCase().includes(r));return`
      <div>
        <div class="cx-sec-header">
          <button class="cx-sec-toggle" data-role="toggle-projects-sec">
            <span>\u9879\u76EE</span>
            <span>${e.projectsSectionCollapsed?v.chevRight:v.chevDown}</span>
          </button>
          <div class="cx-sec-actions">
            <button class="cx-icon-btn ghost" data-role="open-create-project" title="\u65B0\u5EFA\u865A\u62DF\u9879\u76EE\u5E76\u540C\u6B65\u771F\u5B9E\u6587\u4EF6\u5939">${v.plus}</button>
          </div>
        </div>
        ${e.projectsSectionCollapsed?"":`
              <div class="cx-projects">
                ${i||'<div class="cx-sub" style="padding:10px 8px;">\u6682\u65E0\u9879\u76EE\uFF0C\u70B9\u51FB\u53F3\u4E0A\u89D2\u65B0\u5EFA\u865A\u62DF\u9879\u76EE\u5E76\u540C\u6B65\u672C\u5730\u6587\u4EF6\u5939</div>'}
              </div>
            `}
      </div>

      ${n.length>0?`
            <div>
              <div class="cx-sec-header">
                <button class="cx-sec-toggle" data-role="toggle-ext-sec">
                  <span>\u5176\u4ED6\u5DE5\u4F5C\u533A\u9879\u76EE (${n.length})</span>
                  <span>${t.externalCollapsed?v.chevRight:v.chevDown}</span>
                </button>
              </div>
              ${t.externalCollapsed?"":`<div class="cx-projects">${n.map(s=>C(s,!0)).join("")}</div>`}
            </div>
          `:""}

      ${a.length>0?`
            <div>
              <div class="cx-sec-header">
                <button class="cx-sec-toggle" data-role="toggle-unassigned-sec">
                  <span>\u72EC\u7ACB\u5BF9\u8BDD (${a.length})</span>
                  <span>${t.unassignedCollapsed?v.chevRight:v.chevDown}</span>
                </button>
              </div>
              ${t.unassignedCollapsed?"":`<div class="cx-projects" style="gap:1px;">${a.map(j).join("")}</div>`}
            </div>
          `:""}
    `}function l(){let t=e.data,r=t?.runningThreads?.length||0,i=t?.archivedThreads?.length||0;u.innerHTML=`
      <div class="codex-shell">
        <div class="cx-top">
          <div class="cx-search-box">
            <span class="cx-search-icon">${v.search}</span>
            <input id="cx-search" class="cx-search-input" type="search" value="${c(e.query)}" placeholder="\u641C\u7D22\u9879\u76EE\u4E0E\u5BF9\u8BDD..." />
          </div>
          <button class="cx-icon-btn" data-role="open-create-project" title="\u65B0\u5EFA\u9879\u76EE\uFF08\u540C\u6B65\u521B\u5EFA\u771F\u5B9E\u6587\u4EF6\u5939\uFF09">
            ${v.newFolder}
          </button>
          <button class="cx-icon-btn" data-role="open-compose-thread" title="\u53D1\u8D77\u65B0\u5BF9\u8BDD / \u5E76\u884C\u7EBF\u7A0B">
            ${v.newChat}
          </button>
          <button class="cx-icon-btn" data-role="refresh" title="\u540C\u6B65\u672C\u5730\u6587\u4EF6\u5939\u4E0E\u4F1A\u8BDD\u72B6\u6001">
            ${v.refresh}
          </button>
        </div>

        <div class="cx-tabs">
          <button class="cx-tab ${e.tab==="projects"?"active":""}" data-role="tab" data-tab="projects">\u9879\u76EE</button>
          <button class="cx-tab ${e.tab==="running"?"active":""}" data-role="tab" data-tab="running">
            ${r>0?'<span class="cx-live-dot"></span>':""}
            <span>\u8FD0\u884C\u4E2D</span>
            ${r>0?`<span class="cx-count">${r}</span>`:""}
          </button>
          <button class="cx-tab ${e.tab==="archived"?"active":""}" data-role="tab" data-tab="archived">
            <span>\u5F52\u6863</span>
            ${i>0?`<span class="cx-count">${i}</span>`:""}
          </button>
          <button class="cx-tab ${e.tab==="automations"?"active":""}" data-role="tab" data-tab="automations">\u81EA\u52A8\u5316</button>
          <button class="cx-tab ${e.tab==="skills"?"active":""}" data-role="tab" data-tab="skills">\u6280\u80FD</button>
        </div>

        ${A()}

        <div class="cx-scroll">
          ${L()}
        </div>

        <div class="cx-footer">
          <span class="cx-footer-path" title="${c(t?.rootDir||"")}">\u{1F4C1} ${c(t?.rootDir||"\u52A0\u8F7D\u4E2D...")}</span>
          <button class="cx-inline-link" data-role="open-root-finder" title="\u5728\u8BBF\u8FBE\u4E2D\u6253\u5F00\u6839\u76EE\u5F55">\u8BBF\u8FBE</button>
          <span>\xB7</span>
          <button class="cx-inline-link" data-role="edit-root">\u6839\u76EE\u5F55</button>
        </div>

        ${e.menu?`
              <div class="cx-menu-backdrop" data-role="close-menu"></div>
              <div class="cx-menu" style="left:${e.menu.x}px;top:${e.menu.y}px;">
                ${e.menu.items.map((a,s)=>a.sep?'<div class="cx-menu-sep"></div>':`<button class="cx-menu-item ${a.danger?"danger":""}" data-menu-idx="${s}">${c(a.label)}</button>`).join("")}
              </div>
            `:""}

        ${e.toast?`<div class="cx-toast ${e.toast.isError?"error":""}">${c(e.toast.msg)}</div>`:""}
      </div>
    `;let n=u.querySelector("#cx-search");n&&n.addEventListener("input",a=>{e.query=a.target.value,l();let s=u.querySelector("#cx-search");s&&(s.focus(),s.setSelectionRange(s.value.length,s.value.length))})}function M(t){if(!e.data)return null;for(let r of e.data.projects||[]){let i=(r.threads||[]).find(n=>n.id===t);if(i)return i}for(let r of e.data.externalProjects||[]){let i=(r.threads||[]).find(n=>n.id===t);if(i)return i}return(e.data.unassignedThreads||[]).find(r=>r.id===t)||(e.data.archivedThreads||[]).find(r=>r.id===t)||null}return u.addEventListener("click",async t=>{let r=t.target.closest("[data-menu-idx]");if(r&&e.menu){let a=e.menu.items[Number(r.dataset.menuIdx)];e.menu=null,l(),a?.onClick&&await a.onClick();return}let i=t.target.closest("[data-role]");if(!i)return;let n=i.dataset.role;if(n==="close-menu"){e.menu=null,l();return}if(n==="close-modal"){e.modal=null,l();return}if(n==="tab"){e.tab=i.dataset.tab,l();return}if(n==="refresh"){await d("getState")&&p("\u5DF2\u540C\u6B65\u672C\u5730\u6587\u4EF6\u5939\u4E0E\u5BF9\u8BDD");return}if(n==="open-create-project"){e.selectedIcon="",e.modal={type:"create-project"},l();return}if(n==="open-compose-thread"){let a=e.data?.projects?.[0];e.modal={type:"compose-thread",projectId:a?.id||"",projectName:a?.name||""},l();return}if(n==="pick-icon"){e.selectedIcon=i.dataset.icon||"",u.querySelectorAll(".cx-emoji-opt").forEach(a=>{a.classList.toggle("selected",(a.dataset.icon||"")===e.selectedIcon)});return}if(n==="toggle-projects-sec"){e.projectsSectionCollapsed=!e.projectsSectionCollapsed,l();return}if(n==="toggle-ext-sec"){await d("setUiPrefs",{externalCollapsed:!e.data?.externalCollapsed});return}if(n==="toggle-unassigned-sec"){await d("setUiPrefs",{unassignedCollapsed:!e.data?.unassignedCollapsed});return}if(n==="quick-new-thread"){t.stopPropagation(),await w(i.dataset.projectId,i.dataset.projectName);return}if(n==="project-menu"){t.stopPropagation();let a=i.dataset.projectId,s=i.dataset.external==="1",o=s?(e.data?.externalProjects||[]).find(h=>h.id===a):(e.data?.projects||[]).find(h=>h.id===a);if(!o)return;let m=[{label:"\uFF0B \u76F4\u63A5\u5F00\u542F\u65B0\u5BF9\u8BDD",onClick:()=>w(o.id,o.name)},{label:"\u26A1 \u6307\u5B9A\u6A21\u578B / \u8F93\u5165\u9996\u53E5\u53D1\u8D77...",onClick:()=>{e.modal={type:"compose-thread",projectId:o.id,projectName:o.name},l()}},{sep:!0},{label:e.openFilesProjectId===o.id?"\u6536\u8D77\u76EE\u5F55\u6587\u4EF6\u6D4F\u89C8":"\u{1F4C4} \u6D4F\u89C8\u771F\u5B9E\u76EE\u5F55\u6587\u4EF6",onClick:()=>{e.openFilesProjectId=e.openFilesProjectId===o.id?null:o.id,l()}},{label:"\u{1F4C2} \u5728\u8BBF\u8FBE (Finder) \u4E2D\u6253\u5F00",onClick:()=>d("openLocal",{folderPath:o.folderPath,target:"finder"})},{label:"\u2328\uFE0F \u5728\u7EC8\u7AEF (Terminal) \u4E2D\u6253\u5F00",onClick:()=>d("openLocal",{folderPath:o.folderPath,target:"terminal"})},{label:"\u{1F4CB} \u590D\u5236\u672C\u5730\u771F\u5B9E\u8DEF\u5F84",onClick:async()=>{try{await navigator.clipboard.writeText(o.folderPath),p("\u5DF2\u590D\u5236\u8DEF\u5F84")}catch{p(o.folderPath)}}}];s||(o.existsOnDisk||m.push({label:"\u{1F527} \u4E00\u952E\u8865\u5EFA\u771F\u5B9E\u6587\u4EF6\u5939",onClick:()=>d("ensureFolder",{id:o.id})}),m.push({sep:!0},{label:o.pinned?"\u53D6\u6D88\u7F6E\u9876\u9879\u76EE":"\u{1F4CC} \u7F6E\u9876\u9879\u76EE",onClick:()=>d("updateProject",{id:o.id,pinned:!o.pinned})},{label:"\u2191 \u4E0A\u79FB\u9879\u76EE\u987A\u5E8F",onClick:()=>d("moveProjectOrder",{id:o.id,direction:"up"})},{label:"\u2193 \u4E0B\u79FB\u9879\u76EE\u987A\u5E8F",onClick:()=>d("moveProjectOrder",{id:o.id,direction:"down"})},{label:"\u270E \u9879\u76EE\u8BBE\u7F6E\u4E0E\u4E13\u5C5E\u6307\u4EE4...",onClick:()=>{e.selectedIcon=o.icon||"",e.modal={type:"edit-project",project:o},l()}},{label:"\u{1F5C4}\uFE0F \u5F52\u6863\u9879\u76EE\u4E0B\u5DF2\u5B8C\u6210\u5BF9\u8BDD",onClick:()=>d("archiveCompletedInProject",{projectId:o.id})},{sep:!0},{label:"\u4ECE\u4FA7\u8FB9\u680F\u79FB\u9664\uFF08\u4FDD\u7559\u771F\u5B9E\u6587\u4EF6\u5939\uFF09",danger:!0,onClick:()=>d("removeProject",{id:o.id})})),k(t.clientX,t.clientY,m);return}if(n==="toggle-project"){let a=i.dataset.projectId;if(i.dataset.external==="1"){let o=(e.data?.externalProjects||[]).find(m=>m.id===a);o&&(o.collapsed=!o.collapsed,l())}else{let o=(e.data?.projects||[]).find(m=>m.id===a);o&&await d("updateProject",{id:a,collapsed:!o.collapsed},{silent:!0})}return}if(n==="close-files"){e.openFilesProjectId=null,l();return}if(n==="open-file"){let a=i.dataset.path;i.dataset.isDir==="1"?await d("openLocal",{folderPath:a,target:"finder"}):f.openFile&&(await f.openFile(a)||await d("openLocal",{folderPath:a,target:"finder"}));return}if(n==="pin-thread"){t.stopPropagation();let a=i.dataset.convId,s=i.dataset.pinned==="1";await d("updateThread",{conversationId:a,pinned:!s});return}if(n==="thread-menu"){t.stopPropagation();let a=i.dataset.convId,s=M(a);if(!s)return;k(t.clientX,t.clientY,[{label:s.pinned?"\u53D6\u6D88\u7F6E\u9876\u5BF9\u8BDD":"\u{1F4CC} \u7F6E\u9876\u5BF9\u8BDD",onClick:()=>d("updateThread",{conversationId:a,pinned:!s.pinned})},{label:"\u270E \u91CD\u547D\u540D\u5BF9\u8BDD...",onClick:()=>{e.modal={type:"rename-thread",convId:a,title:s.title},l()}},{label:s.starred?"\u53D6\u6D88\u661F\u6807":"\u2B50 \u6807\u4E3A\u661F\u6807",onClick:()=>d("updateThread",{conversationId:a,starred:!s.starred})},{label:"\u{1F4AC} \u540E\u53F0\u8FFD\u52A0\u53D1\u9001\u6307\u4EE4...",onClick:()=>{e.modal={type:"send-msg",convId:a,title:s.title},l()}},{label:"\u{1F4C1} \u79FB\u52A8\u5230\u5176\u4ED6\u9879\u76EE...",onClick:()=>{e.modal={type:"move-thread",convId:a,currentProjectId:s.virtualProjectId||""},l()}},{label:"\u{1F4CB} \u590D\u5236\u5BF9\u8BDD\u94FE\u63A5",onClick:async()=>{let o=`conversation://${a}`;try{await navigator.clipboard.writeText(o),p("\u5DF2\u590D\u5236\u5BF9\u8BDD\u94FE\u63A5")}catch{p(o)}}},{sep:!0},{label:s.archived?"\u21A9\uFE0F \u53D6\u6D88\u5F52\u6863":"\u{1F5C4}\uFE0F \u5F52\u6863\u5BF9\u8BDD",onClick:()=>d("updateThread",{conversationId:a,archived:!s.archived})},{label:"\u{1F5D1}\uFE0F \u5220\u9664\u5BF9\u8BDD",danger:!0,onClick:()=>d("deleteThread",{conversationId:a})}]);return}if(n==="thread"){let a=i.dataset.convId;if(!a)return;if(f.hasNativeJump){if(f.openConversation(a),e.data){e.data.activeConversationId=a;for(let s of e.data.projects||[])for(let o of s.threads||[])o.isActive=o.id===a;for(let s of e.data.externalProjects||[])for(let o of s.threads||[])o.isActive=o.id===a;for(let s of e.data.unassignedThreads||[])s.isActive=s.id===a;l()}}else{try{await navigator.clipboard.writeText(`conversation://${a}`)}catch{}p("\u8BF7\u5728\u5DE6\u4FA7\u5BFC\u822A\u680F\u300CCodex \u9879\u76EE\u680F\u300D\u89C6\u56FE\u4E2D\u70B9\u51FB\u4EE5\u6BEB\u79D2\u7EA7\u76F4\u63A5\u5207\u6362\u5BF9\u8BDD")}return}if(n==="unarchive-thread"){await d("updateThread",{conversationId:i.dataset.convId,archived:!1}),p("\u5DF2\u6062\u590D\u5BF9\u8BDD");return}if(n==="delete-thread"){await d("deleteThread",{conversationId:i.dataset.convId}),p("\u5DF2\u5220\u9664\u5BF9\u8BDD");return}if(n==="open-root-finder"){await d("openLocal",{target:"finder"});return}if(n==="edit-root"){e.modal={type:"edit-root"},l();return}if(n==="new-automation-chat"){let a=e.data?.projects?.[0];e.modal={type:"compose-thread",projectId:a?.id||"",projectName:a?.name||"",defaultTitle:"\u521B\u5EFA\u5B9A\u65F6\u81EA\u52A8\u5316\u4EFB\u52A1",defaultPrompt:"\u8BF7\u4F7F\u7528 /automation \u6280\u80FD\u5E2E\u6211\u4E3A\u5F53\u524D\u9879\u76EE\u8BBE\u8BA1\u5E76\u521B\u5EFA\u4E00\u4E2A\u5B9A\u65F6\u540E\u53F0\u81EA\u52A8\u5316\u4EFB\u52A1\u3002"},l();return}if(n==="use-skill"){let a=i.dataset.skill,s=e.data?.projects?.[0];e.tab="projects",e.modal={type:"compose-thread",projectId:s?.id||"",projectName:s?.name||"",defaultTitle:`\u4F7F\u7528 ${a}`,defaultPrompt:`\u8BF7\u52A0\u8F7D\u5E76\u4F7F\u7528\u6280\u80FD ${a} \u5E2E\u6211\u5904\u7406\u4EE5\u4E0B\u4EFB\u52A1\uFF1A`},l()}}),u.addEventListener("submit",async t=>{let r=t.target.closest("form[data-form]");if(!r)return;t.preventDefault();let i=r.dataset.form,n=new FormData(r);if(i==="create-project"){let a=String(n.get("name")||"").trim(),s=String(n.get("description")||"").trim(),o=String(n.get("instructions")||"").trim(),m=n.get("createReadme")==="on",h=n.get("initGit")==="on",b=n.get("startChatNow")==="on",$=await d("createProject",{name:a,icon:e.selectedIcon,description:s,instructions:o,createReadme:m,initGit:h});$&&(e.modal=null,p(`\u5DF2\u521B\u5EFA\u300C${a}\u300D\u5E76\u540C\u6B65\u771F\u5B9E\u6587\u4EF6\u5939`),b&&$.createdProject?.id?await w($.createdProject.id,a):l());return}if(i==="edit-project"){let a=r.dataset.projectId;await d("updateProject",{id:a,name:String(n.get("name")||"").trim(),icon:e.selectedIcon,description:String(n.get("description")||"").trim(),instructions:String(n.get("instructions")||"").trim(),syncFolderRename:!0})&&(e.modal=null,p("\u9879\u76EE\u8BBE\u7F6E\u5DF2\u66F4\u65B0"));return}if(i==="compose-thread"){let a=String(n.get("projectId")||"").trim(),s=String(n.get("model")||"flash").trim(),o=String(n.get("title")||"").trim(),m=String(n.get("prompt")||"").trim(),h=n.get("jumpAfter")==="on",b=await d("createThread",{projectId:a,model:s,title:o,prompt:m});b?.createdConversationId&&(e.modal=null,h&&f.hasNativeJump?(f.openConversation(b.createdConversationId),p("\u5DF2\u5F00\u542F\u5E76\u5207\u5165\u65B0\u5BF9\u8BDD")):p(m?"\u5DF2\u5728\u540E\u53F0\u542F\u52A8\u5E76\u884C\u5BF9\u8BDD":"\u65B0\u5BF9\u8BDD\u5DF2\u521B\u5EFA"),l());return}if(i==="rename-thread"){let a=r.dataset.convId,s=String(n.get("title")||"").trim();await d("updateThread",{conversationId:a,title:s})&&(e.modal=null,p("\u5BF9\u8BDD\u5DF2\u91CD\u547D\u540D"));return}if(i==="move-thread"){let a=r.dataset.convId,s=String(n.get("targetProjectId")||"").trim();await d("moveThreadToProject",{conversationId:a,targetProjectId:s})&&(e.modal=null,p("\u5DF2\u79FB\u52A8\u5BF9\u8BDD"));return}if(i==="send-msg"){let a=r.dataset.convId,s=String(n.get("message")||"").trim();await d("sendMessageToThread",{conversationId:a,message:s})&&(e.modal=null,p("\u5DF2\u53D1\u9001\u5230\u540E\u53F0\u7EBF\u7A0B"));return}if(i==="edit-root"){let a=String(n.get("rootDir")||"").trim();await d("setRootDir",{rootDir:a})&&(e.modal=null,p("\u540C\u6B65\u6839\u76EE\u5F55\u5DF2\u66F4\u65B0"))}}),{setData(t){e.data=t,l()},async refreshSilent(){g()||e.busy||await d("getState",{},{silent:!0})},render:l}}var D=new URLSearchParams(window.location.search);function T(){return(window.sidecar?.conversationId||D.get("conversationId")||"").trim()}function F(){return window.sidecar?.fetch?window.sidecar.fetch.bind(window.sidecar):window.fetch.bind(window)}var S={get hasNativeJump(){return!!window.sidecar?.ui?.toggleConversation},openConversation(u){return u&&window.sidecar?.ui?.toggleConversation?(window.sidecar.ui.toggleConversation(u,{openSidePanel:!1}),!0):!1},async openFile(u){return window.sidecar?.ui?.toggleAuxPane?(window.sidecar.ui.toggleAuxPane({tabType:"fileView",uri:"file://"+encodeURI(u)}),!0):!1},async call(u,f={}){let e=F();if(u==="getState"){let d=encodeURIComponent(T()),g=await e(`/api/state?conversationId=${d}`,{method:"GET",headers:{"X-Sidecar-Background-Poll":"1"}});if(!g.ok)throw new Error(`HTTP ${g.status}`);return g.json()}let x=await e("/api/dispatch",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:u,payload:f,activeConversationId:T()})}),p=await x.json().catch(()=>({}));if(!x.ok||p?.error)throw new Error(p?.error||`HTTP ${x.status}`);return p}},N=document.getElementById("app"),y=P(N,S);window.addEventListener("message",u=>{if(u.data?.type==="theme-change"){let f=u.data.payload?.cssVariables||{};for(let[e,x]of Object.entries(f))document.documentElement.style.setProperty(e,x);u.data.payload?.theme&&(document.documentElement.dataset.theme=u.data.payload.theme)}});(async()=>{try{let u=await S.call("getState");y.setData(u)}catch{y.render()}setInterval(()=>{y.refreshSilent()},3500)})();})();
