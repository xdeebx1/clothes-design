var X = new Uint8Array(259),
  L = new Uint8Array(29),
  S = new Uint16Array(29),
  q = new Uint8Array(30),
  Y = new Uint16Array(30),
  O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
{
  let e = 3;
  for (let o = 0; o < 28; o++) {
    ((L[o] = o < 8 ? 0 : (o >> 2) - 1), (S[o] = e));
    for (let i = 0; i < 1 << L[o] && e + i < 259; i++) X[e + i] = o;
    e += 1 << L[o];
  }
  ((S[28] = 258), (X[258] = 28), (e = 1));
  for (let o = 0; o < 30; o++) ((q[o] = o < 4 ? 0 : (o >> 1) - 1), (Y[o] = e), (e += 1 << q[o]));
}
var Q = (e) => {
    let o = 31 - Math.clz32(e);
    if (e < 5) return e - 1;
    let i = 31 - Math.clz32(e - 1);
    return 2 * i + (((e - 1) >> (i - 1)) & 1);
  },
  J = new Int32Array(256);
for (let e = 0; e < 256; e++) {
  let o = e;
  for (let i = 0; i < 8; i++) o = o & 1 ? 3988292384 ^ (o >>> 1) : o >>> 1;
  J[e] = o;
}
var V = (e, o, i) => {
    let f = -1;
    for (let c = o; c < i; c++) f = J[(f ^ e[c]) & 255] ^ (f >>> 8);
    return (f ^ -1) >>> 0;
  },
  Z = (e) => {
    let o = 1,
      i = 0,
      f = 0,
      c = e.length;
    for (; f < c;) {
      let l = Math.min(c, f + 3800);
      for (; f < l; f++) ((o += e[f]), (i += o));
      ((o %= 65521), (i %= 65521));
    }
    return [o, i];
  };
function G(e, o, i) {
  let f = new Uint8Array(o),
    c = [];
  for (let t = 0; t < o; t++) e[t] && c.push(t);
  if (!c.length) return ((f[0] = 1), f);
  if (c.length === 1) return ((f[c[0]] = 1), (f[c[0] ? 0 : 1] = 1), f);
  c.sort((t, y) => e[t] - e[y] || t - y);
  let l = c.length,
    w = new Float64Array(l * 2),
    A = new Int32Array(l * 2);
  for (let t = 0; t < l; t++) w[t] = e[c[t]];
  let h = 0,
    s = l;
  for (let t = l; t < 2 * l - 1; t++) {
    let y = 0;
    for (let x = 0; x < 2; x++) {
      let U = h < l && (s >= t || w[h] <= w[s]) ? h++ : s++;
      ((y += w[U]), (A[U] = t));
    }
    w[t] = y;
  }
  let u = new Uint8Array(l * 2),
    a = new Int32Array(64);
  for (let t = 2 * l - 3; t >= 0; t--) ((u[t] = u[A[t]] + 1), t < l && a[Math.min(i, u[t])]++);
  let r = 0;
  for (let t = 1; t <= i; t++) r += a[t] * 2 ** (i - t);
  for (; r > 2 ** i;) {
    let t = i - 1;
    for (; !a[t];) t--;
    (a[t]--, (a[t + 1] += 2), a[i]--, r--);
  }
  let p = 0;
  for (let t = i; t > 0; t--) for (let y = a[t]; y > 0; y--) f[c[p++]] = t;
  return f;
}
function H(e) {
  let o = e.length,
    i = new Uint16Array(17),
    f = new Uint16Array(17),
    c = new Uint16Array(o);
  for (let l = 0; l < o; l++) i[e[l]]++;
  i[0] = 0;
  for (let l = 1, w = 0; l < 17; l++) ((w = (w + i[l - 1]) << 1), (f[l] = w));
  for (let l = 0; l < o; l++) {
    let w = e[l];
    if (!w) continue;
    let A = f[w]++,
      h = 0;
    for (; w--;) ((h = (h << 1) | (A & 1)), (A >>= 1));
    c[l] = h;
  }
  return c;
}
function K(e, o) {
  let i = e.length,
    f = new Uint8Array(i + (i >> 3) + 1024),
    c = new Int32Array(32768).fill(-1),
    l = new Uint32Array(65536),
    w = new Uint32Array(286),
    A = new Uint32Array(30),
    h = 0,
    s = 0,
    u = 0,
    a = 0,
    r = (x, U) => {
      for (s |= x << u, u += U; u >= 8;) ((f[h++] = s), (s >>>= 8), (u -= 8));
    },
    p = (x) => {
      w[256] = 1;
      let U = G(w, 286, 15),
        n = G(A, 30, 15),
        M = H(U),
        z = H(n),
        I = 286,
        k = 30;
      for (; I > 257 && !U[I - 1];) I--;
      for (; k > 1 && !n[k - 1];) k--;
      let m = new Uint8Array(I + k);
      (m.set(U.subarray(0, I)), m.set(n.subarray(0, k), I));
      let d = [],
        N = new Uint32Array(19);
      for (let B = 0; B < m.length;) {
        let D = m[B],
          g = 1;
        for (; B + g < m.length && m[B + g] === D;) g++;
        if (((B += g), D))
          for (d.push([D, 0, 0]), g--; g > 2;) {
            let j = Math.min(g, 6);
            (d.push([16, j - 3, 2]), (g -= j));
          }
        else {
          for (; g > 10;) {
            let j = Math.min(g, 138);
            (d.push([18, j - 11, 7]), (g -= j));
          }
          g > 2 && (d.push([17, g - 3, 3]), (g = 0));
        }
        for (; g-- > 0;) d.push([D, 0, 0]);
      }
      for (let B of d) N[B[0]]++;
      let E = G(N, 19, 7),
        T = H(E),
        R = 19;
      for (; R > 4 && !E[O[R - 1]];) R--;
      (r(x ? 1 : 0, 1), r(2, 2), r(I - 257, 5), r(k - 1, 5), r(R - 4, 4));
      for (let B = 0; B < R; B++) r(E[O[B]], 3);
      for (let [B, D, g] of d) (r(T[B], E[B]), g && r(D, g));
      for (let B = 0; B < a; B++) {
        let D = l[B];
        if (D < 256) {
          let g = U[D];
          for (s |= M[D] << u, u += g; u >= 8;) ((f[h++] = s), (s >>>= 8), (u -= 8));
        } else {
          let g = D >>> 16,
            j = D & 65535,
            v = X[g],
            C = Q(j);
          (r(M[257 + v], U[257 + v]),
            L[v] && r(g - S[v], L[v]),
            r(z[C], n[C]),
            q[C] && r(j - Y[C], q[C]));
        }
      }
      (r(M[256], U[256]), (a = 0), w.fill(0), A.fill(0));
    },
    t = 0,
    y = i - 8;
  for (; t < i;) {
    if (t < y) {
      let x = e[t] | (e[t + 1] << 8) | (e[t + 2] << 16) | (e[t + 3] << 24),
        U = Math.imul(x, 2654435761) >>> 17,
        n = c[U];
      if (
        ((c[U] = t),
        n >= 0 &&
          t - n < 32768 &&
          e[n] === e[t] &&
          e[n + 1] === e[t + 1] &&
          e[n + 2] === e[t + 2] &&
          e[n + 3] === e[t + 3])
      ) {
        let M = 4,
          z = Math.min(258, i - t);
        for (; M < z && e[n + M] === e[t + M];) M++;
        ((l[a++] = (M << 16) | (t - n)),
          w[257 + X[M]]++,
          A[Q(t - n)]++,
          (t += M),
          a > 65530 && p(!1));
        continue;
      }
    }
    ((l[a++] = e[t]), w[e[t++]]++, a > 65530 && p(!1));
  }
  return (
    p(o),
    o
      ? u && r(0, 8 - u)
      : (r(0, 3), u && r(0, 8 - u), (f[h++] = 0), (f[h++] = 0), (f[h++] = 255), (f[h++] = 255)),
    f.slice(0, h)
  );
}
function _(e, o, i) {
  let f = new Uint8Array(o * i * 4),
    c = new Uint32Array(e.buffer, e.byteOffset, o * i),
    l = new Uint32Array(f.buffer);
  for (let w = 0; w < i; w++) {
    let A = (i - 1 - w) * o,
      h = w * o;
    for (let s = h + o; h < s; A++, h++) {
      let u = c[A],
        a = u >>> 24;
      if (a === 255) l[h] = u;
      else if (a) {
        let r = 255 / a,
          p = ((u & 255) * r + 0.5) | 0,
          t = (((u >> 8) & 255) * r + 0.5) | 0,
          y = (((u >> 16) & 255) * r + 0.5) | 0;
        l[h] =
          (p > 255 ? 255 : p) |
          ((t > 255 ? 255 : t) << 8) |
          ((y > 255 ? 255 : y) << 16) |
          (a << 24);
      }
    }
  }
  return f;
}
function P(e, o, i, f, c = 1) {
  let l = o * 4,
    w = Math.ceil(i / c),
    A = new Uint8Array((l + 1) * w),
    h = new Uint8Array(256);
  for (let r = 0; r < 256; r++) h[r] = f < 2 ? r : Math.min(255, Math.round(r / f) * f);
  let s = e;
  if (f > 1) {
    s = new Uint8Array(e.length);
    for (let r = 0; r < e.length; r += 4)
      ((s[r] = h[e[r]]), (s[r + 1] = h[e[r + 1]]), (s[r + 2] = h[e[r + 2]]), (s[r + 3] = e[r + 3]));
  }
  let u = (r, p) => {
      let t = 0,
        y = p * l,
        x = y - l,
        U = 28;
      for (let n = 4; n < l; n += U)
        for (let M = n; M < n + 3; M++) {
          let z = s[y + M],
            I = s[y + M - 4],
            k = p ? s[x + M] : 0,
            m = p ? s[x + M - 4] : 0,
            d;
          if (r === 1) d = z - I;
          else if (r === 2) d = z - k;
          else if (r === 3) d = z - ((I + k) >> 1);
          else {
            let N = I + k - m,
              E = Math.abs(N - I),
              T = Math.abs(N - k),
              R = Math.abs(N - m);
            d = z - (E <= T && E <= R ? I : T <= R ? k : m);
          }
          t += d < 0 ? -d : d;
        }
      return t;
    },
    a = 1;
  for (let r = 0; r < w; r++) {
    let p = r * c,
      t = p * l,
      y = t - l,
      x = r * (l + 1);
    if (!p) a = 1;
    else if (r % 6 === 1 || c > 1) {
      let n = 1e18;
      for (let M of [1, 2, 3, 4]) {
        let z = u(M, p);
        z < n && ((n = z), (a = M));
      }
    }
    A[x] = a;
    let U = x + 1;
    if (a === 1) {
      for (let n = 0; n < 4; n++) A[U + n] = s[t + n];
      for (let n = 4; n < l; n++) A[U + n] = s[t + n] - s[t + n - 4];
    } else if (a === 2) for (let n = 0; n < l; n++) A[U + n] = s[t + n] - s[y + n];
    else if (a === 3) {
      for (let n = 0; n < 4; n++) A[U + n] = s[t + n] - (s[y + n] >> 1);
      for (let n = 4; n < l; n++) A[U + n] = s[t + n] - ((s[t + n - 4] + s[y + n]) >> 1);
    } else {
      for (let n = 0; n < 4; n++) A[U + n] = s[t + n] - s[y + n];
      for (let n = 4; n < l; n++) {
        let M = s[t + n - 4],
          z = s[y + n],
          I = s[y + n - 4],
          k = z - I,
          m = M - I,
          d = k < 0 ? -k : k,
          N = m < 0 ? -m : m,
          E = k + m < 0 ? -k - m : k + m;
        A[U + n] = s[t + n] - (d <= N && d <= E ? M : N <= E ? z : I);
      }
    }
  }
  return A;
}
var $ = (e, o, i) =>
  [1, 2, 3, 4].map((f) => {
    let c = i > 20 ? 10 : 1,
      l = P(e, o, i, f, c);
    return (K(l, !0).length * i) / Math.ceil(i / c);
  });
function b(e, o, i, f, c) {
  let l = P(e, o, i, f);
  return { z: K(l, c), n: l.length, a: Z(l) };
}
function F(e, o, i) {
  let f = [],
    c = (s) => [s >>> 24, (s >>> 16) & 255, (s >>> 8) & 255, s & 255],
    l = (s, ...u) => {
      let a = u.reduce((t, y) => t + y.length, 0),
        r = new Uint8Array(a + 12);
      r.set(c(a));
      for (let t = 0; t < 4; t++) r[4 + t] = s.charCodeAt(t);
      let p = 8;
      for (let t of u) (r.set(t, p), (p += t.length));
      (r.set(c(V(r, 4, a + 8)), a + 8), f.push(r));
    };
  (f.push(new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])),
    l("IHDR", [...c(e), ...c(o), 8, 6, 0, 0, 0]),
    l("sRGB", [0]));
  let A = 1,
    h = 0;
  return (
    i.forEach((s, u) => {
      let a = s.n % 65521,
        [r, p] = s.a;
      ((h = (h + p + (A - 1 + 65521) * a) % 65521),
        (A = (A + r - 1 + 65521) % 65521),
        l("IDAT", u ? [] : [120, 1], s.z));
    }),
    l("IDAT", c((h * 65536 + A) >>> 0)),
    l("IEND"),
    new Blob(f, { type: "image/png" })
  );
}
export { _ as a, $ as b, b as c, F as d };
