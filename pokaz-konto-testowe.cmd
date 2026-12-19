@echo off
setlocal
chcp 65001 >nul
echo Konto testowe Emburn MES 2.0
echo 1. Operator
echo 2. Wlasciciel
echo 3. Administrator
choice /C 123 /N /M "Wybierz role: "
if errorlevel 3 set "MES2_TEST_ROLE=admin"
if errorlevel 2 if not errorlevel 3 set "MES2_TEST_ROLE=owner"
if errorlevel 1 if not errorlevel 2 set "MES2_TEST_ROLE=operator"
powershell.exe -NoProfile -Command "$p=Join-Path $env:LOCALAPPDATA 'EmburnMES2Test\konta'; $r=$env:MES2_TEST_ROLE; $email=Get-Content -Raw -LiteralPath (Join-Path $p ($r+'-email.txt')); $s=Import-Clixml -LiteralPath (Join-Path $p ($r+'-password.xml')); $ptr=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($s); try { Write-Host ('E-mail: '+$email); Write-Host ('Haslo: '+[Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }"
echo.
echo Haslo jest wyswietlane tylko na tym komputerze. Zamknij okno po uzyciu.
pause
