@echo off
chcp 65001 >nul
cd /d "%~dp0android"
title Build APK
REM Usa il JDK di Android Studio se JAVA_HOME non punta a un JDK valido.
if not exist "%JAVA_HOME%\bin\java.exe" set "JAVA_HOME=%USERPROFILE%\.jdks\jbr-21.0.11"
if not exist keystore.properties (
  echo [ATTENZIONE] Manca android\keystore.properties: l'APK sara' firmato con la chiave di debug
  echo e NON potra' aggiornare un'installazione firmata con la chiave vera.
)
call gradlew.bat assembleRelease
if errorlevel 1 ( echo [ERRORE] Build non riuscita. & pause & exit /b 1 )
copy /y app\build\outputs\apk\release\app-release.apk ..\kinesiology.apk >nul
echo.
echo APK pronto: kinesiology.apk
pause
