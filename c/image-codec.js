var n = "#f00",
  b = "#0f0",
  d = "#00f",
  y = "#000",
  v = Math.PI * 2,
  J = (e) => () => (
    (e = Math.imul(e ^ (e >>> 15), 1 | e)),
    (e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)),
    ((e ^ (e >>> 14)) >>> 0) / 4294967296
  ),
  M = (e, t) => {
    for (let o = -1; o < 2; o++)
      for (let r = -1; r < 2; r++) (e.save(), e.translate(o, r), t(e), e.restore());
  },
  C = (e, t, o, r, l, a) =>
    M(e, () => {
      (e.translate(t, o), e.rotate(r), e.scale(l, l), a(e));
    }),
  A = (e, t, o, r, l, a) => {
    ((e.fillStyle = t), e.fillRect(o, r, l, a));
  },
  T = (e, t, o, r, l) => {
    ((e.fillStyle = t), e.beginPath(), e.arc(o, r, l, 0, v), e.fill());
  },
  W = (e, t, o) => {
    ((e.fillStyle = t),
      e.beginPath(),
      o.forEach(([r, l], a) => (a ? e.lineTo(r, l) : e.moveTo(r, l))),
      e.closePath(),
      e.fill());
  },
  w = (e, t, o, r, l, a = -Math.PI / 2) =>
    W(
      e,
      t,
      Array.from({ length: o * 2 }, (i, f) => {
        let h = a + (f * Math.PI) / o,
          c = f % 2 ? l : r;
        return [Math.cos(h) * c, Math.sin(h) * c];
      }),
    ),
  D = (e, t) => {
    ((e.fillStyle = t),
      e.beginPath(),
      e.moveTo(0, 0.95),
      e.bezierCurveTo(-1.5, -0.1, -0.85, -1.05, 0, -0.42),
      e.bezierCurveTo(0.85, -1.05, 1.5, -0.1, 0, 0.95),
      e.fill());
  },
  F = (e, t, o, r = 7) => {
    e.fillStyle = t;
    for (let l = 0; l < r; l++)
      (e.save(),
        e.rotate((l * v) / r),
        e.beginPath(),
        e.ellipse(0, -0.6, 0.27, 0.4, 0, 0, v),
        e.fill(),
        e.restore());
    T(e, o, 0, 0, 0.27);
  },
  N = (e, t) => {
    e.fillStyle = t;
    for (let o of [-1, 1])
      (e.beginPath(),
        e.moveTo(o * 0.1, 0.02),
        e.bezierCurveTo(o * 0.45, -0.62, o * 1.05, -0.72, o * 1, -0.18),
        e.bezierCurveTo(o * 0.98, 0.34, o * 0.55, 0.3, o * 0.1, 0.1),
        e.fill(),
        e.beginPath(),
        e.moveTo(o * 0.04, 0.12),
        e.quadraticCurveTo(o * 0.22, 0.52, o * 0.66, 0.92),
        e.lineTo(o * 0.36, 0.86),
        e.lineTo(o * 0.22, 1.06),
        e.quadraticCurveTo(o * 0.04, 0.6, o * 0.02, 0.2),
        e.fill());
    ((e.fillStyle = y),
      e.beginPath(),
      e.ellipse(0, 0.04, 0.225, 0.225, 0, 0, v),
      e.fill(),
      (e.fillStyle = t),
      e.beginPath(),
      e.ellipse(0, 0.04, 0.155, 0.165, 0, 0, v),
      e.fill());
  },
  U = (e) => {
    ((e.strokeStyle = d), (e.lineWidth = 0.085), (e.lineCap = e.lineJoin = "round"));
    for (let t of [-0.12, 0.2])
      (e.beginPath(), e.moveTo(t, 0.55), e.lineTo(t, 0.98), e.lineTo(t + 0.17, 0.98), e.stroke());
    ((e.fillStyle = n),
      e.beginPath(),
      e.moveTo(-1.02, -0.02),
      e.bezierCurveTo(-0.62, 0.02, -0.45, -0.12, -0.05, -0.1),
      e.bezierCurveTo(0.3, -0.12, 0.22, -0.42, 0.22, -0.72),
      e.bezierCurveTo(0.22, -1.12, 0.74, -1.12, 0.74, -0.72),
      e.bezierCurveTo(0.72, -0.4, 0.72, -0.1, 0.66, 0.16),
      e.bezierCurveTo(0.56, 0.6, 0.1, 0.7, -0.24, 0.6),
      e.bezierCurveTo(-0.62, 0.5, -0.8, 0.24, -1.02, -0.02),
      e.fill(),
      W(e, d, [
        [0.7, -0.86],
        [1.12, -0.68],
        [0.7, -0.62],
      ]),
      T(e, y, 0.56, -0.78, 0.058),
      (e.strokeStyle = y),
      (e.lineWidth = 0.05),
      e.beginPath(),
      e.moveTo(-0.44, 0.16),
      e.quadraticCurveTo(-0.1, 0.42, 0.24, 0.12),
      e.stroke(),
      e.save(),
      e.translate(0.46, -0.3),
      e.scale(0.4, 0.4),
      (e.strokeStyle = y),
      N(e, b),
      e.restore());
  },
  Q = (e) => {
    ((e.fillStyle = n),
      e.beginPath(),
      e.moveTo(-1.02, -0.16),
      e.bezierCurveTo(-0.7, 0.02, -0.3, -0.3, 0.1, 0.02),
      e.bezierCurveTo(0.42, 0.2, 0.62, -0.06, 0.46, -0.32),
      e.bezierCurveTo(0.26, -0.62, 0.3, -1.02, 0.66, -1),
      e.bezierCurveTo(0.88, -0.98, 0.94, -0.8, 0.88, -0.66),
      e.bezierCurveTo(0.72, -0.8, 0.52, -0.72, 0.66, -0.42),
      e.bezierCurveTo(0.92, 0.06, 0.8, 0.66, 0.06, 0.66),
      e.bezierCurveTo(-0.55, 0.66, -0.92, 0.32, -1.02, -0.16),
      e.fill(),
      W(e, b, [
        [0.84, -0.88],
        [1.16, -0.66],
        [0.84, -0.62],
      ]),
      T(e, y, 0.74, -0.82, 0.045),
      (e.strokeStyle = y),
      (e.lineWidth = 0.05),
      (e.lineCap = "round"));
    for (let [t, o, r, l] of [
      [-0.62, 0.14, -0.14, 0.44],
      [-0.4, 0.02, 0.1, 0.32],
    ])
      (e.beginPath(),
        e.moveTo(t, o),
        e.quadraticCurveTo((t + r) / 2 - 0.05, l, r, l - 0.05),
        e.stroke());
  },
  m = (e, t, o) => {
    let r = J(e),
      l = [];
    for (let a = 0; a < 9e3 && l.length < t; a++) {
      let i = r(),
        f = r();
      l.every((h) => {
        let c = Math.abs(h[0] - i),
          s = Math.abs(h[1] - f);
        return ((c = Math.min(c, 1 - c)), (s = Math.min(s, 1 - s)), c * c + s * s > o * o);
      }) && l.push([i, f, r(), r()]);
    }
    return l;
  },
  j = (e) => {
    let t = J(e),
      o = new Float32Array(4096).map(() => t());
    return (r, l, a) => {
      let i = Math.floor(r),
        f = Math.floor(l),
        h = r - i,
        c = l - f,
        s = h * h * (3 - 2 * h),
        P = c * c * (3 - 2 * c),
        E = (B, I) => o[((((B % a) + a) % a) + (((I % a) + a) % a) * 61) & 4095];
      return (
        (E(i, f) * (1 - s) + E(i + 1, f) * s) * (1 - P) +
        (E(i, f + 1) * (1 - s) + E(i + 1, f + 1) * s) * P
      );
    };
  },
  q = (e, t, o) => {
    let r = e.createImageData(t, t),
      l = r.data;
    for (let a = 0, i = 0; a < t; a++)
      for (let f = 0; f < t; f++, i += 4) {
        let [h, c, s] = o((f + 0.5) / t, (a + 0.5) / t);
        ((l[i] = h * 255), (l[i + 1] = c * 255), (l[i + 2] = s * 255), (l[i + 3] = 255));
      }
    e.putImageData(r, 0, 0);
  },
  u = (e, t, o) => ((o = Math.max(0, Math.min(1, (o - e) / (t - e)))), o * o * (3 - 2 * o)),
  H = (e, t, o, r, l = 0.75) => {
    let a = (H[e] ||= (() => {
        let B = J(e);
        return Array.from({ length: t * t }, () => [B(), B(), B()]);
      })()),
      i = o * t,
      f = r * t,
      h = Math.floor(i),
      c = Math.floor(f),
      s = 9,
      P = 9,
      E = 0;
    for (let B = -1; B < 2; B++)
      for (let I = -1; I < 2; I++) {
        let R = ((c + I + t) % t) * t + ((h + B + t) % t),
          O = a[R],
          _ = h + B + 0.5 + (O[0] - 0.5) * l - i,
          G = c + I + 0.5 + (O[1] - 0.5) * l - f,
          L = Math.sqrt(_ * _ + G * G);
        L < s ? ((P = s), (s = L), (E = R)) : L < P && (P = L);
      }
    return [s, P, a[E][2]];
  },
  V = (e, t, o, r, l, a, i = 0) => {
    ((e.strokeStyle = a), (e.lineWidth = l), e.beginPath());
    for (let f = -4; f <= 104; f++) {
      let h = f / 100,
        c = t + Math.sin(h * v * r + i) * o;
      f > -4 ? e.lineTo(h, c) : e.moveTo(h, c);
    }
    e.stroke();
  },
  k = "#e5432d",
  p = "#ffc531",
  S = "#2d5bff",
  X = "#1f9d55",
  x = "#ff9ec0",
  Y = "#ffffff",
  z = "#1b1b1f",
  Z = "#fff4e0",
  K = [
    [
      "stripes",
      "\u0645\u062E\u0637\u0637",
      9,
      [z],
      (e) => {
        (A(e, n, 0, 0.12, 1, 0.2), A(e, n, 0, 0.62, 1, 0.2));
      },
    ],
    [
      "breton",
      "\u0628\u062D\u0631\u064A",
      8,
      [S],
      (e) => {
        for (let t = 0; t < 4; t++) A(e, n, 0, t / 4 + 0.08, 1, 0.085);
      },
    ],
    [
      "rugby",
      "\u0631\u062C\u0628\u064A",
      22,
      [S, p],
      (e) => {
        (A(e, n, 0, 0, 1, 0.42), A(e, b, 0, 0.66, 1, 0.1));
      },
    ],
    [
      "pin",
      "\u062E\u0637 \u0631\u0641\u064A\u0639",
      6,
      [Y],
      (e) => {
        for (let t = 0; t < 3; t++) A(e, n, t / 3 + 0.15, 0, 0.035, 1);
      },
    ],
    ["kit", "\u0637\u0648\u0644\u064A", 13, [k], (e) => A(e, n, 0.25, 0, 0.5, 1)],
    [
      "retro",
      "\u0631\u064A\u062A\u0631\u0648",
      60,
      [k, p, S],
      (e) => {
        (A(e, n, 0, 0.4, 1, 0.06), A(e, b, 0, 0.47, 1, 0.06), A(e, d, 0, 0.54, 1, 0.06));
      },
    ],
    [
      "sash",
      "\u0634\u0631\u064A\u0637 \u0645\u0627\u064A\u0644",
      90,
      [k, Y],
      (e) => {
        (e.translate(0.5, 0.5),
          e.rotate(-0.92),
          A(e, n, -1.5, -0.075, 3, 0.15),
          A(e, b, -1.5, -0.1, 3, 0.014),
          A(e, b, -1.5, 0.086, 3, 0.014));
      },
    ],
    [
      "check",
      "\u0634\u0637\u0631\u0646\u062C",
      10,
      [z],
      (e) => {
        (A(e, n, 0, 0, 0.5, 0.5), A(e, n, 0.5, 0.5, 0.5, 0.5));
      },
    ],
    [
      "checkS",
      "\u0645\u0631\u0628\u0639\u0627\u062A",
      22,
      [k, p, S],
      (e) => {
        let t = [n, y, b, y, d, y, n, y];
        for (let o = 0; o < 8; o++)
          for (let r = 0; r < 8; r++)
            (r + o) % 2 && A(e, [n, b, d][((r + o * 3) >> 1) % 3], r / 8, o / 8, 1 / 8, 1 / 8);
      },
    ],
    [
      "gingham",
      "\u0643\u0627\u0631\u0648\u0647 \u0646\u0627\u0639\u0645",
      5,
      [k],
      (e, t) =>
        q(e, t, (o, r) => {
          let l = o < 0.5,
            a = r < 0.5;
          return [l && a ? 1 : l || a ? 0.48 : 0, 0, 0];
        }),
    ],
    [
      "plaid",
      "\u0643\u0627\u0631\u0648\u0647\u0627\u062A",
      17,
      [k, z, p],
      (e, t) =>
        q(e, t, (o, r) => {
          let l = (s) => (s < 0.34 ? 1 : 0),
            a = (s) => ((s > 0.4 && s < 0.44) || (s > 0.9 && s < 0.94) ? 1 : 0),
            i = (s) => (s > 0.655 && s < 0.675 ? 1 : 0),
            f = Math.max(i(o), i(r)) * 0.9,
            h = Math.min(1, (a(o) + a(r)) * 0.62) * (1 - f);
          return [Math.min(1, (l(o) + l(r)) * 0.5) * (1 - h) * (1 - f), h, f];
        }),
    ],
    [
      "tartan",
      "\u0627\u0633\u0643\u062A\u0644\u0646\u062F\u064A",
      20,
      [X, z, k],
      (e, t) =>
        q(e, t, (o, r) => {
          let l = (s) => (s > 0.1 && s < 0.46 ? 1 : 0),
            a = (s) => ((s > 0.52 && s < 0.62) || s > 0.94 ? 1 : 0),
            i = (s) => (s > 0.27 && s < 0.295 ? 1 : 0),
            f = Math.max(i(o), i(r)),
            h = Math.min(1, (a(o) + a(r)) * 0.6) * (1 - f);
          return [Math.min(1, (l(o) + l(r)) * 0.52) * (1 - h) * (1 - f), h, f];
        }),
    ],
    [
      "pane",
      "\u0634\u0628\u0627\u0643",
      9,
      [z],
      (e) => {
        (A(e, n, 0.48, 0, 0.035, 1), A(e, n, 0, 0.48, 1, 0.035));
      },
    ],
    [
      "argyle",
      "\u0645\u0639\u064A\u0646\u0627\u062A",
      14,
      [S, p, z],
      (e) => {
        (W(e, n, [
          [0.25, 0],
          [0.5, 0.5],
          [0.25, 1],
          [0, 0.5],
        ]),
          W(e, b, [
            [0.75, 0],
            [1, 0.5],
            [0.75, 1],
            [0.5, 0.5],
          ]),
          (e.strokeStyle = d),
          (e.lineWidth = 0.012),
          e.setLineDash([0.03, 0.02]));
        for (let [t, o] of [
          [-0.25, 1],
          [0.25, 1],
          [0.75, 1],
          [-0.25, -1],
          [0.25, -1],
          [0.75, -1],
        ])
          (e.beginPath(), e.moveTo(t, o > 0 ? 0 : 1), e.lineTo(t + 0.5, o > 0 ? 1 : 0), e.stroke());
      },
    ],
    [
      "hound",
      "\u0628\u064A\u064A\u0647 \u062F\u0648 \u0628\u0648\u0644",
      5,
      [z],
      (e, t) =>
        q(e, t, (o, r) => {
          let l = 0;
          for (let a = 0; a < 9; a++) {
            let i = (o * 8 + (((a % 3) - 1) * 2.6) / t + 8) % 8,
              f = (r * 8 + ((((a / 3) | 0) - 1) * 2.6) / t + 8) % 8,
              h = i < 4,
              c = f < 4;
            l += h === c || (i + f) % 4 < 2 ? +h : +c;
          }
          return [l / 9, 0, 0];
        }),
    ],
    [
      "herring",
      "\u0639\u0638\u0645 \u0633\u0645\u0643\u0629",
      7,
      [z],
      (e) => {
        ((e.lineWidth = 0.055), (e.strokeStyle = n));
        for (let t = -4; t < 14; t++) {
          let o = t / 8;
          (e.beginPath(),
            e.moveTo(0, o),
            e.lineTo(0.5, o + 0.5),
            e.stroke(),
            e.beginPath(),
            e.moveTo(0.5, o + 0.5 + 0.0625),
            e.lineTo(1, o + 0.0625),
            e.stroke());
        }
      },
    ],
    [
      "zig",
      "\u0632\u062C\u0632\u0627\u062C",
      14,
      [S, p],
      (e) => {
        e.lineWidth = 0.11;
        for (let [t, o] of [
          [n, 0.12],
          [b, 0.62],
        ])
          for (let r of [-1, 0, 1]) {
            ((e.strokeStyle = t), e.beginPath());
            for (let l = -1; l <= 9; l++) {
              let a = l / 4,
                i = o + r + (l % 2 ? 0.22 : 0);
              l > -1 ? e.lineTo(a, i) : e.moveTo(a, i);
            }
            e.stroke();
          }
      },
    ],
    [
      "diagonal",
      "\u062E\u0637\u0648\u0637 \u0645\u0627\u064A\u0644\u0629",
      11,
      ["#2d5bff", "#ffffff"],
      (e) => {
        ((e.strokeStyle = n), (e.lineWidth = 0.2));
        for (let t = -2; t < 4; t++)
          (e.beginPath(), e.moveTo(t - 1, -1), e.lineTo(t + 2, 2), e.stroke());
        ((e.strokeStyle = b), (e.lineWidth = 0.05));
        for (let t = -2; t < 4; t++)
          (e.beginPath(), e.moveTo(t - 0.5, -1), e.lineTo(t + 2.5, 2), e.stroke());
      },
    ],
    [
      "bricks",
      "\u0637\u0648\u0628",
      14,
      ["#e5432d"],
      (e) => {
        for (let t = 0; t < 4; t++)
          for (let o = -1; o < 3; o++)
            ((e.fillStyle = n),
              e.beginPath(),
              e.roundRect(o * 0.5 + (t % 2) * 0.25 + 0.018, t * 0.25 + 0.018, 0.464, 0.214, 0.025),
              e.fill());
      },
    ],
    [
      "waves",
      "\u0623\u0645\u0648\u0627\u062C \u0628\u062D\u0631",
      13,
      ["#2d5bff", "#5cc4ff"],
      (e) => {
        for (let t = -1; t < 5; t++)
          for (let o = -1; o < 3; o++) {
            let r = o * 0.5 + (t & 1 ? 0.25 : 0),
              l = t * 0.25 + 0.3;
            T(e, y, r, l, 0.27);
            for (let [a, i] of [
              [0.245, n],
              [0.165, b],
              [0.085, n],
            ])
              ((e.strokeStyle = i),
                (e.lineWidth = 0.038),
                e.beginPath(),
                e.arc(r, l, a, Math.PI, v),
                e.stroke());
          }
      },
    ],
    [
      "pixel",
      "\u0628\u064A\u0643\u0633\u0644",
      20,
      ["#e5432d", "#2d5bff", "#ffc531"],
      (e) => {
        let t = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."],
          o = ["...##..", "..##...", ".#####.", "...##..", "..##...", ".#....."],
          r = ["...#...", "..###..", "#######", ".#####.", ".##.##.", "#.....#"],
          a = (i, f, h, c) =>
            i.forEach((s, P) =>
              [...s].forEach(
                (E, B) =>
                  E === "#" && A(e, f, (h + B) * 0.03125, (c + P) * 0.03125, 0.031875, 0.031875),
              ),
            );
        (a(t, n, 1, 1),
          a(o, b, 12, 1),
          a(r, d, 23, 1),
          a(r, d, 6, 12),
          a(t, n, 17, 12),
          a(o, b, 1, 23),
          a(r, d, 12, 23),
          a(t, n, 23, 23));
      },
    ],
    [
      "nordic",
      "\u062A\u0631\u064A\u0643\u0648",
      20,
      ["#ffffff", "#e5432d"],
      (e) => {
        let t = [
            "A.......A.......",
            ".A.....A.A.....A",
            "..A...A...A...A.",
            "...A.A.....A.A..",
            "....A.......A...",
            "................",
            "BBBBBBBBBBBBBBBB",
            "................",
            ".......A........",
            "..A...AAA...A...",
            "...AA..A..AA....",
            "...AAA.A.AAA....",
            ".A...AAAAA...A..",
            "AAAAAAABAAAAAAA.",
            ".A...AAAAA...A..",
            "...AAA.A.AAA....",
            "...AA..A..AA....",
            "..A...AAA...A...",
            ".......A........",
            "................",
            "BBBBBBBBBBBBBBBB",
            "................",
          ],
          o = 1 / t.length;
        t.forEach((r, l) =>
          [...r].forEach((a, i) => {
            if (a === ".") return;
            let f = i / 16,
              h = 1 / 16;
            e.fillStyle = a === "A" ? n : b;
            for (let c of [0, 1]) {
              e.beginPath();
              let s = f + h * (c ? 0.96 : 0.04),
                P = f + h * 0.5;
              (e.moveTo(s, l * o),
                e.lineTo(P, l * o + o * 0.42),
                e.lineTo(P, l * o + o * 1.12),
                e.lineTo(s, l * o + o * 0.7),
                e.fill());
            }
          }),
        );
      },
    ],
    [
      "fish",
      "\u0633\u0645\u0643",
      21,
      ["#5cc4ff", "#ff8a2b", "#1b1b1f"],
      (e) =>
        M(e, () => {
          for (let [t, o, r, l] of [
            [0.25, 0.16, 1, n],
            [0.75, 0.41, -1, b],
            [0.25, 0.66, 1, b],
            [0.75, 0.91, -1, n],
          ])
            (e.save(),
              e.translate(t, o),
              e.scale(0.17 * r, 0.17),
              (e.fillStyle = l),
              e.beginPath(),
              e.moveTo(1, 0),
              e.bezierCurveTo(0.55, -0.62, -0.25, -0.55, -0.62, -0.04),
              e.lineTo(-1.02, -0.42),
              e.quadraticCurveTo(-0.86, 0, -1.02, 0.42),
              e.lineTo(-0.62, 0.04),
              e.bezierCurveTo(-0.25, 0.55, 0.55, 0.62, 1, 0),
              e.fill(),
              (e.strokeStyle = y),
              (e.lineWidth = 0.075),
              e.beginPath(),
              e.arc(0.98, 0, 0.62, Math.PI - 0.52, Math.PI + 0.52),
              e.stroke(),
              T(e, d, 0.64, -0.1, 0.085),
              e.restore());
        }),
    ],
    [
      "planets",
      "\u0643\u0648\u0627\u0643\u0628",
      28,
      ["#ffc531", "#ff5c95", "#5cc4ff"],
      (e) => {
        (m(89, 8, 0.31).forEach(([t, o, r, l], a) =>
          C(e, t, o, -0.4 + r * 0.5, 0.085 + l * 0.015, () => {
            let i = [n, b, d][a % 3],
              f = [b, d, n][a % 3];
            a % 2
              ? (T(e, i, 0, 0, 0.72),
                e.save(),
                e.beginPath(),
                e.arc(0, 0, 0.72, 0, v),
                e.clip(),
                A(e, f, -1, -0.18, 2, 0.17),
                A(e, f, -1, 0.22, 2, 0.12),
                e.restore())
              : (T(e, i, 0, 0, 0.62),
                (e.strokeStyle = y),
                (e.lineWidth = 0.36),
                e.beginPath(),
                e.ellipse(0, 0, 1.02, 0.27, 0, -0.12, Math.PI + 0.12),
                e.stroke(),
                (e.strokeStyle = f),
                (e.lineWidth = 0.15),
                e.beginPath(),
                e.ellipse(0, 0, 1.02, 0.27, 0, -0.42, Math.PI + 0.42),
                e.stroke());
          }),
        ),
          m(90, 34, 0.13).forEach(([t, o], r) => {
            m(89, 8, 0.31).every((l) => {
              let a = Math.abs(l[0] - t),
                i = Math.abs(l[1] - o);
              return ((a = Math.min(a, 1 - a)), (i = Math.min(i, 1 - i)), a * a + i * i > 0.0196);
            }) && M(e, () => T(e, [n, b, d][r % 3], t, o, 0.01));
          }));
      },
    ],
    [
      "lemons",
      "\u0644\u064A\u0645\u0648\u0646",
      22,
      ["#ffc531", "#1f9d55", "#fff4e0"],
      (e) =>
        m(97, 9, 0.29).forEach(([t, o, r], l) =>
          C(e, t, o, r * 2 - 1, 0.115, () => {
            if (l % 3 === 2) {
              (T(e, n, 0, 0, 0.82), T(e, d, 0, 0, 0.7), (e.fillStyle = n));
              for (let a = 0; a < 8; a++)
                (e.save(),
                  e.rotate((a * v) / 8),
                  e.beginPath(),
                  e.moveTo(0, -0.09),
                  e.lineTo(0.19, -0.55),
                  e.quadraticCurveTo(0, -0.68, -0.19, -0.55),
                  e.closePath(),
                  e.fill(),
                  e.restore());
            } else
              ((e.fillStyle = b),
                e.beginPath(),
                e.moveTo(0.58, -0.3),
                e.quadraticCurveTo(0.62, -1.02, 1.28, -0.98),
                e.quadraticCurveTo(1.22, -0.36, 0.58, -0.3),
                e.fill(),
                (e.fillStyle = n),
                e.beginPath(),
                e.moveTo(-1.05, 0.06),
                e.bezierCurveTo(-0.8, 0.06, -0.72, -0.66, 0, -0.66),
                e.bezierCurveTo(0.72, -0.66, 0.8, -0.1, 1.02, -0.02),
                e.bezierCurveTo(0.8, 0.1, 0.72, 0.66, 0, 0.66),
                e.bezierCurveTo(-0.72, 0.66, -0.8, 0.2, -1.05, 0.06),
                e.fill());
          }),
        ),
    ],
    [
      "paws",
      "\u0628\u0635\u0645\u0627\u062A",
      16,
      ["#8a4b2a"],
      (e) =>
        m(101, 9, 0.29).forEach(([t, o, r]) =>
          C(e, t, o, r * 1.2 - 0.6, 0.105, () => {
            ((e.fillStyle = n),
              e.beginPath(),
              e.moveTo(0, -0.12),
              e.bezierCurveTo(0.42, -0.12, 0.66, 0.32, 0.55, 0.58),
              e.bezierCurveTo(0.44, 0.82, 0.2, 0.62, 0, 0.62),
              e.bezierCurveTo(-0.2, 0.62, -0.44, 0.82, -0.55, 0.58),
              e.bezierCurveTo(-0.66, 0.32, -0.42, -0.12, 0, -0.12),
              e.fill());
            for (let [l, a, i] of [
              [-0.68, -0.12, -0.4],
              [-0.27, -0.56, -0.1],
              [0.27, -0.56, 0.1],
              [0.68, -0.12, 0.4],
            ])
              (e.beginPath(), e.ellipse(l, a, 0.185, 0.25, i, 0, v), e.fill());
          }),
        ),
    ],
    [
      "blocks",
      "\u0645\u0643\u0639\u0628\u0627\u062A",
      16,
      ["#2d5bff", "#5cc4ff", "#1c2a4a"],
      (e) =>
        M(e, () => {
          let t = 0.3333333333333333;
          for (let [o, r] of [
            [0, 0],
            [0.5, 0.5],
          ])
            for (let [l, a] of [[0, 0]]) {
              let i = o + l,
                f = r + a;
              (W(e, b, [
                [i, f - t],
                [i + 0.5, f - t / 2],
                [i, f],
                [i - 0.5, f - t / 2],
              ]),
                W(e, n, [
                  [i - 0.5, f - t / 2],
                  [i, f],
                  [i, f + t],
                  [i - 0.5, f + t / 2],
                ]),
                W(e, d, [
                  [i + 0.5, f - t / 2],
                  [i, f],
                  [i, f + t],
                  [i + 0.5, f + t / 2],
                ]));
            }
        }),
    ],
    [
      "dots",
      "\u0645\u0646\u0642\u0637",
      6,
      [Y],
      (e) =>
        M(e, () => {
          (T(e, n, 0.25, 0.25, 0.105), T(e, n, 0.75, 0.75, 0.105));
        }),
    ],
    [
      "dotsL",
      "\u0646\u0642\u0637 \u0643\u0628\u064A\u0631\u0629",
      17,
      [k, p, S],
      (e) =>
        M(e, () => {
          (T(e, n, 0.25, 0.25, 0.17),
            T(e, b, 0.75, 0.75, 0.17),
            T(e, d, 0.75, 0.25, 0.085),
            T(e, d, 0.25, 0.75, 0.085));
        }),
    ],
    [
      "confetti",
      "\u0643\u0648\u0646\u0641\u064A\u062A\u064A",
      22,
      [k, p, S],
      (e) =>
        m(7, 46, 0.105).forEach(([t, o, r, l], a) =>
          C(e, t, o, r * v, 1, () => {
            let i = [n, b, d][a % 3];
            a % 4 ? A(e, i, -0.034, -0.011, 0.068, 0.022) : T(e, i, 0, 0, 0.019);
          }),
        ),
    ],
    [
      "memphis",
      "\u0645\u0645\u0641\u064A\u0633",
      28,
      [k, p, S],
      (e) =>
        m(21, 20, 0.17).forEach(([t, o, r], l) =>
          C(e, t, o, r * v, 1, () => {
            let a = [n, b, d][l % 3],
              i = l % 5;
            if (
              ((e.strokeStyle = a),
              (e.lineWidth = 0.017),
              (e.lineCap = e.lineJoin = "round"),
              i === 0)
            )
              w(e, a, 3, 0.06, 0.03);
            else if (i === 1) (e.beginPath(), e.arc(0, 0, 0.04, 0, v), e.stroke());
            else if (i === 2) {
              e.beginPath();
              for (let f = 0; f < 6; f++) e.lineTo((f - 2.5) * 0.028, f % 2 ? 0.02 : -0.02);
              e.stroke();
            } else
              i === 3
                ? T(e, a, 0, 0, 0.034)
                : (e.beginPath(),
                  e.arc(0, 0, 0.05, 0, Math.PI),
                  e.closePath(),
                  (e.fillStyle = a),
                  e.fill());
          }),
        ),
    ],
    [
      "terrazzo",
      "\u062A\u064A\u0631\u0627\u0632\u0648",
      26,
      [k, p, S],
      (e) => {
        let t = J(5);
        m(33, 54, 0.095).forEach(([o, r, l, a], i) => {
          let f = Array.from({ length: 6 }, (h, c) => {
            let s = (c * v) / 6 + t() * 0.5,
              P = (0.022 + a * 0.024) * (0.7 + t() * 0.6);
            return [Math.cos(s) * P, Math.sin(s) * P];
          });
          C(e, o, r, l * v, 1, () => W(e, [n, b, d][i % 3], f));
        });
      },
    ],
    [
      "groovy",
      "\u0645\u0648\u062C\u0627\u062A",
      30,
      [k, p, x],
      (e) => {
        let t = (o, r, l) => {
          for (let a = -1; a < 3; a++) V(e, a * 0.5 + o, 0.085, 1, l, r);
        };
        (t(0.1, n, 0.13), t(0.225, b, 0.125), t(0.345, d, 0.12));
      },
    ],
    [
      "scales",
      "\u0642\u0634\u0648\u0631",
      10,
      [S, Y],
      (e) => {
        e.lineWidth = 0.028;
        let t = (o, r) => {
          T(e, y, o, r, 0.25);
          for (let [l, a] of [
            [0.225, n],
            [0.15, n],
            [0.075, n],
          ])
            ((e.strokeStyle = a), e.beginPath(), e.arc(o, r, l, 0, v), e.stroke());
        };
        for (let o = -1; o < 10; o++)
          for (let r = -1; r < 4; r++) t(r * 0.5 + (o % 2 ? 0.25 : 0), o * 0.125 + 0);
      },
    ],
    [
      "honey",
      "\u062E\u0644\u0627\u064A\u0627",
      9,
      [z],
      (e) => {
        ((e.lineWidth = 0.045), (e.strokeStyle = n));
        let t = 1 / 3;
        e.scale(1, 1);
        for (let o = -1; o < 3; o++)
          for (let r = -1; r < 3; r++)
            for (let [l, a] of [
              [0, 0],
              [0.5, 0.5],
            ]) {
              let i = r + l,
                f = o + a;
              e.beginPath();
              for (let [h, c] of [
                [0, -t],
                [0.5, -t / 2],
                [0.5, t / 2],
                [0, t],
                [-0.5, t / 2],
                [-0.5, -t / 2],
              ])
                e.lineTo(i + h, f + c);
              (e.closePath(), e.stroke());
            }
      },
    ],
    [
      "khatam",
      "\u0646\u062C\u0645\u0629 \u0639\u0631\u0628\u064A\u0629",
      13,
      [X, p],
      (e) => {
        let t = (o, r) => {
          (e.save(),
            e.translate(o, r),
            w(e, n, 8, 0.335, 0.256, 0),
            w(e, y, 8, 0.27, 0.206, 0),
            w(e, b, 8, 0.165, 0.098, 0),
            e.restore());
        };
        (M(e, () => t(0.5, 0.5)),
          M(e, () => {
            (e.save(),
              e.translate(0, 0),
              w(e, n, 4, 0.3, 0.115, 0),
              w(e, y, 4, 0.205, 0.078, 0),
              T(e, b, 0, 0, 0.04),
              e.restore());
          }));
      },
    ],
    [
      "khayamiya",
      "\u062E\u064A\u0627\u0645\u064A\u0629",
      24,
      [k, S, p],
      (e) => {
        M(e, () => {
          (e.save(), e.translate(0.5, 0.5));
          for (let t = 0; t < 8; t++)
            (e.save(),
              e.rotate((t * v) / 8),
              (e.fillStyle = t % 2 ? b : n),
              e.beginPath(),
              e.moveTo(0, -0.12),
              e.bezierCurveTo(0.13, -0.2, 0.1, -0.34, 0, -0.43),
              e.bezierCurveTo(-0.1, -0.34, -0.13, -0.2, 0, -0.12),
              e.fill(),
              (e.fillStyle = d),
              e.beginPath(),
              e.ellipse(0, -0.27, 0.024, 0.052, 0, 0, v),
              e.fill(),
              e.restore());
          (w(e, d, 8, 0.125, 0.075), T(e, n, 0, 0, 0.042), e.restore(), g(e, 0, 0));
        });
      },
    ],
    [
      "camo",
      "\u0645\u0645\u0648\u0647",
      38,
      [X, z, "#8a7a55"],
      (e, t) => {
        let o = j(3);
        q(e, t, (r, l) => {
          let a = (c, s) =>
              o(r * s + c, l * s + c * 2, s) * 0.62 +
              o(r * s * 2 + c, l * s * 2 + c, s * 2) * 0.28 +
              o(r * s * 4 + c, l * s * 4 + c, s * 4) * 0.1,
            i = u(0.5, 0.508, a(0, 5)),
            f = u(0.56, 0.568, a(3, 6)),
            h = u(0.575, 0.583, a(7, 6)) * (1 - f);
          return [i * (1 - f) * (1 - h), f, h];
        });
      },
    ],
    [
      "leopard",
      "\u0646\u0645\u0631",
      20,
      [z, "#c98a3c"],
      (e, t) => {
        let o = j(9);
        q(e, t, (r, l) => {
          let a = r + (o(r * 8, l * 8, 8) - 0.5) * 0.06,
            i = l + (o(r * 8 + 9, l * 8 + 5, 8) - 0.5) * 0.06,
            [f, , h] = H(41, 8, (a + 1) % 1, (i + 1) % 1, 0.55),
            c = 0.3 + h * 0.07,
            s = o(r * 24, l * 24, 24),
            P = u(c, c - 0.02, f) * u(c - 0.155, c - 0.13, f) * u(0.3, 0.36, s + h * 0.1),
            E = u(c - 0.1, c - 0.12, f) * (1 - P);
          return [P, E, 0];
        });
      },
    ],
    [
      "zebra",
      "\u062D\u0645\u0627\u0631 \u0648\u062D\u0634\u064A",
      34,
      [z],
      (e, t) => {
        let o = j(17);
        q(e, t, (r, l) => {
          let a = o(r * 3, l * 3, 3) * 1.25 + o(r * 7 + 0.4, l * 7, 7) * 0.16,
            i = Math.sin((l * 8 + a * 1.5 + Math.sin(r * v) * 0.5) * v);
          return [u(-0.05, 0.06, i - 0.12 + (o(r * 5 + 2, l * 5 + 1, 5) - 0.5) * 1.5), 0, 0];
        });
      },
    ],
    [
      "cow",
      "\u0628\u0642\u0631\u0629",
      34,
      [z],
      (e, t) => {
        let o = j(29);
        q(e, t, (r, l) => {
          let a = o(r * 5, l * 5, 5) * 0.8 + o(r * 11, l * 11, 11) * 0.2;
          return [u(0.575, 0.587, a), 0, 0];
        });
      },
    ],
    [
      "topo",
      "\u0637\u0628\u0648\u063A\u0631\u0627\u0641\u064A",
      34,
      [Y],
      (e, t) => {
        let o = j(13);
        q(e, t, (r, l) => {
          let a = (o(r * 4, l * 4, 4) * 0.75 + o(r * 8, l * 8, 8) * 0.25) * 11,
            i = Math.abs(a - Math.round(a)),
            f = (6 / t) * 4;
          return [u(0.1 + f * 0.2, 0.05, i), 0, 0];
        });
      },
    ],
    [
      "tie",
      "\u062A\u0627\u064A \u062F\u0627\u064A",
      132,
      [x, S, p],
      (e, t) => {
        let o = j(37);
        q(e, t, (r, l) => {
          let a = r - 0.5,
            i = l - 0.5,
            f = Math.hypot(a, i),
            h = Math.atan2(i, a),
            c = o(r * 21, l * 21, 21) * 0.55 + o(r * 60, l * 60, 60) * 0.25,
            s = ((h / v) * 3 + f * 9.3 + c * 0.22 + 9) % 1,
            P = u(0.5, 0.47, f),
            E = u(0.02, 0.12, s) * u(0.36, 0.26, s),
            B = u(0.36, 0.46, s) * u(0.7, 0.6, s),
            I = u(0.7, 0.78, s) * u(0.98, 0.9, s),
            R = (0.55 + c * 0.55) * P;
          return [Math.min(1, E * R), Math.min(1, B * R), Math.min(1, I * R)];
        });
      },
    ],
    [
      "marble",
      "\u0631\u062E\u0627\u0645",
      42,
      [S, x, Z],
      (e, t) => {
        let o = j(51);
        q(e, t, (r, l) => {
          let a = o(r * 4, l * 4, 4),
            i = o(r * 4 + 2, l * 4 + 3, 4),
            f =
              o((r + a * 0.35) * 4, (l + i * 0.35) * 4, 4) * 0.7 +
              o((r + i * 0.2) * 8, (l + a * 0.2) * 8, 8) * 0.3,
            h = (f * 5.2) % 1,
            c = u(0, 0.03, h) * u(0.36, 0.33, h),
            s = u(0.36, 0.39, h) * u(0.64, 0.61, h),
            P = u(0.66, 0.69, h) * u(0.8, 0.77, h);
          return [c, s, P];
        });
      },
    ],
    [
      "ombre",
      "\u062A\u062F\u0631\u064A\u062C",
      96,
      [S],
      (e, t) => q(e, t, (o, r) => [u(0.34, 0.86, r) * u(1, 0.985, r), 0, 0]),
    ],
    [
      "sunset",
      "\u063A\u0631\u0648\u0628",
      96,
      [x, "#ff8a2b", k],
      (e, t) =>
        q(e, t, (o, r) => {
          let l = u(0.3, 0.46, r) * u(0.62, 0.48, r),
            a = u(0.48, 0.62, r) * u(0.8, 0.66, r),
            i = u(0.66, 0.82, r) * u(1, 0.985, r);
          return [l, a, i];
        }),
    ],
    [
      "half",
      "\u0647\u0627\u0641 \u062A\u0648\u0646",
      60,
      [z],
      (e) => {
        for (let t = 0; t < 40; t++)
          for (let o = 0; o < 40; o++) {
            let r = t / 40,
              l = 0.0172 * u(0.3, 0.92, r);
            l > 0.001 && $(e, () => T(e, n, o / 40 + (t % 2 ? 0.0125 : 0), r, l));
          }
      },
    ],
    [
      "clouds",
      "\u0633\u062D\u0627\u0628",
      30,
      [Y],
      (e) =>
        m(11, 7, 0.32).forEach(([t, o, r], l) =>
          C(e, t, o, 0, 0.95 + r * 0.35, () => {
            e.fillStyle = n;
            for (let [a, i, f] of [
              [-0.085, 0.01, 0.045],
              [-0.03, -0.03, 0.062],
              [0.045, -0.018, 0.052],
              [0.095, 0.015, 0.038],
            ])
              T(e, n, a, i, f);
            (e.beginPath(), e.roundRect(-0.128, 0.005, 0.258, 0.05, 0.025), e.fill());
          }),
        ),
    ],
    [
      "stars",
      "\u0646\u062C\u0648\u0645",
      20,
      [p],
      (e) =>
        m(19, 16, 0.19).forEach(([t, o, r, l]) =>
          C(e, t, o, r * 0.8 - 0.4, 0.05 + l * 0.022, () => w(e, n, 5, 1, 0.46)),
        ),
    ],
    [
      "sparkle",
      "\u0644\u0645\u0639\u0629",
      18,
      [Y],
      (e) =>
        m(23, 15, 0.19).forEach(([t, o, r, l]) =>
          C(e, t, o, 0, 0.035 + l * 0.05, () => {
            ((e.fillStyle = n),
              e.beginPath(),
              e.moveTo(0, -1),
              e.quadraticCurveTo(0.12, -0.12, 1, 0),
              e.quadraticCurveTo(0.12, 0.12, 0, 1),
              e.quadraticCurveTo(-0.12, 0.12, -1, 0),
              e.quadraticCurveTo(-0.12, -0.12, 0, -1),
              e.fill());
          }),
        ),
    ],
    [
      "hearts",
      "\u0642\u0644\u0648\u0628",
      17,
      [k, x],
      (e) =>
        m(27, 13, 0.22).forEach(([t, o, r], l) =>
          C(e, t, o, r * 0.7 - 0.35, 0.062, () => D(e, l % 3 ? n : b)),
        ),
    ],
    [
      "geese",
      "\u0648\u0632",
      27,
      ["#ffffff", "#ff9ec0", "#ff8a2b"],
      (e) =>
        m(61, 9, 0.3).forEach(([t, o, r], l) =>
          C(e, t, o, r * 0.24 - 0.12, 0.125, () => {
            (l % 2 && e.scale(-1, 1), U(e));
          }),
        ),
    ],
    [
      "bows",
      "\u0641\u064A\u0648\u0646\u0643\u0627\u062A",
      17,
      ["#ff5c95"],
      (e) =>
        M(e, () => {
          for (let [t, o] of [
            [0.25, 0.25],
            [0.75, 0.75],
          ])
            (e.save(), e.translate(t, o), e.scale(0.17, 0.17), N(e, n), e.restore());
        }),
    ],
    [
      "ribbon",
      "\u0641\u064A\u0648\u0646\u0643\u0627\u062A \u0648\u0646\u0642\u0637",
      22,
      ["#ff9ec0", "#ffffff"],
      (e) => {
        M(e, () => {
          for (let [t, o] of [
            [0.25, 0.25],
            [0.75, 0.75],
          ])
            (e.save(), e.translate(t, o), e.scale(0.135, 0.135), N(e, n), e.restore());
          for (let [t, o] of [
            [0.75, 0.25],
            [0.25, 0.75],
            [0.5, 0.5],
            [0, 0],
            [0.5, 0],
            [0, 0.5],
          ])
            T(e, b, t, o, 0.02);
        });
      },
    ],
    [
      "swans",
      "\u0628\u062C\u0639",
      24,
      ["#ffffff", "#e5432d"],
      (e) =>
        M(e, () => {
          for (let [t, o, r] of [
            [0.27, 0.27, 1],
            [0.77, 0.77, -1],
          ])
            (e.save(), e.translate(t, o), e.scale(0.165 * r, 0.165), Q(e), e.restore());
        }),
    ],
    [
      "lovely",
      "\u0642\u0644\u0648\u0628 \u0635\u063A\u064A\u0631\u0629",
      8,
      ["#ff5c95"],
      (e) =>
        M(e, () => {
          for (let [t, o] of [
            [0.25, 0.25],
            [0.75, 0.75],
          ])
            (e.save(), e.translate(t, o), e.scale(0.165, 0.165), D(e, n), e.restore());
        }),
    ],
    [
      "hearted",
      "\u0642\u0644\u0628 \u062C\u0648\u0647 \u0642\u0644\u0628",
      21,
      ["#e5432d", "#ff9ec0"],
      (e) =>
        M(e, () => {
          for (let [t, o, r, l] of [
            [0.25, 0.25, n, b],
            [0.75, 0.75, b, n],
            [0.75, 0.25, b, n],
            [0.25, 0.75, n, b],
          ])
            (e.save(),
              e.translate(t, o - 0.02),
              e.scale(0.15, 0.15),
              D(e, r),
              e.translate(0, 0.06),
              e.scale(0.66, 0.66),
              D(e, y),
              e.translate(0, 0.06),
              e.scale(0.6, 0.6),
              D(e, l),
              e.restore());
        }),
    ],
    [
      "berries",
      "\u0641\u0631\u0627\u0648\u0644\u0629",
      20,
      ["#e5432d", "#1f9d55", "#fff4e0"],
      (e) =>
        m(67, 11, 0.26).forEach(([t, o, r]) =>
          C(e, t, o, r * 0.9 - 0.45, 0.095, () => {
            ((e.fillStyle = n),
              e.beginPath(),
              e.moveTo(0, 1),
              e.bezierCurveTo(-0.55, 0.75, -1.05, -0.05, -0.72, -0.45),
              e.bezierCurveTo(-0.45, -0.72, 0.45, -0.72, 0.72, -0.45),
              e.bezierCurveTo(1.05, -0.05, 0.55, 0.75, 0, 1),
              e.fill(),
              (e.fillStyle = b));
            for (let l = -2; l < 3; l++)
              (e.save(),
                e.translate(0, -0.6),
                e.rotate(l * 0.62),
                e.beginPath(),
                e.ellipse(0, 0.22, 0.13, 0.34, 0, 0, v),
                e.fill(),
                e.restore());
            A(e, b, -0.06, -1, 0.12, 0.42);
            for (let [l, a] of [
              [-0.42, -0.02],
              [0.42, -0.02],
              [0, 0.06],
              [-0.22, 0.36],
              [0.22, 0.36],
              [0, 0.66],
            ])
              ((e.fillStyle = d), e.beginPath(), e.ellipse(l, a, 0.058, 0.095, 0, 0, v), e.fill());
          }),
        ),
    ],
    [
      "butterflies",
      "\u0641\u0631\u0627\u0634\u0627\u062A",
      24,
      ["#b89cff", "#ffc531"],
      (e) =>
        m(71, 10, 0.28).forEach(([t, o, r]) =>
          C(e, t, o, r * 1.4 - 0.7, 0.115, () => {
            for (let l of [-1, 1])
              (e.save(),
                e.scale(l, 1),
                (e.fillStyle = n),
                e.beginPath(),
                e.moveTo(0.06, -0.05),
                e.bezierCurveTo(0.25, -0.95, 1.15, -1, 0.98, -0.3),
                e.bezierCurveTo(0.9, 0.02, 0.45, 0.12, 0.06, 0.06),
                e.fill(),
                e.beginPath(),
                e.moveTo(0.06, 0.05),
                e.bezierCurveTo(0.6, 0.08, 0.88, 0.38, 0.66, 0.72),
                e.bezierCurveTo(0.42, 1, 0.1, 0.55, 0.06, 0.15),
                e.fill(),
                (e.fillStyle = b),
                e.beginPath(),
                e.ellipse(0.66, -0.42, 0.15, 0.2, 0.6, 0, v),
                e.fill(),
                T(e, b, 0.44, 0.5, 0.12),
                e.restore());
            ((e.fillStyle = y), e.beginPath(), e.ellipse(0, 0.02, 0.055, 0.46, 0, 0, v), e.fill());
          }),
        ),
    ],
    [
      "tulips",
      "\u062A\u0648\u0644\u064A\u0628",
      19,
      ["#ff5c95", "#1f9d55", "#ffc531"],
      (e) =>
        M(e, () => {
          for (let [t, o, r] of [
            [0.25, 0.25, n],
            [0.75, 0.75, d],
          ]) {
            (e.save(),
              e.translate(t, o),
              e.scale(0.235, 0.235),
              (e.strokeStyle = b),
              (e.lineWidth = 0.1),
              (e.lineCap = "round"),
              e.beginPath(),
              e.moveTo(0, -0.1),
              e.lineTo(0, 1.02),
              e.stroke(),
              (e.fillStyle = b));
            for (let l of [-1, 1])
              (e.beginPath(),
                e.moveTo(0, 1),
                e.quadraticCurveTo(l * 0.62, 0.75, l * 0.52, 0.12),
                e.quadraticCurveTo(l * 0.1, 0.45, 0, 1),
                e.fill());
            ((e.fillStyle = r),
              e.beginPath(),
              e.moveTo(0, 0.12),
              e.bezierCurveTo(-0.62, 0.1, -0.52, -0.55, -0.44, -0.92),
              e.lineTo(-0.19, -0.62),
              e.lineTo(0, -1),
              e.lineTo(0.19, -0.62),
              e.lineTo(0.44, -0.92),
              e.bezierCurveTo(0.52, -0.55, 0.62, 0.1, 0, 0.12),
              e.fill(),
              e.restore());
          }
        }),
    ],
    [
      "lace",
      "\u062F\u0627\u0646\u062A\u064A\u0644",
      12,
      ["#ffffff"],
      (e) =>
        M(e, () => {
          for (let [t, o] of [
            [0, 0],
            [0.5, 0.5],
          ]) {
            (e.save(), e.translate(t, o));
            for (let r = 0; r < 12; r++) {
              let l = (r * v) / 12;
              T(e, n, Math.cos(l) * 0.29, Math.sin(l) * 0.29, 0.036);
            }
            ((e.strokeStyle = n),
              (e.lineWidth = 0.02),
              e.beginPath(),
              e.arc(0, 0, 0.215, 0, v),
              e.stroke(),
              e.scale(0.17, 0.17),
              F(e, n, n, 8),
              T(e, y, 0, 0, 0.15),
              e.restore());
          }
          for (let [t, o] of [
            [0.5, 0],
            [0, 0.5],
          ])
            T(e, n, t, o, 0.04);
        }),
    ],
    [
      "daisies",
      "\u0648\u0631\u062F",
      20,
      [Y, p],
      (e) =>
        m(31, 12, 0.25).forEach(([t, o, r, l]) =>
          C(e, t, o, r * 6, 0.085 + l * 0.02, () => F(e, n, b)),
        ),
    ],
    [
      "ditsy",
      "\u0648\u0631\u062F \u0646\u0627\u0639\u0645",
      18,
      [x, p, X],
      (e) =>
        m(35, 26, 0.14).forEach(([t, o, r, l], a) =>
          C(e, t, o, r * 6, 0.05, () => {
            if (a % 3) F(e, n, b, 5);
            else {
              e.fillStyle = d;
              for (let i of [-1, 1])
                (e.beginPath(), e.ellipse(i * 0.42, 0, 0.46, 0.2, i * 0.5, 0, v), e.fill());
            }
          }),
        ),
    ],
    [
      "tropic",
      "\u0627\u0633\u062A\u0648\u0627\u0626\u064A",
      36,
      [X, "#0f6b46", x],
      (e) => {
        let t = (o, r) => {
          e.fillStyle = o;
          for (let l = 0; l < r; l++)
            for (let a of [-1, 1]) {
              let i = l / r;
              (e.save(),
                e.translate(0, 0.16 - i * 0.3),
                e.rotate(a * (1.15 - i * 0.6)),
                e.beginPath(),
                e.ellipse(0, -0.075 * (1 - i * 0.35), 0.017, 0.085 * (1 - i * 0.35), 0, 0, v),
                e.fill(),
                e.restore());
            }
          A(e, o, -0.0045, -0.17, 0.009, 0.35);
        };
        m(43, 11, 0.24).forEach(([o, r, l, a], i) =>
          C(e, o, r, l * v, 0.92 + a * 0.3, () =>
            i % 4 === 3 ? (e.scale(0.09, 0.09), F(e, d, y, 5)) : t(i % 2 ? n : b, 7),
          ),
        );
      },
    ],
    [
      "cherry",
      "\u0643\u0631\u064A\u0632",
      17,
      [k, X],
      (e) =>
        m(47, 9, 0.27).forEach(([t, o, r]) =>
          C(e, t, o, r * 0.8 - 0.4, 1, () => {
            ((e.strokeStyle = b), (e.lineWidth = 0.013), (e.lineCap = "round"));
            for (let l of [-1, 1])
              (e.beginPath(),
                e.moveTo(0.01, -0.085),
                e.quadraticCurveTo(l * 0.035, -0.03, l * 0.045, 0.035),
                e.stroke());
            (T(e, n, -0.045, 0.055, 0.038),
              T(e, n, 0.048, 0.06, 0.038),
              (e.fillStyle = b),
              e.beginPath(),
              e.ellipse(0.045, -0.09, 0.04, 0.017, -0.25, 0, v),
              e.fill());
          }),
        ),
    ],
    [
      "bolts",
      "\u0628\u0631\u0642",
      17,
      [p],
      (e) =>
        m(53, 12, 0.23).forEach(([t, o, r, l]) =>
          C(e, t, o, r * 0.6 - 0.3, 0.085, () =>
            W(e, n, [
              [0.2, -1],
              [-0.55, 0.12],
              [-0.06, 0.12],
              [-0.22, 1],
              [0.56, -0.22],
              [0.06, -0.22],
            ]),
          ),
        ),
    ],
    [
      "smile",
      "\u0633\u0645\u0627\u064A\u0644",
      17,
      [p, z],
      (e) =>
        m(59, 8, 0.3).forEach(([t, o, r]) =>
          C(e, t, o, r * 0.8 - 0.4, 0.088, () => {
            (T(e, n, 0, 0, 1), (e.fillStyle = b));
            for (let l of [-1, 1])
              (e.beginPath(), e.ellipse(l * 0.32, -0.24, 0.1, 0.19, 0, 0, v), e.fill());
            ((e.strokeStyle = b),
              (e.lineWidth = 0.13),
              (e.lineCap = "round"),
              e.beginPath(),
              e.arc(0, 0.02, 0.58, 0.35, Math.PI - 0.35),
              e.stroke());
          }),
        ),
    ],
  ];
function $(e, t) {
  (t(), e.save(), e.translate(1, 0), t(), e.translate(-2, 0), t(), e.restore());
}
function g(e, t, o) {
  (e.save(),
    e.translate(t, o),
    w(e, n, 4, 0.165, 0.075, 0),
    w(e, d, 4, 0.085, 0.04, 0),
    e.restore());
}
var ee = Object.fromEntries(
    K.map(([e, t, o, r, l]) => [e, { id: e, name: t, cm: o, inks: r, draw: l }]),
  ),
  te = K.map((e) => e[0]);
function oe(e, t = 1024) {
  let o = ee[e],
    r = typeof document > "u" ? new OffscreenCanvas(t, t) : document.createElement("canvas");
  r.width = r.height = t;
  let l = r.getContext("2d", { willReadFrequently: t < 400 || typeof document > "u" });
  return (
    (l.fillStyle = y),
    l.fillRect(0, 0, t, t),
    o.draw.length < 2 && (l.scale(t, t), l.beginPath(), l.rect(0, 0, 1, 1), l.clip()),
    o.draw(l, t),
    r
  );
}
export { ee as a, te as b, oe as c };
