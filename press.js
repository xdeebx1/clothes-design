import { a as f, b as i, c } from "./c/pixel-buffer.js";
import "./c/cjs-interop.js";
var n = new Map();
onmessage = ({ data: s }) => {
  let { k: e, i: o } = s,
    a = e + " " + o;
  if (s.end) {
    for (let t of n.keys()) t.startsWith(e + " ") && n.delete(t);
    return;
  }
  if (s.b) {
    let t = f(new Uint8Array(s.b), s.W, s.h);
    return (n.set(a, { px: t, W: s.W, h: s.h }), postMessage({ k: e, i: o, g: i(t, s.W, s.h) }));
  }
  let r = n.get(a),
    p = c(r.px, r.W, r.h, s.q, s.last);
  postMessage({ k: e, i: o, p }, [p.z.buffer]);
};
