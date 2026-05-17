
@echo off
echo Starting Suji OS Development Environment...

if not exist "pocketbase.exe" (
    echo ERROR: pocketbase.exe not found in project root!
    echo Please run setup-windows.bat first.
    pause
    exit /b 1
)

echo Starting PocketBase...
start "PocketBase" cmd /k pocketbase.exe serve

timeout /t 3 /nobreak > nul

echo Starting API Server...
cd apps\api
start "API Server" cmd /k npm run dev
cd ..\..

timeout /t 2 /nobreak > nul

echo Starting Frontend...
cd apps\web
start "Frontend" cmd /k npm run dev
cd ..\..

echo ===================================================
echo All services started successfully in new windows!
echo ===================================================
echo Frontend:   http://localhost:5173
echo API:        http://localhost:3000
echo PocketBase: http://localhost:8090
echo ===================================================
