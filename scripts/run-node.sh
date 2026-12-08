#!/bin/sh
export PATH="/opt/homebrew/bin:/usr/local/bin:$HOME/.volta/bin:$HOME/.fnm/current/bin:$HOME/.nvm/current/bin:$HOME/.local/bin:$PATH"
exec node "$@"
