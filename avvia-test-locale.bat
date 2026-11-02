@echo off
setlocal
cd /d "%~dp0"

set PORT=8000

echo ============================================
echo   Avvio server locale per il testing
echo   Cartella: %cd%
echo   Indirizzo: http://localhost:%PORT%/
echo ============================================
echo.
echo Per chiudere il server premi CTRL+C in questa finestra.
echo.

start "" http://localhost:%PORT%/index.html

where node >nul 2>nul
if %errorlevel%==0 (
    node tools\server_locale.js %PORT%
    pause
    goto :eof
)

rem Ripiego: il server di Python sotto carico tronca i file sopra i 64 KB,
rem quindi l'app puo' restare a meta'. Meglio installare Node.js.
echo ATTENZIONE: Node.js non trovato, uso Python. Se l'app non si carica
echo del tutto installa Node.js (https://nodejs.org/) e riesegui questo file.
echo.

where python >nul 2>nul
if %errorlevel%==0 (
    python -m http.server %PORT%
    goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
    py -m http.server %PORT%
    goto :eof
)

echo ERRORE: non ho trovato ne' Node.js ne' Python sul sistema.
echo Installa Node.js (https://nodejs.org/) e riesegui questo file.
pause
