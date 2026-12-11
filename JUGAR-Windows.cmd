@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto portable
py -3 scripts\serve.py
if not errorlevel 1 exit /b
:portable
start "" "%~dp0THE-LAST-ECLIPSE-404-beta.html"
