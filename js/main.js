(function () {
  const { draw, LIMITS } = window.NumbersDraw;
  const $ = (s) => document.querySelector(s);
  const form = $('#draw-form'), result = $('#result'), balls = $('#balls'), actions = $('#actions');
  const fields = { count: $('#count'), min: $('#min'), max: $('#max') };
  const unique = $('#unique'), errorEl = $('#form-error'), roundEl = $('#round'), live = $('#live');
  let settings = null, round = 0, busy = false;

  /* Campos: só dígitos; largura acompanha o conteúdo (animação de entrada só no número sorteado:
     digitação é ação frequente, então sem motion). */
  Object.entries(fields).forEach(([key, input]) => {
    const fit = () => input.style.setProperty('--len', Math.max(input.value.length, 1));
    input.addEventListener('input', () => {
      input.value = input.value.replace(/\D/g, '').slice(0, key === 'count' ? 3 : LIMITS.maxDigits);
      fit(); clearError();
    });
    input.addEventListener('focus', () => requestAnimationFrame(() => input.select()));
    fit();
  });
  unique.addEventListener('change', clearError);

  function clearError() {
    errorEl.textContent = '';
    Object.values(fields).forEach(i => i.removeAttribute('aria-invalid'));
  }
  function fail(message, ...bad) {
    errorEl.textContent = message;
    bad.forEach(i => i.setAttribute('aria-invalid', 'true'));
    bad[0].focus();
  }

  function read() {
    const v = Object.fromEntries(Object.entries(fields).map(([k, i]) => [k, i.value === '' ? NaN : Number(i.value)]));
    const nf = new Intl.NumberFormat('pt-BR');
    if (Object.values(v).some(Number.isNaN)) {
      const empty = Object.values(fields).find(i => i.value === '');
      return fail('Preencha todos os campos com números inteiros.', empty);
    }
    if (v.count < 1 || v.count > LIMITS.maxCount) return fail(`A quantidade deve estar entre 1 e ${LIMITS.maxCount}.`, fields.count);
    if (v.min > v.max) return fail('O valor inicial não pode ser maior que o final.', fields.min, fields.max);
    const size = v.max - v.min + 1;
    if (unique.checked && v.count > size)
      return fail(`Só existem ${nf.format(size)} números diferentes entre ${nf.format(v.min)} e ${nf.format(v.max)}.`, fields.count);
    return { ...v, unique: unique.checked };
  }

  function show(view) {
    const toResult = view === 'result';
    form.classList.toggle('is-active', !toResult);
    result.classList.toggle('is-active', toResult);
    form.inert = toResult; result.inert = !toResult;
    (toResult ? $('#result-title') : fields.count).focus({ preventScroll: true });
  }

  async function run() {
    busy = true;
    actions.classList.remove('is-visible'); actions.inert = true;
    roundEl.textContent = `${round}º resultado`;
    const numbers = draw(settings);
    const nf = new Intl.NumberFormat('pt-BR');
    balls.replaceChildren(...numbers.map(n => {
      const li = document.createElement('li');
      li.className = 'ball';
      li.innerHTML = `<span class="ball__shape" aria-hidden="true"></span><span class="ball__value">${nf.format(n)}</span>`;
      return li;
    }));
    live.textContent = '';
    await NumbersMotion.revealAll([...balls.children]);
    live.textContent = `${round}º resultado: ${numbers.join(', ')}`;
    actions.inert = false; actions.classList.add('is-visible');
    busy = false;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy) return;
    const s = read();
    if (!s) return;
    settings = s; round = 1;
    balls.replaceChildren(); actions.classList.remove('is-visible'); actions.inert = true;
    show('result'); run();
  });

  $('#again').addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    await balls.animate({ opacity: [1, 0] }, { duration: 140, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'forwards' }).finished;
    balls.getAnimations().forEach(a => a.cancel());
    round += 1; run();
  });

  $('#edit').addEventListener('click', () => { if (!busy) { round = 0; show('form'); } });

  result.inert = true;
})();
