"""Uruchamia tylko lokalny serwer demonstracyjny na interfejsie loopback."""
import http.server
import os
import webbrowser

os.chdir(os.path.dirname(os.path.abspath(__file__)))
try:
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 8150), http.server.SimpleHTTPRequestHandler)
except OSError:
    print('Port 8150 jest zajety. Zamknij poprzedni serwer MES 2.0 i uruchom ponownie.')
    raise SystemExit(1)
print('MES 2.0 TEST jest uruchomiony. Zamknij to okno, aby zatrzymac serwer.')
print('Adres: http://127.0.0.1:8150/#/bobina-online')
webbrowser.open('http://127.0.0.1:8150/#/bobina-online')
try:
    server.serve_forever()
except KeyboardInterrupt:
    pass
finally:
    server.server_close()
