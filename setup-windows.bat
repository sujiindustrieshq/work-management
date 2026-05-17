
@echo off
echo Setting up PocketBase for Windows...

if exist "pocketbase.exe" (
    echo PocketBase already exists!
    pocketbase.exe --version
    pause
    exit /b 0
)

echo Downloading PocketBase v0.23.4...
powershell -Command "Invoke-WebRequest -Uri 'https://github.com/pocketbase/pocketbase/releases/download/v0.23.4/pocketbase_0.23.4_windows_amd64.zip' -OutFile 'pocketbase.zip'"

if not exist "pocketbase.zip" (
    echo ERROR: Failed to download PocketBase.
    echo Please download manually from: https://github.com/pocketbase/pocketbase/releases
    pause
    exit /b 1
)

echo Extracting PocketBase...
powershell -Command "Expand-Archive -Path 'pocketbase.zip' -DestinationPath '.' -Force"

echo Cleaning up...
del pocketbase.zip

if exist "pocketbase.exe" (
    echo SUCCESS: PocketBase installed successfully!
    pocketbase.exe --version
    echo ===================================================
    echo Next steps: Run start-dev.bat to start the services.
    echo ===================================================
) else (
    echo ERROR: Extraction failed. pocketbase.exe not found.
    echo Please extract the zip manually into the project root.
)

pause
