/* Printing a review document only; no data collection or persistence. */
(() => {
  'use strict';
  const button = document.getElementById('pilot-print');
  if (!button) return;
  let opened = [];
  const expand = () => {
    if (opened.length) return;
    opened = [...document.querySelectorAll('.pilot-details:not([open])')];
    opened.forEach(item => { item.open = true; });
  };
  const restore = () => { opened.forEach(item => { item.open = false; }); opened = []; };
  window.addEventListener('beforeprint', expand);
  window.addEventListener('afterprint', restore);
  button.addEventListener('click', () => { expand(); window.print(); });
  button.hidden = false;
})();
