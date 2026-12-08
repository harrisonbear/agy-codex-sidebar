#!/usr/bin/env bash
set -euo pipefail

PLUGIN_DIR_NAME="project-sync"
TARGET_DIR="${HOME}/.gemini/config/plugins/${PLUGIN_DIR_NAME}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

MODE="copy"
for arg in "$@"; do
  case "$arg" in
    --link) MODE="link" ;;
    --copy) MODE="copy" ;;
    --uninstall)
      rm -rf "${TARGET_DIR}"
      echo "Uninstalled ${TARGET_DIR}"
      exit 0
      ;;
    -h|--help)
      echo "Usage: ./install.sh [--copy | --link | --uninstall]"
      exit 0
      ;;
  esac
done

chmod +x "${SCRIPT_DIR}/install.sh" "${SCRIPT_DIR}/scripts/run-node.sh" "${SCRIPT_DIR}/scripts/sync-ls-bridge.mjs"
mkdir -p "${HOME}/.gemini/config/plugins"
rm -rf "${TARGET_DIR}"

if [[ "${MODE}" == "link" ]]; then
  ln -s "${SCRIPT_DIR}" "${TARGET_DIR}"
  echo "Linked ${TARGET_DIR} -> ${SCRIPT_DIR}"
else
  mkdir -p "${TARGET_DIR}"
  rsync -a \
    --exclude '.git' \
    --exclude '.DS_Store' \
    --exclude 'node_modules' \
    "${SCRIPT_DIR}/" "${TARGET_DIR}/"
  chmod +x "${TARGET_DIR}/scripts/run-node.sh" "${TARGET_DIR}/scripts/sync-ls-bridge.mjs"
  echo "Installed ${PLUGIN_DIR_NAME} to ${TARGET_DIR}"
fi

echo ""
echo "Codex Sidebar (project-sync v2.0) installed!"
echo "Open Antigravity 2.0 Desktop -> Left Sidebar or '+' Auxiliary Pane -> 'Codex 项目栏'."
