@echo off
title Backend Server Startup
color 0A

echo.
echo ========================================
echo    STARTING BACKEND SERVER
echo ========================================
echo.

echo Checking current directory...
cd /d "c:\WEBSITE\Alexa Major\Alexaback"
echo Current directory: %CD%

echo.
echo Starting Node.js server...
echo.
node server-fixed.js

echo.
echo ========================================
echo    SERVER STARTUP COMPLETE
echo ========================================
echo.
echo If you see "Server started successfully" above,
echo your backend is running!
echo.
echo Test with: http://localhost:9090/test
echo.
echo Press Ctrl+C to stop
echo.

pause
