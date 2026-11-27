@echo off
set "PATH=C:\Windows\System32;C:\Windows;%PATH%"
cd /d "%~dp0aarvix-logistics\aarvix-logistics"
echo Starting Aarvix Logistics Web App (Vite)...
npm run dev:web
