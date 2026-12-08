import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
  ReadResourceRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';
import { CodexEngine } from './codex-engine.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = 'ui://project-sync/app.html';
const APP_MIME = 'text/html;profile=mcp-app';

function parseArgs(argv) {
  const opts = {
    dataDir: path.join(os.homedir(), '.gemini', 'antigravity', 'plugin_data', 'project-sync'),
    htmlPath: path.join(__dirname, 'app.html'),
    defaultRoot: path.join(os.homedir(), 'Documents', 'antigravity'),
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--data-dir=')) opts.dataDir = arg.slice('--data-dir='.length);
    else if (arg === '--data-dir' && argv[i + 1]) opts.dataDir = argv[++i];
    else if (arg.startsWith('--html=')) opts.htmlPath = arg.slice('--html='.length);
    else if (arg === '--html' && argv[i + 1]) opts.htmlPath = argv[++i];
    else if (arg.startsWith('--default-root=')) opts.defaultRoot = arg.slice('--default-root='.length);
    else if (arg === '--default-root' && argv[i + 1]) opts.defaultRoot = argv[++i];
  }
  return opts;
}

const config = parseArgs(process.argv.slice(2));
const engine = new CodexEngine({
  dataDir: config.dataDir,
  defaultRoot: config.defaultRoot,
});

const TOOLS = [
  {
    name: 'open_project_sync',
    title: 'Codex 项目栏',
    description:
      '打开仿 Codex 桌面端侧边栏：管理虚拟项目并自动同步本地真实文件夹，在项目下直接开启、切换、置顶、归档、重命名并行对话，以及管理自动化与技能。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    _meta: {
      ui: { resourceUri: APP_URI },
    },
  },
  {
    name: 'create_virtual_project',
    title: '创建 Codex 项目并同步真实文件夹',
    description:
      '在 Codex 项目栏中新建虚拟项目，并同步在本地 Antigravity 根目录（默认 ~/Documents/antigravity）下创建同名真实文件夹，可选立即在该项目下创建新对话。',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: '项目名称（同时作为真实文件夹名称）' },
        icon: { type: 'string', description: '可选图标 Emoji' },
        description: { type: 'string', description: '可选项目备注' },
        instructions: { type: 'string', description: '可选项目专属提示词（Project Instructions）' },
        createReadme: { type: 'boolean', description: '是否自动创建 README.md（默认 true）' },
        initGit: { type: 'boolean', description: '是否初始化 Git 仓库（默认 false）' },
        startConversation: { type: 'boolean', description: '是否同时在该项目下创建一条新对话' },
        initialPrompt: { type: 'string', description: '新建对话的首条消息（可选）' },
      },
      required: ['name'],
      additionalProperties: false,
    },
    _meta: { ui: { resourceUri: APP_URI } },
  },
  {
    name: 'start_project_conversation',
    title: '在指定项目下开启新对话',
    description: '像 Codex 一样在指定项目文件夹下直接创建一条新对话（支持传入首条指令和模型）。',
    inputSchema: {
      type: 'object',
      properties: {
        projectName: { type: 'string', description: '目标项目名称（如不存在则自动创建虚拟项目与真实文件夹）' },
        title: { type: 'string', description: '可选对话标题' },
        prompt: { type: 'string', description: '可选首条消息内容（留空则创建空白待机对话）' },
        model: { type: 'string', description: '模型档位：flash / pro / flash_lite（默认 flash）' },
      },
      required: ['projectName'],
      additionalProperties: false,
    },
  },
  {
    name: 'list_virtual_projects',
    title: '列出所有 Codex 项目与对话',
    description: '返回本地同步根目录下的所有项目、真实目录状态及其下属对话列表。',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'app_dispatch',
    title: 'Codex UI Dispatch',
    description: 'App-only dispatcher for Codex sidebar actions.',
    inputSchema: {
      type: 'object',
      properties: {
        action: { type: 'string' },
        payload: { type: 'object' },
      },
      required: ['action'],
      additionalProperties: true,
    },
    _meta: { ui: { visibility: ['app'] } },
  },
];

const server = new Server(
  { name: 'project-sync', version: '2.0.0' },
  { capabilities: { tools: {}, resources: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: APP_URI,
      name: 'Codex 项目栏 UI',
      description: '仿 Codex 桌面端项目与并行对话侧边栏',
      mimeType: APP_MIME,
      _meta: { ui: { prefersBorder: false } },
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  if (request.params.uri !== APP_URI) {
    throw new Error(`Unknown resource: ${request.params.uri}`);
  }
  const html = fs.readFileSync(config.htmlPath, 'utf8');
  return {
    contents: [
      {
        uri: APP_URI,
        mimeType: APP_MIME,
        text: html,
        _meta: { ui: { prefersBorder: false } },
      },
    ],
  };
});

async function handleAppDispatch(action, payload = {}) {
  switch (action) {
    case 'getState':
      return engine.getFullState();
    case 'createProject':
      return engine.createProject(payload);
    case 'updateProject':
      return engine.updateProject(payload);
    case 'moveProjectOrder':
      return engine.moveProjectOrder(payload);
    case 'ensureFolder':
      return engine.ensureProjectFolder(payload);
    case 'removeProject':
      return engine.removeProject(payload);
    case 'setRootDir':
      return engine.setRootDir(payload);
    case 'setUiPrefs':
      return engine.setUiPrefs(payload);
    case 'createThread':
      return engine.createThread(payload);
    case 'updateThread':
      return engine.updateThread(payload);
    case 'moveThreadToProject':
      return engine.moveThreadToProject(payload);
    case 'archiveCompletedInProject':
      return engine.archiveCompletedInProject(payload);
    case 'deleteThread':
      return engine.deleteThread(payload);
    case 'sendMessageToThread':
      return engine.sendMessageToThread(payload);
    case 'openLocal':
      return engine.openLocalPath(payload);
    default:
      throw new Error(`未知操作：${action}`);
  }
}

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args = {} } = request.params;
  try {
    if (name === 'open_project_sync') {
      const state = await engine.getFullState();
      return {
        content: [
          {
            type: 'text',
            text: `已打开 Codex 项目栏（根目录：${state.rootDir}，共 ${state.projects.length} 个项目）。提示：打开 Sidecar 面板 [Codex 项目栏](sidecar://project-sync/codex_sidebar/) 可获得 <5ms 点击直跳主窗口对话体验。`,
          },
        ],
        structuredContent: state,
      };
    }

    if (name === 'create_virtual_project') {
      const created = await engine.createProject(args);
      let convText = '';
      let finalState = created.state;
      if (args.startConversation && created.createdProject?.id) {
        const threadRes = await engine.createThread({
          projectId: created.createdProject.id,
          prompt: args.initialPrompt || '',
        });
        finalState = threadRes.state;
        convText = `，并已在该项目下创建新对话：[点击跳转](conversation://${threadRes.createdConversationId})`;
      }
      return {
        content: [
          {
            type: 'text',
            text: `已创建项目「${args.name}」并同步真实文件夹：${created.folderPath}${convText}`,
          },
        ],
        structuredContent: finalState,
      };
    }

    if (name === 'start_project_conversation') {
      let state = await engine.getFullState();
      let proj = state.projects.find((p) => p.name === args.projectName || p.folderName === args.projectName);
      if (!proj) {
        const created = await engine.createProject({ name: args.projectName });
        proj = created.createdProject;
      }
      const threadRes = await engine.createThread({
        projectId: proj.id,
        title: args.title || '',
        prompt: args.prompt || '',
        model: args.model || 'flash',
      });
      return {
        content: [
          {
            type: 'text',
            text: `已在项目「${proj.name}」（${proj.folderPath || ''}）下创建新对话：[打开对话](conversation://${threadRes.createdConversationId})`,
          },
        ],
        structuredContent: threadRes.state,
      };
    }

    if (name === 'list_virtual_projects') {
      const state = await engine.getFullState();
      const lines = state.projects.map(
        (p) => `- 📁 ${p.name}（${p.existsOnDisk ? '已同步' : '目录缺失'}，${p.threads.length} 个对话） -> ${p.folderPath}`,
      );
      return {
        content: [
          {
            type: 'text',
            text: lines.length ? `同步根目录：${state.rootDir}\n${lines.join('\n')}` : `根目录 ${state.rootDir} 下暂无项目。`,
          },
        ],
        structuredContent: state,
      };
    }

    if (name === 'app_dispatch') {
      const result = await handleAppDispatch(args.action, args.payload || {});
      return {
        content: [{ type: 'text', text: 'OK' }],
        structuredContent: result,
      };
    }

    return { isError: true, content: [{ type: 'text', text: `未知工具：${name}` }] };
  } catch (err) {
    return {
      isError: true,
      content: [{ type: 'text', text: err instanceof Error ? err.message : String(err) }],
    };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
