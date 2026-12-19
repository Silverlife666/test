import { modules } from './modules.js';
import { mountBobina } from './bobina.js';
import { mountOnlineBobina } from './bobina-online.js';
import { mountGlobalAdmin } from './admin-online.js';
import { mountPakowanie } from './pakowanie-local.js';

const content = document.querySelector('#content');
const navigation = document.querySelector('#navigation');
const menuToggle = document.querySelector('#menuToggle');
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const navLink = (href, icon, label, active) => `<a class="nav-link ${active ? 'active' : ''}" href="${href}"><span class="nav-icon">${icon}</span>${escapeHtml(label)}</a>`;
function renderNav(route) {
  navigation.innerHTML = navLink('#/', '◫', 'Panel główny', route === '') + modules.map(m => navLink(`#/modul/${m.id}`, m.icon, m.name, route === `modul/${m.id}`)).join('') + '<div class="nav-title nav-admin">ZARZĄDZANIE</div>' + navLink('#/administracja', '⚙', 'Administracja', route === 'administracja');
}
function renderHome() {
  const groups = [...new Set(modules.map(m => m.group))];
  content.innerHTML = `<div class="page-heading"><div><div class="eyebrow">PANEL GŁÓWNY</div><h1>Witaj w Emburn MES</h1><p>Wybierz obszar pracy, aby przejść do odpowiedniego modułu.</p></div><div class="environment"><span class="dot"></span> Tryb demonstracyjny</div></div><section class="intro"><div><span class="intro-label">SYSTEM 2.0</span><h2>Wszystko w jednym miejscu</h2><p>Wspólny punkt dostępu do produkcji, planowania i dokumentów.</p></div><span class="intro-mark" aria-hidden="true">E</span></section><div class="section-heading"><div><h2>Obszary pracy</h2><p>Moduły przygotowywane do bezpiecznego przeniesienia.</p></div><span>${modules.length} modułów</span></div>${groups.map(group => `<section class="module-group"><h3>${escapeHtml(group)}</h3><div class="cards">${modules.filter(m => m.group === group).map(m => `<a class="card" href="#/modul/${m.id}"><span class="card-icon">${m.icon}</span><span class="card-body"><strong>${escapeHtml(m.name)}</strong><small>${escapeHtml(m.description)}</small></span><span class="arrow">→</span></a>`).join('')}</div></section>`).join('')}`;
}
function renderModule(module) {
  if (module.id === 'bobina') { mountBobina(content); return; }
  if (module.id === 'pakowanie') { mountPakowanie(content); return; }
  content.innerHTML = `<div class="page-heading"><div><div class="eyebrow">${escapeHtml(module.group.toUpperCase())}</div><h1>${escapeHtml(module.name)}</h1><p>${escapeHtml(module.description)}</p></div><span class="pill">W przygotowaniu</span></div><section class="panel empty-panel"><span class="card-icon">${module.icon}</span><h2>Moduł oczekuje na przeniesienie</h2><p>To bezpieczna makieta. Dane ani funkcje obecnej aplikacji nie zostały jeszcze podłączone.</p><a class="button" href="#/">Wróć do panelu</a></section>`;
}
function render() {
  const route = location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  renderNav(route);
  if (!route) renderHome();
  else if (route === 'administracja') mountGlobalAdmin(content);
  else if (route === 'bobina-online') mountOnlineBobina(content);
  else { const module = modules.find(m => route === `modul/${m.id}`); if (module) renderModule(module); else { content.innerHTML = '<section class="panel empty-panel"><h1>Nie znaleziono strony</h1><a class="button" href="#/">Wróć do panelu</a></section>'; } }
  document.body.classList.remove('menu-open'); menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', () => { const opened = document.body.classList.toggle('menu-open'); menuToggle.setAttribute('aria-expanded', String(opened)); });
window.addEventListener('hashchange', render);
render();
