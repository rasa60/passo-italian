// Minimal FSRS-4.5 scheduler (https://github.com/open-spaced-repetition/fsrs4anki/wiki).
// Card: { s: stability (days), d: difficulty 1..10, due: ms, last: ms, reps, lapses }
// Ratings: 1 Again, 2 Hard, 3 Good, 4 Easy.
(function () {
  const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367,
             1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
  const DECAY = -0.5, FACTOR = 19 / 81, DAY = 864e5, MIN = 6e4;
  const clampD = d => Math.min(10, Math.max(1, d));
  const initD = g => clampD(W[4] - (g - 3) * W[5]);

  function retrievability(c, now) {
    if (!c || !c.last) return 0;
    const t = Math.max(0, (now - c.last) / DAY);
    return Math.pow(1 + FACTOR * t / c.s, DECAY);
  }
  function intervalDays(s, retention) {
    const i = s / FACTOR * (Math.pow(retention, 1 / DECAY) - 1);
    return Math.min(36500, Math.max(1, Math.round(i)));
  }

  // Returns the updated card. Failed cards (and new cards rated Again/Hard) come back
  // in a few minutes inside the same session, the way learning steps work in Anki.
  function review(card, g, now, retention) {
    const c = Object.assign({ reps: 0, lapses: 0 }, card);
    if (!c.last) {
      c.s = W[g - 1];
      c.d = initD(g);
    } else {
      const r = retrievability(c, now);
      const nd = c.d - W[6] * (g - 3);
      c.d = clampD(W[7] * initD(4) + (1 - W[7]) * nd);
      if (g === 1) {
        c.lapses++;
        c.s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
      } else {
        const hard = g === 2 ? W[15] : 1, easy = g === 4 ? W[16] : 1;
        c.s = c.s * (1 + Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy);
      }
    }
    c.reps++;
    c.last = now;
    if (g === 1) c.due = now + MIN;
    else if (g === 2 && c.reps === 1) c.due = now + 5 * MIN;
    else c.due = now + intervalDays(c.s, retention) * DAY;
    c.lastGrade = g;
    return c;
  }

  // Human-readable preview for the rating buttons.
  function preview(card, now, retention) {
    return [1, 2, 3, 4].map(g => {
      const ms = review(card, g, now, retention).due - now;
      if (ms < 36e5) return Math.round(ms / MIN) + 'm';
      const d = Math.round(ms / DAY);
      return d < 31 ? d + 'd' : d < 365 ? Math.round(d / 30) + 'mo' : (d / 365).toFixed(1) + 'y';
    });
  }

  window.FSRS = { review, preview, retrievability, DAY };
})();
