import { modules, permissionLabels } from './modules.js';

const content = document.querySelector('#content');
const navigation = document.querySelector('#navigation');
const menuToggle = document.querySelector('#menuToggle');
const exampleUsers = [
  { name: 'Administrator demo', role: 'Administrator', active: true },
  { name: 'Pracownik produkcji', role: 'Operator', active: true },
  { name: 'Pracownik biura', role: 'Operator', active: false },
];

const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const navLink = (href, icon, label, active) => `<a class="nav-link ${active ? 'active' : ''}" href="${href}"><span class="nav-icon">${icon}</span>${escapeHtml(label)}</a>`;
function renderNav(route) {
  navigation.innerHTML = navLink('#/', '◫', 'Panel główny', route === '') + modules.map(m => navLink(`#/modul/${m.id}`, m.icon, m.name, route === `modul/${m.id}`)).join('') + '<div class="nav-title nav-admin">ZARZĄDZANIE</div>' + navLink('#/administracja', '⚙', 'Administracja', route === 'administracja');
}
function renderHome() {
  const groups = [...new Set(modules.map(m => m.group))];
  content.innerHTML = `<div class="page-heading"><div><div class="eyebrow">PANEL GŁÓWNY</div><h1>Witaj w Emburn MES</h1><p>Wybierz obszar pracy, aby przejść do odpowiedniego modułu.</p></div><div class="environment"><span class="dot"></span> Tryb demonstracyjny</div></div><section class="intro"><div><span class="intro-label">SYSTEM 2.0</span><h2>Wszystko w jednym miejscu</h2><p>Wspólny punkt dostępu do produkcji, planowania i dokumentów.</p></div><span class="intro-mark" aria-hidden="true">E</span></section><div class="section-heading"><div><h2>Obszary pracy</h2><p>Moduły przygotowywane do bezpiecznego przeniesienia.</p></div><span>${modules.length} modułów</span></div>${groups.map(group => `<section class="module-group"><h3>${escapeHtml(group)}</h3><div class="cards">${modules.filter(m => m.group === group).map(m => `<a class="card" href="#/modul/${m.id}"><span class="card-icon">${m.icon}</span><span class="card-body"><strong>${escapeHtml(m.name)}</strong><small>${escapeHtml(m.description)}</small></span><span class="arrow">→</span></a>`).join('')}</div></section>`).join('')}`;
}
function renderAdmin() {
  content.innerHTML = `<div class="page-heading"><div><div class="eyebrow">ZARZĄDZANIE</div><h1>Administracja</h1><p>Podgląd przyszłego zarządzania użytkownikami i dostępem.</p></div><span class="pill">Makieta</span></div><div class="warning"><strong>Dane przykładowe.</strong> Ten ekran nie loguje użytkowników, nie zapisuje zmian i nie nadaje uprawnień.</div><section class="panel"><div class="panel-heading"><div><h2>Pracownicy</h2><p>Przykładowa lista kont i ich statusów.</p></div></div><div class="table-wrap"><table><thead><tr><th>Pracownik</th><th>Rola</th><th>Status</th></tr></thead><tbody>${exampleUsers.map(u => `<tr><td><strong>${escapeHtml(u.name)}</strong></td><td>${escapeHtml(u.role)}</td><td><span class="status ${u.active ? 'on' : ''}">${u.active ? 'Aktywne' : 'Zablokowane'}</span></td></tr>`).join('')}</tbody></table></div></section><section class="panel"><div class="panel-heading"><div><h2>Uprawnienia do modułów</h2><p>Przykładowy układ ustawień — bez zapisu i bez wpływu na dostęp.</p></div></div><div class="table-wrap"><table class="permissions"><thead><tr><th>Moduł</th>${Object.values(permissionLabels).map(label => `<th>${label}</th>`).join('')}</tr></thead><tbody>${modules.map(m => `<tr><td><strong>${escapeHtml(m.name)}</strong></td>${Object.values(permissionLabels).map(label => `<td><input type="checkbox" disabled aria-label="${escapeHtml(label)} — ${escapeHtml(m.name)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="panel-note">Docelowo uprawnienia będą weryfikowane po stronie serwera. Dostęp do tego ekranu będzie ograniczony do administratorów.</p></section>`;
}
function renderModule(module) {
  content.innerHTML = `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(module.group.toUpperCase())}</div><h1>${escapeHtml(module.name)}</h1><p>${escapeHtml(module.description)}</p></div><span class="pill">W przygotowaniu</span></div><section class="panel empty-panel"><span class="card-icon">${module.icon}</span><h2>Moduł oczekuje na przeniesienie</h2><p>To bezpieczna makieta. Dane ani funkcje obecnej aplikacji nie zostały jeszcze podłączone.</p><a class="button" href="#/">Wróć do panelu</a></section>`;
}
function render() {
  const route = location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  renderNav(route);
  if (!route) renderHome();
  else if (route === 'administracja') renderAdmin();
  else { const module = modules.find(m => route === `modul/${m.id}`); if (module) renderModule(module); else { content.innerHTML = '<section class="panel empty-panel"><h1>Nie znaleziono strony</h1><a class="button" href="#/">Wróć do panelu</a></section>'; } }
  document.body.classList.remove('menu-open'); menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => { const opened = document.body.classList.toggle('menu-open'); menuToggle.setAttribute('aria-expanded', String(opened)); });
window.addEventListener('hashchange', render);
render();
