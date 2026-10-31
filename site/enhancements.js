'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
function closeMenu(returnFocus = false) {
  if (!menu || !nav) return;
  nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
  if (returnFocus) menu.focus();
}
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (event) => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu(true);
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header') && nav.classList.contains('open')) closeMenu();
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (event) => {
    if (event.matches) closeMenu();
  });
}
const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const search = document.getElementById('proposal-search');
const area = document.getElementById('proposal-area');
const maturity = document.getElementById('proposal-maturity');
const cards = [...document.querySelectorAll('[data-proposal]')];
if (search && area && maturity && cards.length) {
  const countLabel = document.getElementById('proposal-count');
  const empty = document.getElementById('proposal-empty');
  const filter = () => {
    let count = 0;
    for (const card of cards) {
      const match = normalize(card.dataset.search).includes(normalize(search.value.trim())) &&
        (!area.value || area.value === card.dataset.area) &&
        (!maturity.value || maturity.value === card.dataset.maturity);
      card.hidden = !match; if (match) count += 1;
    }
    countLabel.textContent = `${count} de ${cards.length} ideias exibidas.`;
    empty.hidden = count !== 0;
  };
  const restoreFilters = () => {
    const params = new URLSearchParams(location.search);
    area.value = [...area.options].some(o => o.value === params.get('area')) ? params.get('area') : '';
    maturity.value = ['N1', 'N2'].includes(params.get('estagio')) ? params.get('estagio') : '';
    filter();
  };
  const updateFilters = () => {
    const url = new URL(location.href);
    for (const [name, value] of [['area', area.value], ['estagio', maturity.value]]) {
      if (value) url.searchParams.set(name, value); else url.searchParams.delete(name);
    }
    // Only public category choices enter the URL. Free-text search stays in this tab.
    url.searchParams.delete('q');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    filter();
  };
  search.addEventListener('input', filter);
  area.addEventListener('change', updateFilters);
  maturity.addEventListener('change', updateFilters);
  document.getElementById('proposal-reset').addEventListener('click', () => {
    search.value = ''; area.value = ''; maturity.value = ''; updateFilters(); search.focus();
  });
  window.addEventListener('popstate', restoreFilters);
  document.getElementById('proposal-filters').hidden = false;
  restoreFilters();
}
const obsArea = document.getElementById('obs-area');
if (obsArea) {
  obsArea.addEventListener('change', () => {
    let count = 0;
    for (const panel of document.querySelectorAll('[data-observation-area]')) {
      panel.hidden = !!obsArea.value && panel.dataset.observationArea !== obsArea.value;
      if (!panel.hidden) count += 1;
    }
    document.getElementById('obs-count').textContent = `${count} ${count === 1 ? 'painel exibido' : 'painéis exibidos'}.`;
  });
  document.getElementById('obs-filters').hidden = false;
}
