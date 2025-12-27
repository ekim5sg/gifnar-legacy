#!/usr/bin/env bash
set -euo pipefail
cd ~/pyapps/gifnar-legacy/web
PORT="${1:-8080}"
echo "Serving /web on http://localhost:${PORT}"
python3 -m http.server "$PORT"
