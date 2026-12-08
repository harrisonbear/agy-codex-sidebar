---
name: codex-projects
description: >-
  Manage Codex-style virtual projects synced with real local folders under
  ~/Documents/antigravity, and start or organize conversations directly inside
  any project. Use when the user asks to open the Codex project sidebar, create
  a virtual project and real folder, or start a conversation inside a project.
---

# Codex 项目栏 (project-sync)

1. To open the interactive Codex Sidebar in the Auxiliary Pane, emit the pill link `[Codex 项目栏](sidecar://project-sync/codex_sidebar/)` (or call `open_project_sync` on `project-sync_project-sync`).
2. To create a virtual project synced to a real local folder under `~/Documents/antigravity`, call `create_virtual_project`.
3. To start a new conversation directly under a specific project, call `start_project_conversation` and give the user the returned `[打开对话](conversation://<id>)` link.
