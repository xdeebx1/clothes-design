function x(t, n, o, e, a, s, c) {
  let T = n.filter((u) => u.side === o),
    m = null,
    d = 1e9;
  for (let u of [3.5, 0]) {
    for (let i = 0; i < 14; i++)
      for (let b = -4; b <= 4; b++) {
        let f = s + b * e * 0.42,
          l = c + (i === 0 ? 0 : i === 1 ? 5 : (1 - i) * 4.5),
          w = 0;
        for (let [r, p] of [
          [0, 0],
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ])
          t(f + r * (e * 0.46 + u), l + p * a * 0.46) || w++;
        if (w) continue;
        let g = 0;
        for (let r of T)
          g +=
            (Math.max(0, (r.w + e) / 2 - Math.abs(r.x - f)) *
              Math.max(0, (r.w * r.asp + a) / 2 - Math.abs(r.y - l))) /
            (e * a);
        let M = g * 40 + Math.hypot((f - s) * 1.5, (l - c) * 0.8) * 0.12 + (l > c ? 0.8 : 0);
        M < d && ((d = M), (m = [f, l]));
      }
    if (m) break;
  }
  return m || [s, c];
}
var y = globalThis.CHUNKS || {},
  h = new Map(),
  k = (t) =>
    new Promise((n) => {
      let o = () => {
          (clearTimeout(e), removeEventListener("online", o), n());
        },
        e = setTimeout(o, t);
      addEventListener("online", o);
    });
async function v(t) {
  for (let n = 0; ; n++) {
    let o = new AbortController(),
      e = setTimeout(() => o.abort(), 2e4);
    try {
      let a = await fetch(t, { signal: o.signal });
      if (!a.ok) throw a.status;
      if (a.body) {
        let s = a.body.getReader();
        for (; !(await s.read()).done;) (clearTimeout(e), (e = setTimeout(() => o.abort(), 2e4)));
      } else await a.arrayBuffer();
      return;
    } catch {
      await k(Math.min(8e3, 400 * 2 ** n));
    } finally {
      clearTimeout(e);
    }
  }
}
var L = (t) => (h.has(t) || h.set(t, Promise.all((y[t] || []).map(v))), h.get(t));
export { x as a, L as b };
