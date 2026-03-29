@echo off
echo Starting Universal Record Standardization Engine...

echo Starting Backend...
start cmd /k "cd backend && node server.js"

echo Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both servers are starting. You can close this window.
