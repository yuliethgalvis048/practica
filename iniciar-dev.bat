@echo off
cd /d "%~dp0"
title Sweet Candy - Dev Server

where node >nul 2>&1
if errorlevel 1 (
  echo ERROR: Node.js no esta instalado o no esta en el PATH.
  echo Descargalo desde https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Instalando dependencias...
  call npm install
  if errorlevel 1 (
    echo ERROR: npm install fallo.
    pause
    exit /b 1
  )
)

echo.
echo ========================================
echo   Sweet Candy - Servidor de desarrollo
echo   Abre en el navegador:
echo   http://localhost:3000
echo ========================================
echo.
echo NO uses http://localhost/practica (eso es WAMP/Apache)
echo Presiona Ctrl+C para detener el servidor.
echo.

npm run dev
pause
