# Emburn MES 2.0 — szkielet lokalny

To pierwszy etap budowy w oddzielnym katalogu. Zawiera wspólną nawigację, miejsce dla dwunastu modułów i makietę administracji na fikcyjnych danych. Bobina → Pakowanie → Klejenie to etapy procesu, Hala podsumowuje te trzy etapy, a Karta pracy i ATM są osobnymi obszarami. **Nie ma logowania, podłączenia do Supabase, faktycznego zarządzania dostępem ani danych produkcyjnych.**

## Uruchomienie lokalne

W PowerShell w tym katalogu:

```powershell
python -m http.server 8150 --bind 127.0.0.1
```

Otwórz `http://127.0.0.1:8150/`. Zakończ serwer skrótem Ctrl+C.

## Plan bezpiecznej integracji

1. Rozpoznać aktualne funkcje i scenariusze każdego modułu, w tym zależność PPWR → Packing List.
2. Przygotować odrębne środowisko testowe, wersjonowane schematy oraz odtwarzalne kopie, bez rzeczywistych danych pracowników.
3. Zaprojektować tożsamość oraz serwerowe role i uprawnienia; ukrywanie przycisków nie stanowi zabezpieczenia.
4. Przenieść pierwszy moduł i przetestować funkcje, konflikty synchronizacji i zachowanie offline.
5. Zintegrować kolejne moduły, powiadomienia i dystrybucję Android/Windows/PWA po przetestowaniu w izolacji.
6. Zaplanować wdrożenie równoległe i wycofanie przed jakąkolwiek zmianą produkcyjną.

Nie umieszczaj tutaj tokenów, haseł, kluczy podpisujących ani rzeczywistych danych firmowych. Ostateczny wybór Tauri/Capacitor i szczegóły logowania wymagają osobnego sprawdzenia zgodności ze starymi klientami.
