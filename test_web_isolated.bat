@echo off
set "PATH=C:\Program Files\nodejs;C:\Windows\System32;C:\Windows;%PATH%"
cd /d D:\datamint\aarvix-logistics\apps\web
npm run build
(goto) 2>nul & del "%~f0"
