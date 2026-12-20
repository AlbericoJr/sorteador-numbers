/* Animação dos números: quadrado roxo surge, gira, revela o número e some, deixando o número roxo.
   Evento raro/de deleite → pode passar de 300ms. Só transform/opacity (+blur e cor no número). */
(function (g) {
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opts = (delay, duration, easing) => ({ delay, duration, easing, fill: 'both' });

  function revealBall(li) {
    const shape = li.querySelector('.ball__shape'), value = li.querySelector('.ball__value');
    const brand = getComputedStyle(document.documentElement).getPropertyValue('--content-brand').trim();
    const inverse = getComputedStyle(document.documentElement).getPropertyValue('--content-inverse').trim();
    let anims;
    if (reduced()) { // menos movimento, não zero: só fade
      anims = [value.animate({ opacity: [0, 1], color: [brand, brand] }, opts(0, 200, 'ease'))];
    } else {
      anims = [
        shape.animate({ opacity: [0, 1], scale: [0.8, 1] }, opts(0, 220, EASE_OUT)),
        shape.animate({ rotate: ['0deg', '90deg'] }, opts(0, 620, EASE_IN_OUT)),
        value.animate({ opacity: [0, 1], filter: ['blur(4px)', 'blur(0)'], scale: [0.9, 1] }, opts(340, 200, EASE_OUT)),
        shape.animate({ opacity: [1, 0], scale: [1, 0.85] }, opts(700, 220, EASE_OUT)),
        value.animate({ color: [inverse, brand] }, opts(700, 220, 'ease'))
      ];
    }
    return Promise.all(anims.map(a => a.finished)).then(() => {
      li.classList.add('is-done');
      anims.forEach(a => a.cancel());
    });
  }

  /* Escalona o início de cada número; com muitos números o intervalo encolhe. */
  function revealAll(items, onEach) {
    const step = Math.min(420, 2400 / items.length);
    return Promise.all(items.map((li, i) => new Promise(res => setTimeout(() => {
      li.scrollIntoView({ block: 'nearest' });
      revealBall(li).then(res);
      onEach && onEach(li);
    }, i * step))));
  }

  g.NumbersMotion = { revealAll };
})(window);
