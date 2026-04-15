@echo off
echo ========================================
echo BINGSEN GEAR Website Preview
echo ========================================
echo.
echo Starting local web server...
echo.
echo Your website will open in your default browser.
echo.
echo If the browser doesn't open automatically, visit:
echo http://localhost:8000
echo.
echo Press Ctrl+C to stop the server.
echo ========================================
echo.

REM Start Python web server in background
start /B python -m http.server 8000

REM Wait a moment for server to start
timeout /t 2 /nobreak > nul

REM Open browser
start http://localhost:8000

echo Server is running on http://localhost:8000
echo.
echo To deploy to GitHub Pages:
echo 1. Upload ALL files to GitHub repository
echo 2. Enable GitHub Pages in repository Settings
echo 3. Your site will be at: https://username.github.io/repository-name
echo.
echo Press any key to stop the server and exit...
pause > nul

REM Kill Python server
taskkill /f /im python.exe > nul 2>&1
echo Server stopped.
timeout /t 1 /nobreak > nul