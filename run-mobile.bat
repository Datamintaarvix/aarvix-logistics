@echo off
set "PATH=C:\Windows\System32;C:\Windows;%PATH%"
cd /d "%~dp0aarvix-logistics\aarvix-logistics"
echo Starting Aarvix Logistics Mobile App (Expo)...
npm run dev:mobile
