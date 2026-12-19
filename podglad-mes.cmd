@echo off
setlocal
cd /d "C:\Users\Adrian\Documents\Codex\2026-11-24\mes-android-final-apk\mes-2.0"
if errorlevel 1 (
    echo Nie mozna otworzyc folderu projektu MES.
    pause
    exit /b 1
)

echo Podglad MES: http://127.0.0.1:8150/
echo Nacisnij Ctrl+C, aby zatrzymac serwer.
python -c "from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler; import webbrowser; server = ThreadingHTTPServer(('127.0.0.1', 8150), SimpleHTTPRequestHandler); webbrowser.open('http://127.0.0.1:8150/'); server.serve_forever()"
if errorlevel 1 pause
