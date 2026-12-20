/* Lógica do sorteio — sem DOM. Usa crypto para sorteio uniforme (sem viés de módulo). */
(function (g) {
  const LIMITS = { maxCount: 100, maxDigits: 7 };

  function randomInt(min, max) {
    const range = max - min + 1, top = 0x100000000, limit = top - (top % range), buf = new Uint32Array(1);
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return min + (x % range);
  }

  function draw({ count, min, max, unique }) {
    const size = max - min + 1;
    if (!unique) return Array.from({ length: count }, () => randomInt(min, max));
    if (count > size) throw new RangeError('count > size');
    if (size <= count * 2) { // intervalo pequeno: embaralha (Fisher-Yates parcial)
      const pool = Array.from({ length: size }, (_, i) => min + i);
      for (let i = 0; i < count; i++) {
        const j = i + randomInt(0, size - 1 - i);
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, count);
    }
    const seen = new Set();
    while (seen.size < count) seen.add(randomInt(min, max));
    return [...seen];
  }

  g.NumbersDraw = { draw, LIMITS };
})(window);
