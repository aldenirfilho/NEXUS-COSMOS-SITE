/* Local, ephemeral drafting: no storage, telemetry, network request or submission. */
(function () {
  'use strict';
  const fields = ['title', 'problem', 'action', 'source', 'metric', 'risk'];
  function makeDraft(values) {
    const clean = key => String(values[key] || '').trim().slice(0, key === 'title' ? 160 : 2000);
    if (!clean('title') || !clean('problem')) throw new Error('Preencha o nome da ideia e o problema para preparar o rascunho.');
    const item = (label, key) => `## ${label}\n${clean(key) || 'Pendente de definição.'}`;
    return `# ${clean('title')}\n\nRascunho para discussão · 360 X Brasil / Plano D\nSem aprovação, orçamento ou execução confirmados.\n\n${item('Problema e contexto', 'problem')}\n\n${item('Primeiro passo proposto', 'action')}\n\n${item('Fonte, data e limitações', 'source')}\n\n${item('Indicador proposto', 'metric')}\n\n${item('Riscos e cuidados', 'risk')}\n\n## Próxima revisão\nDefinir responsáveis, recursos, critérios de avaliação e salvaguardas antes de qualquer aplicação.\n`;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { makeDraft };
  if (typeof document === 'undefined') return;
  const controls = document.getElementById('workshop-controls');
  if (!controls) return;
  const inputs = Object.fromEntries(fields.map(key => [key, document.getElementById(`idea-${key}`)]));
  const source = document.getElementById('workshop-source');
  const status = document.getElementById('draft-status');
  const preview = document.getElementById('draft-preview');
  const output = document.getElementById('draft-output');
  const copy = document.getElementById('draft-copy');
  const download = document.getElementById('draft-download');
  let currentDraft = '';
  function invalidate() {
    currentDraft = ''; copy.disabled = true; download.disabled = true;
    if (!preview.hidden) status.textContent = 'Rascunho alterado. Use “Preparar rascunho” novamente para atualizar a prévia.';
  }
  for (const input of Object.values(inputs)) input.addEventListener('input', invalidate);
  const loadSource = () => {
    const option = source.selectedOptions[0];
    for (const key of fields) inputs[key].value = option.dataset[key] || '';
    invalidate();
    status.textContent = source.value ? 'Ponto de partida carregado. Revise e adapte os campos ao seu contexto.' : 'Uma nova ideia, pronta para desenvolver.';
  };
  source.addEventListener('change', () => {
    // Explicit confirmation only protects unsaved visitor writing from being replaced.
    const filled = Object.values(inputs).some(input => input.value.trim());
    if (filled && !window.confirm('Substituir os campos atuais pelo novo ponto de partida?')) {
      source.value = source.dataset.previous || ''; return;
    }
    loadSource(); source.dataset.previous = source.value;
  });
  document.getElementById('draft-generate').addEventListener('click', () => {
    try {
      currentDraft = makeDraft(Object.fromEntries(fields.map(key => [key, inputs[key].value])));
      output.value = currentDraft; preview.hidden = false; copy.disabled = false; download.disabled = false;
      status.textContent = 'Rascunho preparado. Revise o texto antes de copiar ou baixar.';
      output.focus();
    } catch (error) {
      status.textContent = error.message;
      (!inputs.title.value.trim() ? inputs.title : inputs.problem).focus();
    }
  });
  copy.addEventListener('click', async () => {
    if (!currentDraft) return;
    try {
      await navigator.clipboard.writeText(currentDraft);
      status.textContent = 'Texto copiado. Você decide onde compartilhar.';
    } catch {
      output.focus(); output.select();
      status.textContent = 'Texto selecionado. Use o comando Copiar do seu dispositivo.';
    }
  });
  download.addEventListener('click', () => {
    if (!currentDraft) return;
    const url = URL.createObjectURL(new Blob([currentDraft], { type: 'text/markdown;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = '360x-rascunho-de-projeto.md';
    document.body.append(anchor); anchor.click(); anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Download solicitado. Guarde o arquivo para retomar a ideia depois.';
  });
  controls.hidden = false;
  const params = new URLSearchParams(location.search);
  const selected = params.get('projeto') || params.get('ideia');
  if (selected && [...source.options].some(option => option.value === selected)) {
    source.value = selected; source.dataset.previous = selected; loadSource();
  }
})();
