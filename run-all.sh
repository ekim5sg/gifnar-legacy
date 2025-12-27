#!/usr/bin/env bash
set -euo pipefail

ROOT="$HOME/pyapps/gifnar-legacy"
WEB_RUN="$ROOT/web/run.sh"
TK_RUN="$ROOT/tk/run-tk.sh"

banner() {
  echo ""
  echo "========================================"
  echo "  Gifnar Legacy — Dev Launcher (Crostini)"
  echo "========================================"
  echo ""
}

need() {
  if [[ ! -x "$1" ]]; then
    echo "Missing or not executable: $1"
    exit 1
  fi
}

start_web_bg() {
  local port="${1:-8080}"
  echo "Starting web server in background on http://localhost:${port}"
  # run in background, keep logs in /tmp
  nohup "$WEB_RUN" "$port" > "/tmp/gifnar-web-${port}.log" 2>&1 &
  local pid=$!
  echo "Web PID: $pid"
  echo "Log: /tmp/gifnar-web-${port}.log"
  echo "$pid" > "/tmp/gifnar-web-${port}.pid"
}

stop_web_bg() {
  local port="${1:-8080}"
  local pidfile="/tmp/gifnar-web-${port}.pid"
  if [[ -f "$pidfile" ]]; then
    local pid
    pid="$(cat "$pidfile" || true)"
    if [[ -n "${pid:-}" ]] && kill -0 "$pid" 2>/dev/null; then
      echo "Stopping web server (PID $pid) on port $port..."
      kill "$pid" || true
      rm -f "$pidfile"
      echo "Stopped."
      return
    fi
    rm -f "$pidfile"
  fi
  echo "No background web server PID found for port $port."
}

prompt_port() {
  local port
  read -r -p "Port (default 8080): " port
  echo "${port:-8080}"
}

while true; do
  banner
  echo "Choose an option:"
  echo "  1) Web server (foreground)"
  echo "  2) Tkinter app"
  echo "  3) Both (web in background + Tkinter)"
  echo "  4) Stop background web server"
  echo "  0) Exit"
  echo ""
  read -r -p "> " choice

  case "${choice:-}" in
    1)
      need "$WEB_RUN"
      port="$(prompt_port)"
      "$WEB_RUN" "$port"
      ;;
    2)
      need "$TK_RUN"
      "$TK_RUN"
      ;;
    3)
      need "$WEB_RUN"
      need "$TK_RUN"
      port="$(prompt_port)"
      start_web_bg "$port"
      echo "Opening: http://localhost:${port}"
      # Try to open in ChromeOS (may or may not work depending on setup)
      if command -v xdg-open >/dev/null 2>&1; then
        xdg-open "http://localhost:${port}" >/dev/null 2>&1 || true
      fi
      echo ""
      echo "Launching Tkinter..."
      "$TK_RUN"
      echo ""
      echo "Tkinter closed."
      read -r -p "Stop the background web server now? [Y/n] " ans
      if [[ "${ans:-Y}" =~ ^[Yy]$ ]]; then
        stop_web_bg "$port"
      else
        echo "Web server left running in background."
      fi
      ;;
    4)
      port="$(prompt_port)"
      stop_web_bg "$port"
      read -r -p "Press Enter to continue..." _
      ;;
    0)
      echo "Bye 👋"
      exit 0
      ;;
    *)
      echo "Invalid choice."
      read -r -p "Press Enter to continue..." _
      ;;
  esac
done
