#!/bin/bash
cd "$(dirname "$0")"
command -v node >/dev/null || { echo "Node.js is not installed. Get the LTS version from https://nodejs.org then run this again."; read -r -p "Press Enter to close"; exit 1; }
if [ ! -f node_modules/multer/package.json ]; then
  echo "First run: installing, please wait..."
  npm install || { read -r -p "Install failed. Check your internet connection. Press Enter to close"; exit 1; }
fi
echo "Starting the website. Keep this window open. Close it to stop."
npm run dev
