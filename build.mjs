import fs from 'node:fs';
import * as esbuild from 'esbuild';

fs.mkdirSync('dist', { recursive: true });
fs.mkdirSync('sidecars/codex_sidebar/web', { recursive: true });

const cssText = fs.readFileSync('src/codex-styles.css', 'utf8');

// 1. Build MCP App single-file HTML (dist/app.html)
const mcpUi = await esbuild.build({
  entryPoints: ['src/mcp-app-entry.mjs'],
  bundle: true,
  format: 'esm',
  minify: true,
  write: false,
  platform: 'browser',
});

const mcpHtml = `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Codex 项目栏</title>
    <style>${cssText}</style>
  </head>
  <body>
    <div id="app"></div>
    <script type="module">${mcpUi.outputFiles[0].text}</script>
  </body>
</html>`;
fs.writeFileSync('dist/app.html', mcpHtml, 'utf8');

// 2. Build MCP Server standalone bundle (dist/server.mjs)
await esbuild.build({
  entryPoints: ['src/server.mjs'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  outfile: 'dist/server.mjs',
  banner: {
    js: `import { createRequire as __createRequire } from 'node:module'; const require = __createRequire(import.meta.url);`,
  },
});

// 3. Build Official UI Sidecar (sidecars/codex_sidebar/)
await esbuild.build({
  entryPoints: ['src/sidecar-main.mjs'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  target: 'node20',
  external: ['sidecar_sdk'],
  outfile: 'sidecars/codex_sidebar/main.mjs',
});

await esbuild.build({
  entryPoints: ['src/sidecar-entry.mjs'],
  bundle: true,
  format: 'iife',
  minify: true,
  platform: 'browser',
  outfile: 'sidecars/codex_sidebar/web/app.js',
});

fs.writeFileSync('sidecars/codex_sidebar/web/styles.css', cssText, 'utf8');
fs.writeFileSync(
  'sidecars/codex_sidebar/web/index.html',
  `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Codex 项目栏</title>
    <link rel="stylesheet" href="/styles.css" />
    <script src="/preload.js"></script>
  </head>
  <body>
    <div id="app"></div>
    <script src="/app.js"></script>
  </body>
</html>`,
  'utf8',
);

fs.writeFileSync(
  'sidecars/codex_sidebar/package.json',
  JSON.stringify({ name: 'codex-sidebar-sidecar', version: '2.0.0', private: true, type: 'module' }, null, 2),
  'utf8',
);

fs.writeFileSync(
  'sidecars/codex_sidebar/sidecar.json',
  JSON.stringify(
    {
      command: '/bin/sh',
      args: ['../../scripts/run-node.sh', 'main.mjs'],
      restart_policy: 'always',
      display_name: 'Codex 项目栏',
      description: '完全复刻 Codex 桌面端侧边栏：创建虚拟项目并同步真实文件夹，在项目下直接开启与毫秒级切换对话、置顶、归档、管理自动化与技能。',
      has_web_ui: true,
      agent_permissions: {
        allows_user_interactions: false,
      },
      ui_config: {
        display_name: 'Codex 项目栏',
        views: [
          {
            path: '/',
            entrypoint: 'SIDECAR_UI_ENTRYPOINT_AUX_PANE',
            title: 'Codex 项目栏',
          },
          {
            path: '/?view=sidebar',
            entrypoint: 'SIDECAR_UI_ENTRYPOINT_SIDEBAR',
            title: 'Codex 项目栏',
          },
        ],
      },
    },
    null,
    2,
  ),
  'utf8',
);

console.log('Built Codex Sidebar v2.0 (Sidecar + MCP App) successfully.');
