import { D as r, E as o, T as s, U as i, V as a, W as n, X as u } from "./c/three.module.js";
import "./c/cjs-interop.js";
onmessage = async ({ data: t }) => {
  try {
    let e = a(await i[t]());
    e.weave = u(n[t]);
    let f = new o();
    (f.setAttribute("position", new r(e.P.slice(), 3)),
      f.setIndex(new r(e.a.ix.slice(), 1)),
      postMessage({ k: t, o: e }, [
        e.buf,
        e.P.buffer,
        e.L.buffer,
        e.U.buffer,
        e.N.buffer,
        e.J.buffer,
        e.weave.o.buffer,
      ]));
    let c = s.serialize(new s(f, { indirect: !0 }), { cloneBuffers: !1 });
    postMessage({ k: t, t: c });
  } catch (e) {
    postMessage({ k: t, e: String(e) });
  }
};
