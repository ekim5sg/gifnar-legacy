#!/usr/bin/env bash
set -euo pipefail
cd ~/pyapps/gifnar-legacy/tk

if [[ ! -f "app.py" ]]; then
  echo "Missing: ~/pyapps/gifnar-legacy/tk/app.py"
  echo "Create it first (nano app.py) then re-run."
  exit 1
fi

python3 app.py
