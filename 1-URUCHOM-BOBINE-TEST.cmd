@echo off
cd /d "%~dp0"
title Emburn MES 2.0 - test
where py >nul 2>nul
if %errorlevel% equ 0 (
  py -3 uruchom_test.py
) else (
  python uruchom_test.py
)
echo.
echo Serwer zostal zatrzymany. Nacisnij dowolny klawisz.
pause >nul
