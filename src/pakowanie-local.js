export function mountPakowanie(container) {
  container.innerHTML = `<div class="page-heading"><div><div class="eyebrow">PROCES PRODUKCJI · ETAP 2</div><h1>Pakowanie</h1><p>Przeniesiony moduł Pakowanie z oddzielnym, lokalnym zapisem testowym.</p></div><span class="pill">Test lokalny</span></div><section class="panel packing-local-notice"><strong>Dane izolowane od produkcji.</strong> Ten moduł nie łączy się z Supabase. Zmiany zapisują się w osobnym magazynie tej przeglądarki. Użyj eksportu JSON, aby zachować kopię testową.</section><iframe class="packing-local-frame" src="./pakowanie-local.html" title="Moduł Pakowanie — lokalny test" loading="eager"></iframe>`;
  const frame = container.querySelector('.packing-local-frame');
  frame.addEventListener('error', () => {
    container.querySelector('.packing-local-notice').textContent = 'Nie udało się otworzyć przeniesionego modułu. Sprawdź, czy serwer lokalny udostępnia plik pakowanie-local.html.';
  }, { once: true });
}
