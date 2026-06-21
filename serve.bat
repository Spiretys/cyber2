@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  GameZone — локальный сервер
echo  ===========================
echo.
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=1" %%b in ("%%a") do (
    echo  На телефоне откройте: http://%%b:8000
  )
)
echo  На этом ПК:          http://localhost:8000
echo.
echo  Устройства должны быть в одной Wi-Fi сети.
echo  Для доступа из любой точки — выложите на GitHub Pages.
echo.
python -m http.server 8000 --bind 0.0.0.0
pause
