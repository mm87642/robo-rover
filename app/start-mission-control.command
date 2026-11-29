#!/bin/bash
# Double-click this file to start Mission Control (Mac).
cd "$(dirname "$0")"
echo "Mission Control is running at http://localhost:8000"
echo "Keep this window open. Close it to stop the app."
(sleep 1; open -a "Google Chrome" "http://localhost:8000" 2>/dev/null || open "http://localhost:8000") &
python3 -m http.server 8000
