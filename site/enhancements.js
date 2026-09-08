'use strict';
document.documentElement.classList.add('js');
// Progressive enhancement: all public content remains readable without JavaScript.
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
function closeMenu() { if (menu && nav) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); } }
if (menu && nav) {
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
}
const normalize = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const search = document.getElementById('proposal-search');
const area = document.getElementById('proposal-area');
const maturity = document.getElementById('proposal-maturity');
const cards = [...document.querySelectorAll('[data-proposal]')];
function filterProposals() {
  let count = 0;
  for (const card of cards) {
    const visible = normalize(card.textContent).includes(normalize(search.value.trim())) && (!area.value || area.value === card.dataset.area) && (!maturity.value || maturity.value === card.dataset.maturity);
    card.hidden = !visible; if (visible) count += 1;
  }
  document.getElementById('proposal-count').textContent = `${count} de ${cards.length} propostas exibidas.`;
  document.getElementById('proposal-empty').hidden = count !== 0;
}
if (search && area && maturity && cards.length) {
  for (const control of [search, area, maturity]) control.addEventListener(control === search ? 'input' : 'change', filterProposals);
  document.getElementById('proposal-reset').addEventListener('click', () => { search.value = ''; area.value = ''; maturity.value = ''; filterProposals(); search.focus(); });
  document.getElementById('proposal-filters').hidden = false;
}
const obsArea = document.getElementById('obs-area');
if (obsArea) {
  obsArea.addEventListener('change', () => {
    let count = 0;
    for (const panel of document.querySelectorAll('[data-observation-area]')) {
      panel.hidden = !!obsArea.value && panel.dataset.observationArea !== obsArea.value;
      if (!panel.hidden) count += 1;
    }
    document.getElementById('obs-count').textContent = `${count} painéis exibidos.`;
  });
  document.getElementById('obs-filters').hidden = false;
}
