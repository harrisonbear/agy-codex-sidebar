# Codex 项目栏 (`agy-codex-sidebar` / `project-sync` v2.0)

专为 **Google Antigravity 2.0 Desktop**（macOS / Linux）打造的 **OpenAI Codex 桌面端侧边栏完整复刻插件**。  
支持在侧边栏中创建虚拟项目并**自动在本地 `~/Documents/antigravity` 下同步创建真实文件夹**，同时支持直接在任意项目下开启新对话、`<5ms` 毫秒级切换主窗口会话、后台并行线程监控、置顶、归档、自动化与技能管理。

---

## 核心特性 (Features)

1. **虚拟项目 ↔ 本地真实文件夹双向自动同步**
   - 在侧边栏新建虚拟项目，自动在本地同步根目录（默认 `~/Documents/antigravity`，可在底栏随时更改）下创建同名真实文件夹。
   - 支持可选自动生成 `README.md`、一键 `git init` 初始化仓库、以及配置 **项目专属提示词（Project Instructions）**（落盘至 `.agents/rules/project-instructions.md` 并通过生命周期钩子自动注入上下文）。
   - 自动扫描同步根目录下已有文件夹，若外部删除了目录支持一键补建；从侧边栏移除项目时**默认保留本地真实文件夹**，防止误删数据。

2. **像 Codex 一样直接在项目下开启与切换并行对话 (Threads)**
   - **一键开聊**：点击项目行右侧 `+`（或在新建项目时勾选「创建后立即开启新对话」），直接通过官方 `ConversationService` 在该项目下创建真实会话，并通过原生 `window.sidecar.ui.toggleConversation` **毫秒级（`<5ms`）切入主聊天窗口**。
   - **并行线程发起器（Parallel Threads）**：支持指定模型（`Flash` / `Pro` / `Flash Lite`）、自定义标题与首条指令，在后台同时并行运行多条任务线程，思考中的线程实时显示绿色脉冲状态点。
   - **自动绑定工作目录**：内置 `SessionStart` / `PreInvocation` 钩子（`hooks.json`），即使新建目录尚未手动添加到原生工作区列表，在该项目下发起的新对话也会自动获知对应的真实本地文件夹路径。

3. **完整对齐 Codex 侧边栏交互体验**
   - **项目级操作**：置顶项目（`📌`）、上下调整顺序、折叠/展开、重命名项目（同步重命名本地真实文件夹）、目录内文件直览（点击文件直接在右侧辅助面板预览）、一键在 **访达 (Finder)** 或 **终端 (Terminal)** 中打开、一键归档项目下已完成对话。
   - **对话级操作**：置顶对话（固定在项目顶部并常驻图钉图标）、重命名、星标（`⭐`）、**不切窗口直接向后台线程追加发送指令**、跨项目移动对话、归档与恢复、复制 `conversation://` 链接、删除对话。

4. **五大顶部功能页签**
   - **`项目`**：主项目树、其他外部工作区项目、独立对话 + 全局实时搜索框；
   - **`运行中`**：集中监控所有正在后台并行执行的 Agent 线程；
   - **`归档`**：查看所有已归档对话，支持一键恢复或彻底删除；
   - **`自动化`**：扫描展示本机定时自动化任务（Automations），支持一键发起 `/automation` 向导；
   - **`技能`**：浏览与搜索已安装的 Skills，一键在指定项目下发起使用该技能的新对话。

5. **Agent 双向联动（MCP Tools + Skill）**
   - 内置 `codex-projects` 技能与 MCP 工具（`create_virtual_project`、`start_project_conversation`、`list_virtual_projects`），你也可以直接在聊天框对 Agent 说：*“帮我新建一个叫「留学」的项目并开启新对话”*。

---

## 快速安装 (Quick Install)

仓库已附带预构建产物（零运行时 npm 依赖，仅需本机装有 Node.js v20+）：

### 方式一：使用安装脚本（推荐）

```bash
git clone https://github.com/harrisonbear/agy-codex-sidebar.git
cd agy-codex-sidebar
chmod +x ./install.sh && ./install.sh
```

> 开发调试可使用 `./install.sh --link` 软链模式；卸载运行 `./install.sh --uninstall`。

### 方式二：直接克隆到 Antigravity 插件目录

```bash
git clone https://github.com/harrisonbear/agy-codex-sidebar.git ~/.gemini/config/plugins/project-sync
chmod +x ~/.gemini/config/plugins/project-sync/scripts/run-node.sh ~/.gemini/config/plugins/project-sync/scripts/sync-ls-bridge.mjs
```

安装完成后（无需重启客户端）：
1. 在 Antigravity 2.0 Desktop 的 **Customizations > Installed > Codex 项目栏 (`project-sync`)** 中确认插件及 Sidecar 已开启；
2. 在 **左侧导航栏** 或 **右上角辅助面板 `+` 菜单** 中点击 **「Codex 项目栏」** 即可使用。

---

## 从源码构建 (Build from Source)

```bash
npm install
npm run build
```

构建脚本 `build.mjs` 使用 `esbuild` 将：
- 原生 UI Sidecar 打包至 `sidecars/codex_sidebar/`（外部化官方 `sidecar_sdk`）；
- MCP Server 与内联 MCP App 单文件 HTML 打包至 `dist/server.mjs` 与 `dist/app.html`。

---

## 目录结构 (Directory Structure)

```text
.
├── plugin.json                      # Antigravity 插件清单
├── mcp_config.json                  # MCP Server 配置
├── hooks.json                       # SessionStart / PreInvocation 会话桥接钩子
├── install.sh                       # 一键安装 / 软链 / 卸载脚本
├── build.mjs                        # esbuild 打包脚本
├── assets/logo.svg                  # 插件图标
├── scripts/
│   ├── run-node.sh                  # 跨平台 Node PATH 启动器（兼容 Intel/Apple Silicon/NVM/Volta）
│   └── sync-ls-bridge.mjs           # Language Server 凭证同步与虚拟项目目录上下文注入
├── sidecars/codex_sidebar/          # 预构建原生 UI Sidecar (SIDEBAR + AUX_PANE)
├── dist/                            # 预构建 MCP Server 与内联视图
├── skills/codex-projects/SKILL.md   # Agent 联动技能说明
└── src/                             # 源码 (CodexEngine + 统一前端 UI + 双端入口)
```

---

## License

[MIT](./LICENSE)
