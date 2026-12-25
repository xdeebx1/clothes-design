var Ol = 0,
  ac = 1,
  zl = 2;
var cc = 1,
  Vl = 2,
  Tn = 3,
  rn = 0,
  Re = 1,
  an = 2,
  An = 0,
  xi = 1,
  lc = 2,
  hc = 3,
  uc = 4,
  kl = 5,
  Kn = 100,
  Gl = 101,
  Hl = 102,
  Wl = 103,
  Xl = 104,
  ql = 200,
  Yl = 201,
  Zl = 202,
  Jl = 203,
  Ir = 204,
  Pr = 205,
  $l = 206,
  Kl = 207,
  Ql = 208,
  jl = 209,
  th = 210,
  eh = 211,
  nh = 212,
  ih = 213,
  sh = 214,
  no = 0,
  io = 1,
  so = 2,
  gi = 3,
  ro = 4,
  oo = 5,
  ao = 6,
  co = 7,
  fc = 0,
  rh = 1,
  oh = 2,
  Vn = 0,
  ah = 1,
  ch = 2,
  lh = 3,
  hh = 4,
  uh = 5,
  fh = 6,
  dh = 7;
var dc = 300,
  Mi = 301,
  Si = 302,
  lo = 303,
  ho = 304,
  Ws = 306,
  Lr = 1e3,
  vn = 1001,
  Dr = 1002,
  Xe = 1003,
  ph = 1004;
var Xs = 1005;
var Ke = 1006,
  uo = 1007;
var ti = 1008;
var wn = 1009,
  pc = 1010,
  mc = 1011,
  is = 1012,
  fo = 1013,
  ei = 1014,
  En = 1015,
  Ti = 1016,
  po = 1017,
  mo = 1018,
  ss = 1020,
  xc = 35902,
  gc = 35899,
  _c = 1021,
  yc = 1022,
  cn = 1023,
  Ji = 1026,
  rs = 1027,
  vc = 1028,
  xo = 1029,
  go = 1030,
  _o = 1031;
var yo = 1033,
  qs = 33776,
  Ys = 33777,
  Zs = 33778,
  Js = 33779,
  vo = 35840,
  bo = 35841,
  Mo = 35842,
  So = 35843,
  To = 36196,
  Ao = 37492,
  wo = 37496,
  Eo = 37808,
  Co = 37809,
  Ro = 37810,
  Io = 37811,
  Po = 37812,
  Lo = 37813,
  Do = 37814,
  Uo = 37815,
  No = 37816,
  Fo = 37817,
  Bo = 37818,
  Oo = 37819,
  zo = 37820,
  Vo = 37821,
  ko = 36492,
  Go = 36494,
  Ho = 36495,
  Wo = 36283,
  Xo = 36284,
  qo = 36285,
  Yo = 36286;
var Cs = 2300,
  Ur = 2301,
  Rr = 2302,
  Ja = 2400,
  $a = 2401,
  Ka = 2402;
var mh = 3200,
  xh = 3201;
var gh = 0,
  _h = 1,
  kn = "",
  $e = "srgb",
  _i = "srgb-linear",
  Rs = "linear",
  ee = "srgb";
var pi = 7680;
var Qa = 519,
  yh = 512,
  vh = 513,
  bh = 514,
  bc = 515,
  Mh = 516,
  Sh = 517,
  Th = 518,
  Ah = 519,
  Nr = 35044,
  tf = 35048;
var Mc = "300 es",
  pn = 2e3,
  Is = 2001;
function Sc(i) {
  for (let t = i.length - 1; t >= 0; --t) if (i[t] >= 65535) return !0;
  return !1;
}
function Ps(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function wh() {
  let i = Ps("canvas");
  return ((i.style.display = "block"), i);
}
var _l = {},
  $i = null;
function Ls(...i) {
  let t = "THREE." + i.shift();
  $i ? $i("log", t, ...i) : console.log(t, ...i);
}
function Rt(...i) {
  let t = "THREE." + i.shift();
  $i ? $i("warn", t, ...i) : console.warn(t, ...i);
}
function zt(...i) {
  let t = "THREE." + i.shift();
  $i ? $i("error", t, ...i) : console.error(t, ...i);
}
function Ki(...i) {
  let t = i.join(" ");
  t in _l || ((_l[t] = !0), Rt(...i));
}
function Eh(i, t, e) {
  return new Promise(function (n, s) {
    function r() {
      switch (i.clientWaitSync(t, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
        case i.WAIT_FAILED:
          s();
          break;
        case i.TIMEOUT_EXPIRED:
          setTimeout(r, e);
          break;
        default:
          n();
      }
    }
    setTimeout(r, e);
  });
}
var Bn = class {
    addEventListener(t, e) {
      this._listeners === void 0 && (this._listeners = {});
      let n = this._listeners;
      (n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e));
    }
    hasEventListener(t, e) {
      let n = this._listeners;
      return n === void 0 ? !1 : n[t] !== void 0 && n[t].indexOf(e) !== -1;
    }
    removeEventListener(t, e) {
      let n = this._listeners;
      if (n === void 0) return;
      let s = n[t];
      if (s !== void 0) {
        let r = s.indexOf(e);
        r !== -1 && s.splice(r, 1);
      }
    }
    dispatchEvent(t) {
      let e = this._listeners;
      if (e === void 0) return;
      let n = e[t.type];
      if (n !== void 0) {
        t.target = this;
        let s = n.slice(0);
        for (let r = 0, o = s.length; r < o; r++) s[r].call(this, t);
        t.target = null;
      }
    }
  },
  Pe = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "0a",
    "0b",
    "0c",
    "0d",
    "0e",
    "0f",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "1a",
    "1b",
    "1c",
    "1d",
    "1e",
    "1f",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "2a",
    "2b",
    "2c",
    "2d",
    "2e",
    "2f",
    "30",
    "31",
    "32",
    "33",
    "34",
    "35",
    "36",
    "37",
    "38",
    "39",
    "3a",
    "3b",
    "3c",
    "3d",
    "3e",
    "3f",
    "40",
    "41",
    "42",
    "43",
    "44",
    "45",
    "46",
    "47",
    "48",
    "49",
    "4a",
    "4b",
    "4c",
    "4d",
    "4e",
    "4f",
    "50",
    "51",
    "52",
    "53",
    "54",
    "55",
    "56",
    "57",
    "58",
    "59",
    "5a",
    "5b",
    "5c",
    "5d",
    "5e",
    "5f",
    "60",
    "61",
    "62",
    "63",
    "64",
    "65",
    "66",
    "67",
    "68",
    "69",
    "6a",
    "6b",
    "6c",
    "6d",
    "6e",
    "6f",
    "70",
    "71",
    "72",
    "73",
    "74",
    "75",
    "76",
    "77",
    "78",
    "79",
    "7a",
    "7b",
    "7c",
    "7d",
    "7e",
    "7f",
    "80",
    "81",
    "82",
    "83",
    "84",
    "85",
    "86",
    "87",
    "88",
    "89",
    "8a",
    "8b",
    "8c",
    "8d",
    "8e",
    "8f",
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "9a",
    "9b",
    "9c",
    "9d",
    "9e",
    "9f",
    "a0",
    "a1",
    "a2",
    "a3",
    "a4",
    "a5",
    "a6",
    "a7",
    "a8",
    "a9",
    "aa",
    "ab",
    "ac",
    "ad",
    "ae",
    "af",
    "b0",
    "b1",
    "b2",
    "b3",
    "b4",
    "b5",
    "b6",
    "b7",
    "b8",
    "b9",
    "ba",
    "bb",
    "bc",
    "bd",
    "be",
    "bf",
    "c0",
    "c1",
    "c2",
    "c3",
    "c4",
    "c5",
    "c6",
    "c7",
    "c8",
    "c9",
    "ca",
    "cb",
    "cc",
    "cd",
    "ce",
    "cf",
    "d0",
    "d1",
    "d2",
    "d3",
    "d4",
    "d5",
    "d6",
    "d7",
    "d8",
    "d9",
    "da",
    "db",
    "dc",
    "dd",
    "de",
    "df",
    "e0",
    "e1",
    "e2",
    "e3",
    "e4",
    "e5",
    "e6",
    "e7",
    "e8",
    "e9",
    "ea",
    "eb",
    "ec",
    "ed",
    "ee",
    "ef",
    "f0",
    "f1",
    "f2",
    "f3",
    "f4",
    "f5",
    "f6",
    "f7",
    "f8",
    "f9",
    "fa",
    "fb",
    "fc",
    "fd",
    "fe",
    "ff",
  ];
var Aa = Math.PI / 180,
  Fr = 180 / Math.PI;
function $n() {
  let i = (Math.random() * 4294967295) | 0,
    t = (Math.random() * 4294967295) | 0,
    e = (Math.random() * 4294967295) | 0,
    n = (Math.random() * 4294967295) | 0;
  return (
    Pe[i & 255] +
    Pe[(i >> 8) & 255] +
    Pe[(i >> 16) & 255] +
    Pe[(i >> 24) & 255] +
    "-" +
    Pe[t & 255] +
    Pe[(t >> 8) & 255] +
    "-" +
    Pe[((t >> 16) & 15) | 64] +
    Pe[(t >> 24) & 255] +
    "-" +
    Pe[(e & 63) | 128] +
    Pe[(e >> 8) & 255] +
    "-" +
    Pe[(e >> 16) & 255] +
    Pe[(e >> 24) & 255] +
    Pe[n & 255] +
    Pe[(n >> 8) & 255] +
    Pe[(n >> 16) & 255] +
    Pe[(n >> 24) & 255]
  ).toLowerCase();
}
function Ut(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function ef(i, t) {
  return ((i % t) + t) % t;
}
function wa(i, t, e) {
  return (1 - e) * i + e * t;
}
function yn(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function se(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
var Nt = class i {
    constructor(t = 0, e = 0) {
      ((i.prototype.isVector2 = !0), (this.x = t), (this.y = e));
    }
    get width() {
      return this.x;
    }
    set width(t) {
      this.x = t;
    }
    get height() {
      return this.y;
    }
    set height(t) {
      this.y = t;
    }
    set(t, e) {
      return ((this.x = t), (this.y = e), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y);
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), this);
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), this);
    }
    addVectors(t, e) {
      return ((this.x = t.x + e.x), (this.y = t.y + e.y), this);
    }
    addScaledVector(t, e) {
      return ((this.x += t.x * e), (this.y += t.y * e), this);
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), this);
    }
    subVectors(t, e) {
      return ((this.x = t.x - e.x), (this.y = t.y - e.y), this);
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), this);
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = t.elements;
      return ((this.x = s[0] * e + s[3] * n + s[6]), (this.y = s[1] * e + s[4] * n + s[7]), this);
    }
    min(t) {
      return ((this.x = Math.min(this.x, t.x)), (this.y = Math.min(this.y, t.y)), this);
    }
    max(t) {
      return ((this.x = Math.max(this.x, t.x)), (this.y = Math.max(this.y, t.y)), this);
    }
    clamp(t, e) {
      return ((this.x = Ut(this.x, t.x, e.x)), (this.y = Ut(this.y, t.y, e.y)), this);
    }
    clampScalar(t, e) {
      return ((this.x = Ut(this.x, t, e)), (this.y = Ut(this.y, t, e)), this);
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ut(n, t, e));
    }
    floor() {
      return ((this.x = Math.floor(this.x)), (this.y = Math.floor(this.y)), this);
    }
    ceil() {
      return ((this.x = Math.ceil(this.x)), (this.y = Math.ceil(this.y)), this);
    }
    round() {
      return ((this.x = Math.round(this.x)), (this.y = Math.round(this.y)), this);
    }
    roundToZero() {
      return ((this.x = Math.trunc(this.x)), (this.y = Math.trunc(this.y)), this);
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y;
    }
    cross(t) {
      return this.x * t.y - this.y * t.x;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    angle() {
      return Math.atan2(-this.y, -this.x) + Math.PI;
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(Ut(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y;
      return e * e + n * n;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return ((this.x += (t.x - this.x) * e), (this.y += (t.y - this.y) * e), this);
    }
    lerpVectors(t, e, n) {
      return ((this.x = t.x + (e.x - t.x) * n), (this.y = t.y + (e.y - t.y) * n), this);
    }
    equals(t) {
      return t.x === this.x && t.y === this.y;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.x = t.getX(e)), (this.y = t.getY(e)), this);
    }
    rotateAround(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = this.x - t.x,
        o = this.y - t.y;
      return ((this.x = r * n - o * s + t.x), (this.y = r * s + o * n + t.y), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y);
    }
  },
  On = class {
    constructor(t = 0, e = 0, n = 0, s = 1) {
      ((this.isQuaternion = !0), (this._x = t), (this._y = e), (this._z = n), (this._w = s));
    }
    static slerpFlat(t, e, n, s, r, o, a) {
      let c = n[s + 0],
        l = n[s + 1],
        h = n[s + 2],
        u = n[s + 3],
        f = r[o + 0],
        p = r[o + 1],
        x = r[o + 2],
        g = r[o + 3];
      if (a <= 0) {
        ((t[e + 0] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = u));
        return;
      }
      if (a >= 1) {
        ((t[e + 0] = f), (t[e + 1] = p), (t[e + 2] = x), (t[e + 3] = g));
        return;
      }
      if (u !== g || c !== f || l !== p || h !== x) {
        let m = c * f + l * p + h * x + u * g;
        m < 0 && ((f = -f), (p = -p), (x = -x), (g = -g), (m = -m));
        let d = 1 - a;
        if (m < 0.9995) {
          let _ = Math.acos(m),
            v = Math.sin(_);
          ((d = Math.sin(d * _) / v),
            (a = Math.sin(a * _) / v),
            (c = c * d + f * a),
            (l = l * d + p * a),
            (h = h * d + x * a),
            (u = u * d + g * a));
        } else {
          ((c = c * d + f * a), (l = l * d + p * a), (h = h * d + x * a), (u = u * d + g * a));
          let _ = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
          ((c *= _), (l *= _), (h *= _), (u *= _));
        }
      }
      ((t[e] = c), (t[e + 1] = l), (t[e + 2] = h), (t[e + 3] = u));
    }
    static multiplyQuaternionsFlat(t, e, n, s, r, o) {
      let a = n[s],
        c = n[s + 1],
        l = n[s + 2],
        h = n[s + 3],
        u = r[o],
        f = r[o + 1],
        p = r[o + 2],
        x = r[o + 3];
      return (
        (t[e] = a * x + h * u + c * p - l * f),
        (t[e + 1] = c * x + h * f + l * u - a * p),
        (t[e + 2] = l * x + h * p + a * f - c * u),
        (t[e + 3] = h * x - a * u - c * f - l * p),
        t
      );
    }
    get x() {
      return this._x;
    }
    set x(t) {
      ((this._x = t), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(t) {
      ((this._y = t), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(t) {
      ((this._z = t), this._onChangeCallback());
    }
    get w() {
      return this._w;
    }
    set w(t) {
      ((this._w = t), this._onChangeCallback());
    }
    set(t, e, n, s) {
      return (
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._w = s),
        this._onChangeCallback(),
        this
      );
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._w);
    }
    copy(t) {
      return (
        (this._x = t.x),
        (this._y = t.y),
        (this._z = t.z),
        (this._w = t.w),
        this._onChangeCallback(),
        this
      );
    }
    setFromEuler(t, e = !0) {
      let n = t._x,
        s = t._y,
        r = t._z,
        o = t._order,
        a = Math.cos,
        c = Math.sin,
        l = a(n / 2),
        h = a(s / 2),
        u = a(r / 2),
        f = c(n / 2),
        p = c(s / 2),
        x = c(r / 2);
      switch (o) {
        case "XYZ":
          ((this._x = f * h * u + l * p * x),
            (this._y = l * p * u - f * h * x),
            (this._z = l * h * x + f * p * u),
            (this._w = l * h * u - f * p * x));
          break;
        case "YXZ":
          ((this._x = f * h * u + l * p * x),
            (this._y = l * p * u - f * h * x),
            (this._z = l * h * x - f * p * u),
            (this._w = l * h * u + f * p * x));
          break;
        case "ZXY":
          ((this._x = f * h * u - l * p * x),
            (this._y = l * p * u + f * h * x),
            (this._z = l * h * x + f * p * u),
            (this._w = l * h * u - f * p * x));
          break;
        case "ZYX":
          ((this._x = f * h * u - l * p * x),
            (this._y = l * p * u + f * h * x),
            (this._z = l * h * x - f * p * u),
            (this._w = l * h * u + f * p * x));
          break;
        case "YZX":
          ((this._x = f * h * u + l * p * x),
            (this._y = l * p * u + f * h * x),
            (this._z = l * h * x - f * p * u),
            (this._w = l * h * u - f * p * x));
          break;
        case "XZY":
          ((this._x = f * h * u - l * p * x),
            (this._y = l * p * u - f * h * x),
            (this._z = l * h * x + f * p * u),
            (this._w = l * h * u + f * p * x));
          break;
        default:
          Rt("Quaternion: .setFromEuler() encountered an unknown order: " + o);
      }
      return (e === !0 && this._onChangeCallback(), this);
    }
    setFromAxisAngle(t, e) {
      let n = e / 2,
        s = Math.sin(n);
      return (
        (this._x = t.x * s),
        (this._y = t.y * s),
        (this._z = t.z * s),
        (this._w = Math.cos(n)),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(t) {
      let e = t.elements,
        n = e[0],
        s = e[4],
        r = e[8],
        o = e[1],
        a = e[5],
        c = e[9],
        l = e[2],
        h = e[6],
        u = e[10],
        f = n + a + u;
      if (f > 0) {
        let p = 0.5 / Math.sqrt(f + 1);
        ((this._w = 0.25 / p),
          (this._x = (h - c) * p),
          (this._y = (r - l) * p),
          (this._z = (o - s) * p));
      } else if (n > a && n > u) {
        let p = 2 * Math.sqrt(1 + n - a - u);
        ((this._w = (h - c) / p),
          (this._x = 0.25 * p),
          (this._y = (s + o) / p),
          (this._z = (r + l) / p));
      } else if (a > u) {
        let p = 2 * Math.sqrt(1 + a - n - u);
        ((this._w = (r - l) / p),
          (this._x = (s + o) / p),
          (this._y = 0.25 * p),
          (this._z = (c + h) / p));
      } else {
        let p = 2 * Math.sqrt(1 + u - n - a);
        ((this._w = (o - s) / p),
          (this._x = (r + l) / p),
          (this._y = (c + h) / p),
          (this._z = 0.25 * p));
      }
      return (this._onChangeCallback(), this);
    }
    setFromUnitVectors(t, e) {
      let n = t.dot(e) + 1;
      return (
        n < 1e-8
          ? ((n = 0),
            Math.abs(t.x) > Math.abs(t.z)
              ? ((this._x = -t.y), (this._y = t.x), (this._z = 0), (this._w = n))
              : ((this._x = 0), (this._y = -t.z), (this._z = t.y), (this._w = n)))
          : ((this._x = t.y * e.z - t.z * e.y),
            (this._y = t.z * e.x - t.x * e.z),
            (this._z = t.x * e.y - t.y * e.x),
            (this._w = n)),
        this.normalize()
      );
    }
    angleTo(t) {
      return 2 * Math.acos(Math.abs(Ut(this.dot(t), -1, 1)));
    }
    rotateTowards(t, e) {
      let n = this.angleTo(t);
      if (n === 0) return this;
      let s = Math.min(1, e / n);
      return (this.slerp(t, s), this);
    }
    identity() {
      return this.set(0, 0, 0, 1);
    }
    invert() {
      return this.conjugate();
    }
    conjugate() {
      return ((this._x *= -1), (this._y *= -1), (this._z *= -1), this._onChangeCallback(), this);
    }
    dot(t) {
      return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
    }
    lengthSq() {
      return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
    }
    length() {
      return Math.sqrt(
        this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w,
      );
    }
    normalize() {
      let t = this.length();
      return (
        t === 0
          ? ((this._x = 0), (this._y = 0), (this._z = 0), (this._w = 1))
          : ((t = 1 / t),
            (this._x = this._x * t),
            (this._y = this._y * t),
            (this._z = this._z * t),
            (this._w = this._w * t)),
        this._onChangeCallback(),
        this
      );
    }
    multiply(t) {
      return this.multiplyQuaternions(this, t);
    }
    premultiply(t) {
      return this.multiplyQuaternions(t, this);
    }
    multiplyQuaternions(t, e) {
      let n = t._x,
        s = t._y,
        r = t._z,
        o = t._w,
        a = e._x,
        c = e._y,
        l = e._z,
        h = e._w;
      return (
        (this._x = n * h + o * a + s * l - r * c),
        (this._y = s * h + o * c + r * a - n * l),
        (this._z = r * h + o * l + n * c - s * a),
        (this._w = o * h - n * a - s * c - r * l),
        this._onChangeCallback(),
        this
      );
    }
    slerp(t, e) {
      if (e <= 0) return this;
      if (e >= 1) return this.copy(t);
      let n = t._x,
        s = t._y,
        r = t._z,
        o = t._w,
        a = this.dot(t);
      a < 0 && ((n = -n), (s = -s), (r = -r), (o = -o), (a = -a));
      let c = 1 - e;
      if (a < 0.9995) {
        let l = Math.acos(a),
          h = Math.sin(l);
        ((c = Math.sin(c * l) / h),
          (e = Math.sin(e * l) / h),
          (this._x = this._x * c + n * e),
          (this._y = this._y * c + s * e),
          (this._z = this._z * c + r * e),
          (this._w = this._w * c + o * e),
          this._onChangeCallback());
      } else
        ((this._x = this._x * c + n * e),
          (this._y = this._y * c + s * e),
          (this._z = this._z * c + r * e),
          (this._w = this._w * c + o * e),
          this.normalize());
      return this;
    }
    slerpQuaternions(t, e, n) {
      return this.copy(t).slerp(e, n);
    }
    random() {
      let t = 2 * Math.PI * Math.random(),
        e = 2 * Math.PI * Math.random(),
        n = Math.random(),
        s = Math.sqrt(1 - n),
        r = Math.sqrt(n);
      return this.set(s * Math.sin(t), s * Math.cos(t), r * Math.sin(e), r * Math.cos(e));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
    }
    fromArray(t, e = 0) {
      return (
        (this._x = t[e]),
        (this._y = t[e + 1]),
        (this._z = t[e + 2]),
        (this._w = t[e + 3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(t = [], e = 0) {
      return (
        (t[e] = this._x),
        (t[e + 1] = this._y),
        (t[e + 2] = this._z),
        (t[e + 3] = this._w),
        t
      );
    }
    fromBufferAttribute(t, e) {
      return (
        (this._x = t.getX(e)),
        (this._y = t.getY(e)),
        (this._z = t.getZ(e)),
        (this._w = t.getW(e)),
        this._onChangeCallback(),
        this
      );
    }
    toJSON() {
      return this.toArray();
    }
    _onChange(t) {
      return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._w);
    }
  },
  N = class i {
    constructor(t = 0, e = 0, n = 0) {
      ((i.prototype.isVector3 = !0), (this.x = t), (this.y = e), (this.z = n));
    }
    set(t, e, n) {
      return (n === void 0 && (n = this.z), (this.x = t), (this.y = e), (this.z = n), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), (this.z = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setZ(t) {
      return ((this.z = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z);
    }
    copy(t) {
      return ((this.x = t.x), (this.y = t.y), (this.z = t.z), this);
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), (this.z += t.z), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), (this.z += t), this);
    }
    addVectors(t, e) {
      return ((this.x = t.x + e.x), (this.y = t.y + e.y), (this.z = t.z + e.z), this);
    }
    addScaledVector(t, e) {
      return ((this.x += t.x * e), (this.y += t.y * e), (this.z += t.z * e), this);
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), (this.z -= t), this);
    }
    subVectors(t, e) {
      return ((this.x = t.x - e.x), (this.y = t.y - e.y), (this.z = t.z - e.z), this);
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), (this.z *= t), this);
    }
    multiplyVectors(t, e) {
      return ((this.x = t.x * e.x), (this.y = t.y * e.y), (this.z = t.z * e.z), this);
    }
    applyEuler(t) {
      return this.applyQuaternion(yl.setFromEuler(t));
    }
    applyAxisAngle(t, e) {
      return this.applyQuaternion(yl.setFromAxisAngle(t, e));
    }
    applyMatrix3(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[3] * n + r[6] * s),
        (this.y = r[1] * e + r[4] * n + r[7] * s),
        (this.z = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    applyNormalMatrix(t) {
      return this.applyMatrix3(t).normalize();
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements,
        o = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
      return (
        (this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * o),
        (this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * o),
        (this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * o),
        this
      );
    }
    applyQuaternion(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.x,
        o = t.y,
        a = t.z,
        c = t.w,
        l = 2 * (o * s - a * n),
        h = 2 * (a * e - r * s),
        u = 2 * (r * n - o * e);
      return (
        (this.x = e + c * l + o * u - a * h),
        (this.y = n + c * h + a * l - r * u),
        (this.z = s + c * u + r * h - o * l),
        this
      );
    }
    project(t) {
      return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
    }
    unproject(t) {
      return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
    }
    transformDirection(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = t.elements;
      return (
        (this.x = r[0] * e + r[4] * n + r[8] * s),
        (this.y = r[1] * e + r[5] * n + r[9] * s),
        (this.z = r[2] * e + r[6] * n + r[10] * s),
        this.normalize()
      );
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)),
        (this.y = Math.min(this.y, t.y)),
        (this.z = Math.min(this.z, t.z)),
        this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)),
        (this.y = Math.max(this.y, t.y)),
        (this.z = Math.max(this.z, t.z)),
        this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Ut(this.x, t.x, e.x)),
        (this.y = Ut(this.y, t.y, e.y)),
        (this.z = Ut(this.z, t.z, e.z)),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Ut(this.x, t, e)),
        (this.y = Ut(this.y, t, e)),
        (this.z = Ut(this.z, t, e)),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ut(n, t, e));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        this
      );
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e),
        (this.y += (t.y - this.y) * e),
        (this.z += (t.z - this.z) * e),
        this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n),
        (this.y = t.y + (e.y - t.y) * n),
        (this.z = t.z + (e.z - t.z) * n),
        this
      );
    }
    cross(t) {
      return this.crossVectors(this, t);
    }
    crossVectors(t, e) {
      let n = t.x,
        s = t.y,
        r = t.z,
        o = e.x,
        a = e.y,
        c = e.z;
      return ((this.x = s * c - r * a), (this.y = r * o - n * c), (this.z = n * a - s * o), this);
    }
    projectOnVector(t) {
      let e = t.lengthSq();
      if (e === 0) return this.set(0, 0, 0);
      let n = t.dot(this) / e;
      return this.copy(t).multiplyScalar(n);
    }
    projectOnPlane(t) {
      return (Ea.copy(this).projectOnVector(t), this.sub(Ea));
    }
    reflect(t) {
      return this.sub(Ea.copy(t).multiplyScalar(2 * this.dot(t)));
    }
    angleTo(t) {
      let e = Math.sqrt(this.lengthSq() * t.lengthSq());
      if (e === 0) return Math.PI / 2;
      let n = this.dot(t) / e;
      return Math.acos(Ut(n, -1, 1));
    }
    distanceTo(t) {
      return Math.sqrt(this.distanceToSquared(t));
    }
    distanceToSquared(t) {
      let e = this.x - t.x,
        n = this.y - t.y,
        s = this.z - t.z;
      return e * e + n * n + s * s;
    }
    manhattanDistanceTo(t) {
      return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
    }
    setFromSpherical(t) {
      return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
    }
    setFromSphericalCoords(t, e, n) {
      let s = Math.sin(e) * t;
      return (
        (this.x = s * Math.sin(n)),
        (this.y = Math.cos(e) * t),
        (this.z = s * Math.cos(n)),
        this
      );
    }
    setFromCylindrical(t) {
      return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
    }
    setFromCylindricalCoords(t, e, n) {
      return ((this.x = t * Math.sin(e)), (this.y = n), (this.z = t * Math.cos(e)), this);
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), this);
    }
    setFromMatrixScale(t) {
      let e = this.setFromMatrixColumn(t, 0).length(),
        n = this.setFromMatrixColumn(t, 1).length(),
        s = this.setFromMatrixColumn(t, 2).length();
      return ((this.x = e), (this.y = n), (this.z = s), this);
    }
    setFromMatrixColumn(t, e) {
      return this.fromArray(t.elements, e * 4);
    }
    setFromMatrix3Column(t, e) {
      return this.fromArray(t.elements, e * 3);
    }
    setFromEuler(t) {
      return ((this.x = t._x), (this.y = t._y), (this.z = t._z), this);
    }
    setFromColor(t) {
      return ((this.x = t.r), (this.y = t.g), (this.z = t.b), this);
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.x = t.getX(e)), (this.y = t.getY(e)), (this.z = t.getZ(e)), this);
    }
    random() {
      return ((this.x = Math.random()), (this.y = Math.random()), (this.z = Math.random()), this);
    }
    randomDirection() {
      let t = Math.random() * Math.PI * 2,
        e = Math.random() * 2 - 1,
        n = Math.sqrt(1 - e * e);
      return ((this.x = n * Math.cos(t)), (this.y = e), (this.z = n * Math.sin(t)), this);
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z);
    }
  },
  Ea = new N(),
  yl = new On(),
  Dt = class i {
    constructor(t, e, n, s, r, o, a, c, l) {
      ((i.prototype.isMatrix3 = !0),
        (this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]),
        t !== void 0 && this.set(t, e, n, s, r, o, a, c, l));
    }
    set(t, e, n, s, r, o, a, c, l) {
      let h = this.elements;
      return (
        (h[0] = t),
        (h[1] = s),
        (h[2] = a),
        (h[3] = e),
        (h[4] = r),
        (h[5] = c),
        (h[6] = n),
        (h[7] = o),
        (h[8] = l),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this);
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        this
      );
    }
    extractBasis(t, e, n) {
      return (
        t.setFromMatrix3Column(this, 0),
        e.setFromMatrix3Column(this, 1),
        n.setFromMatrix3Column(this, 2),
        this
      );
    }
    setFromMatrix4(t) {
      let e = t.elements;
      return (this.set(e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]), this);
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        o = n[0],
        a = n[3],
        c = n[6],
        l = n[1],
        h = n[4],
        u = n[7],
        f = n[2],
        p = n[5],
        x = n[8],
        g = s[0],
        m = s[3],
        d = s[6],
        _ = s[1],
        v = s[4],
        b = s[7],
        T = s[2],
        A = s[5],
        E = s[8];
      return (
        (r[0] = o * g + a * _ + c * T),
        (r[3] = o * m + a * v + c * A),
        (r[6] = o * d + a * b + c * E),
        (r[1] = l * g + h * _ + u * T),
        (r[4] = l * m + h * v + u * A),
        (r[7] = l * d + h * b + u * E),
        (r[2] = f * g + p * _ + x * T),
        (r[5] = f * m + p * v + x * A),
        (r[8] = f * d + p * b + x * E),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[3] *= t),
        (e[6] *= t),
        (e[1] *= t),
        (e[4] *= t),
        (e[7] *= t),
        (e[2] *= t),
        (e[5] *= t),
        (e[8] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        o = t[4],
        a = t[5],
        c = t[6],
        l = t[7],
        h = t[8];
      return e * o * h - e * a * l - n * r * h + n * a * c + s * r * l - s * o * c;
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        o = t[4],
        a = t[5],
        c = t[6],
        l = t[7],
        h = t[8],
        u = h * o - a * l,
        f = a * c - h * r,
        p = l * r - o * c,
        x = e * u + n * f + s * p;
      if (x === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
      let g = 1 / x;
      return (
        (t[0] = u * g),
        (t[1] = (s * l - h * n) * g),
        (t[2] = (a * n - s * o) * g),
        (t[3] = f * g),
        (t[4] = (h * e - s * c) * g),
        (t[5] = (s * r - a * e) * g),
        (t[6] = p * g),
        (t[7] = (n * c - l * e) * g),
        (t[8] = (o * e - n * r) * g),
        this
      );
    }
    transpose() {
      let t,
        e = this.elements;
      return (
        (t = e[1]),
        (e[1] = e[3]),
        (e[3] = t),
        (t = e[2]),
        (e[2] = e[6]),
        (e[6] = t),
        (t = e[5]),
        (e[5] = e[7]),
        (e[7] = t),
        this
      );
    }
    getNormalMatrix(t) {
      return this.setFromMatrix4(t).invert().transpose();
    }
    transposeIntoArray(t) {
      let e = this.elements;
      return (
        (t[0] = e[0]),
        (t[1] = e[3]),
        (t[2] = e[6]),
        (t[3] = e[1]),
        (t[4] = e[4]),
        (t[5] = e[7]),
        (t[6] = e[2]),
        (t[7] = e[5]),
        (t[8] = e[8]),
        this
      );
    }
    setUvTransform(t, e, n, s, r, o, a) {
      let c = Math.cos(r),
        l = Math.sin(r);
      return (
        this.set(
          n * c,
          n * l,
          -n * (c * o + l * a) + o + t,
          -s * l,
          s * c,
          -s * (-l * o + c * a) + a + e,
          0,
          0,
          1,
        ),
        this
      );
    }
    scale(t, e) {
      return (this.premultiply(Ca.makeScale(t, e)), this);
    }
    rotate(t) {
      return (this.premultiply(Ca.makeRotation(-t)), this);
    }
    translate(t, e) {
      return (this.premultiply(Ca.makeTranslation(t, e)), this);
    }
    makeTranslation(t, e) {
      return (
        t.isVector2 ? this.set(1, 0, t.x, 0, 1, t.y, 0, 0, 1) : this.set(1, 0, t, 0, 1, e, 0, 0, 1),
        this
      );
    }
    makeRotation(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, -n, 0, n, e, 0, 0, 0, 1), this);
    }
    makeScale(t, e) {
      return (this.set(t, 0, 0, 0, e, 0, 0, 0, 1), this);
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 9; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 9; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        t
      );
    }
    clone() {
      return new this.constructor().fromArray(this.elements);
    }
  },
  Ca = new Dt(),
  vl = new Dt().set(
    0.4123908,
    0.3575843,
    0.1804808,
    0.212639,
    0.7151687,
    0.0721923,
    0.0193308,
    0.1191948,
    0.9505322,
  ),
  bl = new Dt().set(
    3.2409699,
    -1.5373832,
    -0.4986108,
    -0.9692436,
    1.8759675,
    0.0415551,
    0.0556301,
    -0.203977,
    1.0569715,
  );
function nf() {
  let i = {
      enabled: !0,
      workingColorSpace: _i,
      spaces: {},
      convert: function (s, r, o) {
        return (
          this.enabled === !1 ||
            r === o ||
            !r ||
            !o ||
            (this.spaces[r].transfer === ee && ((s.r = Fn(s.r)), (s.g = Fn(s.g)), (s.b = Fn(s.b))),
            this.spaces[r].primaries !== this.spaces[o].primaries &&
              (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[o].fromXYZ)),
            this.spaces[o].transfer === ee && ((s.r = Zi(s.r)), (s.g = Zi(s.g)), (s.b = Zi(s.b)))),
          s
        );
      },
      workingToColorSpace: function (s, r) {
        return this.convert(s, this.workingColorSpace, r);
      },
      colorSpaceToWorking: function (s, r) {
        return this.convert(s, r, this.workingColorSpace);
      },
      getPrimaries: function (s) {
        return this.spaces[s].primaries;
      },
      getTransfer: function (s) {
        return s === kn ? Rs : this.spaces[s].transfer;
      },
      getToneMappingMode: function (s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
      },
      getLuminanceCoefficients: function (s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      },
      define: function (s) {
        Object.assign(this.spaces, s);
      },
      _getMatrix: function (s, r, o) {
        return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ);
      },
      _getDrawingBufferColorSpace: function (s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      },
      _getUnpackColorSpace: function (s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      },
      fromWorkingColorSpace: function (s, r) {
        return (
          Ki(
            "ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().",
          ),
          i.workingToColorSpace(s, r)
        );
      },
      toWorkingColorSpace: function (s, r) {
        return (
          Ki("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),
          i.colorSpaceToWorking(s, r)
        );
      },
    },
    t = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
    e = [0.2126, 0.7152, 0.0722],
    n = [0.3127, 0.329];
  return (
    i.define({
      [_i]: {
        primaries: t,
        whitePoint: n,
        transfer: Rs,
        toXYZ: vl,
        fromXYZ: bl,
        luminanceCoefficients: e,
        workingColorSpaceConfig: { unpackColorSpace: $e },
        outputColorSpaceConfig: { drawingBufferColorSpace: $e },
      },
      [$e]: {
        primaries: t,
        whitePoint: n,
        transfer: ee,
        toXYZ: vl,
        fromXYZ: bl,
        luminanceCoefficients: e,
        outputColorSpaceConfig: { drawingBufferColorSpace: $e },
      },
    }),
    i
  );
}
var Zt = nf();
function Fn(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Zi(i) {
  return i < 0.0031308 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
var Ui,
  Br = class {
    static getDataURL(t, e = "image/png") {
      if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u") return t.src;
      let n;
      if (t instanceof HTMLCanvasElement) n = t;
      else {
        (Ui === void 0 && (Ui = Ps("canvas")), (Ui.width = t.width), (Ui.height = t.height));
        let s = Ui.getContext("2d");
        (t instanceof ImageData ? s.putImageData(t, 0, 0) : s.drawImage(t, 0, 0, t.width, t.height),
          (n = Ui));
      }
      return n.toDataURL(e);
    }
    static sRGBToLinear(t) {
      if (
        (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && t instanceof ImageBitmap)
      ) {
        let e = Ps("canvas");
        ((e.width = t.width), (e.height = t.height));
        let n = e.getContext("2d");
        n.drawImage(t, 0, 0, t.width, t.height);
        let s = n.getImageData(0, 0, t.width, t.height),
          r = s.data;
        for (let o = 0; o < r.length; o++) r[o] = Fn(r[o] / 255) * 255;
        return (n.putImageData(s, 0, 0), e);
      } else if (t.data) {
        let e = t.data.slice(0);
        for (let n = 0; n < e.length; n++)
          e instanceof Uint8Array || e instanceof Uint8ClampedArray
            ? (e[n] = Math.floor(Fn(e[n] / 255) * 255))
            : (e[n] = Fn(e[n]));
        return { data: e, width: t.width, height: t.height };
      } else
        return (
          Rt(
            "ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.",
          ),
          t
        );
    }
  },
  sf = 0,
  Qi = class {
    constructor(t = null) {
      ((this.isSource = !0),
        Object.defineProperty(this, "id", { value: sf++ }),
        (this.uuid = $n()),
        (this.data = t),
        (this.dataReady = !0),
        (this.version = 0));
    }
    getSize(t) {
      let e = this.data;
      return (
        typeof HTMLVideoElement < "u" && e instanceof HTMLVideoElement
          ? t.set(e.videoWidth, e.videoHeight, 0)
          : e instanceof VideoFrame
            ? t.set(e.displayHeight, e.displayWidth, 0)
            : e !== null
              ? t.set(e.width, e.height, e.depth || 0)
              : t.set(0, 0, 0),
        t
      );
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.images[this.uuid] !== void 0) return t.images[this.uuid];
      let n = { uuid: this.uuid, url: "" },
        s = this.data;
      if (s !== null) {
        let r;
        if (Array.isArray(s)) {
          r = [];
          for (let o = 0, a = s.length; o < a; o++)
            s[o].isDataTexture ? r.push(Ra(s[o].image)) : r.push(Ra(s[o]));
        } else r = Ra(s);
        n.url = r;
      }
      return (e || (t.images[this.uuid] = n), n);
    }
  };
function Ra(i) {
  return (typeof HTMLImageElement < "u" && i instanceof HTMLImageElement) ||
    (typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement) ||
    (typeof ImageBitmap < "u" && i instanceof ImageBitmap)
    ? Br.getDataURL(i)
    : i.data
      ? {
          data: Array.from(i.data),
          width: i.width,
          height: i.height,
          type: i.data.constructor.name,
        }
      : (Rt("Texture: Unable to serialize Texture."), {});
}
var rf = 0,
  Ia = new N(),
  Oe = class i extends Bn {
    constructor(
      t = i.DEFAULT_IMAGE,
      e = i.DEFAULT_MAPPING,
      n = vn,
      s = vn,
      r = Ke,
      o = ti,
      a = cn,
      c = wn,
      l = i.DEFAULT_ANISOTROPY,
      h = kn,
    ) {
      (super(),
        (this.isTexture = !0),
        Object.defineProperty(this, "id", { value: rf++ }),
        (this.uuid = $n()),
        (this.name = ""),
        (this.source = new Qi(t)),
        (this.mipmaps = []),
        (this.mapping = e),
        (this.channel = 0),
        (this.wrapS = n),
        (this.wrapT = s),
        (this.magFilter = r),
        (this.minFilter = o),
        (this.anisotropy = l),
        (this.format = a),
        (this.internalFormat = null),
        (this.type = c),
        (this.offset = new Nt(0, 0)),
        (this.repeat = new Nt(1, 1)),
        (this.center = new Nt(0, 0)),
        (this.rotation = 0),
        (this.matrixAutoUpdate = !0),
        (this.matrix = new Dt()),
        (this.generateMipmaps = !0),
        (this.premultiplyAlpha = !1),
        (this.flipY = !0),
        (this.unpackAlignment = 4),
        (this.colorSpace = h),
        (this.userData = {}),
        (this.updateRanges = []),
        (this.version = 0),
        (this.onUpdate = null),
        (this.renderTarget = null),
        (this.isRenderTargetTexture = !1),
        (this.isArrayTexture = !!(t && t.depth && t.depth > 1)),
        (this.pmremVersion = 0));
    }
    get width() {
      return this.source.getSize(Ia).x;
    }
    get height() {
      return this.source.getSize(Ia).y;
    }
    get depth() {
      return this.source.getSize(Ia).z;
    }
    get image() {
      return this.source.data;
    }
    set image(t = null) {
      this.source.data = t;
    }
    updateMatrix() {
      this.matrix.setUvTransform(
        this.offset.x,
        this.offset.y,
        this.repeat.x,
        this.repeat.y,
        this.rotation,
        this.center.x,
        this.center.y,
      );
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.source = t.source),
        (this.mipmaps = t.mipmaps.slice(0)),
        (this.mapping = t.mapping),
        (this.channel = t.channel),
        (this.wrapS = t.wrapS),
        (this.wrapT = t.wrapT),
        (this.magFilter = t.magFilter),
        (this.minFilter = t.minFilter),
        (this.anisotropy = t.anisotropy),
        (this.format = t.format),
        (this.internalFormat = t.internalFormat),
        (this.type = t.type),
        this.offset.copy(t.offset),
        this.repeat.copy(t.repeat),
        this.center.copy(t.center),
        (this.rotation = t.rotation),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this.matrix.copy(t.matrix),
        (this.generateMipmaps = t.generateMipmaps),
        (this.premultiplyAlpha = t.premultiplyAlpha),
        (this.flipY = t.flipY),
        (this.unpackAlignment = t.unpackAlignment),
        (this.colorSpace = t.colorSpace),
        (this.renderTarget = t.renderTarget),
        (this.isRenderTargetTexture = t.isRenderTargetTexture),
        (this.isArrayTexture = t.isArrayTexture),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        (this.needsUpdate = !0),
        this
      );
    }
    setValues(t) {
      for (let e in t) {
        let n = t[e];
        if (n === void 0) {
          Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);
          continue;
        }
        let s = this[e];
        if (s === void 0) {
          Rt(`Texture.setValues(): property '${e}' does not exist.`);
          continue;
        }
        (s && n && s.isVector2 && n.isVector2) ||
        (s && n && s.isVector3 && n.isVector3) ||
        (s && n && s.isMatrix3 && n.isMatrix3)
          ? s.copy(n)
          : (this[e] = n);
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      if (!e && t.textures[this.uuid] !== void 0) return t.textures[this.uuid];
      let n = {
        metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" },
        uuid: this.uuid,
        name: this.name,
        image: this.source.toJSON(t).uuid,
        mapping: this.mapping,
        channel: this.channel,
        repeat: [this.repeat.x, this.repeat.y],
        offset: [this.offset.x, this.offset.y],
        center: [this.center.x, this.center.y],
        rotation: this.rotation,
        wrap: [this.wrapS, this.wrapT],
        format: this.format,
        internalFormat: this.internalFormat,
        type: this.type,
        colorSpace: this.colorSpace,
        minFilter: this.minFilter,
        magFilter: this.magFilter,
        anisotropy: this.anisotropy,
        flipY: this.flipY,
        generateMipmaps: this.generateMipmaps,
        premultiplyAlpha: this.premultiplyAlpha,
        unpackAlignment: this.unpackAlignment,
      };
      return (
        Object.keys(this.userData).length > 0 && (n.userData = this.userData),
        e || (t.textures[this.uuid] = n),
        n
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    transformUv(t) {
      if (this.mapping !== dc) return t;
      if ((t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1))
        switch (this.wrapS) {
          case Lr:
            t.x = t.x - Math.floor(t.x);
            break;
          case vn:
            t.x = t.x < 0 ? 0 : 1;
            break;
          case Dr:
            Math.abs(Math.floor(t.x) % 2) === 1
              ? (t.x = Math.ceil(t.x) - t.x)
              : (t.x = t.x - Math.floor(t.x));
            break;
        }
      if (t.y < 0 || t.y > 1)
        switch (this.wrapT) {
          case Lr:
            t.y = t.y - Math.floor(t.y);
            break;
          case vn:
            t.y = t.y < 0 ? 0 : 1;
            break;
          case Dr:
            Math.abs(Math.floor(t.y) % 2) === 1
              ? (t.y = Math.ceil(t.y) - t.y)
              : (t.y = t.y - Math.floor(t.y));
            break;
        }
      return (this.flipY && (t.y = 1 - t.y), t);
    }
    set needsUpdate(t) {
      t === !0 && (this.version++, (this.source.needsUpdate = !0));
    }
    set needsPMREMUpdate(t) {
      t === !0 && this.pmremVersion++;
    }
  };
Oe.DEFAULT_IMAGE = null;
Oe.DEFAULT_MAPPING = dc;
Oe.DEFAULT_ANISOTROPY = 1;
var ve = class i {
    constructor(t = 0, e = 0, n = 0, s = 1) {
      ((i.prototype.isVector4 = !0), (this.x = t), (this.y = e), (this.z = n), (this.w = s));
    }
    get width() {
      return this.z;
    }
    set width(t) {
      this.z = t;
    }
    get height() {
      return this.w;
    }
    set height(t) {
      this.w = t;
    }
    set(t, e, n, s) {
      return ((this.x = t), (this.y = e), (this.z = n), (this.w = s), this);
    }
    setScalar(t) {
      return ((this.x = t), (this.y = t), (this.z = t), (this.w = t), this);
    }
    setX(t) {
      return ((this.x = t), this);
    }
    setY(t) {
      return ((this.y = t), this);
    }
    setZ(t) {
      return ((this.z = t), this);
    }
    setW(t) {
      return ((this.w = t), this);
    }
    setComponent(t, e) {
      switch (t) {
        case 0:
          this.x = e;
          break;
        case 1:
          this.y = e;
          break;
        case 2:
          this.z = e;
          break;
        case 3:
          this.w = e;
          break;
        default:
          throw new Error("index is out of range: " + t);
      }
      return this;
    }
    getComponent(t) {
      switch (t) {
        case 0:
          return this.x;
        case 1:
          return this.y;
        case 2:
          return this.z;
        case 3:
          return this.w;
        default:
          throw new Error("index is out of range: " + t);
      }
    }
    clone() {
      return new this.constructor(this.x, this.y, this.z, this.w);
    }
    copy(t) {
      return (
        (this.x = t.x),
        (this.y = t.y),
        (this.z = t.z),
        (this.w = t.w !== void 0 ? t.w : 1),
        this
      );
    }
    add(t) {
      return ((this.x += t.x), (this.y += t.y), (this.z += t.z), (this.w += t.w), this);
    }
    addScalar(t) {
      return ((this.x += t), (this.y += t), (this.z += t), (this.w += t), this);
    }
    addVectors(t, e) {
      return (
        (this.x = t.x + e.x),
        (this.y = t.y + e.y),
        (this.z = t.z + e.z),
        (this.w = t.w + e.w),
        this
      );
    }
    addScaledVector(t, e) {
      return (
        (this.x += t.x * e),
        (this.y += t.y * e),
        (this.z += t.z * e),
        (this.w += t.w * e),
        this
      );
    }
    sub(t) {
      return ((this.x -= t.x), (this.y -= t.y), (this.z -= t.z), (this.w -= t.w), this);
    }
    subScalar(t) {
      return ((this.x -= t), (this.y -= t), (this.z -= t), (this.w -= t), this);
    }
    subVectors(t, e) {
      return (
        (this.x = t.x - e.x),
        (this.y = t.y - e.y),
        (this.z = t.z - e.z),
        (this.w = t.w - e.w),
        this
      );
    }
    multiply(t) {
      return ((this.x *= t.x), (this.y *= t.y), (this.z *= t.z), (this.w *= t.w), this);
    }
    multiplyScalar(t) {
      return ((this.x *= t), (this.y *= t), (this.z *= t), (this.w *= t), this);
    }
    applyMatrix4(t) {
      let e = this.x,
        n = this.y,
        s = this.z,
        r = this.w,
        o = t.elements;
      return (
        (this.x = o[0] * e + o[4] * n + o[8] * s + o[12] * r),
        (this.y = o[1] * e + o[5] * n + o[9] * s + o[13] * r),
        (this.z = o[2] * e + o[6] * n + o[10] * s + o[14] * r),
        (this.w = o[3] * e + o[7] * n + o[11] * s + o[15] * r),
        this
      );
    }
    divide(t) {
      return ((this.x /= t.x), (this.y /= t.y), (this.z /= t.z), (this.w /= t.w), this);
    }
    divideScalar(t) {
      return this.multiplyScalar(1 / t);
    }
    setAxisAngleFromQuaternion(t) {
      this.w = 2 * Math.acos(t.w);
      let e = Math.sqrt(1 - t.w * t.w);
      return (
        e < 1e-4
          ? ((this.x = 1), (this.y = 0), (this.z = 0))
          : ((this.x = t.x / e), (this.y = t.y / e), (this.z = t.z / e)),
        this
      );
    }
    setAxisAngleFromRotationMatrix(t) {
      let e,
        n,
        s,
        r,
        c = t.elements,
        l = c[0],
        h = c[4],
        u = c[8],
        f = c[1],
        p = c[5],
        x = c[9],
        g = c[2],
        m = c[6],
        d = c[10];
      if (Math.abs(h - f) < 0.01 && Math.abs(u - g) < 0.01 && Math.abs(x - m) < 0.01) {
        if (
          Math.abs(h + f) < 0.1 &&
          Math.abs(u + g) < 0.1 &&
          Math.abs(x + m) < 0.1 &&
          Math.abs(l + p + d - 3) < 0.1
        )
          return (this.set(1, 0, 0, 0), this);
        e = Math.PI;
        let v = (l + 1) / 2,
          b = (p + 1) / 2,
          T = (d + 1) / 2,
          A = (h + f) / 4,
          E = (u + g) / 4,
          P = (x + m) / 4;
        return (
          v > b && v > T
            ? v < 0.01
              ? ((n = 0), (s = 0.707106781), (r = 0.707106781))
              : ((n = Math.sqrt(v)), (s = A / n), (r = E / n))
            : b > T
              ? b < 0.01
                ? ((n = 0.707106781), (s = 0), (r = 0.707106781))
                : ((s = Math.sqrt(b)), (n = A / s), (r = P / s))
              : T < 0.01
                ? ((n = 0.707106781), (s = 0.707106781), (r = 0))
                : ((r = Math.sqrt(T)), (n = E / r), (s = P / r)),
          this.set(n, s, r, e),
          this
        );
      }
      let _ = Math.sqrt((m - x) * (m - x) + (u - g) * (u - g) + (f - h) * (f - h));
      return (
        Math.abs(_) < 0.001 && (_ = 1),
        (this.x = (m - x) / _),
        (this.y = (u - g) / _),
        (this.z = (f - h) / _),
        (this.w = Math.acos((l + p + d - 1) / 2)),
        this
      );
    }
    setFromMatrixPosition(t) {
      let e = t.elements;
      return ((this.x = e[12]), (this.y = e[13]), (this.z = e[14]), (this.w = e[15]), this);
    }
    min(t) {
      return (
        (this.x = Math.min(this.x, t.x)),
        (this.y = Math.min(this.y, t.y)),
        (this.z = Math.min(this.z, t.z)),
        (this.w = Math.min(this.w, t.w)),
        this
      );
    }
    max(t) {
      return (
        (this.x = Math.max(this.x, t.x)),
        (this.y = Math.max(this.y, t.y)),
        (this.z = Math.max(this.z, t.z)),
        (this.w = Math.max(this.w, t.w)),
        this
      );
    }
    clamp(t, e) {
      return (
        (this.x = Ut(this.x, t.x, e.x)),
        (this.y = Ut(this.y, t.y, e.y)),
        (this.z = Ut(this.z, t.z, e.z)),
        (this.w = Ut(this.w, t.w, e.w)),
        this
      );
    }
    clampScalar(t, e) {
      return (
        (this.x = Ut(this.x, t, e)),
        (this.y = Ut(this.y, t, e)),
        (this.z = Ut(this.z, t, e)),
        (this.w = Ut(this.w, t, e)),
        this
      );
    }
    clampLength(t, e) {
      let n = this.length();
      return this.divideScalar(n || 1).multiplyScalar(Ut(n, t, e));
    }
    floor() {
      return (
        (this.x = Math.floor(this.x)),
        (this.y = Math.floor(this.y)),
        (this.z = Math.floor(this.z)),
        (this.w = Math.floor(this.w)),
        this
      );
    }
    ceil() {
      return (
        (this.x = Math.ceil(this.x)),
        (this.y = Math.ceil(this.y)),
        (this.z = Math.ceil(this.z)),
        (this.w = Math.ceil(this.w)),
        this
      );
    }
    round() {
      return (
        (this.x = Math.round(this.x)),
        (this.y = Math.round(this.y)),
        (this.z = Math.round(this.z)),
        (this.w = Math.round(this.w)),
        this
      );
    }
    roundToZero() {
      return (
        (this.x = Math.trunc(this.x)),
        (this.y = Math.trunc(this.y)),
        (this.z = Math.trunc(this.z)),
        (this.w = Math.trunc(this.w)),
        this
      );
    }
    negate() {
      return ((this.x = -this.x), (this.y = -this.y), (this.z = -this.z), (this.w = -this.w), this);
    }
    dot(t) {
      return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
    }
    lengthSq() {
      return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
    }
    length() {
      return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
    }
    manhattanLength() {
      return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
    }
    normalize() {
      return this.divideScalar(this.length() || 1);
    }
    setLength(t) {
      return this.normalize().multiplyScalar(t);
    }
    lerp(t, e) {
      return (
        (this.x += (t.x - this.x) * e),
        (this.y += (t.y - this.y) * e),
        (this.z += (t.z - this.z) * e),
        (this.w += (t.w - this.w) * e),
        this
      );
    }
    lerpVectors(t, e, n) {
      return (
        (this.x = t.x + (e.x - t.x) * n),
        (this.y = t.y + (e.y - t.y) * n),
        (this.z = t.z + (e.z - t.z) * n),
        (this.w = t.w + (e.w - t.w) * n),
        this
      );
    }
    equals(t) {
      return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
    }
    fromArray(t, e = 0) {
      return ((this.x = t[e]), (this.y = t[e + 1]), (this.z = t[e + 2]), (this.w = t[e + 3]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.x), (t[e + 1] = this.y), (t[e + 2] = this.z), (t[e + 3] = this.w), t);
    }
    fromBufferAttribute(t, e) {
      return (
        (this.x = t.getX(e)),
        (this.y = t.getY(e)),
        (this.z = t.getZ(e)),
        (this.w = t.getW(e)),
        this
      );
    }
    random() {
      return (
        (this.x = Math.random()),
        (this.y = Math.random()),
        (this.z = Math.random()),
        (this.w = Math.random()),
        this
      );
    }
    *[Symbol.iterator]() {
      (yield this.x, yield this.y, yield this.z, yield this.w);
    }
  },
  Or = class extends Bn {
    constructor(t = 1, e = 1, n = {}) {
      (super(),
        (n = Object.assign(
          {
            generateMipmaps: !1,
            internalFormat: null,
            minFilter: Ke,
            depthBuffer: !0,
            stencilBuffer: !1,
            resolveDepthBuffer: !0,
            resolveStencilBuffer: !0,
            depthTexture: null,
            samples: 0,
            count: 1,
            depth: 1,
            multiview: !1,
          },
          n,
        )),
        (this.isRenderTarget = !0),
        (this.width = t),
        (this.height = e),
        (this.depth = n.depth),
        (this.scissor = new ve(0, 0, t, e)),
        (this.scissorTest = !1),
        (this.viewport = new ve(0, 0, t, e)));
      let s = { width: t, height: e, depth: n.depth },
        r = new Oe(s);
      this.textures = [];
      let o = n.count;
      for (let a = 0; a < o; a++)
        ((this.textures[a] = r.clone()),
          (this.textures[a].isRenderTargetTexture = !0),
          (this.textures[a].renderTarget = this));
      (this._setTextureOptions(n),
        (this.depthBuffer = n.depthBuffer),
        (this.stencilBuffer = n.stencilBuffer),
        (this.resolveDepthBuffer = n.resolveDepthBuffer),
        (this.resolveStencilBuffer = n.resolveStencilBuffer),
        (this._depthTexture = null),
        (this.depthTexture = n.depthTexture),
        (this.samples = n.samples),
        (this.multiview = n.multiview));
    }
    _setTextureOptions(t = {}) {
      let e = { minFilter: Ke, generateMipmaps: !1, flipY: !1, internalFormat: null };
      (t.mapping !== void 0 && (e.mapping = t.mapping),
        t.wrapS !== void 0 && (e.wrapS = t.wrapS),
        t.wrapT !== void 0 && (e.wrapT = t.wrapT),
        t.wrapR !== void 0 && (e.wrapR = t.wrapR),
        t.magFilter !== void 0 && (e.magFilter = t.magFilter),
        t.minFilter !== void 0 && (e.minFilter = t.minFilter),
        t.format !== void 0 && (e.format = t.format),
        t.type !== void 0 && (e.type = t.type),
        t.anisotropy !== void 0 && (e.anisotropy = t.anisotropy),
        t.colorSpace !== void 0 && (e.colorSpace = t.colorSpace),
        t.flipY !== void 0 && (e.flipY = t.flipY),
        t.generateMipmaps !== void 0 && (e.generateMipmaps = t.generateMipmaps),
        t.internalFormat !== void 0 && (e.internalFormat = t.internalFormat));
      for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(e);
    }
    get texture() {
      return this.textures[0];
    }
    set texture(t) {
      this.textures[0] = t;
    }
    set depthTexture(t) {
      (this._depthTexture !== null && (this._depthTexture.renderTarget = null),
        t !== null && (t.renderTarget = this),
        (this._depthTexture = t));
    }
    get depthTexture() {
      return this._depthTexture;
    }
    setSize(t, e, n = 1) {
      if (this.width !== t || this.height !== e || this.depth !== n) {
        ((this.width = t), (this.height = e), (this.depth = n));
        for (let s = 0, r = this.textures.length; s < r; s++)
          ((this.textures[s].image.width = t),
            (this.textures[s].image.height = e),
            (this.textures[s].image.depth = n),
            this.textures[s].isData3DTexture !== !0 &&
              (this.textures[s].isArrayTexture = this.textures[s].image.depth > 1));
        this.dispose();
      }
      (this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.width = t.width),
        (this.height = t.height),
        (this.depth = t.depth),
        this.scissor.copy(t.scissor),
        (this.scissorTest = t.scissorTest),
        this.viewport.copy(t.viewport),
        (this.textures.length = 0));
      for (let e = 0, n = t.textures.length; e < n; e++) {
        ((this.textures[e] = t.textures[e].clone()),
          (this.textures[e].isRenderTargetTexture = !0),
          (this.textures[e].renderTarget = this));
        let s = Object.assign({}, t.textures[e].image);
        this.textures[e].source = new Qi(s);
      }
      return (
        (this.depthBuffer = t.depthBuffer),
        (this.stencilBuffer = t.stencilBuffer),
        (this.resolveDepthBuffer = t.resolveDepthBuffer),
        (this.resolveStencilBuffer = t.resolveStencilBuffer),
        t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()),
        (this.samples = t.samples),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Mn = class extends Or {
    constructor(t = 1, e = 1, n = {}) {
      (super(t, e, n), (this.isWebGLRenderTarget = !0));
    }
  },
  Ds = class extends Oe {
    constructor(t = null, e = 1, n = 1, s = 1) {
      (super(null),
        (this.isDataArrayTexture = !0),
        (this.image = { data: t, width: e, height: n, depth: s }),
        (this.magFilter = Xe),
        (this.minFilter = Xe),
        (this.wrapR = vn),
        (this.generateMipmaps = !1),
        (this.flipY = !1),
        (this.unpackAlignment = 1),
        (this.layerUpdates = new Set()));
    }
    addLayerUpdate(t) {
      this.layerUpdates.add(t);
    }
    clearLayerUpdates() {
      this.layerUpdates.clear();
    }
  };
var zr = class extends Oe {
  constructor(t = null, e = 1, n = 1, s = 1) {
    (super(null),
      (this.isData3DTexture = !0),
      (this.image = { data: t, width: e, height: n, depth: s }),
      (this.magFilter = Xe),
      (this.minFilter = Xe),
      (this.wrapR = vn),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
};
var pe = class {
    constructor(t = new N(1 / 0, 1 / 0, 1 / 0), e = new N(-1 / 0, -1 / 0, -1 / 0)) {
      ((this.isBox3 = !0), (this.min = t), (this.max = e));
    }
    set(t, e) {
      return (this.min.copy(t), this.max.copy(e), this);
    }
    setFromArray(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e += 3) this.expandByPoint(un.fromArray(t, e));
      return this;
    }
    setFromBufferAttribute(t) {
      this.makeEmpty();
      for (let e = 0, n = t.count; e < n; e++) this.expandByPoint(un.fromBufferAttribute(t, e));
      return this;
    }
    setFromPoints(t) {
      this.makeEmpty();
      for (let e = 0, n = t.length; e < n; e++) this.expandByPoint(t[e]);
      return this;
    }
    setFromCenterAndSize(t, e) {
      let n = un.copy(e).multiplyScalar(0.5);
      return (this.min.copy(t).sub(n), this.max.copy(t).add(n), this);
    }
    setFromObject(t, e = !1) {
      return (this.makeEmpty(), this.expandByObject(t, e));
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.min.copy(t.min), this.max.copy(t.max), this);
    }
    makeEmpty() {
      return (
        (this.min.x = this.min.y = this.min.z = 1 / 0),
        (this.max.x = this.max.y = this.max.z = -1 / 0),
        this
      );
    }
    isEmpty() {
      return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
    }
    getCenter(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
    }
    getSize(t) {
      return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
    }
    expandByPoint(t) {
      return (this.min.min(t), this.max.max(t), this);
    }
    expandByVector(t) {
      return (this.min.sub(t), this.max.add(t), this);
    }
    expandByScalar(t) {
      return (this.min.addScalar(-t), this.max.addScalar(t), this);
    }
    expandByObject(t, e = !1) {
      t.updateWorldMatrix(!1, !1);
      let n = t.geometry;
      if (n !== void 0) {
        let r = n.getAttribute("position");
        if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
          for (let o = 0, a = r.count; o < a; o++)
            (t.isMesh === !0 ? t.getVertexPosition(o, un) : un.fromBufferAttribute(r, o),
              un.applyMatrix4(t.matrixWorld),
              this.expandByPoint(un));
        else
          (t.boundingBox !== void 0
            ? (t.boundingBox === null && t.computeBoundingBox(), hr.copy(t.boundingBox))
            : (n.boundingBox === null && n.computeBoundingBox(), hr.copy(n.boundingBox)),
            hr.applyMatrix4(t.matrixWorld),
            this.union(hr));
      }
      let s = t.children;
      for (let r = 0, o = s.length; r < o; r++) this.expandByObject(s[r], e);
      return this;
    }
    containsPoint(t) {
      return (
        t.x >= this.min.x &&
        t.x <= this.max.x &&
        t.y >= this.min.y &&
        t.y <= this.max.y &&
        t.z >= this.min.z &&
        t.z <= this.max.z
      );
    }
    containsBox(t) {
      return (
        this.min.x <= t.min.x &&
        t.max.x <= this.max.x &&
        this.min.y <= t.min.y &&
        t.max.y <= this.max.y &&
        this.min.z <= t.min.z &&
        t.max.z <= this.max.z
      );
    }
    getParameter(t, e) {
      return e.set(
        (t.x - this.min.x) / (this.max.x - this.min.x),
        (t.y - this.min.y) / (this.max.y - this.min.y),
        (t.z - this.min.z) / (this.max.z - this.min.z),
      );
    }
    intersectsBox(t) {
      return (
        t.max.x >= this.min.x &&
        t.min.x <= this.max.x &&
        t.max.y >= this.min.y &&
        t.min.y <= this.max.y &&
        t.max.z >= this.min.z &&
        t.min.z <= this.max.z
      );
    }
    intersectsSphere(t) {
      return (this.clampPoint(t.center, un), un.distanceToSquared(t.center) <= t.radius * t.radius);
    }
    intersectsPlane(t) {
      let e, n;
      return (
        t.normal.x > 0
          ? ((e = t.normal.x * this.min.x), (n = t.normal.x * this.max.x))
          : ((e = t.normal.x * this.max.x), (n = t.normal.x * this.min.x)),
        t.normal.y > 0
          ? ((e += t.normal.y * this.min.y), (n += t.normal.y * this.max.y))
          : ((e += t.normal.y * this.max.y), (n += t.normal.y * this.min.y)),
        t.normal.z > 0
          ? ((e += t.normal.z * this.min.z), (n += t.normal.z * this.max.z))
          : ((e += t.normal.z * this.max.z), (n += t.normal.z * this.min.z)),
        e <= -t.constant && n >= -t.constant
      );
    }
    intersectsTriangle(t) {
      if (this.isEmpty()) return !1;
      (this.getCenter(Ts),
        ur.subVectors(this.max, Ts),
        Ni.subVectors(t.a, Ts),
        Fi.subVectors(t.b, Ts),
        Bi.subVectors(t.c, Ts),
        Wn.subVectors(Fi, Ni),
        Xn.subVectors(Bi, Fi),
        hi.subVectors(Ni, Bi));
      let e = [
        0,
        -Wn.z,
        Wn.y,
        0,
        -Xn.z,
        Xn.y,
        0,
        -hi.z,
        hi.y,
        Wn.z,
        0,
        -Wn.x,
        Xn.z,
        0,
        -Xn.x,
        hi.z,
        0,
        -hi.x,
        -Wn.y,
        Wn.x,
        0,
        -Xn.y,
        Xn.x,
        0,
        -hi.y,
        hi.x,
        0,
      ];
      return !Pa(e, Ni, Fi, Bi, ur) || ((e = [1, 0, 0, 0, 1, 0, 0, 0, 1]), !Pa(e, Ni, Fi, Bi, ur))
        ? !1
        : (fr.crossVectors(Wn, Xn), (e = [fr.x, fr.y, fr.z]), Pa(e, Ni, Fi, Bi, ur));
    }
    clampPoint(t, e) {
      return e.copy(t).clamp(this.min, this.max);
    }
    distanceToPoint(t) {
      return this.clampPoint(t, un).distanceTo(t);
    }
    getBoundingSphere(t) {
      return (
        this.isEmpty()
          ? t.makeEmpty()
          : (this.getCenter(t.center), (t.radius = this.getSize(un).length() * 0.5)),
        t
      );
    }
    intersect(t) {
      return (this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this);
    }
    union(t) {
      return (this.min.min(t.min), this.max.max(t.max), this);
    }
    applyMatrix4(t) {
      return this.isEmpty()
        ? this
        : (Pn[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t),
          Pn[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t),
          Pn[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t),
          Pn[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t),
          Pn[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t),
          Pn[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t),
          Pn[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t),
          Pn[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t),
          this.setFromPoints(Pn),
          this);
    }
    translate(t) {
      return (this.min.add(t), this.max.add(t), this);
    }
    equals(t) {
      return t.min.equals(this.min) && t.max.equals(this.max);
    }
    toJSON() {
      return { min: this.min.toArray(), max: this.max.toArray() };
    }
    fromJSON(t) {
      return (this.min.fromArray(t.min), this.max.fromArray(t.max), this);
    }
  },
  Pn = [new N(), new N(), new N(), new N(), new N(), new N(), new N(), new N()],
  un = new N(),
  hr = new pe(),
  Ni = new N(),
  Fi = new N(),
  Bi = new N(),
  Wn = new N(),
  Xn = new N(),
  hi = new N(),
  Ts = new N(),
  ur = new N(),
  fr = new N(),
  ui = new N();
function Pa(i, t, e, n, s) {
  for (let r = 0, o = i.length - 3; r <= o; r += 3) {
    ui.fromArray(i, r);
    let a = s.x * Math.abs(ui.x) + s.y * Math.abs(ui.y) + s.z * Math.abs(ui.z),
      c = t.dot(ui),
      l = e.dot(ui),
      h = n.dot(ui);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > a) return !1;
  }
  return !0;
}
var of = new pe(),
  As = new N(),
  La = new N(),
  ji = class {
    constructor(t = new N(), e = -1) {
      ((this.isSphere = !0), (this.center = t), (this.radius = e));
    }
    set(t, e) {
      return (this.center.copy(t), (this.radius = e), this);
    }
    setFromPoints(t, e) {
      let n = this.center;
      e !== void 0 ? n.copy(e) : of.setFromPoints(t).getCenter(n);
      let s = 0;
      for (let r = 0, o = t.length; r < o; r++) s = Math.max(s, n.distanceToSquared(t[r]));
      return ((this.radius = Math.sqrt(s)), this);
    }
    copy(t) {
      return (this.center.copy(t.center), (this.radius = t.radius), this);
    }
    isEmpty() {
      return this.radius < 0;
    }
    makeEmpty() {
      return (this.center.set(0, 0, 0), (this.radius = -1), this);
    }
    containsPoint(t) {
      return t.distanceToSquared(this.center) <= this.radius * this.radius;
    }
    distanceToPoint(t) {
      return t.distanceTo(this.center) - this.radius;
    }
    intersectsSphere(t) {
      let e = this.radius + t.radius;
      return t.center.distanceToSquared(this.center) <= e * e;
    }
    intersectsBox(t) {
      return t.intersectsSphere(this);
    }
    intersectsPlane(t) {
      return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
    }
    clampPoint(t, e) {
      let n = this.center.distanceToSquared(t);
      return (
        e.copy(t),
        n > this.radius * this.radius &&
          (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)),
        e
      );
    }
    getBoundingBox(t) {
      return this.isEmpty()
        ? (t.makeEmpty(), t)
        : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
    }
    applyMatrix4(t) {
      return (
        this.center.applyMatrix4(t),
        (this.radius = this.radius * t.getMaxScaleOnAxis()),
        this
      );
    }
    translate(t) {
      return (this.center.add(t), this);
    }
    expandByPoint(t) {
      if (this.isEmpty()) return (this.center.copy(t), (this.radius = 0), this);
      As.subVectors(t, this.center);
      let e = As.lengthSq();
      if (e > this.radius * this.radius) {
        let n = Math.sqrt(e),
          s = (n - this.radius) * 0.5;
        (this.center.addScaledVector(As, s / n), (this.radius += s));
      }
      return this;
    }
    union(t) {
      return t.isEmpty()
        ? this
        : this.isEmpty()
          ? (this.copy(t), this)
          : (this.center.equals(t.center) === !0
              ? (this.radius = Math.max(this.radius, t.radius))
              : (La.subVectors(t.center, this.center).setLength(t.radius),
                this.expandByPoint(As.copy(t.center).add(La)),
                this.expandByPoint(As.copy(t.center).sub(La))),
            this);
    }
    equals(t) {
      return t.center.equals(this.center) && t.radius === this.radius;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    toJSON() {
      return { radius: this.radius, center: this.center.toArray() };
    }
    fromJSON(t) {
      return ((this.radius = t.radius), this.center.fromArray(t.center), this);
    }
  },
  Ln = new N(),
  Da = new N(),
  dr = new N(),
  qn = new N(),
  Ua = new N(),
  pr = new N(),
  Na = new N(),
  yi = class {
    constructor(t = new N(), e = new N(0, 0, -1)) {
      ((this.origin = t), (this.direction = e));
    }
    set(t, e) {
      return (this.origin.copy(t), this.direction.copy(e), this);
    }
    copy(t) {
      return (this.origin.copy(t.origin), this.direction.copy(t.direction), this);
    }
    at(t, e) {
      return e.copy(this.origin).addScaledVector(this.direction, t);
    }
    lookAt(t) {
      return (this.direction.copy(t).sub(this.origin).normalize(), this);
    }
    recast(t) {
      return (this.origin.copy(this.at(t, Ln)), this);
    }
    closestPointToPoint(t, e) {
      e.subVectors(t, this.origin);
      let n = e.dot(this.direction);
      return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
    }
    distanceToPoint(t) {
      return Math.sqrt(this.distanceSqToPoint(t));
    }
    distanceSqToPoint(t) {
      let e = Ln.subVectors(t, this.origin).dot(this.direction);
      return e < 0
        ? this.origin.distanceToSquared(t)
        : (Ln.copy(this.origin).addScaledVector(this.direction, e), Ln.distanceToSquared(t));
    }
    distanceSqToSegment(t, e, n, s) {
      (Da.copy(t).add(e).multiplyScalar(0.5),
        dr.copy(e).sub(t).normalize(),
        qn.copy(this.origin).sub(Da));
      let r = t.distanceTo(e) * 0.5,
        o = -this.direction.dot(dr),
        a = qn.dot(this.direction),
        c = -qn.dot(dr),
        l = qn.lengthSq(),
        h = Math.abs(1 - o * o),
        u,
        f,
        p,
        x;
      if (h > 0)
        if (((u = o * c - a), (f = o * a - c), (x = r * h), u >= 0))
          if (f >= -x)
            if (f <= x) {
              let g = 1 / h;
              ((u *= g), (f *= g), (p = u * (u + o * f + 2 * a) + f * (o * u + f + 2 * c) + l));
            } else ((f = r), (u = Math.max(0, -(o * f + a))), (p = -u * u + f * (f + 2 * c) + l));
          else ((f = -r), (u = Math.max(0, -(o * f + a))), (p = -u * u + f * (f + 2 * c) + l));
        else
          f <= -x
            ? ((u = Math.max(0, -(-o * r + a))),
              (f = u > 0 ? -r : Math.min(Math.max(-r, -c), r)),
              (p = -u * u + f * (f + 2 * c) + l))
            : f <= x
              ? ((u = 0), (f = Math.min(Math.max(-r, -c), r)), (p = f * (f + 2 * c) + l))
              : ((u = Math.max(0, -(o * r + a))),
                (f = u > 0 ? r : Math.min(Math.max(-r, -c), r)),
                (p = -u * u + f * (f + 2 * c) + l));
      else
        ((f = o > 0 ? -r : r), (u = Math.max(0, -(o * f + a))), (p = -u * u + f * (f + 2 * c) + l));
      return (
        n && n.copy(this.origin).addScaledVector(this.direction, u),
        s && s.copy(Da).addScaledVector(dr, f),
        p
      );
    }
    intersectSphere(t, e) {
      Ln.subVectors(t.center, this.origin);
      let n = Ln.dot(this.direction),
        s = Ln.dot(Ln) - n * n,
        r = t.radius * t.radius;
      if (s > r) return null;
      let o = Math.sqrt(r - s),
        a = n - o,
        c = n + o;
      return c < 0 ? null : a < 0 ? this.at(c, e) : this.at(a, e);
    }
    intersectsSphere(t) {
      return t.radius < 0 ? !1 : this.distanceSqToPoint(t.center) <= t.radius * t.radius;
    }
    distanceToPlane(t) {
      let e = t.normal.dot(this.direction);
      if (e === 0) return t.distanceToPoint(this.origin) === 0 ? 0 : null;
      let n = -(this.origin.dot(t.normal) + t.constant) / e;
      return n >= 0 ? n : null;
    }
    intersectPlane(t, e) {
      let n = this.distanceToPlane(t);
      return n === null ? null : this.at(n, e);
    }
    intersectsPlane(t) {
      let e = t.distanceToPoint(this.origin);
      return e === 0 || t.normal.dot(this.direction) * e < 0;
    }
    intersectBox(t, e) {
      let n,
        s,
        r,
        o,
        a,
        c,
        l = 1 / this.direction.x,
        h = 1 / this.direction.y,
        u = 1 / this.direction.z,
        f = this.origin;
      return (
        l >= 0
          ? ((n = (t.min.x - f.x) * l), (s = (t.max.x - f.x) * l))
          : ((n = (t.max.x - f.x) * l), (s = (t.min.x - f.x) * l)),
        h >= 0
          ? ((r = (t.min.y - f.y) * h), (o = (t.max.y - f.y) * h))
          : ((r = (t.max.y - f.y) * h), (o = (t.min.y - f.y) * h)),
        n > o ||
        r > s ||
        ((r > n || isNaN(n)) && (n = r),
        (o < s || isNaN(s)) && (s = o),
        u >= 0
          ? ((a = (t.min.z - f.z) * u), (c = (t.max.z - f.z) * u))
          : ((a = (t.max.z - f.z) * u), (c = (t.min.z - f.z) * u)),
        n > c || a > s) ||
        ((a > n || n !== n) && (n = a), (c < s || s !== s) && (s = c), s < 0)
          ? null
          : this.at(n >= 0 ? n : s, e)
      );
    }
    intersectsBox(t) {
      return this.intersectBox(t, Ln) !== null;
    }
    intersectTriangle(t, e, n, s, r) {
      (Ua.subVectors(e, t), pr.subVectors(n, t), Na.crossVectors(Ua, pr));
      let o = this.direction.dot(Na),
        a;
      if (o > 0) {
        if (s) return null;
        a = 1;
      } else if (o < 0) ((a = -1), (o = -o));
      else return null;
      qn.subVectors(this.origin, t);
      let c = a * this.direction.dot(pr.crossVectors(qn, pr));
      if (c < 0) return null;
      let l = a * this.direction.dot(Ua.cross(qn));
      if (l < 0 || c + l > o) return null;
      let h = -a * qn.dot(Na);
      return h < 0 ? null : this.at(h / o, r);
    }
    applyMatrix4(t) {
      return (this.origin.applyMatrix4(t), this.direction.transformDirection(t), this);
    }
    equals(t) {
      return t.origin.equals(this.origin) && t.direction.equals(this.direction);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Xt = class i {
    constructor(t, e, n, s, r, o, a, c, l, h, u, f, p, x, g, m) {
      ((i.prototype.isMatrix4 = !0),
        (this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
        t !== void 0 && this.set(t, e, n, s, r, o, a, c, l, h, u, f, p, x, g, m));
    }
    set(t, e, n, s, r, o, a, c, l, h, u, f, p, x, g, m) {
      let d = this.elements;
      return (
        (d[0] = t),
        (d[4] = e),
        (d[8] = n),
        (d[12] = s),
        (d[1] = r),
        (d[5] = o),
        (d[9] = a),
        (d[13] = c),
        (d[2] = l),
        (d[6] = h),
        (d[10] = u),
        (d[14] = f),
        (d[3] = p),
        (d[7] = x),
        (d[11] = g),
        (d[15] = m),
        this
      );
    }
    identity() {
      return (this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    clone() {
      return new i().fromArray(this.elements);
    }
    copy(t) {
      let e = this.elements,
        n = t.elements;
      return (
        (e[0] = n[0]),
        (e[1] = n[1]),
        (e[2] = n[2]),
        (e[3] = n[3]),
        (e[4] = n[4]),
        (e[5] = n[5]),
        (e[6] = n[6]),
        (e[7] = n[7]),
        (e[8] = n[8]),
        (e[9] = n[9]),
        (e[10] = n[10]),
        (e[11] = n[11]),
        (e[12] = n[12]),
        (e[13] = n[13]),
        (e[14] = n[14]),
        (e[15] = n[15]),
        this
      );
    }
    copyPosition(t) {
      let e = this.elements,
        n = t.elements;
      return ((e[12] = n[12]), (e[13] = n[13]), (e[14] = n[14]), this);
    }
    setFromMatrix3(t) {
      let e = t.elements;
      return (
        this.set(e[0], e[3], e[6], 0, e[1], e[4], e[7], 0, e[2], e[5], e[8], 0, 0, 0, 0, 1),
        this
      );
    }
    extractBasis(t, e, n) {
      return (
        t.setFromMatrixColumn(this, 0),
        e.setFromMatrixColumn(this, 1),
        n.setFromMatrixColumn(this, 2),
        this
      );
    }
    makeBasis(t, e, n) {
      return (this.set(t.x, e.x, n.x, 0, t.y, e.y, n.y, 0, t.z, e.z, n.z, 0, 0, 0, 0, 1), this);
    }
    extractRotation(t) {
      let e = this.elements,
        n = t.elements,
        s = 1 / Oi.setFromMatrixColumn(t, 0).length(),
        r = 1 / Oi.setFromMatrixColumn(t, 1).length(),
        o = 1 / Oi.setFromMatrixColumn(t, 2).length();
      return (
        (e[0] = n[0] * s),
        (e[1] = n[1] * s),
        (e[2] = n[2] * s),
        (e[3] = 0),
        (e[4] = n[4] * r),
        (e[5] = n[5] * r),
        (e[6] = n[6] * r),
        (e[7] = 0),
        (e[8] = n[8] * o),
        (e[9] = n[9] * o),
        (e[10] = n[10] * o),
        (e[11] = 0),
        (e[12] = 0),
        (e[13] = 0),
        (e[14] = 0),
        (e[15] = 1),
        this
      );
    }
    makeRotationFromEuler(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z,
        o = Math.cos(n),
        a = Math.sin(n),
        c = Math.cos(s),
        l = Math.sin(s),
        h = Math.cos(r),
        u = Math.sin(r);
      if (t.order === "XYZ") {
        let f = o * h,
          p = o * u,
          x = a * h,
          g = a * u;
        ((e[0] = c * h),
          (e[4] = -c * u),
          (e[8] = l),
          (e[1] = p + x * l),
          (e[5] = f - g * l),
          (e[9] = -a * c),
          (e[2] = g - f * l),
          (e[6] = x + p * l),
          (e[10] = o * c));
      } else if (t.order === "YXZ") {
        let f = c * h,
          p = c * u,
          x = l * h,
          g = l * u;
        ((e[0] = f + g * a),
          (e[4] = x * a - p),
          (e[8] = o * l),
          (e[1] = o * u),
          (e[5] = o * h),
          (e[9] = -a),
          (e[2] = p * a - x),
          (e[6] = g + f * a),
          (e[10] = o * c));
      } else if (t.order === "ZXY") {
        let f = c * h,
          p = c * u,
          x = l * h,
          g = l * u;
        ((e[0] = f - g * a),
          (e[4] = -o * u),
          (e[8] = x + p * a),
          (e[1] = p + x * a),
          (e[5] = o * h),
          (e[9] = g - f * a),
          (e[2] = -o * l),
          (e[6] = a),
          (e[10] = o * c));
      } else if (t.order === "ZYX") {
        let f = o * h,
          p = o * u,
          x = a * h,
          g = a * u;
        ((e[0] = c * h),
          (e[4] = x * l - p),
          (e[8] = f * l + g),
          (e[1] = c * u),
          (e[5] = g * l + f),
          (e[9] = p * l - x),
          (e[2] = -l),
          (e[6] = a * c),
          (e[10] = o * c));
      } else if (t.order === "YZX") {
        let f = o * c,
          p = o * l,
          x = a * c,
          g = a * l;
        ((e[0] = c * h),
          (e[4] = g - f * u),
          (e[8] = x * u + p),
          (e[1] = u),
          (e[5] = o * h),
          (e[9] = -a * h),
          (e[2] = -l * h),
          (e[6] = p * u + x),
          (e[10] = f - g * u));
      } else if (t.order === "XZY") {
        let f = o * c,
          p = o * l,
          x = a * c,
          g = a * l;
        ((e[0] = c * h),
          (e[4] = -u),
          (e[8] = l * h),
          (e[1] = f * u + g),
          (e[5] = o * h),
          (e[9] = p * u - x),
          (e[2] = x * u - p),
          (e[6] = a * h),
          (e[10] = g * u + f));
      }
      return (
        (e[3] = 0),
        (e[7] = 0),
        (e[11] = 0),
        (e[12] = 0),
        (e[13] = 0),
        (e[14] = 0),
        (e[15] = 1),
        this
      );
    }
    makeRotationFromQuaternion(t) {
      return this.compose(af, t, cf);
    }
    lookAt(t, e, n) {
      let s = this.elements;
      return (
        Ze.subVectors(t, e),
        Ze.lengthSq() === 0 && (Ze.z = 1),
        Ze.normalize(),
        Yn.crossVectors(n, Ze),
        Yn.lengthSq() === 0 &&
          (Math.abs(n.z) === 1 ? (Ze.x += 1e-4) : (Ze.z += 1e-4),
          Ze.normalize(),
          Yn.crossVectors(n, Ze)),
        Yn.normalize(),
        mr.crossVectors(Ze, Yn),
        (s[0] = Yn.x),
        (s[4] = mr.x),
        (s[8] = Ze.x),
        (s[1] = Yn.y),
        (s[5] = mr.y),
        (s[9] = Ze.y),
        (s[2] = Yn.z),
        (s[6] = mr.z),
        (s[10] = Ze.z),
        this
      );
    }
    multiply(t) {
      return this.multiplyMatrices(this, t);
    }
    premultiply(t) {
      return this.multiplyMatrices(t, this);
    }
    multiplyMatrices(t, e) {
      let n = t.elements,
        s = e.elements,
        r = this.elements,
        o = n[0],
        a = n[4],
        c = n[8],
        l = n[12],
        h = n[1],
        u = n[5],
        f = n[9],
        p = n[13],
        x = n[2],
        g = n[6],
        m = n[10],
        d = n[14],
        _ = n[3],
        v = n[7],
        b = n[11],
        T = n[15],
        A = s[0],
        E = s[4],
        P = s[8],
        M = s[12],
        y = s[1],
        C = s[5],
        I = s[9],
        U = s[13],
        F = s[2],
        V = s[6],
        H = s[10],
        j = s[14],
        X = s[3],
        tt = s[7],
        nt = s[11],
        gt = s[15];
      return (
        (r[0] = o * A + a * y + c * F + l * X),
        (r[4] = o * E + a * C + c * V + l * tt),
        (r[8] = o * P + a * I + c * H + l * nt),
        (r[12] = o * M + a * U + c * j + l * gt),
        (r[1] = h * A + u * y + f * F + p * X),
        (r[5] = h * E + u * C + f * V + p * tt),
        (r[9] = h * P + u * I + f * H + p * nt),
        (r[13] = h * M + u * U + f * j + p * gt),
        (r[2] = x * A + g * y + m * F + d * X),
        (r[6] = x * E + g * C + m * V + d * tt),
        (r[10] = x * P + g * I + m * H + d * nt),
        (r[14] = x * M + g * U + m * j + d * gt),
        (r[3] = _ * A + v * y + b * F + T * X),
        (r[7] = _ * E + v * C + b * V + T * tt),
        (r[11] = _ * P + v * I + b * H + T * nt),
        (r[15] = _ * M + v * U + b * j + T * gt),
        this
      );
    }
    multiplyScalar(t) {
      let e = this.elements;
      return (
        (e[0] *= t),
        (e[4] *= t),
        (e[8] *= t),
        (e[12] *= t),
        (e[1] *= t),
        (e[5] *= t),
        (e[9] *= t),
        (e[13] *= t),
        (e[2] *= t),
        (e[6] *= t),
        (e[10] *= t),
        (e[14] *= t),
        (e[3] *= t),
        (e[7] *= t),
        (e[11] *= t),
        (e[15] *= t),
        this
      );
    }
    determinant() {
      let t = this.elements,
        e = t[0],
        n = t[4],
        s = t[8],
        r = t[12],
        o = t[1],
        a = t[5],
        c = t[9],
        l = t[13],
        h = t[2],
        u = t[6],
        f = t[10],
        p = t[14],
        x = t[3],
        g = t[7],
        m = t[11],
        d = t[15];
      return (
        x * (+r * c * u - s * l * u - r * a * f + n * l * f + s * a * p - n * c * p) +
        g * (+e * c * p - e * l * f + r * o * f - s * o * p + s * l * h - r * c * h) +
        m * (+e * l * u - e * a * p - r * o * u + n * o * p + r * a * h - n * l * h) +
        d * (-s * a * h - e * c * u + e * a * f + s * o * u - n * o * f + n * c * h)
      );
    }
    transpose() {
      let t = this.elements,
        e;
      return (
        (e = t[1]),
        (t[1] = t[4]),
        (t[4] = e),
        (e = t[2]),
        (t[2] = t[8]),
        (t[8] = e),
        (e = t[6]),
        (t[6] = t[9]),
        (t[9] = e),
        (e = t[3]),
        (t[3] = t[12]),
        (t[12] = e),
        (e = t[7]),
        (t[7] = t[13]),
        (t[13] = e),
        (e = t[11]),
        (t[11] = t[14]),
        (t[14] = e),
        this
      );
    }
    setPosition(t, e, n) {
      let s = this.elements;
      return (
        t.isVector3
          ? ((s[12] = t.x), (s[13] = t.y), (s[14] = t.z))
          : ((s[12] = t), (s[13] = e), (s[14] = n)),
        this
      );
    }
    invert() {
      let t = this.elements,
        e = t[0],
        n = t[1],
        s = t[2],
        r = t[3],
        o = t[4],
        a = t[5],
        c = t[6],
        l = t[7],
        h = t[8],
        u = t[9],
        f = t[10],
        p = t[11],
        x = t[12],
        g = t[13],
        m = t[14],
        d = t[15],
        _ = u * m * l - g * f * l + g * c * p - a * m * p - u * c * d + a * f * d,
        v = x * f * l - h * m * l - x * c * p + o * m * p + h * c * d - o * f * d,
        b = h * g * l - x * u * l + x * a * p - o * g * p - h * a * d + o * u * d,
        T = x * u * c - h * g * c - x * a * f + o * g * f + h * a * m - o * u * m,
        A = e * _ + n * v + s * b + r * T;
      if (A === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      let E = 1 / A;
      return (
        (t[0] = _ * E),
        (t[1] = (g * f * r - u * m * r - g * s * p + n * m * p + u * s * d - n * f * d) * E),
        (t[2] = (a * m * r - g * c * r + g * s * l - n * m * l - a * s * d + n * c * d) * E),
        (t[3] = (u * c * r - a * f * r - u * s * l + n * f * l + a * s * p - n * c * p) * E),
        (t[4] = v * E),
        (t[5] = (h * m * r - x * f * r + x * s * p - e * m * p - h * s * d + e * f * d) * E),
        (t[6] = (x * c * r - o * m * r - x * s * l + e * m * l + o * s * d - e * c * d) * E),
        (t[7] = (o * f * r - h * c * r + h * s * l - e * f * l - o * s * p + e * c * p) * E),
        (t[8] = b * E),
        (t[9] = (x * u * r - h * g * r - x * n * p + e * g * p + h * n * d - e * u * d) * E),
        (t[10] = (o * g * r - x * a * r + x * n * l - e * g * l - o * n * d + e * a * d) * E),
        (t[11] = (h * a * r - o * u * r - h * n * l + e * u * l + o * n * p - e * a * p) * E),
        (t[12] = T * E),
        (t[13] = (h * g * s - x * u * s + x * n * f - e * g * f - h * n * m + e * u * m) * E),
        (t[14] = (x * a * s - o * g * s - x * n * c + e * g * c + o * n * m - e * a * m) * E),
        (t[15] = (o * u * s - h * a * s + h * n * c - e * u * c - o * n * f + e * a * f) * E),
        this
      );
    }
    scale(t) {
      let e = this.elements,
        n = t.x,
        s = t.y,
        r = t.z;
      return (
        (e[0] *= n),
        (e[4] *= s),
        (e[8] *= r),
        (e[1] *= n),
        (e[5] *= s),
        (e[9] *= r),
        (e[2] *= n),
        (e[6] *= s),
        (e[10] *= r),
        (e[3] *= n),
        (e[7] *= s),
        (e[11] *= r),
        this
      );
    }
    getMaxScaleOnAxis() {
      let t = this.elements,
        e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2],
        n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6],
        s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
      return Math.sqrt(Math.max(e, n, s));
    }
    makeTranslation(t, e, n) {
      return (
        t.isVector3
          ? this.set(1, 0, 0, t.x, 0, 1, 0, t.y, 0, 0, 1, t.z, 0, 0, 0, 1)
          : this.set(1, 0, 0, t, 0, 1, 0, e, 0, 0, 1, n, 0, 0, 0, 1),
        this
      );
    }
    makeRotationX(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(1, 0, 0, 0, 0, e, -n, 0, 0, n, e, 0, 0, 0, 0, 1), this);
    }
    makeRotationY(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, 0, n, 0, 0, 1, 0, 0, -n, 0, e, 0, 0, 0, 0, 1), this);
    }
    makeRotationZ(t) {
      let e = Math.cos(t),
        n = Math.sin(t);
      return (this.set(e, -n, 0, 0, n, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this);
    }
    makeRotationAxis(t, e) {
      let n = Math.cos(e),
        s = Math.sin(e),
        r = 1 - n,
        o = t.x,
        a = t.y,
        c = t.z,
        l = r * o,
        h = r * a;
      return (
        this.set(
          l * o + n,
          l * a - s * c,
          l * c + s * a,
          0,
          l * a + s * c,
          h * a + n,
          h * c - s * o,
          0,
          l * c - s * a,
          h * c + s * o,
          r * c * c + n,
          0,
          0,
          0,
          0,
          1,
        ),
        this
      );
    }
    makeScale(t, e, n) {
      return (this.set(t, 0, 0, 0, 0, e, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this);
    }
    makeShear(t, e, n, s, r, o) {
      return (this.set(1, n, r, 0, t, 1, o, 0, e, s, 1, 0, 0, 0, 0, 1), this);
    }
    compose(t, e, n) {
      let s = this.elements,
        r = e._x,
        o = e._y,
        a = e._z,
        c = e._w,
        l = r + r,
        h = o + o,
        u = a + a,
        f = r * l,
        p = r * h,
        x = r * u,
        g = o * h,
        m = o * u,
        d = a * u,
        _ = c * l,
        v = c * h,
        b = c * u,
        T = n.x,
        A = n.y,
        E = n.z;
      return (
        (s[0] = (1 - (g + d)) * T),
        (s[1] = (p + b) * T),
        (s[2] = (x - v) * T),
        (s[3] = 0),
        (s[4] = (p - b) * A),
        (s[5] = (1 - (f + d)) * A),
        (s[6] = (m + _) * A),
        (s[7] = 0),
        (s[8] = (x + v) * E),
        (s[9] = (m - _) * E),
        (s[10] = (1 - (f + g)) * E),
        (s[11] = 0),
        (s[12] = t.x),
        (s[13] = t.y),
        (s[14] = t.z),
        (s[15] = 1),
        this
      );
    }
    decompose(t, e, n) {
      let s = this.elements,
        r = Oi.set(s[0], s[1], s[2]).length(),
        o = Oi.set(s[4], s[5], s[6]).length(),
        a = Oi.set(s[8], s[9], s[10]).length();
      (this.determinant() < 0 && (r = -r),
        (t.x = s[12]),
        (t.y = s[13]),
        (t.z = s[14]),
        fn.copy(this));
      let l = 1 / r,
        h = 1 / o,
        u = 1 / a;
      return (
        (fn.elements[0] *= l),
        (fn.elements[1] *= l),
        (fn.elements[2] *= l),
        (fn.elements[4] *= h),
        (fn.elements[5] *= h),
        (fn.elements[6] *= h),
        (fn.elements[8] *= u),
        (fn.elements[9] *= u),
        (fn.elements[10] *= u),
        e.setFromRotationMatrix(fn),
        (n.x = r),
        (n.y = o),
        (n.z = a),
        this
      );
    }
    makePerspective(t, e, n, s, r, o, a = pn, c = !1) {
      let l = this.elements,
        h = (2 * r) / (e - t),
        u = (2 * r) / (n - s),
        f = (e + t) / (e - t),
        p = (n + s) / (n - s),
        x,
        g;
      if (c) ((x = r / (o - r)), (g = (o * r) / (o - r)));
      else if (a === pn) ((x = -(o + r) / (o - r)), (g = (-2 * o * r) / (o - r)));
      else if (a === Is) ((x = -o / (o - r)), (g = (-o * r) / (o - r)));
      else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + a);
      return (
        (l[0] = h),
        (l[4] = 0),
        (l[8] = f),
        (l[12] = 0),
        (l[1] = 0),
        (l[5] = u),
        (l[9] = p),
        (l[13] = 0),
        (l[2] = 0),
        (l[6] = 0),
        (l[10] = x),
        (l[14] = g),
        (l[3] = 0),
        (l[7] = 0),
        (l[11] = -1),
        (l[15] = 0),
        this
      );
    }
    makeOrthographic(t, e, n, s, r, o, a = pn, c = !1) {
      let l = this.elements,
        h = 2 / (e - t),
        u = 2 / (n - s),
        f = -(e + t) / (e - t),
        p = -(n + s) / (n - s),
        x,
        g;
      if (c) ((x = 1 / (o - r)), (g = o / (o - r)));
      else if (a === pn) ((x = -2 / (o - r)), (g = -(o + r) / (o - r)));
      else if (a === Is) ((x = -1 / (o - r)), (g = -r / (o - r)));
      else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + a);
      return (
        (l[0] = h),
        (l[4] = 0),
        (l[8] = 0),
        (l[12] = f),
        (l[1] = 0),
        (l[5] = u),
        (l[9] = 0),
        (l[13] = p),
        (l[2] = 0),
        (l[6] = 0),
        (l[10] = x),
        (l[14] = g),
        (l[3] = 0),
        (l[7] = 0),
        (l[11] = 0),
        (l[15] = 1),
        this
      );
    }
    equals(t) {
      let e = this.elements,
        n = t.elements;
      for (let s = 0; s < 16; s++) if (e[s] !== n[s]) return !1;
      return !0;
    }
    fromArray(t, e = 0) {
      for (let n = 0; n < 16; n++) this.elements[n] = t[n + e];
      return this;
    }
    toArray(t = [], e = 0) {
      let n = this.elements;
      return (
        (t[e] = n[0]),
        (t[e + 1] = n[1]),
        (t[e + 2] = n[2]),
        (t[e + 3] = n[3]),
        (t[e + 4] = n[4]),
        (t[e + 5] = n[5]),
        (t[e + 6] = n[6]),
        (t[e + 7] = n[7]),
        (t[e + 8] = n[8]),
        (t[e + 9] = n[9]),
        (t[e + 10] = n[10]),
        (t[e + 11] = n[11]),
        (t[e + 12] = n[12]),
        (t[e + 13] = n[13]),
        (t[e + 14] = n[14]),
        (t[e + 15] = n[15]),
        t
      );
    }
  },
  Oi = new N(),
  fn = new Xt(),
  af = new N(0, 0, 0),
  cf = new N(1, 1, 1),
  Yn = new N(),
  mr = new N(),
  Ze = new N(),
  Ml = new Xt(),
  Sl = new On(),
  Sn = class i {
    constructor(t = 0, e = 0, n = 0, s = i.DEFAULT_ORDER) {
      ((this.isEuler = !0), (this._x = t), (this._y = e), (this._z = n), (this._order = s));
    }
    get x() {
      return this._x;
    }
    set x(t) {
      ((this._x = t), this._onChangeCallback());
    }
    get y() {
      return this._y;
    }
    set y(t) {
      ((this._y = t), this._onChangeCallback());
    }
    get z() {
      return this._z;
    }
    set z(t) {
      ((this._z = t), this._onChangeCallback());
    }
    get order() {
      return this._order;
    }
    set order(t) {
      ((this._order = t), this._onChangeCallback());
    }
    set(t, e, n, s = this._order) {
      return (
        (this._x = t),
        (this._y = e),
        (this._z = n),
        (this._order = s),
        this._onChangeCallback(),
        this
      );
    }
    clone() {
      return new this.constructor(this._x, this._y, this._z, this._order);
    }
    copy(t) {
      return (
        (this._x = t._x),
        (this._y = t._y),
        (this._z = t._z),
        (this._order = t._order),
        this._onChangeCallback(),
        this
      );
    }
    setFromRotationMatrix(t, e = this._order, n = !0) {
      let s = t.elements,
        r = s[0],
        o = s[4],
        a = s[8],
        c = s[1],
        l = s[5],
        h = s[9],
        u = s[2],
        f = s[6],
        p = s[10];
      switch (e) {
        case "XYZ":
          ((this._y = Math.asin(Ut(a, -1, 1))),
            Math.abs(a) < 0.9999999
              ? ((this._x = Math.atan2(-h, p)), (this._z = Math.atan2(-o, r)))
              : ((this._x = Math.atan2(f, l)), (this._z = 0)));
          break;
        case "YXZ":
          ((this._x = Math.asin(-Ut(h, -1, 1))),
            Math.abs(h) < 0.9999999
              ? ((this._y = Math.atan2(a, p)), (this._z = Math.atan2(c, l)))
              : ((this._y = Math.atan2(-u, r)), (this._z = 0)));
          break;
        case "ZXY":
          ((this._x = Math.asin(Ut(f, -1, 1))),
            Math.abs(f) < 0.9999999
              ? ((this._y = Math.atan2(-u, p)), (this._z = Math.atan2(-o, l)))
              : ((this._y = 0), (this._z = Math.atan2(c, r))));
          break;
        case "ZYX":
          ((this._y = Math.asin(-Ut(u, -1, 1))),
            Math.abs(u) < 0.9999999
              ? ((this._x = Math.atan2(f, p)), (this._z = Math.atan2(c, r)))
              : ((this._x = 0), (this._z = Math.atan2(-o, l))));
          break;
        case "YZX":
          ((this._z = Math.asin(Ut(c, -1, 1))),
            Math.abs(c) < 0.9999999
              ? ((this._x = Math.atan2(-h, l)), (this._y = Math.atan2(-u, r)))
              : ((this._x = 0), (this._y = Math.atan2(a, p))));
          break;
        case "XZY":
          ((this._z = Math.asin(-Ut(o, -1, 1))),
            Math.abs(o) < 0.9999999
              ? ((this._x = Math.atan2(f, l)), (this._y = Math.atan2(a, r)))
              : ((this._x = Math.atan2(-h, p)), (this._y = 0)));
          break;
        default:
          Rt("Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
      }
      return ((this._order = e), n === !0 && this._onChangeCallback(), this);
    }
    setFromQuaternion(t, e, n) {
      return (Ml.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Ml, e, n));
    }
    setFromVector3(t, e = this._order) {
      return this.set(t.x, t.y, t.z, e);
    }
    reorder(t) {
      return (Sl.setFromEuler(this), this.setFromQuaternion(Sl, t));
    }
    equals(t) {
      return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
    }
    fromArray(t) {
      return (
        (this._x = t[0]),
        (this._y = t[1]),
        (this._z = t[2]),
        t[3] !== void 0 && (this._order = t[3]),
        this._onChangeCallback(),
        this
      );
    }
    toArray(t = [], e = 0) {
      return (
        (t[e] = this._x),
        (t[e + 1] = this._y),
        (t[e + 2] = this._z),
        (t[e + 3] = this._order),
        t
      );
    }
    _onChange(t) {
      return ((this._onChangeCallback = t), this);
    }
    _onChangeCallback() {}
    *[Symbol.iterator]() {
      (yield this._x, yield this._y, yield this._z, yield this._order);
    }
  };
Sn.DEFAULT_ORDER = "XYZ";
var ts = class {
    constructor() {
      this.mask = 1;
    }
    set(t) {
      this.mask = ((1 << t) | 0) >>> 0;
    }
    enable(t) {
      this.mask |= (1 << t) | 0;
    }
    enableAll() {
      this.mask = -1;
    }
    toggle(t) {
      this.mask ^= (1 << t) | 0;
    }
    disable(t) {
      this.mask &= ~((1 << t) | 0);
    }
    disableAll() {
      this.mask = 0;
    }
    test(t) {
      return (this.mask & t.mask) !== 0;
    }
    isEnabled(t) {
      return (this.mask & ((1 << t) | 0)) !== 0;
    }
  },
  lf = 0,
  Tl = new N(),
  zi = new On(),
  Dn = new Xt(),
  xr = new N(),
  ws = new N(),
  hf = new N(),
  uf = new On(),
  Al = new N(1, 0, 0),
  wl = new N(0, 1, 0),
  El = new N(0, 0, 1),
  Cl = { type: "added" },
  ff = { type: "removed" },
  Vi = { type: "childadded", child: null },
  Fa = { type: "childremoved", child: null },
  on = class i extends Bn {
    constructor() {
      (super(),
        (this.isObject3D = !0),
        Object.defineProperty(this, "id", { value: lf++ }),
        (this.uuid = $n()),
        (this.name = ""),
        (this.type = "Object3D"),
        (this.parent = null),
        (this.children = []),
        (this.up = i.DEFAULT_UP.clone()));
      let t = new N(),
        e = new Sn(),
        n = new On(),
        s = new N(1, 1, 1);
      function r() {
        n.setFromEuler(e, !1);
      }
      function o() {
        e.setFromQuaternion(n, void 0, !1);
      }
      (e._onChange(r),
        n._onChange(o),
        Object.defineProperties(this, {
          position: { configurable: !0, enumerable: !0, value: t },
          rotation: { configurable: !0, enumerable: !0, value: e },
          quaternion: { configurable: !0, enumerable: !0, value: n },
          scale: { configurable: !0, enumerable: !0, value: s },
          modelViewMatrix: { value: new Xt() },
          normalMatrix: { value: new Dt() },
        }),
        (this.matrix = new Xt()),
        (this.matrixWorld = new Xt()),
        (this.matrixAutoUpdate = i.DEFAULT_MATRIX_AUTO_UPDATE),
        (this.matrixWorldAutoUpdate = i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE),
        (this.matrixWorldNeedsUpdate = !1),
        (this.layers = new ts()),
        (this.visible = !0),
        (this.castShadow = !1),
        (this.receiveShadow = !1),
        (this.frustumCulled = !0),
        (this.renderOrder = 0),
        (this.animations = []),
        (this.customDepthMaterial = void 0),
        (this.customDistanceMaterial = void 0),
        (this.userData = {}));
    }
    onBeforeShadow() {}
    onAfterShadow() {}
    onBeforeRender() {}
    onAfterRender() {}
    applyMatrix4(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        this.matrix.premultiply(t),
        this.matrix.decompose(this.position, this.quaternion, this.scale));
    }
    applyQuaternion(t) {
      return (this.quaternion.premultiply(t), this);
    }
    setRotationFromAxisAngle(t, e) {
      this.quaternion.setFromAxisAngle(t, e);
    }
    setRotationFromEuler(t) {
      this.quaternion.setFromEuler(t, !0);
    }
    setRotationFromMatrix(t) {
      this.quaternion.setFromRotationMatrix(t);
    }
    setRotationFromQuaternion(t) {
      this.quaternion.copy(t);
    }
    rotateOnAxis(t, e) {
      return (zi.setFromAxisAngle(t, e), this.quaternion.multiply(zi), this);
    }
    rotateOnWorldAxis(t, e) {
      return (zi.setFromAxisAngle(t, e), this.quaternion.premultiply(zi), this);
    }
    rotateX(t) {
      return this.rotateOnAxis(Al, t);
    }
    rotateY(t) {
      return this.rotateOnAxis(wl, t);
    }
    rotateZ(t) {
      return this.rotateOnAxis(El, t);
    }
    translateOnAxis(t, e) {
      return (
        Tl.copy(t).applyQuaternion(this.quaternion),
        this.position.add(Tl.multiplyScalar(e)),
        this
      );
    }
    translateX(t) {
      return this.translateOnAxis(Al, t);
    }
    translateY(t) {
      return this.translateOnAxis(wl, t);
    }
    translateZ(t) {
      return this.translateOnAxis(El, t);
    }
    localToWorld(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld));
    }
    worldToLocal(t) {
      return (this.updateWorldMatrix(!0, !1), t.applyMatrix4(Dn.copy(this.matrixWorld).invert()));
    }
    lookAt(t, e, n) {
      t.isVector3 ? xr.copy(t) : xr.set(t, e, n);
      let s = this.parent;
      (this.updateWorldMatrix(!0, !1),
        ws.setFromMatrixPosition(this.matrixWorld),
        this.isCamera || this.isLight ? Dn.lookAt(ws, xr, this.up) : Dn.lookAt(xr, ws, this.up),
        this.quaternion.setFromRotationMatrix(Dn),
        s &&
          (Dn.extractRotation(s.matrixWorld),
          zi.setFromRotationMatrix(Dn),
          this.quaternion.premultiply(zi.invert())));
    }
    add(t) {
      if (arguments.length > 1) {
        for (let e = 0; e < arguments.length; e++) this.add(arguments[e]);
        return this;
      }
      return t === this
        ? (zt("Object3D.add: object can't be added as a child of itself.", t), this)
        : (t && t.isObject3D
            ? (t.removeFromParent(),
              (t.parent = this),
              this.children.push(t),
              t.dispatchEvent(Cl),
              (Vi.child = t),
              this.dispatchEvent(Vi),
              (Vi.child = null))
            : zt("Object3D.add: object not an instance of THREE.Object3D.", t),
          this);
    }
    remove(t) {
      if (arguments.length > 1) {
        for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
        return this;
      }
      let e = this.children.indexOf(t);
      return (
        e !== -1 &&
          ((t.parent = null),
          this.children.splice(e, 1),
          t.dispatchEvent(ff),
          (Fa.child = t),
          this.dispatchEvent(Fa),
          (Fa.child = null)),
        this
      );
    }
    removeFromParent() {
      let t = this.parent;
      return (t !== null && t.remove(this), this);
    }
    clear() {
      return this.remove(...this.children);
    }
    attach(t) {
      return (
        this.updateWorldMatrix(!0, !1),
        Dn.copy(this.matrixWorld).invert(),
        t.parent !== null &&
          (t.parent.updateWorldMatrix(!0, !1), Dn.multiply(t.parent.matrixWorld)),
        t.applyMatrix4(Dn),
        t.removeFromParent(),
        (t.parent = this),
        this.children.push(t),
        t.updateWorldMatrix(!1, !0),
        t.dispatchEvent(Cl),
        (Vi.child = t),
        this.dispatchEvent(Vi),
        (Vi.child = null),
        this
      );
    }
    getObjectById(t) {
      return this.getObjectByProperty("id", t);
    }
    getObjectByName(t) {
      return this.getObjectByProperty("name", t);
    }
    getObjectByProperty(t, e) {
      if (this[t] === e) return this;
      for (let n = 0, s = this.children.length; n < s; n++) {
        let o = this.children[n].getObjectByProperty(t, e);
        if (o !== void 0) return o;
      }
    }
    getObjectsByProperty(t, e, n = []) {
      this[t] === e && n.push(this);
      let s = this.children;
      for (let r = 0, o = s.length; r < o; r++) s[r].getObjectsByProperty(t, e, n);
      return n;
    }
    getWorldPosition(t) {
      return (this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld));
    }
    getWorldQuaternion(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ws, t, hf), t);
    }
    getWorldScale(t) {
      return (this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(ws, uf, t), t);
    }
    getWorldDirection(t) {
      this.updateWorldMatrix(!0, !1);
      let e = this.matrixWorld.elements;
      return t.set(e[8], e[9], e[10]).normalize();
    }
    raycast() {}
    traverse(t) {
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverse(t);
    }
    traverseVisible(t) {
      if (this.visible === !1) return;
      t(this);
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].traverseVisible(t);
    }
    traverseAncestors(t) {
      let e = this.parent;
      e !== null && (t(e), e.traverseAncestors(t));
    }
    updateMatrix() {
      (this.matrix.compose(this.position, this.quaternion, this.scale),
        (this.matrixWorldNeedsUpdate = !0));
    }
    updateMatrixWorld(t) {
      (this.matrixAutoUpdate && this.updateMatrix(),
        (this.matrixWorldNeedsUpdate || t) &&
          (this.matrixWorldAutoUpdate === !0 &&
            (this.parent === null
              ? this.matrixWorld.copy(this.matrix)
              : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
          (this.matrixWorldNeedsUpdate = !1),
          (t = !0)));
      let e = this.children;
      for (let n = 0, s = e.length; n < s; n++) e[n].updateMatrixWorld(t);
    }
    updateWorldMatrix(t, e) {
      let n = this.parent;
      if (
        (t === !0 && n !== null && n.updateWorldMatrix(!0, !1),
        this.matrixAutoUpdate && this.updateMatrix(),
        this.matrixWorldAutoUpdate === !0 &&
          (this.parent === null
            ? this.matrixWorld.copy(this.matrix)
            : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)),
        e === !0)
      ) {
        let s = this.children;
        for (let r = 0, o = s.length; r < o; r++) s[r].updateWorldMatrix(!1, !0);
      }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string",
        n = {};
      e &&
        ((t = {
          geometries: {},
          materials: {},
          textures: {},
          images: {},
          shapes: {},
          skeletons: {},
          animations: {},
          nodes: {},
        }),
        (n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" }));
      let s = {};
      ((s.uuid = this.uuid),
        (s.type = this.type),
        this.name !== "" && (s.name = this.name),
        this.castShadow === !0 && (s.castShadow = !0),
        this.receiveShadow === !0 && (s.receiveShadow = !0),
        this.visible === !1 && (s.visible = !1),
        this.frustumCulled === !1 && (s.frustumCulled = !1),
        this.renderOrder !== 0 && (s.renderOrder = this.renderOrder),
        Object.keys(this.userData).length > 0 && (s.userData = this.userData),
        (s.layers = this.layers.mask),
        (s.matrix = this.matrix.toArray()),
        (s.up = this.up.toArray()),
        this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1),
        this.isInstancedMesh &&
          ((s.type = "InstancedMesh"),
          (s.count = this.count),
          (s.instanceMatrix = this.instanceMatrix.toJSON()),
          this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())),
        this.isBatchedMesh &&
          ((s.type = "BatchedMesh"),
          (s.perObjectFrustumCulled = this.perObjectFrustumCulled),
          (s.sortObjects = this.sortObjects),
          (s.drawRanges = this._drawRanges),
          (s.reservedRanges = this._reservedRanges),
          (s.geometryInfo = this._geometryInfo.map((a) => ({
            ...a,
            boundingBox: a.boundingBox ? a.boundingBox.toJSON() : void 0,
            boundingSphere: a.boundingSphere ? a.boundingSphere.toJSON() : void 0,
          }))),
          (s.instanceInfo = this._instanceInfo.map((a) => ({ ...a }))),
          (s.availableInstanceIds = this._availableInstanceIds.slice()),
          (s.availableGeometryIds = this._availableGeometryIds.slice()),
          (s.nextIndexStart = this._nextIndexStart),
          (s.nextVertexStart = this._nextVertexStart),
          (s.geometryCount = this._geometryCount),
          (s.maxInstanceCount = this._maxInstanceCount),
          (s.maxVertexCount = this._maxVertexCount),
          (s.maxIndexCount = this._maxIndexCount),
          (s.geometryInitialized = this._geometryInitialized),
          (s.matricesTexture = this._matricesTexture.toJSON(t)),
          (s.indirectTexture = this._indirectTexture.toJSON(t)),
          this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(t)),
          this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()),
          this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON())));
      function r(a, c) {
        return (a[c.uuid] === void 0 && (a[c.uuid] = c.toJSON(t)), c.uuid);
      }
      if (this.isScene)
        (this.background &&
          (this.background.isColor
            ? (s.background = this.background.toJSON())
            : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)),
          this.environment &&
            this.environment.isTexture &&
            this.environment.isRenderTargetTexture !== !0 &&
            (s.environment = this.environment.toJSON(t).uuid));
      else if (this.isMesh || this.isLine || this.isPoints) {
        s.geometry = r(t.geometries, this.geometry);
        let a = this.geometry.parameters;
        if (a !== void 0 && a.shapes !== void 0) {
          let c = a.shapes;
          if (Array.isArray(c))
            for (let l = 0, h = c.length; l < h; l++) {
              let u = c[l];
              r(t.shapes, u);
            }
          else r(t.shapes, c);
        }
      }
      if (
        (this.isSkinnedMesh &&
          ((s.bindMode = this.bindMode),
          (s.bindMatrix = this.bindMatrix.toArray()),
          this.skeleton !== void 0 &&
            (r(t.skeletons, this.skeleton), (s.skeleton = this.skeleton.uuid))),
        this.material !== void 0)
      )
        if (Array.isArray(this.material)) {
          let a = [];
          for (let c = 0, l = this.material.length; c < l; c++)
            a.push(r(t.materials, this.material[c]));
          s.material = a;
        } else s.material = r(t.materials, this.material);
      if (this.children.length > 0) {
        s.children = [];
        for (let a = 0; a < this.children.length; a++)
          s.children.push(this.children[a].toJSON(t).object);
      }
      if (this.animations.length > 0) {
        s.animations = [];
        for (let a = 0; a < this.animations.length; a++) {
          let c = this.animations[a];
          s.animations.push(r(t.animations, c));
        }
      }
      if (e) {
        let a = o(t.geometries),
          c = o(t.materials),
          l = o(t.textures),
          h = o(t.images),
          u = o(t.shapes),
          f = o(t.skeletons),
          p = o(t.animations),
          x = o(t.nodes);
        (a.length > 0 && (n.geometries = a),
          c.length > 0 && (n.materials = c),
          l.length > 0 && (n.textures = l),
          h.length > 0 && (n.images = h),
          u.length > 0 && (n.shapes = u),
          f.length > 0 && (n.skeletons = f),
          p.length > 0 && (n.animations = p),
          x.length > 0 && (n.nodes = x));
      }
      return ((n.object = s), n);
      function o(a) {
        let c = [];
        for (let l in a) {
          let h = a[l];
          (delete h.metadata, c.push(h));
        }
        return c;
      }
    }
    clone(t) {
      return new this.constructor().copy(this, t);
    }
    copy(t, e = !0) {
      if (
        ((this.name = t.name),
        this.up.copy(t.up),
        this.position.copy(t.position),
        (this.rotation.order = t.rotation.order),
        this.quaternion.copy(t.quaternion),
        this.scale.copy(t.scale),
        this.matrix.copy(t.matrix),
        this.matrixWorld.copy(t.matrixWorld),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        (this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate),
        (this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate),
        (this.layers.mask = t.layers.mask),
        (this.visible = t.visible),
        (this.castShadow = t.castShadow),
        (this.receiveShadow = t.receiveShadow),
        (this.frustumCulled = t.frustumCulled),
        (this.renderOrder = t.renderOrder),
        (this.animations = t.animations.slice()),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        e === !0)
      )
        for (let n = 0; n < t.children.length; n++) {
          let s = t.children[n];
          this.add(s.clone());
        }
      return this;
    }
  };
on.DEFAULT_UP = new N(0, 1, 0);
on.DEFAULT_MATRIX_AUTO_UPDATE = !0;
on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
var dn = new N(),
  Un = new N(),
  Ba = new N(),
  Nn = new N(),
  ki = new N(),
  Gi = new N(),
  Rl = new N(),
  Oa = new N(),
  za = new N(),
  Va = new N(),
  ka = new ve(),
  Ga = new ve(),
  Ha = new ve(),
  De = class i {
    constructor(t = new N(), e = new N(), n = new N()) {
      ((this.a = t), (this.b = e), (this.c = n));
    }
    static getNormal(t, e, n, s) {
      (s.subVectors(n, e), dn.subVectors(t, e), s.cross(dn));
      let r = s.lengthSq();
      return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
    }
    static getBarycoord(t, e, n, s, r) {
      (dn.subVectors(s, e), Un.subVectors(n, e), Ba.subVectors(t, e));
      let o = dn.dot(dn),
        a = dn.dot(Un),
        c = dn.dot(Ba),
        l = Un.dot(Un),
        h = Un.dot(Ba),
        u = o * l - a * a;
      if (u === 0) return (r.set(0, 0, 0), null);
      let f = 1 / u,
        p = (l * c - a * h) * f,
        x = (o * h - a * c) * f;
      return r.set(1 - p - x, x, p);
    }
    static containsPoint(t, e, n, s) {
      return this.getBarycoord(t, e, n, s, Nn) === null
        ? !1
        : Nn.x >= 0 && Nn.y >= 0 && Nn.x + Nn.y <= 1;
    }
    static getInterpolation(t, e, n, s, r, o, a, c) {
      return this.getBarycoord(t, e, n, s, Nn) === null
        ? ((c.x = 0), (c.y = 0), "z" in c && (c.z = 0), "w" in c && (c.w = 0), null)
        : (c.setScalar(0),
          c.addScaledVector(r, Nn.x),
          c.addScaledVector(o, Nn.y),
          c.addScaledVector(a, Nn.z),
          c);
    }
    static getInterpolatedAttribute(t, e, n, s, r, o) {
      return (
        ka.setScalar(0),
        Ga.setScalar(0),
        Ha.setScalar(0),
        ka.fromBufferAttribute(t, e),
        Ga.fromBufferAttribute(t, n),
        Ha.fromBufferAttribute(t, s),
        o.setScalar(0),
        o.addScaledVector(ka, r.x),
        o.addScaledVector(Ga, r.y),
        o.addScaledVector(Ha, r.z),
        o
      );
    }
    static isFrontFacing(t, e, n, s) {
      return (dn.subVectors(n, e), Un.subVectors(t, e), dn.cross(Un).dot(s) < 0);
    }
    set(t, e, n) {
      return (this.a.copy(t), this.b.copy(e), this.c.copy(n), this);
    }
    setFromPointsAndIndices(t, e, n, s) {
      return (this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this);
    }
    setFromAttributeAndIndices(t, e, n, s) {
      return (
        this.a.fromBufferAttribute(t, e),
        this.b.fromBufferAttribute(t, n),
        this.c.fromBufferAttribute(t, s),
        this
      );
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      return (this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this);
    }
    getArea() {
      return (
        dn.subVectors(this.c, this.b),
        Un.subVectors(this.a, this.b),
        dn.cross(Un).length() * 0.5
      );
    }
    getMidpoint(t) {
      return t
        .addVectors(this.a, this.b)
        .add(this.c)
        .multiplyScalar(1 / 3);
    }
    getNormal(t) {
      return i.getNormal(this.a, this.b, this.c, t);
    }
    getPlane(t) {
      return t.setFromCoplanarPoints(this.a, this.b, this.c);
    }
    getBarycoord(t, e) {
      return i.getBarycoord(t, this.a, this.b, this.c, e);
    }
    getInterpolation(t, e, n, s, r) {
      return i.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
    }
    containsPoint(t) {
      return i.containsPoint(t, this.a, this.b, this.c);
    }
    isFrontFacing(t) {
      return i.isFrontFacing(this.a, this.b, this.c, t);
    }
    intersectsBox(t) {
      return t.intersectsTriangle(this);
    }
    closestPointToPoint(t, e) {
      let n = this.a,
        s = this.b,
        r = this.c,
        o,
        a;
      (ki.subVectors(s, n), Gi.subVectors(r, n), Oa.subVectors(t, n));
      let c = ki.dot(Oa),
        l = Gi.dot(Oa);
      if (c <= 0 && l <= 0) return e.copy(n);
      za.subVectors(t, s);
      let h = ki.dot(za),
        u = Gi.dot(za);
      if (h >= 0 && u <= h) return e.copy(s);
      let f = c * u - h * l;
      if (f <= 0 && c >= 0 && h <= 0) return ((o = c / (c - h)), e.copy(n).addScaledVector(ki, o));
      Va.subVectors(t, r);
      let p = ki.dot(Va),
        x = Gi.dot(Va);
      if (x >= 0 && p <= x) return e.copy(r);
      let g = p * l - c * x;
      if (g <= 0 && l >= 0 && x <= 0) return ((a = l / (l - x)), e.copy(n).addScaledVector(Gi, a));
      let m = h * x - p * u;
      if (m <= 0 && u - h >= 0 && p - x >= 0)
        return (
          Rl.subVectors(r, s),
          (a = (u - h) / (u - h + (p - x))),
          e.copy(s).addScaledVector(Rl, a)
        );
      let d = 1 / (m + g + f);
      return ((o = g * d), (a = f * d), e.copy(n).addScaledVector(ki, o).addScaledVector(Gi, a));
    }
    equals(t) {
      return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
    }
  },
  Ch = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  },
  Zn = { h: 0, s: 0, l: 0 },
  gr = { h: 0, s: 0, l: 0 };
function Wa(i, t, e) {
  return (
    e < 0 && (e += 1),
    e > 1 && (e -= 1),
    e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i
  );
}
var Kt = class {
    constructor(t, e, n) {
      return ((this.isColor = !0), (this.r = 1), (this.g = 1), (this.b = 1), this.set(t, e, n));
    }
    set(t, e, n) {
      if (e === void 0 && n === void 0) {
        let s = t;
        s && s.isColor
          ? this.copy(s)
          : typeof s == "number"
            ? this.setHex(s)
            : typeof s == "string" && this.setStyle(s);
      } else this.setRGB(t, e, n);
      return this;
    }
    setScalar(t) {
      return ((this.r = t), (this.g = t), (this.b = t), this);
    }
    setHex(t, e = $e) {
      return (
        (t = Math.floor(t)),
        (this.r = ((t >> 16) & 255) / 255),
        (this.g = ((t >> 8) & 255) / 255),
        (this.b = (t & 255) / 255),
        Zt.colorSpaceToWorking(this, e),
        this
      );
    }
    setRGB(t, e, n, s = Zt.workingColorSpace) {
      return ((this.r = t), (this.g = e), (this.b = n), Zt.colorSpaceToWorking(this, s), this);
    }
    setHSL(t, e, n, s = Zt.workingColorSpace) {
      if (((t = ef(t, 1)), (e = Ut(e, 0, 1)), (n = Ut(n, 0, 1)), e === 0))
        this.r = this.g = this.b = n;
      else {
        let r = n <= 0.5 ? n * (1 + e) : n + e - n * e,
          o = 2 * n - r;
        ((this.r = Wa(o, r, t + 1 / 3)), (this.g = Wa(o, r, t)), (this.b = Wa(o, r, t - 1 / 3)));
      }
      return (Zt.colorSpaceToWorking(this, s), this);
    }
    setStyle(t, e = $e) {
      function n(r) {
        r !== void 0 &&
          parseFloat(r) < 1 &&
          Rt("Color: Alpha component of " + t + " will be ignored.");
      }
      let s;
      if ((s = /^(\w+)\(([^\)]*)\)/.exec(t))) {
        let r,
          o = s[1],
          a = s[2];
        switch (o) {
          case "rgb":
          case "rgba":
            if ((r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)))
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(255, parseInt(r[1], 10)) / 255,
                  Math.min(255, parseInt(r[2], 10)) / 255,
                  Math.min(255, parseInt(r[3], 10)) / 255,
                  e,
                )
              );
            if ((r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)))
              return (
                n(r[4]),
                this.setRGB(
                  Math.min(100, parseInt(r[1], 10)) / 100,
                  Math.min(100, parseInt(r[2], 10)) / 100,
                  Math.min(100, parseInt(r[3], 10)) / 100,
                  e,
                )
              );
            break;
          case "hsl":
          case "hsla":
            if (
              (r =
                /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(
                  a,
                ))
            )
              return (
                n(r[4]),
                this.setHSL(
                  parseFloat(r[1]) / 360,
                  parseFloat(r[2]) / 100,
                  parseFloat(r[3]) / 100,
                  e,
                )
              );
            break;
          default:
            Rt("Color: Unknown color model " + t);
        }
      } else if ((s = /^\#([A-Fa-f\d]+)$/.exec(t))) {
        let r = s[1],
          o = r.length;
        if (o === 3)
          return this.setRGB(
            parseInt(r.charAt(0), 16) / 15,
            parseInt(r.charAt(1), 16) / 15,
            parseInt(r.charAt(2), 16) / 15,
            e,
          );
        if (o === 6) return this.setHex(parseInt(r, 16), e);
        Rt("Color: Invalid hex color " + t);
      } else if (t && t.length > 0) return this.setColorName(t, e);
      return this;
    }
    setColorName(t, e = $e) {
      let n = Ch[t.toLowerCase()];
      return (n !== void 0 ? this.setHex(n, e) : Rt("Color: Unknown color " + t), this);
    }
    clone() {
      return new this.constructor(this.r, this.g, this.b);
    }
    copy(t) {
      return ((this.r = t.r), (this.g = t.g), (this.b = t.b), this);
    }
    copySRGBToLinear(t) {
      return ((this.r = Fn(t.r)), (this.g = Fn(t.g)), (this.b = Fn(t.b)), this);
    }
    copyLinearToSRGB(t) {
      return ((this.r = Zi(t.r)), (this.g = Zi(t.g)), (this.b = Zi(t.b)), this);
    }
    convertSRGBToLinear() {
      return (this.copySRGBToLinear(this), this);
    }
    convertLinearToSRGB() {
      return (this.copyLinearToSRGB(this), this);
    }
    getHex(t = $e) {
      return (
        Zt.workingToColorSpace(Le.copy(this), t),
        Math.round(Ut(Le.r * 255, 0, 255)) * 65536 +
          Math.round(Ut(Le.g * 255, 0, 255)) * 256 +
          Math.round(Ut(Le.b * 255, 0, 255))
      );
    }
    getHexString(t = $e) {
      return ("000000" + this.getHex(t).toString(16)).slice(-6);
    }
    getHSL(t, e = Zt.workingColorSpace) {
      Zt.workingToColorSpace(Le.copy(this), e);
      let n = Le.r,
        s = Le.g,
        r = Le.b,
        o = Math.max(n, s, r),
        a = Math.min(n, s, r),
        c,
        l,
        h = (a + o) / 2;
      if (a === o) ((c = 0), (l = 0));
      else {
        let u = o - a;
        switch (((l = h <= 0.5 ? u / (o + a) : u / (2 - o - a)), o)) {
          case n:
            c = (s - r) / u + (s < r ? 6 : 0);
            break;
          case s:
            c = (r - n) / u + 2;
            break;
          case r:
            c = (n - s) / u + 4;
            break;
        }
        c /= 6;
      }
      return ((t.h = c), (t.s = l), (t.l = h), t);
    }
    getRGB(t, e = Zt.workingColorSpace) {
      return (
        Zt.workingToColorSpace(Le.copy(this), e),
        (t.r = Le.r),
        (t.g = Le.g),
        (t.b = Le.b),
        t
      );
    }
    getStyle(t = $e) {
      Zt.workingToColorSpace(Le.copy(this), t);
      let e = Le.r,
        n = Le.g,
        s = Le.b;
      return t !== $e
        ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`
        : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
    }
    offsetHSL(t, e, n) {
      return (this.getHSL(Zn), this.setHSL(Zn.h + t, Zn.s + e, Zn.l + n));
    }
    add(t) {
      return ((this.r += t.r), (this.g += t.g), (this.b += t.b), this);
    }
    addColors(t, e) {
      return ((this.r = t.r + e.r), (this.g = t.g + e.g), (this.b = t.b + e.b), this);
    }
    addScalar(t) {
      return ((this.r += t), (this.g += t), (this.b += t), this);
    }
    sub(t) {
      return (
        (this.r = Math.max(0, this.r - t.r)),
        (this.g = Math.max(0, this.g - t.g)),
        (this.b = Math.max(0, this.b - t.b)),
        this
      );
    }
    multiply(t) {
      return ((this.r *= t.r), (this.g *= t.g), (this.b *= t.b), this);
    }
    multiplyScalar(t) {
      return ((this.r *= t), (this.g *= t), (this.b *= t), this);
    }
    lerp(t, e) {
      return (
        (this.r += (t.r - this.r) * e),
        (this.g += (t.g - this.g) * e),
        (this.b += (t.b - this.b) * e),
        this
      );
    }
    lerpColors(t, e, n) {
      return (
        (this.r = t.r + (e.r - t.r) * n),
        (this.g = t.g + (e.g - t.g) * n),
        (this.b = t.b + (e.b - t.b) * n),
        this
      );
    }
    lerpHSL(t, e) {
      (this.getHSL(Zn), t.getHSL(gr));
      let n = wa(Zn.h, gr.h, e),
        s = wa(Zn.s, gr.s, e),
        r = wa(Zn.l, gr.l, e);
      return (this.setHSL(n, s, r), this);
    }
    setFromVector3(t) {
      return ((this.r = t.x), (this.g = t.y), (this.b = t.z), this);
    }
    applyMatrix3(t) {
      let e = this.r,
        n = this.g,
        s = this.b,
        r = t.elements;
      return (
        (this.r = r[0] * e + r[3] * n + r[6] * s),
        (this.g = r[1] * e + r[4] * n + r[7] * s),
        (this.b = r[2] * e + r[5] * n + r[8] * s),
        this
      );
    }
    equals(t) {
      return t.r === this.r && t.g === this.g && t.b === this.b;
    }
    fromArray(t, e = 0) {
      return ((this.r = t[e]), (this.g = t[e + 1]), (this.b = t[e + 2]), this);
    }
    toArray(t = [], e = 0) {
      return ((t[e] = this.r), (t[e + 1] = this.g), (t[e + 2] = this.b), t);
    }
    fromBufferAttribute(t, e) {
      return ((this.r = t.getX(e)), (this.g = t.getY(e)), (this.b = t.getZ(e)), this);
    }
    toJSON() {
      return this.getHex();
    }
    *[Symbol.iterator]() {
      (yield this.r, yield this.g, yield this.b);
    }
  },
  Le = new Kt();
Kt.NAMES = Ch;
var df = 0,
  vi = class extends Bn {
    constructor() {
      (super(),
        (this.isMaterial = !0),
        Object.defineProperty(this, "id", { value: df++ }),
        (this.uuid = $n()),
        (this.name = ""),
        (this.type = "Material"),
        (this.blending = xi),
        (this.side = rn),
        (this.vertexColors = !1),
        (this.opacity = 1),
        (this.transparent = !1),
        (this.alphaHash = !1),
        (this.blendSrc = Ir),
        (this.blendDst = Pr),
        (this.blendEquation = Kn),
        (this.blendSrcAlpha = null),
        (this.blendDstAlpha = null),
        (this.blendEquationAlpha = null),
        (this.blendColor = new Kt(0, 0, 0)),
        (this.blendAlpha = 0),
        (this.depthFunc = gi),
        (this.depthTest = !0),
        (this.depthWrite = !0),
        (this.stencilWriteMask = 255),
        (this.stencilFunc = Qa),
        (this.stencilRef = 0),
        (this.stencilFuncMask = 255),
        (this.stencilFail = pi),
        (this.stencilZFail = pi),
        (this.stencilZPass = pi),
        (this.stencilWrite = !1),
        (this.clippingPlanes = null),
        (this.clipIntersection = !1),
        (this.clipShadows = !1),
        (this.shadowSide = null),
        (this.colorWrite = !0),
        (this.precision = null),
        (this.polygonOffset = !1),
        (this.polygonOffsetFactor = 0),
        (this.polygonOffsetUnits = 0),
        (this.dithering = !1),
        (this.alphaToCoverage = !1),
        (this.premultipliedAlpha = !1),
        (this.forceSinglePass = !1),
        (this.allowOverride = !0),
        (this.visible = !0),
        (this.toneMapped = !0),
        (this.userData = {}),
        (this.version = 0),
        (this._alphaTest = 0));
    }
    get alphaTest() {
      return this._alphaTest;
    }
    set alphaTest(t) {
      (this._alphaTest > 0 != t > 0 && this.version++, (this._alphaTest = t));
    }
    onBeforeRender() {}
    onBeforeCompile() {}
    customProgramCacheKey() {
      return this.onBeforeCompile.toString();
    }
    setValues(t) {
      if (t !== void 0)
        for (let e in t) {
          let n = t[e];
          if (n === void 0) {
            Rt(`Material: parameter '${e}' has value of undefined.`);
            continue;
          }
          let s = this[e];
          if (s === void 0) {
            Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);
            continue;
          }
          s && s.isColor
            ? s.set(n)
            : s && s.isVector3 && n && n.isVector3
              ? s.copy(n)
              : (this[e] = n);
        }
    }
    toJSON(t) {
      let e = t === void 0 || typeof t == "string";
      e && (t = { textures: {}, images: {} });
      let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
      ((n.uuid = this.uuid),
        (n.type = this.type),
        this.name !== "" && (n.name = this.name),
        this.color && this.color.isColor && (n.color = this.color.getHex()),
        this.roughness !== void 0 && (n.roughness = this.roughness),
        this.metalness !== void 0 && (n.metalness = this.metalness),
        this.sheen !== void 0 && (n.sheen = this.sheen),
        this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()),
        this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness),
        this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()),
        this.emissiveIntensity !== void 0 &&
          this.emissiveIntensity !== 1 &&
          (n.emissiveIntensity = this.emissiveIntensity),
        this.specular && this.specular.isColor && (n.specular = this.specular.getHex()),
        this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity),
        this.specularColor &&
          this.specularColor.isColor &&
          (n.specularColor = this.specularColor.getHex()),
        this.shininess !== void 0 && (n.shininess = this.shininess),
        this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat),
        this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness),
        this.clearcoatMap &&
          this.clearcoatMap.isTexture &&
          (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid),
        this.clearcoatRoughnessMap &&
          this.clearcoatRoughnessMap.isTexture &&
          (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid),
        this.clearcoatNormalMap &&
          this.clearcoatNormalMap.isTexture &&
          ((n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid),
          (n.clearcoatNormalScale = this.clearcoatNormalScale.toArray())),
        this.sheenColorMap &&
          this.sheenColorMap.isTexture &&
          (n.sheenColorMap = this.sheenColorMap.toJSON(t).uuid),
        this.sheenRoughnessMap &&
          this.sheenRoughnessMap.isTexture &&
          (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(t).uuid),
        this.dispersion !== void 0 && (n.dispersion = this.dispersion),
        this.iridescence !== void 0 && (n.iridescence = this.iridescence),
        this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR),
        this.iridescenceThicknessRange !== void 0 &&
          (n.iridescenceThicknessRange = this.iridescenceThicknessRange),
        this.iridescenceMap &&
          this.iridescenceMap.isTexture &&
          (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid),
        this.iridescenceThicknessMap &&
          this.iridescenceThicknessMap.isTexture &&
          (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid),
        this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy),
        this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation),
        this.anisotropyMap &&
          this.anisotropyMap.isTexture &&
          (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid),
        this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid),
        this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid),
        this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid),
        this.lightMap &&
          this.lightMap.isTexture &&
          ((n.lightMap = this.lightMap.toJSON(t).uuid),
          (n.lightMapIntensity = this.lightMapIntensity)),
        this.aoMap &&
          this.aoMap.isTexture &&
          ((n.aoMap = this.aoMap.toJSON(t).uuid), (n.aoMapIntensity = this.aoMapIntensity)),
        this.bumpMap &&
          this.bumpMap.isTexture &&
          ((n.bumpMap = this.bumpMap.toJSON(t).uuid), (n.bumpScale = this.bumpScale)),
        this.normalMap &&
          this.normalMap.isTexture &&
          ((n.normalMap = this.normalMap.toJSON(t).uuid),
          (n.normalMapType = this.normalMapType),
          (n.normalScale = this.normalScale.toArray())),
        this.displacementMap &&
          this.displacementMap.isTexture &&
          ((n.displacementMap = this.displacementMap.toJSON(t).uuid),
          (n.displacementScale = this.displacementScale),
          (n.displacementBias = this.displacementBias)),
        this.roughnessMap &&
          this.roughnessMap.isTexture &&
          (n.roughnessMap = this.roughnessMap.toJSON(t).uuid),
        this.metalnessMap &&
          this.metalnessMap.isTexture &&
          (n.metalnessMap = this.metalnessMap.toJSON(t).uuid),
        this.emissiveMap &&
          this.emissiveMap.isTexture &&
          (n.emissiveMap = this.emissiveMap.toJSON(t).uuid),
        this.specularMap &&
          this.specularMap.isTexture &&
          (n.specularMap = this.specularMap.toJSON(t).uuid),
        this.specularIntensityMap &&
          this.specularIntensityMap.isTexture &&
          (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid),
        this.specularColorMap &&
          this.specularColorMap.isTexture &&
          (n.specularColorMap = this.specularColorMap.toJSON(t).uuid),
        this.envMap &&
          this.envMap.isTexture &&
          ((n.envMap = this.envMap.toJSON(t).uuid),
          this.combine !== void 0 && (n.combine = this.combine)),
        this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()),
        this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity),
        this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity),
        this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio),
        this.gradientMap &&
          this.gradientMap.isTexture &&
          (n.gradientMap = this.gradientMap.toJSON(t).uuid),
        this.transmission !== void 0 && (n.transmission = this.transmission),
        this.transmissionMap &&
          this.transmissionMap.isTexture &&
          (n.transmissionMap = this.transmissionMap.toJSON(t).uuid),
        this.thickness !== void 0 && (n.thickness = this.thickness),
        this.thicknessMap &&
          this.thicknessMap.isTexture &&
          (n.thicknessMap = this.thicknessMap.toJSON(t).uuid),
        this.attenuationDistance !== void 0 &&
          this.attenuationDistance !== 1 / 0 &&
          (n.attenuationDistance = this.attenuationDistance),
        this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()),
        this.size !== void 0 && (n.size = this.size),
        this.shadowSide !== null && (n.shadowSide = this.shadowSide),
        this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation),
        this.blending !== xi && (n.blending = this.blending),
        this.side !== rn && (n.side = this.side),
        this.vertexColors === !0 && (n.vertexColors = !0),
        this.opacity < 1 && (n.opacity = this.opacity),
        this.transparent === !0 && (n.transparent = !0),
        this.blendSrc !== Ir && (n.blendSrc = this.blendSrc),
        this.blendDst !== Pr && (n.blendDst = this.blendDst),
        this.blendEquation !== Kn && (n.blendEquation = this.blendEquation),
        this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha),
        this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha),
        this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha),
        this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()),
        this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha),
        this.depthFunc !== gi && (n.depthFunc = this.depthFunc),
        this.depthTest === !1 && (n.depthTest = this.depthTest),
        this.depthWrite === !1 && (n.depthWrite = this.depthWrite),
        this.colorWrite === !1 && (n.colorWrite = this.colorWrite),
        this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask),
        this.stencilFunc !== Qa && (n.stencilFunc = this.stencilFunc),
        this.stencilRef !== 0 && (n.stencilRef = this.stencilRef),
        this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask),
        this.stencilFail !== pi && (n.stencilFail = this.stencilFail),
        this.stencilZFail !== pi && (n.stencilZFail = this.stencilZFail),
        this.stencilZPass !== pi && (n.stencilZPass = this.stencilZPass),
        this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite),
        this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation),
        this.polygonOffset === !0 && (n.polygonOffset = !0),
        this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor),
        this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits),
        this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth),
        this.dashSize !== void 0 && (n.dashSize = this.dashSize),
        this.gapSize !== void 0 && (n.gapSize = this.gapSize),
        this.scale !== void 0 && (n.scale = this.scale),
        this.dithering === !0 && (n.dithering = !0),
        this.alphaTest > 0 && (n.alphaTest = this.alphaTest),
        this.alphaHash === !0 && (n.alphaHash = !0),
        this.alphaToCoverage === !0 && (n.alphaToCoverage = !0),
        this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0),
        this.forceSinglePass === !0 && (n.forceSinglePass = !0),
        this.wireframe === !0 && (n.wireframe = !0),
        this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth),
        this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap),
        this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin),
        this.flatShading === !0 && (n.flatShading = !0),
        this.visible === !1 && (n.visible = !1),
        this.toneMapped === !1 && (n.toneMapped = !1),
        this.fog === !1 && (n.fog = !1),
        Object.keys(this.userData).length > 0 && (n.userData = this.userData));
      function s(r) {
        let o = [];
        for (let a in r) {
          let c = r[a];
          (delete c.metadata, o.push(c));
        }
        return o;
      }
      if (e) {
        let r = s(t.textures),
          o = s(t.images);
        (r.length > 0 && (n.textures = r), o.length > 0 && (n.images = o));
      }
      return n;
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.name = t.name),
        (this.blending = t.blending),
        (this.side = t.side),
        (this.vertexColors = t.vertexColors),
        (this.opacity = t.opacity),
        (this.transparent = t.transparent),
        (this.blendSrc = t.blendSrc),
        (this.blendDst = t.blendDst),
        (this.blendEquation = t.blendEquation),
        (this.blendSrcAlpha = t.blendSrcAlpha),
        (this.blendDstAlpha = t.blendDstAlpha),
        (this.blendEquationAlpha = t.blendEquationAlpha),
        this.blendColor.copy(t.blendColor),
        (this.blendAlpha = t.blendAlpha),
        (this.depthFunc = t.depthFunc),
        (this.depthTest = t.depthTest),
        (this.depthWrite = t.depthWrite),
        (this.stencilWriteMask = t.stencilWriteMask),
        (this.stencilFunc = t.stencilFunc),
        (this.stencilRef = t.stencilRef),
        (this.stencilFuncMask = t.stencilFuncMask),
        (this.stencilFail = t.stencilFail),
        (this.stencilZFail = t.stencilZFail),
        (this.stencilZPass = t.stencilZPass),
        (this.stencilWrite = t.stencilWrite));
      let e = t.clippingPlanes,
        n = null;
      if (e !== null) {
        let s = e.length;
        n = new Array(s);
        for (let r = 0; r !== s; ++r) n[r] = e[r].clone();
      }
      return (
        (this.clippingPlanes = n),
        (this.clipIntersection = t.clipIntersection),
        (this.clipShadows = t.clipShadows),
        (this.shadowSide = t.shadowSide),
        (this.colorWrite = t.colorWrite),
        (this.precision = t.precision),
        (this.polygonOffset = t.polygonOffset),
        (this.polygonOffsetFactor = t.polygonOffsetFactor),
        (this.polygonOffsetUnits = t.polygonOffsetUnits),
        (this.dithering = t.dithering),
        (this.alphaTest = t.alphaTest),
        (this.alphaHash = t.alphaHash),
        (this.alphaToCoverage = t.alphaToCoverage),
        (this.premultipliedAlpha = t.premultipliedAlpha),
        (this.forceSinglePass = t.forceSinglePass),
        (this.visible = t.visible),
        (this.toneMapped = t.toneMapped),
        (this.userData = JSON.parse(JSON.stringify(t.userData))),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
  },
  Us = class extends vi {
    constructor(t) {
      (super(),
        (this.isMeshBasicMaterial = !0),
        (this.type = "MeshBasicMaterial"),
        (this.color = new Kt(16777215)),
        (this.map = null),
        (this.lightMap = null),
        (this.lightMapIntensity = 1),
        (this.aoMap = null),
        (this.aoMapIntensity = 1),
        (this.specularMap = null),
        (this.alphaMap = null),
        (this.envMap = null),
        (this.envMapRotation = new Sn()),
        (this.combine = fc),
        (this.reflectivity = 1),
        (this.refractionRatio = 0.98),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.wireframeLinecap = "round"),
        (this.wireframeLinejoin = "round"),
        (this.fog = !0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        this.color.copy(t.color),
        (this.map = t.map),
        (this.lightMap = t.lightMap),
        (this.lightMapIntensity = t.lightMapIntensity),
        (this.aoMap = t.aoMap),
        (this.aoMapIntensity = t.aoMapIntensity),
        (this.specularMap = t.specularMap),
        (this.alphaMap = t.alphaMap),
        (this.envMap = t.envMap),
        this.envMapRotation.copy(t.envMapRotation),
        (this.combine = t.combine),
        (this.reflectivity = t.reflectivity),
        (this.refractionRatio = t.refractionRatio),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.wireframeLinecap = t.wireframeLinecap),
        (this.wireframeLinejoin = t.wireframeLinejoin),
        (this.fog = t.fog),
        this
      );
    }
  };
var Te = new N(),
  _r = new Nt(),
  pf = 0,
  Ce = class {
    constructor(t, e, n = !1) {
      if (Array.isArray(t))
        throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
      ((this.isBufferAttribute = !0),
        Object.defineProperty(this, "id", { value: pf++ }),
        (this.name = ""),
        (this.array = t),
        (this.itemSize = e),
        (this.count = t !== void 0 ? t.length / e : 0),
        (this.normalized = n),
        (this.usage = Nr),
        (this.updateRanges = []),
        (this.gpuType = En),
        (this.version = 0));
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return ((this.usage = t), this);
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return (
        (this.name = t.name),
        (this.array = new t.array.constructor(t.array)),
        (this.itemSize = t.itemSize),
        (this.count = t.count),
        (this.normalized = t.normalized),
        (this.usage = t.usage),
        (this.gpuType = t.gpuType),
        this
      );
    }
    copyAt(t, e, n) {
      ((t *= this.itemSize), (n *= e.itemSize));
      for (let s = 0, r = this.itemSize; s < r; s++) this.array[t + s] = e.array[n + s];
      return this;
    }
    copyArray(t) {
      return (this.array.set(t), this);
    }
    applyMatrix3(t) {
      if (this.itemSize === 2)
        for (let e = 0, n = this.count; e < n; e++)
          (_r.fromBufferAttribute(this, e), _r.applyMatrix3(t), this.setXY(e, _r.x, _r.y));
      else if (this.itemSize === 3)
        for (let e = 0, n = this.count; e < n; e++)
          (Te.fromBufferAttribute(this, e), Te.applyMatrix3(t), this.setXYZ(e, Te.x, Te.y, Te.z));
      return this;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (Te.fromBufferAttribute(this, e), Te.applyMatrix4(t), this.setXYZ(e, Te.x, Te.y, Te.z));
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (Te.fromBufferAttribute(this, e),
          Te.applyNormalMatrix(t),
          this.setXYZ(e, Te.x, Te.y, Te.z));
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (Te.fromBufferAttribute(this, e),
          Te.transformDirection(t),
          this.setXYZ(e, Te.x, Te.y, Te.z));
      return this;
    }
    set(t, e = 0) {
      return (this.array.set(t, e), this);
    }
    getComponent(t, e) {
      let n = this.array[t * this.itemSize + e];
      return (this.normalized && (n = yn(n, this.array)), n);
    }
    setComponent(t, e, n) {
      return (
        this.normalized && (n = se(n, this.array)),
        (this.array[t * this.itemSize + e] = n),
        this
      );
    }
    getX(t) {
      let e = this.array[t * this.itemSize];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    setX(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.array[t * this.itemSize] = e),
        this
      );
    }
    getY(t) {
      let e = this.array[t * this.itemSize + 1];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    setY(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.array[t * this.itemSize + 1] = e),
        this
      );
    }
    getZ(t) {
      let e = this.array[t * this.itemSize + 2];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    setZ(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.array[t * this.itemSize + 2] = e),
        this
      );
    }
    getW(t) {
      let e = this.array[t * this.itemSize + 3];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    setW(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.array[t * this.itemSize + 3] = e),
        this
      );
    }
    setXY(t, e, n) {
      return (
        (t *= this.itemSize),
        this.normalized && ((e = se(e, this.array)), (n = se(n, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        this
      );
    }
    setXYZ(t, e, n, s) {
      return (
        (t *= this.itemSize),
        this.normalized &&
          ((e = se(e, this.array)), (n = se(n, this.array)), (s = se(s, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        this
      );
    }
    setXYZW(t, e, n, s, r) {
      return (
        (t *= this.itemSize),
        this.normalized &&
          ((e = se(e, this.array)),
          (n = se(n, this.array)),
          (s = se(s, this.array)),
          (r = se(r, this.array))),
        (this.array[t + 0] = e),
        (this.array[t + 1] = n),
        (this.array[t + 2] = s),
        (this.array[t + 3] = r),
        this
      );
    }
    onUpload(t) {
      return ((this.onUploadCallback = t), this);
    }
    clone() {
      return new this.constructor(this.array, this.itemSize).copy(this);
    }
    toJSON() {
      let t = {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: Array.from(this.array),
        normalized: this.normalized,
      };
      return (
        this.name !== "" && (t.name = this.name),
        this.usage !== Nr && (t.usage = this.usage),
        t
      );
    }
  };
var Ns = class extends Ce {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
};
var Fs = class extends Ce {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
};
var bn = class extends Ce {
    constructor(t, e, n) {
      super(new Float32Array(t), e, n);
    }
  },
  mf = 0,
  sn = new Xt(),
  Xa = new on(),
  Hi = new N(),
  Je = new pe(),
  Es = new pe(),
  Ee = new N(),
  zn = class i extends Bn {
    constructor() {
      (super(),
        (this.isBufferGeometry = !0),
        Object.defineProperty(this, "id", { value: mf++ }),
        (this.uuid = $n()),
        (this.name = ""),
        (this.type = "BufferGeometry"),
        (this.index = null),
        (this.indirect = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.morphTargetsRelative = !1),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null),
        (this.drawRange = { start: 0, count: 1 / 0 }),
        (this.userData = {}));
    }
    getIndex() {
      return this.index;
    }
    setIndex(t) {
      return (
        Array.isArray(t) ? (this.index = new (Sc(t) ? Fs : Ns)(t, 1)) : (this.index = t),
        this
      );
    }
    setIndirect(t) {
      return ((this.indirect = t), this);
    }
    getIndirect() {
      return this.indirect;
    }
    getAttribute(t) {
      return this.attributes[t];
    }
    setAttribute(t, e) {
      return ((this.attributes[t] = e), this);
    }
    deleteAttribute(t) {
      return (delete this.attributes[t], this);
    }
    hasAttribute(t) {
      return this.attributes[t] !== void 0;
    }
    addGroup(t, e, n = 0) {
      this.groups.push({ start: t, count: e, materialIndex: n });
    }
    clearGroups() {
      this.groups = [];
    }
    setDrawRange(t, e) {
      ((this.drawRange.start = t), (this.drawRange.count = e));
    }
    applyMatrix4(t) {
      let e = this.attributes.position;
      e !== void 0 && (e.applyMatrix4(t), (e.needsUpdate = !0));
      let n = this.attributes.normal;
      if (n !== void 0) {
        let r = new Dt().getNormalMatrix(t);
        (n.applyNormalMatrix(r), (n.needsUpdate = !0));
      }
      let s = this.attributes.tangent;
      return (
        s !== void 0 && (s.transformDirection(t), (s.needsUpdate = !0)),
        this.boundingBox !== null && this.computeBoundingBox(),
        this.boundingSphere !== null && this.computeBoundingSphere(),
        this
      );
    }
    applyQuaternion(t) {
      return (sn.makeRotationFromQuaternion(t), this.applyMatrix4(sn), this);
    }
    rotateX(t) {
      return (sn.makeRotationX(t), this.applyMatrix4(sn), this);
    }
    rotateY(t) {
      return (sn.makeRotationY(t), this.applyMatrix4(sn), this);
    }
    rotateZ(t) {
      return (sn.makeRotationZ(t), this.applyMatrix4(sn), this);
    }
    translate(t, e, n) {
      return (sn.makeTranslation(t, e, n), this.applyMatrix4(sn), this);
    }
    scale(t, e, n) {
      return (sn.makeScale(t, e, n), this.applyMatrix4(sn), this);
    }
    lookAt(t) {
      return (Xa.lookAt(t), Xa.updateMatrix(), this.applyMatrix4(Xa.matrix), this);
    }
    center() {
      return (
        this.computeBoundingBox(),
        this.boundingBox.getCenter(Hi).negate(),
        this.translate(Hi.x, Hi.y, Hi.z),
        this
      );
    }
    setFromPoints(t) {
      let e = this.getAttribute("position");
      if (e === void 0) {
        let n = [];
        for (let s = 0, r = t.length; s < r; s++) {
          let o = t[s];
          n.push(o.x, o.y, o.z || 0);
        }
        this.setAttribute("position", new bn(n, 3));
      } else {
        let n = Math.min(t.length, e.count);
        for (let s = 0; s < n; s++) {
          let r = t[s];
          e.setXYZ(s, r.x, r.y, r.z || 0);
        }
        (t.length > e.count &&
          Rt(
            "BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.",
          ),
          (e.needsUpdate = !0));
      }
      return this;
    }
    computeBoundingBox() {
      this.boundingBox === null && (this.boundingBox = new pe());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (zt(
          "BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",
          this,
        ),
          this.boundingBox.set(new N(-1 / 0, -1 / 0, -1 / 0), new N(1 / 0, 1 / 0, 1 / 0)));
        return;
      }
      if (t !== void 0) {
        if ((this.boundingBox.setFromBufferAttribute(t), e))
          for (let n = 0, s = e.length; n < s; n++) {
            let r = e[n];
            (Je.setFromBufferAttribute(r),
              this.morphTargetsRelative
                ? (Ee.addVectors(this.boundingBox.min, Je.min),
                  this.boundingBox.expandByPoint(Ee),
                  Ee.addVectors(this.boundingBox.max, Je.max),
                  this.boundingBox.expandByPoint(Ee))
                : (this.boundingBox.expandByPoint(Je.min), this.boundingBox.expandByPoint(Je.max)));
          }
      } else this.boundingBox.makeEmpty();
      (isNaN(this.boundingBox.min.x) ||
        isNaN(this.boundingBox.min.y) ||
        isNaN(this.boundingBox.min.z)) &&
        zt(
          'BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',
          this,
        );
    }
    computeBoundingSphere() {
      this.boundingSphere === null && (this.boundingSphere = new ji());
      let t = this.attributes.position,
        e = this.morphAttributes.position;
      if (t && t.isGLBufferAttribute) {
        (zt(
          "BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",
          this,
        ),
          this.boundingSphere.set(new N(), 1 / 0));
        return;
      }
      if (t) {
        let n = this.boundingSphere.center;
        if ((Je.setFromBufferAttribute(t), e))
          for (let r = 0, o = e.length; r < o; r++) {
            let a = e[r];
            (Es.setFromBufferAttribute(a),
              this.morphTargetsRelative
                ? (Ee.addVectors(Je.min, Es.min),
                  Je.expandByPoint(Ee),
                  Ee.addVectors(Je.max, Es.max),
                  Je.expandByPoint(Ee))
                : (Je.expandByPoint(Es.min), Je.expandByPoint(Es.max)));
          }
        Je.getCenter(n);
        let s = 0;
        for (let r = 0, o = t.count; r < o; r++)
          (Ee.fromBufferAttribute(t, r), (s = Math.max(s, n.distanceToSquared(Ee))));
        if (e)
          for (let r = 0, o = e.length; r < o; r++) {
            let a = e[r],
              c = this.morphTargetsRelative;
            for (let l = 0, h = a.count; l < h; l++)
              (Ee.fromBufferAttribute(a, l),
                c && (Hi.fromBufferAttribute(t, l), Ee.add(Hi)),
                (s = Math.max(s, n.distanceToSquared(Ee))));
          }
        ((this.boundingSphere.radius = Math.sqrt(s)),
          isNaN(this.boundingSphere.radius) &&
            zt(
              'BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',
              this,
            ));
      }
    }
    computeTangents() {
      let t = this.index,
        e = this.attributes;
      if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
        zt(
          "BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)",
        );
        return;
      }
      let n = e.position,
        s = e.normal,
        r = e.uv;
      this.hasAttribute("tangent") === !1 &&
        this.setAttribute("tangent", new Ce(new Float32Array(4 * n.count), 4));
      let o = this.getAttribute("tangent"),
        a = [],
        c = [];
      for (let P = 0; P < n.count; P++) ((a[P] = new N()), (c[P] = new N()));
      let l = new N(),
        h = new N(),
        u = new N(),
        f = new Nt(),
        p = new Nt(),
        x = new Nt(),
        g = new N(),
        m = new N();
      function d(P, M, y) {
        (l.fromBufferAttribute(n, P),
          h.fromBufferAttribute(n, M),
          u.fromBufferAttribute(n, y),
          f.fromBufferAttribute(r, P),
          p.fromBufferAttribute(r, M),
          x.fromBufferAttribute(r, y),
          h.sub(l),
          u.sub(l),
          p.sub(f),
          x.sub(f));
        let C = 1 / (p.x * x.y - x.x * p.y);
        isFinite(C) &&
          (g.copy(h).multiplyScalar(x.y).addScaledVector(u, -p.y).multiplyScalar(C),
          m.copy(u).multiplyScalar(p.x).addScaledVector(h, -x.x).multiplyScalar(C),
          a[P].add(g),
          a[M].add(g),
          a[y].add(g),
          c[P].add(m),
          c[M].add(m),
          c[y].add(m));
      }
      let _ = this.groups;
      _.length === 0 && (_ = [{ start: 0, count: t.count }]);
      for (let P = 0, M = _.length; P < M; ++P) {
        let y = _[P],
          C = y.start,
          I = y.count;
        for (let U = C, F = C + I; U < F; U += 3) d(t.getX(U + 0), t.getX(U + 1), t.getX(U + 2));
      }
      let v = new N(),
        b = new N(),
        T = new N(),
        A = new N();
      function E(P) {
        (T.fromBufferAttribute(s, P), A.copy(T));
        let M = a[P];
        (v.copy(M), v.sub(T.multiplyScalar(T.dot(M))).normalize(), b.crossVectors(A, M));
        let C = b.dot(c[P]) < 0 ? -1 : 1;
        o.setXYZW(P, v.x, v.y, v.z, C);
      }
      for (let P = 0, M = _.length; P < M; ++P) {
        let y = _[P],
          C = y.start,
          I = y.count;
        for (let U = C, F = C + I; U < F; U += 3)
          (E(t.getX(U + 0)), E(t.getX(U + 1)), E(t.getX(U + 2)));
      }
    }
    computeVertexNormals() {
      let t = this.index,
        e = this.getAttribute("position");
      if (e !== void 0) {
        let n = this.getAttribute("normal");
        if (n === void 0)
          ((n = new Ce(new Float32Array(e.count * 3), 3)), this.setAttribute("normal", n));
        else for (let f = 0, p = n.count; f < p; f++) n.setXYZ(f, 0, 0, 0);
        let s = new N(),
          r = new N(),
          o = new N(),
          a = new N(),
          c = new N(),
          l = new N(),
          h = new N(),
          u = new N();
        if (t)
          for (let f = 0, p = t.count; f < p; f += 3) {
            let x = t.getX(f + 0),
              g = t.getX(f + 1),
              m = t.getX(f + 2);
            (s.fromBufferAttribute(e, x),
              r.fromBufferAttribute(e, g),
              o.fromBufferAttribute(e, m),
              h.subVectors(o, r),
              u.subVectors(s, r),
              h.cross(u),
              a.fromBufferAttribute(n, x),
              c.fromBufferAttribute(n, g),
              l.fromBufferAttribute(n, m),
              a.add(h),
              c.add(h),
              l.add(h),
              n.setXYZ(x, a.x, a.y, a.z),
              n.setXYZ(g, c.x, c.y, c.z),
              n.setXYZ(m, l.x, l.y, l.z));
          }
        else
          for (let f = 0, p = e.count; f < p; f += 3)
            (s.fromBufferAttribute(e, f + 0),
              r.fromBufferAttribute(e, f + 1),
              o.fromBufferAttribute(e, f + 2),
              h.subVectors(o, r),
              u.subVectors(s, r),
              h.cross(u),
              n.setXYZ(f + 0, h.x, h.y, h.z),
              n.setXYZ(f + 1, h.x, h.y, h.z),
              n.setXYZ(f + 2, h.x, h.y, h.z));
        (this.normalizeNormals(), (n.needsUpdate = !0));
      }
    }
    normalizeNormals() {
      let t = this.attributes.normal;
      for (let e = 0, n = t.count; e < n; e++)
        (Ee.fromBufferAttribute(t, e), Ee.normalize(), t.setXYZ(e, Ee.x, Ee.y, Ee.z));
    }
    toNonIndexed() {
      function t(a, c) {
        let l = a.array,
          h = a.itemSize,
          u = a.normalized,
          f = new l.constructor(c.length * h),
          p = 0,
          x = 0;
        for (let g = 0, m = c.length; g < m; g++) {
          a.isInterleavedBufferAttribute ? (p = c[g] * a.data.stride + a.offset) : (p = c[g] * h);
          for (let d = 0; d < h; d++) f[x++] = l[p++];
        }
        return new Ce(f, h, u);
      }
      if (this.index === null)
        return (Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this);
      let e = new i(),
        n = this.index.array,
        s = this.attributes;
      for (let a in s) {
        let c = s[a],
          l = t(c, n);
        e.setAttribute(a, l);
      }
      let r = this.morphAttributes;
      for (let a in r) {
        let c = [],
          l = r[a];
        for (let h = 0, u = l.length; h < u; h++) {
          let f = l[h],
            p = t(f, n);
          c.push(p);
        }
        e.morphAttributes[a] = c;
      }
      e.morphTargetsRelative = this.morphTargetsRelative;
      let o = this.groups;
      for (let a = 0, c = o.length; a < c; a++) {
        let l = o[a];
        e.addGroup(l.start, l.count, l.materialIndex);
      }
      return e;
    }
    toJSON() {
      let t = {
        metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" },
      };
      if (
        ((t.uuid = this.uuid),
        (t.type = this.type),
        this.name !== "" && (t.name = this.name),
        Object.keys(this.userData).length > 0 && (t.userData = this.userData),
        this.parameters !== void 0)
      ) {
        let c = this.parameters;
        for (let l in c) c[l] !== void 0 && (t[l] = c[l]);
        return t;
      }
      t.data = { attributes: {} };
      let e = this.index;
      e !== null &&
        (t.data.index = {
          type: e.array.constructor.name,
          array: Array.prototype.slice.call(e.array),
        });
      let n = this.attributes;
      for (let c in n) {
        let l = n[c];
        t.data.attributes[c] = l.toJSON(t.data);
      }
      let s = {},
        r = !1;
      for (let c in this.morphAttributes) {
        let l = this.morphAttributes[c],
          h = [];
        for (let u = 0, f = l.length; u < f; u++) {
          let p = l[u];
          h.push(p.toJSON(t.data));
        }
        h.length > 0 && ((s[c] = h), (r = !0));
      }
      r &&
        ((t.data.morphAttributes = s), (t.data.morphTargetsRelative = this.morphTargetsRelative));
      let o = this.groups;
      o.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(o)));
      let a = this.boundingSphere;
      return (a !== null && (t.data.boundingSphere = a.toJSON()), t);
    }
    clone() {
      return new this.constructor().copy(this);
    }
    copy(t) {
      ((this.index = null),
        (this.attributes = {}),
        (this.morphAttributes = {}),
        (this.groups = []),
        (this.boundingBox = null),
        (this.boundingSphere = null));
      let e = {};
      this.name = t.name;
      let n = t.index;
      n !== null && this.setIndex(n.clone());
      let s = t.attributes;
      for (let l in s) {
        let h = s[l];
        this.setAttribute(l, h.clone(e));
      }
      let r = t.morphAttributes;
      for (let l in r) {
        let h = [],
          u = r[l];
        for (let f = 0, p = u.length; f < p; f++) h.push(u[f].clone(e));
        this.morphAttributes[l] = h;
      }
      this.morphTargetsRelative = t.morphTargetsRelative;
      let o = t.groups;
      for (let l = 0, h = o.length; l < h; l++) {
        let u = o[l];
        this.addGroup(u.start, u.count, u.materialIndex);
      }
      let a = t.boundingBox;
      a !== null && (this.boundingBox = a.clone());
      let c = t.boundingSphere;
      return (
        c !== null && (this.boundingSphere = c.clone()),
        (this.drawRange.start = t.drawRange.start),
        (this.drawRange.count = t.drawRange.count),
        (this.userData = t.userData),
        this
      );
    }
    dispose() {
      this.dispatchEvent({ type: "dispose" });
    }
  },
  Il = new Xt(),
  fi = new yi(),
  yr = new ji(),
  Pl = new N(),
  vr = new N(),
  br = new N(),
  Mr = new N(),
  qa = new N(),
  Sr = new N(),
  Ll = new N(),
  Tr = new N(),
  mn = class extends on {
    constructor(t = new zn(), e = new Us()) {
      (super(),
        (this.isMesh = !0),
        (this.type = "Mesh"),
        (this.geometry = t),
        (this.material = e),
        (this.morphTargetDictionary = void 0),
        (this.morphTargetInfluences = void 0),
        (this.count = 1),
        this.updateMorphTargets());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.morphTargetInfluences !== void 0 &&
          (this.morphTargetInfluences = t.morphTargetInfluences.slice()),
        t.morphTargetDictionary !== void 0 &&
          (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)),
        (this.material = Array.isArray(t.material) ? t.material.slice() : t.material),
        (this.geometry = t.geometry),
        this
      );
    }
    updateMorphTargets() {
      let e = this.geometry.morphAttributes,
        n = Object.keys(e);
      if (n.length > 0) {
        let s = e[n[0]];
        if (s !== void 0) {
          ((this.morphTargetInfluences = []), (this.morphTargetDictionary = {}));
          for (let r = 0, o = s.length; r < o; r++) {
            let a = s[r].name || String(r);
            (this.morphTargetInfluences.push(0), (this.morphTargetDictionary[a] = r));
          }
        }
      }
    }
    getVertexPosition(t, e) {
      let n = this.geometry,
        s = n.attributes.position,
        r = n.morphAttributes.position,
        o = n.morphTargetsRelative;
      e.fromBufferAttribute(s, t);
      let a = this.morphTargetInfluences;
      if (r && a) {
        Sr.set(0, 0, 0);
        for (let c = 0, l = r.length; c < l; c++) {
          let h = a[c],
            u = r[c];
          h !== 0 &&
            (qa.fromBufferAttribute(u, t),
            o ? Sr.addScaledVector(qa, h) : Sr.addScaledVector(qa.sub(e), h));
        }
        e.add(Sr);
      }
      return e;
    }
    raycast(t, e) {
      let n = this.geometry,
        s = this.material,
        r = this.matrixWorld;
      s !== void 0 &&
        (n.boundingSphere === null && n.computeBoundingSphere(),
        yr.copy(n.boundingSphere),
        yr.applyMatrix4(r),
        fi.copy(t.ray).recast(t.near),
        !(
          yr.containsPoint(fi.origin) === !1 &&
          (fi.intersectSphere(yr, Pl) === null ||
            fi.origin.distanceToSquared(Pl) > (t.far - t.near) ** 2)
        ) &&
          (Il.copy(r).invert(),
          fi.copy(t.ray).applyMatrix4(Il),
          !(n.boundingBox !== null && fi.intersectsBox(n.boundingBox) === !1) &&
            this._computeIntersections(t, e, fi)));
    }
    _computeIntersections(t, e, n) {
      let s,
        r = this.geometry,
        o = this.material,
        a = r.index,
        c = r.attributes.position,
        l = r.attributes.uv,
        h = r.attributes.uv1,
        u = r.attributes.normal,
        f = r.groups,
        p = r.drawRange;
      if (a !== null)
        if (Array.isArray(o))
          for (let x = 0, g = f.length; x < g; x++) {
            let m = f[x],
              d = o[m.materialIndex],
              _ = Math.max(m.start, p.start),
              v = Math.min(a.count, Math.min(m.start + m.count, p.start + p.count));
            for (let b = _, T = v; b < T; b += 3) {
              let A = a.getX(b),
                E = a.getX(b + 1),
                P = a.getX(b + 2);
              ((s = Ar(this, d, t, n, l, h, u, A, E, P)),
                s &&
                  ((s.faceIndex = Math.floor(b / 3)),
                  (s.face.materialIndex = m.materialIndex),
                  e.push(s)));
            }
          }
        else {
          let x = Math.max(0, p.start),
            g = Math.min(a.count, p.start + p.count);
          for (let m = x, d = g; m < d; m += 3) {
            let _ = a.getX(m),
              v = a.getX(m + 1),
              b = a.getX(m + 2);
            ((s = Ar(this, o, t, n, l, h, u, _, v, b)),
              s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
          }
        }
      else if (c !== void 0)
        if (Array.isArray(o))
          for (let x = 0, g = f.length; x < g; x++) {
            let m = f[x],
              d = o[m.materialIndex],
              _ = Math.max(m.start, p.start),
              v = Math.min(c.count, Math.min(m.start + m.count, p.start + p.count));
            for (let b = _, T = v; b < T; b += 3) {
              let A = b,
                E = b + 1,
                P = b + 2;
              ((s = Ar(this, d, t, n, l, h, u, A, E, P)),
                s &&
                  ((s.faceIndex = Math.floor(b / 3)),
                  (s.face.materialIndex = m.materialIndex),
                  e.push(s)));
            }
          }
        else {
          let x = Math.max(0, p.start),
            g = Math.min(c.count, p.start + p.count);
          for (let m = x, d = g; m < d; m += 3) {
            let _ = m,
              v = m + 1,
              b = m + 2;
            ((s = Ar(this, o, t, n, l, h, u, _, v, b)),
              s && ((s.faceIndex = Math.floor(m / 3)), e.push(s)));
          }
        }
    }
  };
function xf(i, t, e, n, s, r, o, a) {
  let c;
  if (
    (t.side === Re
      ? (c = n.intersectTriangle(o, r, s, !0, a))
      : (c = n.intersectTriangle(s, r, o, t.side === rn, a)),
    c === null)
  )
    return null;
  (Tr.copy(a), Tr.applyMatrix4(i.matrixWorld));
  let l = e.ray.origin.distanceTo(Tr);
  return l < e.near || l > e.far ? null : { distance: l, point: Tr.clone(), object: i };
}
function Ar(i, t, e, n, s, r, o, a, c, l) {
  (i.getVertexPosition(a, vr), i.getVertexPosition(c, br), i.getVertexPosition(l, Mr));
  let h = xf(i, t, e, n, vr, br, Mr, Ll);
  if (h) {
    let u = new N();
    (De.getBarycoord(Ll, vr, br, Mr, u),
      s && (h.uv = De.getInterpolatedAttribute(s, a, c, l, u, new Nt())),
      r && (h.uv1 = De.getInterpolatedAttribute(r, a, c, l, u, new Nt())),
      o &&
        ((h.normal = De.getInterpolatedAttribute(o, a, c, l, u, new N())),
        h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1)));
    let f = { a, b: c, c: l, normal: new N(), materialIndex: 0 };
    (De.getNormal(vr, br, Mr, f.normal), (h.face = f), (h.barycoord = u));
  }
  return h;
}
var es = class i extends zn {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, o = 1) {
    (super(),
      (this.type = "BoxGeometry"),
      (this.parameters = {
        width: t,
        height: e,
        depth: n,
        widthSegments: s,
        heightSegments: r,
        depthSegments: o,
      }));
    let a = this;
    ((s = Math.floor(s)), (r = Math.floor(r)), (o = Math.floor(o)));
    let c = [],
      l = [],
      h = [],
      u = [],
      f = 0,
      p = 0;
    (x("z", "y", "x", -1, -1, n, e, t, o, r, 0),
      x("z", "y", "x", 1, -1, n, e, -t, o, r, 1),
      x("x", "z", "y", 1, 1, t, n, e, s, o, 2),
      x("x", "z", "y", 1, -1, t, n, -e, s, o, 3),
      x("x", "y", "z", 1, -1, t, e, n, s, r, 4),
      x("x", "y", "z", -1, -1, t, e, -n, s, r, 5),
      this.setIndex(c),
      this.setAttribute("position", new bn(l, 3)),
      this.setAttribute("normal", new bn(h, 3)),
      this.setAttribute("uv", new bn(u, 2)));
    function x(g, m, d, _, v, b, T, A, E, P, M) {
      let y = b / E,
        C = T / P,
        I = b / 2,
        U = T / 2,
        F = A / 2,
        V = E + 1,
        H = P + 1,
        j = 0,
        X = 0,
        tt = new N();
      for (let nt = 0; nt < H; nt++) {
        let gt = nt * C - U;
        for (let Bt = 0; Bt < V; Bt++) {
          let $t = Bt * y - I;
          ((tt[g] = $t * _),
            (tt[m] = gt * v),
            (tt[d] = F),
            l.push(tt.x, tt.y, tt.z),
            (tt[g] = 0),
            (tt[m] = 0),
            (tt[d] = A > 0 ? 1 : -1),
            h.push(tt.x, tt.y, tt.z),
            u.push(Bt / E),
            u.push(1 - nt / P),
            (j += 1));
        }
      }
      for (let nt = 0; nt < P; nt++)
        for (let gt = 0; gt < E; gt++) {
          let Bt = f + gt + V * nt,
            $t = f + gt + V * (nt + 1),
            oe = f + (gt + 1) + V * (nt + 1),
            Yt = f + (gt + 1) + V * nt;
          (c.push(Bt, $t, Yt), c.push($t, oe, Yt), (X += 6));
        }
      (a.addGroup(p, X, M), (p += X), (f += j));
    }
  }
  copy(t) {
    return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
  }
  static fromJSON(t) {
    return new i(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
};
function Ai(i) {
  let t = {};
  for (let e in i) {
    t[e] = {};
    for (let n in i[e]) {
      let s = i[e][n];
      s &&
      (s.isColor ||
        s.isMatrix3 ||
        s.isMatrix4 ||
        s.isVector2 ||
        s.isVector3 ||
        s.isVector4 ||
        s.isTexture ||
        s.isQuaternion)
        ? s.isRenderTargetTexture
          ? (Rt(
              "UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().",
            ),
            (t[e][n] = null))
          : (t[e][n] = s.clone())
        : Array.isArray(s)
          ? (t[e][n] = s.slice())
          : (t[e][n] = s);
    }
  }
  return t;
}
function Ue(i) {
  let t = {};
  for (let e = 0; e < i.length; e++) {
    let n = Ai(i[e]);
    for (let s in n) t[s] = n[s];
  }
  return t;
}
function gf(i) {
  let t = [];
  for (let e = 0; e < i.length; e++) t.push(i[e].clone());
  return t;
}
function Tc(i) {
  let t = i.getRenderTarget();
  return t === null
    ? i.outputColorSpace
    : t.isXRRenderTarget === !0
      ? t.texture.colorSpace
      : Zt.workingColorSpace;
}
var Rh = { clone: Ai, merge: Ue },
  _f = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,
  yf = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,
  Qe = class extends vi {
    constructor(t) {
      (super(),
        (this.isShaderMaterial = !0),
        (this.type = "ShaderMaterial"),
        (this.defines = {}),
        (this.uniforms = {}),
        (this.uniformsGroups = []),
        (this.vertexShader = _f),
        (this.fragmentShader = yf),
        (this.linewidth = 1),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        (this.fog = !1),
        (this.lights = !1),
        (this.clipping = !1),
        (this.forceSinglePass = !0),
        (this.extensions = { clipCullDistance: !1, multiDraw: !1 }),
        (this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }),
        (this.index0AttributeName = void 0),
        (this.uniformsNeedUpdate = !1),
        (this.glslVersion = null),
        t !== void 0 && this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.fragmentShader = t.fragmentShader),
        (this.vertexShader = t.vertexShader),
        (this.uniforms = Ai(t.uniforms)),
        (this.uniformsGroups = gf(t.uniformsGroups)),
        (this.defines = Object.assign({}, t.defines)),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        (this.fog = t.fog),
        (this.lights = t.lights),
        (this.clipping = t.clipping),
        (this.extensions = Object.assign({}, t.extensions)),
        (this.glslVersion = t.glslVersion),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      ((e.glslVersion = this.glslVersion), (e.uniforms = {}));
      for (let s in this.uniforms) {
        let o = this.uniforms[s].value;
        o && o.isTexture
          ? (e.uniforms[s] = { type: "t", value: o.toJSON(t).uuid })
          : o && o.isColor
            ? (e.uniforms[s] = { type: "c", value: o.getHex() })
            : o && o.isVector2
              ? (e.uniforms[s] = { type: "v2", value: o.toArray() })
              : o && o.isVector3
                ? (e.uniforms[s] = { type: "v3", value: o.toArray() })
                : o && o.isVector4
                  ? (e.uniforms[s] = { type: "v4", value: o.toArray() })
                  : o && o.isMatrix3
                    ? (e.uniforms[s] = { type: "m3", value: o.toArray() })
                    : o && o.isMatrix4
                      ? (e.uniforms[s] = { type: "m4", value: o.toArray() })
                      : (e.uniforms[s] = { value: o });
      }
      (Object.keys(this.defines).length > 0 && (e.defines = this.defines),
        (e.vertexShader = this.vertexShader),
        (e.fragmentShader = this.fragmentShader),
        (e.lights = this.lights),
        (e.clipping = this.clipping));
      let n = {};
      for (let s in this.extensions) this.extensions[s] === !0 && (n[s] = !0);
      return (Object.keys(n).length > 0 && (e.extensions = n), e);
    }
  },
  Bs = class extends on {
    constructor() {
      (super(),
        (this.isCamera = !0),
        (this.type = "Camera"),
        (this.matrixWorldInverse = new Xt()),
        (this.projectionMatrix = new Xt()),
        (this.projectionMatrixInverse = new Xt()),
        (this.coordinateSystem = pn),
        (this._reversedDepth = !1));
    }
    get reversedDepth() {
      return this._reversedDepth;
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        this.matrixWorldInverse.copy(t.matrixWorldInverse),
        this.projectionMatrix.copy(t.projectionMatrix),
        this.projectionMatrixInverse.copy(t.projectionMatrixInverse),
        (this.coordinateSystem = t.coordinateSystem),
        this
      );
    }
    getWorldDirection(t) {
      return super.getWorldDirection(t).negate();
    }
    updateMatrixWorld(t) {
      (super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert());
    }
    updateWorldMatrix(t, e) {
      (super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert());
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  Jn = new N(),
  Dl = new Nt(),
  Ul = new Nt(),
  He = class extends Bs {
    constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
      (super(),
        (this.isPerspectiveCamera = !0),
        (this.type = "PerspectiveCamera"),
        (this.fov = t),
        (this.zoom = 1),
        (this.near = n),
        (this.far = s),
        (this.focus = 10),
        (this.aspect = e),
        (this.view = null),
        (this.filmGauge = 35),
        (this.filmOffset = 0),
        this.updateProjectionMatrix());
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        (this.fov = t.fov),
        (this.zoom = t.zoom),
        (this.near = t.near),
        (this.far = t.far),
        (this.focus = t.focus),
        (this.aspect = t.aspect),
        (this.view = t.view === null ? null : Object.assign({}, t.view)),
        (this.filmGauge = t.filmGauge),
        (this.filmOffset = t.filmOffset),
        this
      );
    }
    setFocalLength(t) {
      let e = (0.5 * this.getFilmHeight()) / t;
      ((this.fov = Fr * 2 * Math.atan(e)), this.updateProjectionMatrix());
    }
    getFocalLength() {
      let t = Math.tan(Aa * 0.5 * this.fov);
      return (0.5 * this.getFilmHeight()) / t;
    }
    getEffectiveFOV() {
      return Fr * 2 * Math.atan(Math.tan(Aa * 0.5 * this.fov) / this.zoom);
    }
    getFilmWidth() {
      return this.filmGauge * Math.min(this.aspect, 1);
    }
    getFilmHeight() {
      return this.filmGauge / Math.max(this.aspect, 1);
    }
    getViewBounds(t, e, n) {
      (Jn.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        e.set(Jn.x, Jn.y).multiplyScalar(-t / Jn.z),
        Jn.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse),
        n.set(Jn.x, Jn.y).multiplyScalar(-t / Jn.z));
    }
    getViewSize(t, e) {
      return (this.getViewBounds(t, Dl, Ul), e.subVectors(Ul, Dl));
    }
    setViewOffset(t, e, n, s, r, o) {
      ((this.aspect = t / e),
        this.view === null &&
          (this.view = {
            enabled: !0,
            fullWidth: 1,
            fullHeight: 1,
            offsetX: 0,
            offsetY: 0,
            width: 1,
            height: 1,
          }),
        (this.view.enabled = !0),
        (this.view.fullWidth = t),
        (this.view.fullHeight = e),
        (this.view.offsetX = n),
        (this.view.offsetY = s),
        (this.view.width = r),
        (this.view.height = o),
        this.updateProjectionMatrix());
    }
    clearViewOffset() {
      (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
    }
    updateProjectionMatrix() {
      let t = this.near,
        e = (t * Math.tan(Aa * 0.5 * this.fov)) / this.zoom,
        n = 2 * e,
        s = this.aspect * n,
        r = -0.5 * s,
        o = this.view;
      if (this.view !== null && this.view.enabled) {
        let c = o.fullWidth,
          l = o.fullHeight;
        ((r += (o.offsetX * s) / c),
          (e -= (o.offsetY * n) / l),
          (s *= o.width / c),
          (n *= o.height / l));
      }
      let a = this.filmOffset;
      (a !== 0 && (r += (t * a) / this.getFilmWidth()),
        this.projectionMatrix.makePerspective(
          r,
          r + s,
          e,
          e - n,
          t,
          this.far,
          this.coordinateSystem,
          this.reversedDepth,
        ),
        this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        (e.object.fov = this.fov),
        (e.object.zoom = this.zoom),
        (e.object.near = this.near),
        (e.object.far = this.far),
        (e.object.focus = this.focus),
        (e.object.aspect = this.aspect),
        this.view !== null && (e.object.view = Object.assign({}, this.view)),
        (e.object.filmGauge = this.filmGauge),
        (e.object.filmOffset = this.filmOffset),
        e
      );
    }
  },
  Wi = -90,
  Xi = 1,
  Vr = class extends on {
    constructor(t, e, n) {
      (super(),
        (this.type = "CubeCamera"),
        (this.renderTarget = n),
        (this.coordinateSystem = null),
        (this.activeMipmapLevel = 0));
      let s = new He(Wi, Xi, t, e);
      ((s.layers = this.layers), this.add(s));
      let r = new He(Wi, Xi, t, e);
      ((r.layers = this.layers), this.add(r));
      let o = new He(Wi, Xi, t, e);
      ((o.layers = this.layers), this.add(o));
      let a = new He(Wi, Xi, t, e);
      ((a.layers = this.layers), this.add(a));
      let c = new He(Wi, Xi, t, e);
      ((c.layers = this.layers), this.add(c));
      let l = new He(Wi, Xi, t, e);
      ((l.layers = this.layers), this.add(l));
    }
    updateCoordinateSystem() {
      let t = this.coordinateSystem,
        e = this.children.concat(),
        [n, s, r, o, a, c] = e;
      for (let l of e) this.remove(l);
      if (t === pn)
        (n.up.set(0, 1, 0),
          n.lookAt(1, 0, 0),
          s.up.set(0, 1, 0),
          s.lookAt(-1, 0, 0),
          r.up.set(0, 0, -1),
          r.lookAt(0, 1, 0),
          o.up.set(0, 0, 1),
          o.lookAt(0, -1, 0),
          a.up.set(0, 1, 0),
          a.lookAt(0, 0, 1),
          c.up.set(0, 1, 0),
          c.lookAt(0, 0, -1));
      else if (t === Is)
        (n.up.set(0, -1, 0),
          n.lookAt(-1, 0, 0),
          s.up.set(0, -1, 0),
          s.lookAt(1, 0, 0),
          r.up.set(0, 0, 1),
          r.lookAt(0, 1, 0),
          o.up.set(0, 0, -1),
          o.lookAt(0, -1, 0),
          a.up.set(0, -1, 0),
          a.lookAt(0, 0, 1),
          c.up.set(0, -1, 0),
          c.lookAt(0, 0, -1));
      else
        throw new Error(
          "THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t,
        );
      for (let l of e) (this.add(l), l.updateMatrixWorld());
    }
    update(t, e) {
      this.parent === null && this.updateMatrixWorld();
      let { renderTarget: n, activeMipmapLevel: s } = this;
      this.coordinateSystem !== t.coordinateSystem &&
        ((this.coordinateSystem = t.coordinateSystem), this.updateCoordinateSystem());
      let [r, o, a, c, l, h] = this.children,
        u = t.getRenderTarget(),
        f = t.getActiveCubeFace(),
        p = t.getActiveMipmapLevel(),
        x = t.xr.enabled;
      t.xr.enabled = !1;
      let g = n.texture.generateMipmaps;
      ((n.texture.generateMipmaps = !1),
        t.setRenderTarget(n, 0, s),
        t.render(e, r),
        t.setRenderTarget(n, 1, s),
        t.render(e, o),
        t.setRenderTarget(n, 2, s),
        t.render(e, a),
        t.setRenderTarget(n, 3, s),
        t.render(e, c),
        t.setRenderTarget(n, 4, s),
        t.render(e, l),
        (n.texture.generateMipmaps = g),
        t.setRenderTarget(n, 5, s),
        t.render(e, h),
        t.setRenderTarget(u, f, p),
        (t.xr.enabled = x),
        (n.texture.needsPMREMUpdate = !0));
    }
  },
  Os = class extends Oe {
    constructor(t = [], e = Mi, n, s, r, o, a, c, l, h) {
      (super(t, e, n, s, r, o, a, c, l, h), (this.isCubeTexture = !0), (this.flipY = !1));
    }
    get images() {
      return this.image;
    }
    set images(t) {
      this.image = t;
    }
  },
  kr = class extends Mn {
    constructor(t = 1, e = {}) {
      (super(t, t, e), (this.isWebGLCubeRenderTarget = !0));
      let n = { width: t, height: t, depth: 1 },
        s = [n, n, n, n, n, n];
      ((this.texture = new Os(s)),
        this._setTextureOptions(e),
        (this.texture.isRenderTargetTexture = !0));
    }
    fromEquirectangularTexture(t, e) {
      ((this.texture.type = e.type),
        (this.texture.colorSpace = e.colorSpace),
        (this.texture.generateMipmaps = e.generateMipmaps),
        (this.texture.minFilter = e.minFilter),
        (this.texture.magFilter = e.magFilter));
      let n = {
          uniforms: { tEquirect: { value: null } },
          vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,
          fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`,
        },
        s = new es(5, 5, 5),
        r = new Qe({
          name: "CubemapFromEquirect",
          uniforms: Ai(n.uniforms),
          vertexShader: n.vertexShader,
          fragmentShader: n.fragmentShader,
          side: Re,
          blending: An,
        });
      r.uniforms.tEquirect.value = e;
      let o = new mn(s, r),
        a = e.minFilter;
      return (
        e.minFilter === ti && (e.minFilter = Ke),
        new Vr(1, 10, this).update(t, o),
        (e.minFilter = a),
        o.geometry.dispose(),
        o.material.dispose(),
        this
      );
    }
    clear(t, e = !0, n = !0, s = !0) {
      let r = t.getRenderTarget();
      for (let o = 0; o < 6; o++) (t.setRenderTarget(this, o), t.clear(e, n, s));
      t.setRenderTarget(r);
    }
  },
  mi = class extends on {
    constructor() {
      (super(), (this.isGroup = !0), (this.type = "Group"));
    }
  },
  vf = { type: "move" },
  ns = class {
    constructor() {
      ((this._targetRay = null), (this._grip = null), (this._hand = null));
    }
    getHandSpace() {
      return (
        this._hand === null &&
          ((this._hand = new mi()),
          (this._hand.matrixAutoUpdate = !1),
          (this._hand.visible = !1),
          (this._hand.joints = {}),
          (this._hand.inputState = { pinching: !1 })),
        this._hand
      );
    }
    getTargetRaySpace() {
      return (
        this._targetRay === null &&
          ((this._targetRay = new mi()),
          (this._targetRay.matrixAutoUpdate = !1),
          (this._targetRay.visible = !1),
          (this._targetRay.hasLinearVelocity = !1),
          (this._targetRay.linearVelocity = new N()),
          (this._targetRay.hasAngularVelocity = !1),
          (this._targetRay.angularVelocity = new N())),
        this._targetRay
      );
    }
    getGripSpace() {
      return (
        this._grip === null &&
          ((this._grip = new mi()),
          (this._grip.matrixAutoUpdate = !1),
          (this._grip.visible = !1),
          (this._grip.hasLinearVelocity = !1),
          (this._grip.linearVelocity = new N()),
          (this._grip.hasAngularVelocity = !1),
          (this._grip.angularVelocity = new N())),
        this._grip
      );
    }
    dispatchEvent(t) {
      return (
        this._targetRay !== null && this._targetRay.dispatchEvent(t),
        this._grip !== null && this._grip.dispatchEvent(t),
        this._hand !== null && this._hand.dispatchEvent(t),
        this
      );
    }
    connect(t) {
      if (t && t.hand) {
        let e = this._hand;
        if (e) for (let n of t.hand.values()) this._getHandJoint(e, n);
      }
      return (this.dispatchEvent({ type: "connected", data: t }), this);
    }
    disconnect(t) {
      return (
        this.dispatchEvent({ type: "disconnected", data: t }),
        this._targetRay !== null && (this._targetRay.visible = !1),
        this._grip !== null && (this._grip.visible = !1),
        this._hand !== null && (this._hand.visible = !1),
        this
      );
    }
    update(t, e, n) {
      let s = null,
        r = null,
        o = null,
        a = this._targetRay,
        c = this._grip,
        l = this._hand;
      if (t && e.session.visibilityState !== "visible-blurred") {
        if (l && t.hand) {
          o = !0;
          for (let g of t.hand.values()) {
            let m = e.getJointPose(g, n),
              d = this._getHandJoint(l, g);
            (m !== null &&
              (d.matrix.fromArray(m.transform.matrix),
              d.matrix.decompose(d.position, d.rotation, d.scale),
              (d.matrixWorldNeedsUpdate = !0),
              (d.jointRadius = m.radius)),
              (d.visible = m !== null));
          }
          let h = l.joints["index-finger-tip"],
            u = l.joints["thumb-tip"],
            f = h.position.distanceTo(u.position),
            p = 0.02,
            x = 0.005;
          l.inputState.pinching && f > p + x
            ? ((l.inputState.pinching = !1),
              this.dispatchEvent({ type: "pinchend", handedness: t.handedness, target: this }))
            : !l.inputState.pinching &&
              f <= p - x &&
              ((l.inputState.pinching = !0),
              this.dispatchEvent({ type: "pinchstart", handedness: t.handedness, target: this }));
        } else
          c !== null &&
            t.gripSpace &&
            ((r = e.getPose(t.gripSpace, n)),
            r !== null &&
              (c.matrix.fromArray(r.transform.matrix),
              c.matrix.decompose(c.position, c.rotation, c.scale),
              (c.matrixWorldNeedsUpdate = !0),
              r.linearVelocity
                ? ((c.hasLinearVelocity = !0), c.linearVelocity.copy(r.linearVelocity))
                : (c.hasLinearVelocity = !1),
              r.angularVelocity
                ? ((c.hasAngularVelocity = !0), c.angularVelocity.copy(r.angularVelocity))
                : (c.hasAngularVelocity = !1)));
        a !== null &&
          ((s = e.getPose(t.targetRaySpace, n)),
          s === null && r !== null && (s = r),
          s !== null &&
            (a.matrix.fromArray(s.transform.matrix),
            a.matrix.decompose(a.position, a.rotation, a.scale),
            (a.matrixWorldNeedsUpdate = !0),
            s.linearVelocity
              ? ((a.hasLinearVelocity = !0), a.linearVelocity.copy(s.linearVelocity))
              : (a.hasLinearVelocity = !1),
            s.angularVelocity
              ? ((a.hasAngularVelocity = !0), a.angularVelocity.copy(s.angularVelocity))
              : (a.hasAngularVelocity = !1),
            this.dispatchEvent(vf)));
      }
      return (
        a !== null && (a.visible = s !== null),
        c !== null && (c.visible = r !== null),
        l !== null && (l.visible = o !== null),
        this
      );
    }
    _getHandJoint(t, e) {
      if (t.joints[e.jointName] === void 0) {
        let n = new mi();
        ((n.matrixAutoUpdate = !1), (n.visible = !1), (t.joints[e.jointName] = n), t.add(n));
      }
      return t.joints[e.jointName];
    }
  };
var ja = class extends on {
    constructor() {
      (super(),
        (this.isScene = !0),
        (this.type = "Scene"),
        (this.background = null),
        (this.environment = null),
        (this.fog = null),
        (this.backgroundBlurriness = 0),
        (this.backgroundIntensity = 1),
        (this.backgroundRotation = new Sn()),
        (this.environmentIntensity = 1),
        (this.environmentRotation = new Sn()),
        (this.overrideMaterial = null),
        typeof __THREE_DEVTOOLS__ < "u" &&
          __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
    }
    copy(t, e) {
      return (
        super.copy(t, e),
        t.background !== null && (this.background = t.background.clone()),
        t.environment !== null && (this.environment = t.environment.clone()),
        t.fog !== null && (this.fog = t.fog.clone()),
        (this.backgroundBlurriness = t.backgroundBlurriness),
        (this.backgroundIntensity = t.backgroundIntensity),
        this.backgroundRotation.copy(t.backgroundRotation),
        (this.environmentIntensity = t.environmentIntensity),
        this.environmentRotation.copy(t.environmentRotation),
        t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()),
        (this.matrixAutoUpdate = t.matrixAutoUpdate),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (
        this.fog !== null && (e.object.fog = this.fog.toJSON()),
        this.backgroundBlurriness > 0 &&
          (e.object.backgroundBlurriness = this.backgroundBlurriness),
        this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity),
        (e.object.backgroundRotation = this.backgroundRotation.toArray()),
        this.environmentIntensity !== 1 &&
          (e.object.environmentIntensity = this.environmentIntensity),
        (e.object.environmentRotation = this.environmentRotation.toArray()),
        e
      );
    }
  },
  tc = class {
    constructor(t, e) {
      ((this.isInterleavedBuffer = !0),
        (this.array = t),
        (this.stride = e),
        (this.count = t !== void 0 ? t.length / e : 0),
        (this.usage = Nr),
        (this.updateRanges = []),
        (this.version = 0),
        (this.uuid = $n()));
    }
    onUploadCallback() {}
    set needsUpdate(t) {
      t === !0 && this.version++;
    }
    setUsage(t) {
      return ((this.usage = t), this);
    }
    addUpdateRange(t, e) {
      this.updateRanges.push({ start: t, count: e });
    }
    clearUpdateRanges() {
      this.updateRanges.length = 0;
    }
    copy(t) {
      return (
        (this.array = new t.array.constructor(t.array)),
        (this.count = t.count),
        (this.stride = t.stride),
        (this.usage = t.usage),
        this
      );
    }
    copyAt(t, e, n) {
      ((t *= this.stride), (n *= e.stride));
      for (let s = 0, r = this.stride; s < r; s++) this.array[t + s] = e.array[n + s];
      return this;
    }
    set(t, e = 0) {
      return (this.array.set(t, e), this);
    }
    clone(t) {
      (t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
        this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $n()),
        t.arrayBuffers[this.array.buffer._uuid] === void 0 &&
          (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer));
      let e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),
        n = new this.constructor(e, this.stride);
      return (n.setUsage(this.usage), n);
    }
    onUpload(t) {
      return ((this.onUploadCallback = t), this);
    }
    toJSON(t) {
      return (
        t.arrayBuffers === void 0 && (t.arrayBuffers = {}),
        this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = $n()),
        t.arrayBuffers[this.array.buffer._uuid] === void 0 &&
          (t.arrayBuffers[this.array.buffer._uuid] = Array.from(
            new Uint32Array(this.array.buffer),
          )),
        {
          uuid: this.uuid,
          buffer: this.array.buffer._uuid,
          type: this.array.constructor.name,
          stride: this.stride,
        }
      );
    }
  },
  Be = new N(),
  ec = class i {
    constructor(t, e, n, s = !1) {
      ((this.isInterleavedBufferAttribute = !0),
        (this.name = ""),
        (this.data = t),
        (this.itemSize = e),
        (this.offset = n),
        (this.normalized = s));
    }
    get count() {
      return this.data.count;
    }
    get array() {
      return this.data.array;
    }
    set needsUpdate(t) {
      this.data.needsUpdate = t;
    }
    applyMatrix4(t) {
      for (let e = 0, n = this.data.count; e < n; e++)
        (Be.fromBufferAttribute(this, e), Be.applyMatrix4(t), this.setXYZ(e, Be.x, Be.y, Be.z));
      return this;
    }
    applyNormalMatrix(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (Be.fromBufferAttribute(this, e),
          Be.applyNormalMatrix(t),
          this.setXYZ(e, Be.x, Be.y, Be.z));
      return this;
    }
    transformDirection(t) {
      for (let e = 0, n = this.count; e < n; e++)
        (Be.fromBufferAttribute(this, e),
          Be.transformDirection(t),
          this.setXYZ(e, Be.x, Be.y, Be.z));
      return this;
    }
    getComponent(t, e) {
      let n = this.array[t * this.data.stride + this.offset + e];
      return (this.normalized && (n = yn(n, this.array)), n);
    }
    setComponent(t, e, n) {
      return (
        this.normalized && (n = se(n, this.array)),
        (this.data.array[t * this.data.stride + this.offset + e] = n),
        this
      );
    }
    setX(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.data.array[t * this.data.stride + this.offset] = e),
        this
      );
    }
    setY(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.data.array[t * this.data.stride + this.offset + 1] = e),
        this
      );
    }
    setZ(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.data.array[t * this.data.stride + this.offset + 2] = e),
        this
      );
    }
    setW(t, e) {
      return (
        this.normalized && (e = se(e, this.array)),
        (this.data.array[t * this.data.stride + this.offset + 3] = e),
        this
      );
    }
    getX(t) {
      let e = this.data.array[t * this.data.stride + this.offset];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    getY(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 1];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    getZ(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 2];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    getW(t) {
      let e = this.data.array[t * this.data.stride + this.offset + 3];
      return (this.normalized && (e = yn(e, this.array)), e);
    }
    setXY(t, e, n) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized && ((e = se(e, this.array)), (n = se(n, this.array))),
        (this.data.array[t + 0] = e),
        (this.data.array[t + 1] = n),
        this
      );
    }
    setXYZ(t, e, n, s) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized &&
          ((e = se(e, this.array)), (n = se(n, this.array)), (s = se(s, this.array))),
        (this.data.array[t + 0] = e),
        (this.data.array[t + 1] = n),
        (this.data.array[t + 2] = s),
        this
      );
    }
    setXYZW(t, e, n, s, r) {
      return (
        (t = t * this.data.stride + this.offset),
        this.normalized &&
          ((e = se(e, this.array)),
          (n = se(n, this.array)),
          (s = se(s, this.array)),
          (r = se(r, this.array))),
        (this.data.array[t + 0] = e),
        (this.data.array[t + 1] = n),
        (this.data.array[t + 2] = s),
        (this.data.array[t + 3] = r),
        this
      );
    }
    clone(t) {
      if (t === void 0) {
        Ls(
          "InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.",
        );
        let e = [];
        for (let n = 0; n < this.count; n++) {
          let s = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
        }
        return new Ce(new this.array.constructor(e), this.itemSize, this.normalized);
      } else
        return (
          t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
          t.interleavedBuffers[this.data.uuid] === void 0 &&
            (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)),
          new i(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized)
        );
    }
    toJSON(t) {
      if (t === void 0) {
        Ls(
          "InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.",
        );
        let e = [];
        for (let n = 0; n < this.count; n++) {
          let s = n * this.data.stride + this.offset;
          for (let r = 0; r < this.itemSize; r++) e.push(this.data.array[s + r]);
        }
        return {
          itemSize: this.itemSize,
          type: this.array.constructor.name,
          array: e,
          normalized: this.normalized,
        };
      } else
        return (
          t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}),
          t.interleavedBuffers[this.data.uuid] === void 0 &&
            (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)),
          {
            isInterleavedBufferAttribute: !0,
            itemSize: this.itemSize,
            data: this.data.uuid,
            offset: this.offset,
            normalized: this.normalized,
          }
        );
    }
  };
var Gr = class extends Oe {
  constructor(t = null, e = 1, n = 1, s, r, o, a, c, l = Xe, h = Xe, u, f) {
    (super(null, o, a, c, l, h, s, r, u, f),
      (this.isDataTexture = !0),
      (this.image = { data: t, width: e, height: n }),
      (this.generateMipmaps = !1),
      (this.flipY = !1),
      (this.unpackAlignment = 1));
  }
};
var Ya = new N(),
  bf = new N(),
  Mf = new Dt(),
  We = class {
    constructor(t = new N(1, 0, 0), e = 0) {
      ((this.isPlane = !0), (this.normal = t), (this.constant = e));
    }
    set(t, e) {
      return (this.normal.copy(t), (this.constant = e), this);
    }
    setComponents(t, e, n, s) {
      return (this.normal.set(t, e, n), (this.constant = s), this);
    }
    setFromNormalAndCoplanarPoint(t, e) {
      return (this.normal.copy(t), (this.constant = -e.dot(this.normal)), this);
    }
    setFromCoplanarPoints(t, e, n) {
      let s = Ya.subVectors(n, e).cross(bf.subVectors(t, e)).normalize();
      return (this.setFromNormalAndCoplanarPoint(s, t), this);
    }
    copy(t) {
      return (this.normal.copy(t.normal), (this.constant = t.constant), this);
    }
    normalize() {
      let t = 1 / this.normal.length();
      return (this.normal.multiplyScalar(t), (this.constant *= t), this);
    }
    negate() {
      return ((this.constant *= -1), this.normal.negate(), this);
    }
    distanceToPoint(t) {
      return this.normal.dot(t) + this.constant;
    }
    distanceToSphere(t) {
      return this.distanceToPoint(t.center) - t.radius;
    }
    projectPoint(t, e) {
      return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
    }
    intersectLine(t, e) {
      let n = t.delta(Ya),
        s = this.normal.dot(n);
      if (s === 0) return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
      let r = -(t.start.dot(this.normal) + this.constant) / s;
      return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
    }
    intersectsLine(t) {
      let e = this.distanceToPoint(t.start),
        n = this.distanceToPoint(t.end);
      return (e < 0 && n > 0) || (n < 0 && e > 0);
    }
    intersectsBox(t) {
      return t.intersectsPlane(this);
    }
    intersectsSphere(t) {
      return t.intersectsPlane(this);
    }
    coplanarPoint(t) {
      return t.copy(this.normal).multiplyScalar(-this.constant);
    }
    applyMatrix4(t, e) {
      let n = e || Mf.getNormalMatrix(t),
        s = this.coplanarPoint(Ya).applyMatrix4(t),
        r = this.normal.applyMatrix3(n).normalize();
      return ((this.constant = -s.dot(r)), this);
    }
    translate(t) {
      return ((this.constant -= t.dot(this.normal)), this);
    }
    equals(t) {
      return t.normal.equals(this.normal) && t.constant === this.constant;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  },
  di = new ji(),
  Sf = new Nt(0.5, 0.5),
  wr = new N(),
  zs = class {
    constructor(
      t = new We(),
      e = new We(),
      n = new We(),
      s = new We(),
      r = new We(),
      o = new We(),
    ) {
      this.planes = [t, e, n, s, r, o];
    }
    set(t, e, n, s, r, o) {
      let a = this.planes;
      return (
        a[0].copy(t),
        a[1].copy(e),
        a[2].copy(n),
        a[3].copy(s),
        a[4].copy(r),
        a[5].copy(o),
        this
      );
    }
    copy(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) e[n].copy(t.planes[n]);
      return this;
    }
    setFromProjectionMatrix(t, e = pn, n = !1) {
      let s = this.planes,
        r = t.elements,
        o = r[0],
        a = r[1],
        c = r[2],
        l = r[3],
        h = r[4],
        u = r[5],
        f = r[6],
        p = r[7],
        x = r[8],
        g = r[9],
        m = r[10],
        d = r[11],
        _ = r[12],
        v = r[13],
        b = r[14],
        T = r[15];
      if (
        (s[0].setComponents(l - o, p - h, d - x, T - _).normalize(),
        s[1].setComponents(l + o, p + h, d + x, T + _).normalize(),
        s[2].setComponents(l + a, p + u, d + g, T + v).normalize(),
        s[3].setComponents(l - a, p - u, d - g, T - v).normalize(),
        n)
      )
        (s[4].setComponents(c, f, m, b).normalize(),
          s[5].setComponents(l - c, p - f, d - m, T - b).normalize());
      else if ((s[4].setComponents(l - c, p - f, d - m, T - b).normalize(), e === pn))
        s[5].setComponents(l + c, p + f, d + m, T + b).normalize();
      else if (e === Is) s[5].setComponents(c, f, m, b).normalize();
      else
        throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
      return this;
    }
    intersectsObject(t) {
      if (t.boundingSphere !== void 0)
        (t.boundingSphere === null && t.computeBoundingSphere(),
          di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld));
      else {
        let e = t.geometry;
        (e.boundingSphere === null && e.computeBoundingSphere(),
          di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld));
      }
      return this.intersectsSphere(di);
    }
    intersectsSprite(t) {
      di.center.set(0, 0, 0);
      let e = Sf.distanceTo(t.center);
      return (
        (di.radius = 0.7071067811865476 + e),
        di.applyMatrix4(t.matrixWorld),
        this.intersectsSphere(di)
      );
    }
    intersectsSphere(t) {
      let e = this.planes,
        n = t.center,
        s = -t.radius;
      for (let r = 0; r < 6; r++) if (e[r].distanceToPoint(n) < s) return !1;
      return !0;
    }
    intersectsBox(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) {
        let s = e[n];
        if (
          ((wr.x = s.normal.x > 0 ? t.max.x : t.min.x),
          (wr.y = s.normal.y > 0 ? t.max.y : t.min.y),
          (wr.z = s.normal.z > 0 ? t.max.z : t.min.z),
          s.distanceToPoint(wr) < 0)
        )
          return !1;
      }
      return !0;
    }
    containsPoint(t) {
      let e = this.planes;
      for (let n = 0; n < 6; n++) if (e[n].distanceToPoint(t) < 0) return !1;
      return !0;
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
var nc = class extends Oe {
    constructor(t, e, n, s, r, o, a, c, l) {
      (super(t, e, n, s, r, o, a, c, l), (this.isCanvasTexture = !0), (this.needsUpdate = !0));
    }
  },
  Vs = class extends Oe {
    constructor(t, e, n = ei, s, r, o, a = Xe, c = Xe, l, h = Ji, u = 1) {
      if (h !== Ji && h !== rs)
        throw new Error(
          "DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat",
        );
      let f = { width: t, height: e, depth: u };
      (super(f, s, r, o, a, c, h, n, l),
        (this.isDepthTexture = !0),
        (this.flipY = !1),
        (this.generateMipmaps = !1),
        (this.compareFunction = null));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.source = new Qi(Object.assign({}, t.image))),
        (this.compareFunction = t.compareFunction),
        this
      );
    }
    toJSON(t) {
      let e = super.toJSON(t);
      return (this.compareFunction !== null && (e.compareFunction = this.compareFunction), e);
    }
  },
  ks = class extends Oe {
    constructor(t = null) {
      (super(), (this.sourceTexture = t), (this.isExternalTexture = !0));
    }
    copy(t) {
      return (super.copy(t), (this.sourceTexture = t.sourceTexture), this);
    }
  };
var Gs = class i extends zn {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    (super(),
      (this.type = "PlaneGeometry"),
      (this.parameters = { width: t, height: e, widthSegments: n, heightSegments: s }));
    let r = t / 2,
      o = e / 2,
      a = Math.floor(n),
      c = Math.floor(s),
      l = a + 1,
      h = c + 1,
      u = t / a,
      f = e / c,
      p = [],
      x = [],
      g = [],
      m = [];
    for (let d = 0; d < h; d++) {
      let _ = d * f - o;
      for (let v = 0; v < l; v++) {
        let b = v * u - r;
        (x.push(b, -_, 0), g.push(0, 0, 1), m.push(v / a), m.push(1 - d / c));
      }
    }
    for (let d = 0; d < c; d++)
      for (let _ = 0; _ < a; _++) {
        let v = _ + l * d,
          b = _ + l * (d + 1),
          T = _ + 1 + l * (d + 1),
          A = _ + 1 + l * d;
        (p.push(v, b, A), p.push(b, T, A));
      }
    (this.setIndex(p),
      this.setAttribute("position", new bn(x, 3)),
      this.setAttribute("normal", new bn(g, 3)),
      this.setAttribute("uv", new bn(m, 2)));
  }
  copy(t) {
    return (super.copy(t), (this.parameters = Object.assign({}, t.parameters)), this);
  }
  static fromJSON(t) {
    return new i(t.width, t.height, t.widthSegments, t.heightSegments);
  }
};
var ic = class extends Qe {
  constructor(t) {
    (super(t), (this.isRawShaderMaterial = !0), (this.type = "RawShaderMaterial"));
  }
};
var Hr = class extends vi {
    constructor(t) {
      (super(),
        (this.isMeshDepthMaterial = !0),
        (this.type = "MeshDepthMaterial"),
        (this.depthPacking = mh),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        (this.wireframe = !1),
        (this.wireframeLinewidth = 1),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.depthPacking = t.depthPacking),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        (this.wireframe = t.wireframe),
        (this.wireframeLinewidth = t.wireframeLinewidth),
        this
      );
    }
  },
  Wr = class extends vi {
    constructor(t) {
      (super(),
        (this.isMeshDistanceMaterial = !0),
        (this.type = "MeshDistanceMaterial"),
        (this.map = null),
        (this.alphaMap = null),
        (this.displacementMap = null),
        (this.displacementScale = 1),
        (this.displacementBias = 0),
        this.setValues(t));
    }
    copy(t) {
      return (
        super.copy(t),
        (this.map = t.map),
        (this.alphaMap = t.alphaMap),
        (this.displacementMap = t.displacementMap),
        (this.displacementScale = t.displacementScale),
        (this.displacementBias = t.displacementBias),
        this
      );
    }
  };
function Er(i, t) {
  return !i || i.constructor === t
    ? i
    : typeof t.BYTES_PER_ELEMENT == "number"
      ? new t(i)
      : Array.prototype.slice.call(i);
}
function Tf(i) {
  return ArrayBuffer.isView(i) && !(i instanceof DataView);
}
var bi = class {
    constructor(t, e, n, s) {
      ((this.parameterPositions = t),
        (this._cachedIndex = 0),
        (this.resultBuffer = s !== void 0 ? s : new e.constructor(n)),
        (this.sampleValues = e),
        (this.valueSize = n),
        (this.settings = null),
        (this.DefaultSettings_ = {}));
    }
    evaluate(t) {
      let e = this.parameterPositions,
        n = this._cachedIndex,
        s = e[n],
        r = e[n - 1];
      n: {
        t: {
          let o;
          e: {
            i: if (!(t < s)) {
              for (let a = n + 2; ;) {
                if (s === void 0) {
                  if (t < r) break i;
                  return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
                }
                if (n === a) break;
                if (((r = s), (s = e[++n]), t < s)) break t;
              }
              o = e.length;
              break e;
            }
            if (!(t >= r)) {
              let a = e[1];
              t < a && ((n = 2), (r = a));
              for (let c = n - 2; ;) {
                if (r === void 0) return ((this._cachedIndex = 0), this.copySampleValue_(0));
                if (n === c) break;
                if (((s = r), (r = e[--n - 1]), t >= r)) break t;
              }
              ((o = n), (n = 0));
              break e;
            }
            break n;
          }
          for (; n < o;) {
            let a = (n + o) >>> 1;
            t < e[a] ? (o = a) : (n = a + 1);
          }
          if (((s = e[n]), (r = e[n - 1]), r === void 0))
            return ((this._cachedIndex = 0), this.copySampleValue_(0));
          if (s === void 0)
            return ((n = e.length), (this._cachedIndex = n), this.copySampleValue_(n - 1));
        }
        ((this._cachedIndex = n), this.intervalChanged_(n, r, s));
      }
      return this.interpolate_(n, r, t, s);
    }
    getSettings_() {
      return this.settings || this.DefaultSettings_;
    }
    copySampleValue_(t) {
      let e = this.resultBuffer,
        n = this.sampleValues,
        s = this.valueSize,
        r = t * s;
      for (let o = 0; o !== s; ++o) e[o] = n[r + o];
      return e;
    }
    interpolate_() {
      throw new Error("call to abstract method");
    }
    intervalChanged_() {}
  },
  Xr = class extends bi {
    constructor(t, e, n, s) {
      (super(t, e, n, s),
        (this._weightPrev = -0),
        (this._offsetPrev = -0),
        (this._weightNext = -0),
        (this._offsetNext = -0),
        (this.DefaultSettings_ = { endingStart: Ja, endingEnd: Ja }));
    }
    intervalChanged_(t, e, n) {
      let s = this.parameterPositions,
        r = t - 2,
        o = t + 1,
        a = s[r],
        c = s[o];
      if (a === void 0)
        switch (this.getSettings_().endingStart) {
          case $a:
            ((r = t), (a = 2 * e - n));
            break;
          case Ka:
            ((r = s.length - 2), (a = e + s[r] - s[r + 1]));
            break;
          default:
            ((r = t), (a = n));
        }
      if (c === void 0)
        switch (this.getSettings_().endingEnd) {
          case $a:
            ((o = t), (c = 2 * n - e));
            break;
          case Ka:
            ((o = 1), (c = n + s[1] - s[0]));
            break;
          default:
            ((o = t - 1), (c = e));
        }
      let l = (n - e) * 0.5,
        h = this.valueSize;
      ((this._weightPrev = l / (e - a)),
        (this._weightNext = l / (c - n)),
        (this._offsetPrev = r * h),
        (this._offsetNext = o * h));
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        o = this.sampleValues,
        a = this.valueSize,
        c = t * a,
        l = c - a,
        h = this._offsetPrev,
        u = this._offsetNext,
        f = this._weightPrev,
        p = this._weightNext,
        x = (n - e) / (s - e),
        g = x * x,
        m = g * x,
        d = -f * m + 2 * f * g - f * x,
        _ = (1 + f) * m + (-1.5 - 2 * f) * g + (-0.5 + f) * x + 1,
        v = (-1 - p) * m + (1.5 + p) * g + 0.5 * x,
        b = p * m - p * g;
      for (let T = 0; T !== a; ++T)
        r[T] = d * o[h + T] + _ * o[l + T] + v * o[c + T] + b * o[u + T];
      return r;
    }
  },
  qr = class extends bi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        o = this.sampleValues,
        a = this.valueSize,
        c = t * a,
        l = c - a,
        h = (n - e) / (s - e),
        u = 1 - h;
      for (let f = 0; f !== a; ++f) r[f] = o[l + f] * u + o[c + f] * h;
      return r;
    }
  },
  Yr = class extends bi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t) {
      return this.copySampleValue_(t - 1);
    }
  },
  je = class {
    constructor(t, e, n, s) {
      if (t === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
      if (e === void 0 || e.length === 0)
        throw new Error("THREE.KeyframeTrack: no keyframes in track named " + t);
      ((this.name = t),
        (this.times = Er(e, this.TimeBufferType)),
        (this.values = Er(n, this.ValueBufferType)),
        this.setInterpolation(s || this.DefaultInterpolation));
    }
    static toJSON(t) {
      let e = t.constructor,
        n;
      if (e.toJSON !== this.toJSON) n = e.toJSON(t);
      else {
        n = { name: t.name, times: Er(t.times, Array), values: Er(t.values, Array) };
        let s = t.getInterpolation();
        s !== t.DefaultInterpolation && (n.interpolation = s);
      }
      return ((n.type = t.ValueTypeName), n);
    }
    InterpolantFactoryMethodDiscrete(t) {
      return new Yr(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodLinear(t) {
      return new qr(this.times, this.values, this.getValueSize(), t);
    }
    InterpolantFactoryMethodSmooth(t) {
      return new Xr(this.times, this.values, this.getValueSize(), t);
    }
    setInterpolation(t) {
      let e;
      switch (t) {
        case Cs:
          e = this.InterpolantFactoryMethodDiscrete;
          break;
        case Ur:
          e = this.InterpolantFactoryMethodLinear;
          break;
        case Rr:
          e = this.InterpolantFactoryMethodSmooth;
          break;
      }
      if (e === void 0) {
        let n =
          "unsupported interpolation for " +
          this.ValueTypeName +
          " keyframe track named " +
          this.name;
        if (this.createInterpolant === void 0)
          if (t !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
          else throw new Error(n);
        return (Rt("KeyframeTrack:", n), this);
      }
      return ((this.createInterpolant = e), this);
    }
    getInterpolation() {
      switch (this.createInterpolant) {
        case this.InterpolantFactoryMethodDiscrete:
          return Cs;
        case this.InterpolantFactoryMethodLinear:
          return Ur;
        case this.InterpolantFactoryMethodSmooth:
          return Rr;
      }
    }
    getValueSize() {
      return this.values.length / this.times.length;
    }
    shift(t) {
      if (t !== 0) {
        let e = this.times;
        for (let n = 0, s = e.length; n !== s; ++n) e[n] += t;
      }
      return this;
    }
    scale(t) {
      if (t !== 1) {
        let e = this.times;
        for (let n = 0, s = e.length; n !== s; ++n) e[n] *= t;
      }
      return this;
    }
    trim(t, e) {
      let n = this.times,
        s = n.length,
        r = 0,
        o = s - 1;
      for (; r !== s && n[r] < t;) ++r;
      for (; o !== -1 && n[o] > e;) --o;
      if ((++o, r !== 0 || o !== s)) {
        r >= o && ((o = Math.max(o, 1)), (r = o - 1));
        let a = this.getValueSize();
        ((this.times = n.slice(r, o)), (this.values = this.values.slice(r * a, o * a)));
      }
      return this;
    }
    validate() {
      let t = !0,
        e = this.getValueSize();
      e - Math.floor(e) !== 0 &&
        (zt("KeyframeTrack: Invalid value size in track.", this), (t = !1));
      let n = this.times,
        s = this.values,
        r = n.length;
      r === 0 && (zt("KeyframeTrack: Track is empty.", this), (t = !1));
      let o = null;
      for (let a = 0; a !== r; a++) {
        let c = n[a];
        if (typeof c == "number" && isNaN(c)) {
          (zt("KeyframeTrack: Time is not a valid number.", this, a, c), (t = !1));
          break;
        }
        if (o !== null && o > c) {
          (zt("KeyframeTrack: Out of order keys.", this, a, c, o), (t = !1));
          break;
        }
        o = c;
      }
      if (s !== void 0 && Tf(s))
        for (let a = 0, c = s.length; a !== c; ++a) {
          let l = s[a];
          if (isNaN(l)) {
            (zt("KeyframeTrack: Value is not a valid number.", this, a, l), (t = !1));
            break;
          }
        }
      return t;
    }
    optimize() {
      let t = this.times.slice(),
        e = this.values.slice(),
        n = this.getValueSize(),
        s = this.getInterpolation() === Rr,
        r = t.length - 1,
        o = 1;
      for (let a = 1; a < r; ++a) {
        let c = !1,
          l = t[a],
          h = t[a + 1];
        if (l !== h && (a !== 1 || l !== t[0]))
          if (s) c = !0;
          else {
            let u = a * n,
              f = u - n,
              p = u + n;
            for (let x = 0; x !== n; ++x) {
              let g = e[u + x];
              if (g !== e[f + x] || g !== e[p + x]) {
                c = !0;
                break;
              }
            }
          }
        if (c) {
          if (a !== o) {
            t[o] = t[a];
            let u = a * n,
              f = o * n;
            for (let p = 0; p !== n; ++p) e[f + p] = e[u + p];
          }
          ++o;
        }
      }
      if (r > 0) {
        t[o] = t[r];
        for (let a = r * n, c = o * n, l = 0; l !== n; ++l) e[c + l] = e[a + l];
        ++o;
      }
      return (
        o !== t.length
          ? ((this.times = t.slice(0, o)), (this.values = e.slice(0, o * n)))
          : ((this.times = t), (this.values = e)),
        this
      );
    }
    clone() {
      let t = this.times.slice(),
        e = this.values.slice(),
        n = this.constructor,
        s = new n(this.name, t, e);
      return ((s.createInterpolant = this.createInterpolant), s);
    }
  };
je.prototype.ValueTypeName = "";
je.prototype.TimeBufferType = Float32Array;
je.prototype.ValueBufferType = Float32Array;
je.prototype.DefaultInterpolation = Ur;
var Qn = class extends je {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
Qn.prototype.ValueTypeName = "bool";
Qn.prototype.ValueBufferType = Array;
Qn.prototype.DefaultInterpolation = Cs;
Qn.prototype.InterpolantFactoryMethodLinear = void 0;
Qn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Zr = class extends je {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Zr.prototype.ValueTypeName = "color";
var Jr = class extends je {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Jr.prototype.ValueTypeName = "number";
var $r = class extends bi {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    interpolate_(t, e, n, s) {
      let r = this.resultBuffer,
        o = this.sampleValues,
        a = this.valueSize,
        c = (n - e) / (s - e),
        l = t * a;
      for (let h = l + a; l !== h; l += 4) On.slerpFlat(r, 0, o, l - a, o, l, c);
      return r;
    }
  },
  Hs = class extends je {
    constructor(t, e, n, s) {
      super(t, e, n, s);
    }
    InterpolantFactoryMethodLinear(t) {
      return new $r(this.times, this.values, this.getValueSize(), t);
    }
  };
Hs.prototype.ValueTypeName = "quaternion";
Hs.prototype.InterpolantFactoryMethodSmooth = void 0;
var jn = class extends je {
  constructor(t, e, n) {
    super(t, e, n);
  }
};
jn.prototype.ValueTypeName = "string";
jn.prototype.ValueBufferType = Array;
jn.prototype.DefaultInterpolation = Cs;
jn.prototype.InterpolantFactoryMethodLinear = void 0;
jn.prototype.InterpolantFactoryMethodSmooth = void 0;
var Kr = class extends je {
  constructor(t, e, n, s) {
    super(t, e, n, s);
  }
};
Kr.prototype.ValueTypeName = "vector";
var Qr = class {
    constructor(t, e, n) {
      let s = this,
        r = !1,
        o = 0,
        a = 0,
        c,
        l = [];
      ((this.onStart = void 0),
        (this.onLoad = t),
        (this.onProgress = e),
        (this.onError = n),
        (this._abortController = null),
        (this.itemStart = function (h) {
          (a++, r === !1 && s.onStart !== void 0 && s.onStart(h, o, a), (r = !0));
        }),
        (this.itemEnd = function (h) {
          (o++,
            s.onProgress !== void 0 && s.onProgress(h, o, a),
            o === a && ((r = !1), s.onLoad !== void 0 && s.onLoad()));
        }),
        (this.itemError = function (h) {
          s.onError !== void 0 && s.onError(h);
        }),
        (this.resolveURL = function (h) {
          return c ? c(h) : h;
        }),
        (this.setURLModifier = function (h) {
          return ((c = h), this);
        }),
        (this.addHandler = function (h, u) {
          return (l.push(h, u), this);
        }),
        (this.removeHandler = function (h) {
          let u = l.indexOf(h);
          return (u !== -1 && l.splice(u, 2), this);
        }),
        (this.getHandler = function (h) {
          for (let u = 0, f = l.length; u < f; u += 2) {
            let p = l[u],
              x = l[u + 1];
            if ((p.global && (p.lastIndex = 0), p.test(h))) return x;
          }
          return null;
        }),
        (this.abort = function () {
          return (this.abortController.abort(), (this._abortController = null), this);
        }));
    }
    get abortController() {
      return (
        this._abortController || (this._abortController = new AbortController()),
        this._abortController
      );
    }
  },
  Ih = new Qr(),
  jr = class {
    constructor(t) {
      ((this.manager = t !== void 0 ? t : Ih),
        (this.crossOrigin = "anonymous"),
        (this.withCredentials = !1),
        (this.path = ""),
        (this.resourcePath = ""),
        (this.requestHeader = {}));
    }
    load() {}
    loadAsync(t, e) {
      let n = this;
      return new Promise(function (s, r) {
        n.load(t, s, e, r);
      });
    }
    parse() {}
    setCrossOrigin(t) {
      return ((this.crossOrigin = t), this);
    }
    setWithCredentials(t) {
      return ((this.withCredentials = t), this);
    }
    setPath(t) {
      return ((this.path = t), this);
    }
    setResourcePath(t) {
      return ((this.resourcePath = t), this);
    }
    setRequestHeader(t) {
      return ((this.requestHeader = t), this);
    }
    abort() {
      return this;
    }
  };
jr.DEFAULT_MATERIAL_NAME = "__DEFAULT";
var to = class extends Bs {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, o = 2e3) {
    (super(),
      (this.isOrthographicCamera = !0),
      (this.type = "OrthographicCamera"),
      (this.zoom = 1),
      (this.view = null),
      (this.left = t),
      (this.right = e),
      (this.top = n),
      (this.bottom = s),
      (this.near = r),
      (this.far = o),
      this.updateProjectionMatrix());
  }
  copy(t, e) {
    return (
      super.copy(t, e),
      (this.left = t.left),
      (this.right = t.right),
      (this.top = t.top),
      (this.bottom = t.bottom),
      (this.near = t.near),
      (this.far = t.far),
      (this.zoom = t.zoom),
      (this.view = t.view === null ? null : Object.assign({}, t.view)),
      this
    );
  }
  setViewOffset(t, e, n, s, r, o) {
    (this.view === null &&
      (this.view = {
        enabled: !0,
        fullWidth: 1,
        fullHeight: 1,
        offsetX: 0,
        offsetY: 0,
        width: 1,
        height: 1,
      }),
      (this.view.enabled = !0),
      (this.view.fullWidth = t),
      (this.view.fullHeight = e),
      (this.view.offsetX = n),
      (this.view.offsetY = s),
      (this.view.width = r),
      (this.view.height = o),
      this.updateProjectionMatrix());
  }
  clearViewOffset() {
    (this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix());
  }
  updateProjectionMatrix() {
    let t = (this.right - this.left) / (2 * this.zoom),
      e = (this.top - this.bottom) / (2 * this.zoom),
      n = (this.right + this.left) / 2,
      s = (this.top + this.bottom) / 2,
      r = n - t,
      o = n + t,
      a = s + e,
      c = s - e;
    if (this.view !== null && this.view.enabled) {
      let l = (this.right - this.left) / this.view.fullWidth / this.zoom,
        h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      ((r += l * this.view.offsetX),
        (o = r + l * this.view.width),
        (a -= h * this.view.offsetY),
        (c = a - h * this.view.height));
    }
    (this.projectionMatrix.makeOrthographic(
      r,
      o,
      a,
      c,
      this.near,
      this.far,
      this.coordinateSystem,
      this.reversedDepth,
    ),
      this.projectionMatrixInverse.copy(this.projectionMatrix).invert());
  }
  toJSON(t) {
    let e = super.toJSON(t);
    return (
      (e.object.zoom = this.zoom),
      (e.object.left = this.left),
      (e.object.right = this.right),
      (e.object.top = this.top),
      (e.object.bottom = this.bottom),
      (e.object.near = this.near),
      (e.object.far = this.far),
      this.view !== null && (e.object.view = Object.assign({}, this.view)),
      e
    );
  }
};
var eo = class extends He {
  constructor(t = []) {
    (super(), (this.isArrayCamera = !0), (this.isMultiViewCamera = !1), (this.cameras = t));
  }
};
var Ac = "\\[\\]\\.:\\/",
  Af = new RegExp("[" + Ac + "]", "g"),
  wc = "[^" + Ac + "]",
  wf = "[^" + Ac.replace("\\.", "") + "]",
  Ef = /((?:WC+[\/:])*)/.source.replace("WC", wc),
  Cf = /(WCOD+)?/.source.replace("WCOD", wf),
  Rf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", wc),
  If = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", wc),
  Pf = new RegExp("^" + Ef + Cf + Rf + If + "$"),
  Lf = ["material", "materials", "bones", "map"],
  sc = class {
    constructor(t, e, n) {
      let s = n || fe.parseTrackName(e);
      ((this._targetGroup = t), (this._bindings = t.subscribe_(e, s)));
    }
    getValue(t, e) {
      this.bind();
      let n = this._targetGroup.nCachedObjects_,
        s = this._bindings[n];
      s !== void 0 && s.getValue(t, e);
    }
    setValue(t, e) {
      let n = this._bindings;
      for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s)
        n[s].setValue(t, e);
    }
    bind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].bind();
    }
    unbind() {
      let t = this._bindings;
      for (let e = this._targetGroup.nCachedObjects_, n = t.length; e !== n; ++e) t[e].unbind();
    }
  },
  fe = class i {
    constructor(t, e, n) {
      ((this.path = e),
        (this.parsedPath = n || i.parseTrackName(e)),
        (this.node = i.findNode(t, this.parsedPath.nodeName)),
        (this.rootNode = t),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
    static create(t, e, n) {
      return t && t.isAnimationObjectGroup ? new i.Composite(t, e, n) : new i(t, e, n);
    }
    static sanitizeNodeName(t) {
      return t.replace(/\s/g, "_").replace(Af, "");
    }
    static parseTrackName(t) {
      let e = Pf.exec(t);
      if (e === null) throw new Error("PropertyBinding: Cannot parse trackName: " + t);
      let n = {
          nodeName: e[2],
          objectName: e[3],
          objectIndex: e[4],
          propertyName: e[5],
          propertyIndex: e[6],
        },
        s = n.nodeName && n.nodeName.lastIndexOf(".");
      if (s !== void 0 && s !== -1) {
        let r = n.nodeName.substring(s + 1);
        Lf.indexOf(r) !== -1 && ((n.nodeName = n.nodeName.substring(0, s)), (n.objectName = r));
      }
      if (n.propertyName === null || n.propertyName.length === 0)
        throw new Error("PropertyBinding: can not parse propertyName from trackName: " + t);
      return n;
    }
    static findNode(t, e) {
      if (e === void 0 || e === "" || e === "." || e === -1 || e === t.name || e === t.uuid)
        return t;
      if (t.skeleton) {
        let n = t.skeleton.getBoneByName(e);
        if (n !== void 0) return n;
      }
      if (t.children) {
        let n = function (r) {
            for (let o = 0; o < r.length; o++) {
              let a = r[o];
              if (a.name === e || a.uuid === e) return a;
              let c = n(a.children);
              if (c) return c;
            }
            return null;
          },
          s = n(t.children);
        if (s) return s;
      }
      return null;
    }
    _getValue_unavailable() {}
    _setValue_unavailable() {}
    _getValue_direct(t, e) {
      t[e] = this.targetObject[this.propertyName];
    }
    _getValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) t[e++] = n[s];
    }
    _getValue_arrayElement(t, e) {
      t[e] = this.resolvedProperty[this.propertyIndex];
    }
    _getValue_toArray(t, e) {
      this.resolvedProperty.toArray(t, e);
    }
    _setValue_direct(t, e) {
      this.targetObject[this.propertyName] = t[e];
    }
    _setValue_direct_setNeedsUpdate(t, e) {
      ((this.targetObject[this.propertyName] = t[e]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_direct_setMatrixWorldNeedsUpdate(t, e) {
      ((this.targetObject[this.propertyName] = t[e]),
        (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_array(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
    }
    _setValue_array_setNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.needsUpdate = !0;
    }
    _setValue_array_setMatrixWorldNeedsUpdate(t, e) {
      let n = this.resolvedProperty;
      for (let s = 0, r = n.length; s !== r; ++s) n[s] = t[e++];
      this.targetObject.matrixWorldNeedsUpdate = !0;
    }
    _setValue_arrayElement(t, e) {
      this.resolvedProperty[this.propertyIndex] = t[e];
    }
    _setValue_arrayElement_setNeedsUpdate(t, e) {
      ((this.resolvedProperty[this.propertyIndex] = t[e]), (this.targetObject.needsUpdate = !0));
    }
    _setValue_arrayElement_setMatrixWorldNeedsUpdate(t, e) {
      ((this.resolvedProperty[this.propertyIndex] = t[e]),
        (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _setValue_fromArray(t, e) {
      this.resolvedProperty.fromArray(t, e);
    }
    _setValue_fromArray_setNeedsUpdate(t, e) {
      (this.resolvedProperty.fromArray(t, e), (this.targetObject.needsUpdate = !0));
    }
    _setValue_fromArray_setMatrixWorldNeedsUpdate(t, e) {
      (this.resolvedProperty.fromArray(t, e), (this.targetObject.matrixWorldNeedsUpdate = !0));
    }
    _getValue_unbound(t, e) {
      (this.bind(), this.getValue(t, e));
    }
    _setValue_unbound(t, e) {
      (this.bind(), this.setValue(t, e));
    }
    bind() {
      let t = this.node,
        e = this.parsedPath,
        n = e.objectName,
        s = e.propertyName,
        r = e.propertyIndex;
      if (
        (t || ((t = i.findNode(this.rootNode, e.nodeName)), (this.node = t)),
        (this.getValue = this._getValue_unavailable),
        (this.setValue = this._setValue_unavailable),
        !t)
      ) {
        Rt("PropertyBinding: No target node found for track: " + this.path + ".");
        return;
      }
      if (n) {
        let l = e.objectIndex;
        switch (n) {
          case "materials":
            if (!t.material) {
              zt(
                "PropertyBinding: Can not bind to material as node does not have a material.",
                this,
              );
              return;
            }
            if (!t.material.materials) {
              zt(
                "PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",
                this,
              );
              return;
            }
            t = t.material.materials;
            break;
          case "bones":
            if (!t.skeleton) {
              zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
              return;
            }
            t = t.skeleton.bones;
            for (let h = 0; h < t.length; h++)
              if (t[h].name === l) {
                l = h;
                break;
              }
            break;
          case "map":
            if ("map" in t) {
              t = t.map;
              break;
            }
            if (!t.material) {
              zt(
                "PropertyBinding: Can not bind to material as node does not have a material.",
                this,
              );
              return;
            }
            if (!t.material.map) {
              zt(
                "PropertyBinding: Can not bind to material.map as node.material does not have a map.",
                this,
              );
              return;
            }
            t = t.material.map;
            break;
          default:
            if (t[n] === void 0) {
              zt("PropertyBinding: Can not bind to objectName of node undefined.", this);
              return;
            }
            t = t[n];
        }
        if (l !== void 0) {
          if (t[l] === void 0) {
            zt(
              "PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",
              this,
              t,
            );
            return;
          }
          t = t[l];
        }
      }
      let o = t[s];
      if (o === void 0) {
        let l = e.nodeName;
        zt(
          "PropertyBinding: Trying to update property for track: " +
            l +
            "." +
            s +
            " but it wasn't found.",
          t,
        );
        return;
      }
      let a = this.Versioning.None;
      ((this.targetObject = t),
        t.isMaterial === !0
          ? (a = this.Versioning.NeedsUpdate)
          : t.isObject3D === !0 && (a = this.Versioning.MatrixWorldNeedsUpdate));
      let c = this.BindingType.Direct;
      if (r !== void 0) {
        if (s === "morphTargetInfluences") {
          if (!t.geometry) {
            zt(
              "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",
              this,
            );
            return;
          }
          if (!t.geometry.morphAttributes) {
            zt(
              "PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",
              this,
            );
            return;
          }
          t.morphTargetDictionary[r] !== void 0 && (r = t.morphTargetDictionary[r]);
        }
        ((c = this.BindingType.ArrayElement),
          (this.resolvedProperty = o),
          (this.propertyIndex = r));
      } else
        o.fromArray !== void 0 && o.toArray !== void 0
          ? ((c = this.BindingType.HasFromToArray), (this.resolvedProperty = o))
          : Array.isArray(o)
            ? ((c = this.BindingType.EntireArray), (this.resolvedProperty = o))
            : (this.propertyName = s);
      ((this.getValue = this.GetterByBindingType[c]),
        (this.setValue = this.SetterByBindingTypeAndVersioning[c][a]));
    }
    unbind() {
      ((this.node = null),
        (this.getValue = this._getValue_unbound),
        (this.setValue = this._setValue_unbound));
    }
  };
fe.Composite = sc;
fe.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
fe.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
fe.prototype.GetterByBindingType = [
  fe.prototype._getValue_direct,
  fe.prototype._getValue_array,
  fe.prototype._getValue_arrayElement,
  fe.prototype._getValue_toArray,
];
fe.prototype.SetterByBindingTypeAndVersioning = [
  [
    fe.prototype._setValue_direct,
    fe.prototype._setValue_direct_setNeedsUpdate,
    fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate,
  ],
  [
    fe.prototype._setValue_array,
    fe.prototype._setValue_array_setNeedsUpdate,
    fe.prototype._setValue_array_setMatrixWorldNeedsUpdate,
  ],
  [
    fe.prototype._setValue_arrayElement,
    fe.prototype._setValue_arrayElement_setNeedsUpdate,
    fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate,
  ],
  [
    fe.prototype._setValue_fromArray,
    fe.prototype._setValue_fromArray_setNeedsUpdate,
    fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate,
  ],
];
var Gx = new Float32Array(1);
var Nl = new Xt(),
  rc = class {
    constructor(t, e, n = 0, s = 1 / 0) {
      ((this.ray = new yi(t, e)),
        (this.near = n),
        (this.far = s),
        (this.camera = null),
        (this.layers = new ts()),
        (this.params = {
          Mesh: {},
          Line: { threshold: 1 },
          LOD: {},
          Points: { threshold: 1 },
          Sprite: {},
        }));
    }
    set(t, e) {
      this.ray.set(t, e);
    }
    setFromCamera(t, e) {
      e.isPerspectiveCamera
        ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld),
          this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(),
          (this.camera = e))
        : e.isOrthographicCamera
          ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e),
            this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld),
            (this.camera = e))
          : zt("Raycaster: Unsupported camera type: " + e.type);
    }
    setFromXRController(t) {
      return (
        Nl.identity().extractRotation(t.matrixWorld),
        this.ray.origin.setFromMatrixPosition(t.matrixWorld),
        this.ray.direction.set(0, 0, -1).applyMatrix4(Nl),
        this
      );
    }
    intersectObject(t, e = !0, n = []) {
      return (oc(t, this, n, e), n.sort(Fl), n);
    }
    intersectObjects(t, e = !0, n = []) {
      for (let s = 0, r = t.length; s < r; s++) oc(t[s], this, n, e);
      return (n.sort(Fl), n);
    }
  };
function Fl(i, t) {
  return i.distance - t.distance;
}
function oc(i, t, e, n) {
  let s = !0;
  if ((i.layers.test(t.layers) && i.raycast(t, e) === !1 && (s = !1), s === !0 && n === !0)) {
    let r = i.children;
    for (let o = 0, a = r.length; o < a; o++) oc(r[o], t, e, !0);
  }
}
var Bl = new N(),
  Cr = new N(),
  qi = new N(),
  Yi = new N(),
  Za = new N(),
  Df = new N(),
  Uf = new N(),
  ze = class {
    constructor(t = new N(), e = new N()) {
      ((this.start = t), (this.end = e));
    }
    set(t, e) {
      return (this.start.copy(t), this.end.copy(e), this);
    }
    copy(t) {
      return (this.start.copy(t.start), this.end.copy(t.end), this);
    }
    getCenter(t) {
      return t.addVectors(this.start, this.end).multiplyScalar(0.5);
    }
    delta(t) {
      return t.subVectors(this.end, this.start);
    }
    distanceSq() {
      return this.start.distanceToSquared(this.end);
    }
    distance() {
      return this.start.distanceTo(this.end);
    }
    at(t, e) {
      return this.delta(e).multiplyScalar(t).add(this.start);
    }
    closestPointToPointParameter(t, e) {
      (Bl.subVectors(t, this.start), Cr.subVectors(this.end, this.start));
      let n = Cr.dot(Cr),
        r = Cr.dot(Bl) / n;
      return (e && (r = Ut(r, 0, 1)), r);
    }
    closestPointToPoint(t, e, n) {
      let s = this.closestPointToPointParameter(t, e);
      return this.delta(n).multiplyScalar(s).add(this.start);
    }
    distanceSqToLine3(t, e = Df, n = Uf) {
      let s = 10000000000000001e-32,
        r,
        o,
        a = this.start,
        c = t.start,
        l = this.end,
        h = t.end;
      (qi.subVectors(l, a), Yi.subVectors(h, c), Za.subVectors(a, c));
      let u = qi.dot(qi),
        f = Yi.dot(Yi),
        p = Yi.dot(Za);
      if (u <= s && f <= s) return (e.copy(a), n.copy(c), e.sub(n), e.dot(e));
      if (u <= s) ((r = 0), (o = p / f), (o = Ut(o, 0, 1)));
      else {
        let x = qi.dot(Za);
        if (f <= s) ((o = 0), (r = Ut(-x / u, 0, 1)));
        else {
          let g = qi.dot(Yi),
            m = u * f - g * g;
          (m !== 0 ? (r = Ut((g * p - x * f) / m, 0, 1)) : (r = 0),
            (o = (g * r + p) / f),
            o < 0
              ? ((o = 0), (r = Ut(-x / u, 0, 1)))
              : o > 1 && ((o = 1), (r = Ut((g - x) / u, 0, 1))));
        }
      }
      return (
        e.copy(a).add(qi.multiplyScalar(r)),
        n.copy(c).add(Yi.multiplyScalar(o)),
        e.sub(n),
        e.dot(e)
      );
    }
    applyMatrix4(t) {
      return (this.start.applyMatrix4(t), this.end.applyMatrix4(t), this);
    }
    equals(t) {
      return t.start.equals(this.start) && t.end.equals(this.end);
    }
    clone() {
      return new this.constructor().copy(this);
    }
  };
function Ec(i, t, e, n) {
  let s = Nf(n);
  switch (e) {
    case _c:
      return i * t;
    case vc:
      return ((i * t) / s.components) * s.byteLength;
    case xo:
      return ((i * t) / s.components) * s.byteLength;
    case go:
      return ((i * t * 2) / s.components) * s.byteLength;
    case _o:
      return ((i * t * 2) / s.components) * s.byteLength;
    case yc:
      return ((i * t * 3) / s.components) * s.byteLength;
    case cn:
      return ((i * t * 4) / s.components) * s.byteLength;
    case yo:
      return ((i * t * 4) / s.components) * s.byteLength;
    case qs:
    case Ys:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case Zs:
    case Js:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case bo:
    case So:
      return (Math.max(i, 16) * Math.max(t, 8)) / 4;
    case vo:
    case Mo:
      return (Math.max(i, 8) * Math.max(t, 8)) / 2;
    case To:
    case Ao:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 8;
    case wo:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Eo:
      return Math.floor((i + 3) / 4) * Math.floor((t + 3) / 4) * 16;
    case Co:
      return Math.floor((i + 4) / 5) * Math.floor((t + 3) / 4) * 16;
    case Ro:
      return Math.floor((i + 4) / 5) * Math.floor((t + 4) / 5) * 16;
    case Io:
      return Math.floor((i + 5) / 6) * Math.floor((t + 4) / 5) * 16;
    case Po:
      return Math.floor((i + 5) / 6) * Math.floor((t + 5) / 6) * 16;
    case Lo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 4) / 5) * 16;
    case Do:
      return Math.floor((i + 7) / 8) * Math.floor((t + 5) / 6) * 16;
    case Uo:
      return Math.floor((i + 7) / 8) * Math.floor((t + 7) / 8) * 16;
    case No:
      return Math.floor((i + 9) / 10) * Math.floor((t + 4) / 5) * 16;
    case Fo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 5) / 6) * 16;
    case Bo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 7) / 8) * 16;
    case Oo:
      return Math.floor((i + 9) / 10) * Math.floor((t + 9) / 10) * 16;
    case zo:
      return Math.floor((i + 11) / 12) * Math.floor((t + 9) / 10) * 16;
    case Vo:
      return Math.floor((i + 11) / 12) * Math.floor((t + 11) / 12) * 16;
    case ko:
    case Go:
    case Ho:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
    case Wo:
    case Xo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 8;
    case qo:
    case Yo:
      return Math.ceil(i / 4) * Math.ceil(t / 4) * 16;
  }
  throw new Error(`Unable to determine texture byte length for ${e} format.`);
}
function Nf(i) {
  switch (i) {
    case wn:
    case pc:
      return { byteLength: 1, components: 1 };
    case is:
    case mc:
    case Ti:
      return { byteLength: 2, components: 1 };
    case po:
    case mo:
      return { byteLength: 2, components: 4 };
    case ei:
    case fo:
    case En:
      return { byteLength: 4, components: 1 };
    case xc:
    case gc:
      return { byteLength: 4, components: 3 };
  }
  throw new Error(`Unknown texture type ${i}.`);
}
typeof __THREE_DEVTOOLS__ < "u" &&
  __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "181" } }));
typeof window < "u" &&
  (window.__THREE__
    ? Rt("WARNING: Multiple instances of Three.js being imported.")
    : (window.__THREE__ = "181"));
function tu() {
  let i = null,
    t = !1,
    e = null,
    n = null;
  function s(r, o) {
    (e(r, o), (n = i.requestAnimationFrame(s)));
  }
  return {
    start: function () {
      t !== !0 && e !== null && ((n = i.requestAnimationFrame(s)), (t = !0));
    },
    stop: function () {
      (i.cancelAnimationFrame(n), (t = !1));
    },
    setAnimationLoop: function (r) {
      e = r;
    },
    setContext: function (r) {
      i = r;
    },
  };
}
function Ff(i) {
  let t = new WeakMap();
  function e(a, c) {
    let l = a.array,
      h = a.usage,
      u = l.byteLength,
      f = i.createBuffer();
    (i.bindBuffer(c, f), i.bufferData(c, l, h), a.onUploadCallback());
    let p;
    if (l instanceof Float32Array) p = i.FLOAT;
    else if (typeof Float16Array < "u" && l instanceof Float16Array) p = i.HALF_FLOAT;
    else if (l instanceof Uint16Array)
      a.isFloat16BufferAttribute ? (p = i.HALF_FLOAT) : (p = i.UNSIGNED_SHORT);
    else if (l instanceof Int16Array) p = i.SHORT;
    else if (l instanceof Uint32Array) p = i.UNSIGNED_INT;
    else if (l instanceof Int32Array) p = i.INT;
    else if (l instanceof Int8Array) p = i.BYTE;
    else if (l instanceof Uint8Array) p = i.UNSIGNED_BYTE;
    else if (l instanceof Uint8ClampedArray) p = i.UNSIGNED_BYTE;
    else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + l);
    return {
      buffer: f,
      type: p,
      bytesPerElement: l.BYTES_PER_ELEMENT,
      version: a.version,
      size: u,
    };
  }
  function n(a, c, l) {
    let h = c.array,
      u = c.updateRanges;
    if ((i.bindBuffer(l, a), u.length === 0)) i.bufferSubData(l, 0, h);
    else {
      u.sort((p, x) => p.start - x.start);
      let f = 0;
      for (let p = 1; p < u.length; p++) {
        let x = u[f],
          g = u[p];
        g.start <= x.start + x.count + 1
          ? (x.count = Math.max(x.count, g.start + g.count - x.start))
          : (++f, (u[f] = g));
      }
      u.length = f + 1;
      for (let p = 0, x = u.length; p < x; p++) {
        let g = u[p];
        i.bufferSubData(l, g.start * h.BYTES_PER_ELEMENT, h, g.start, g.count);
      }
      c.clearUpdateRanges();
    }
    c.onUploadCallback();
  }
  function s(a) {
    return (a.isInterleavedBufferAttribute && (a = a.data), t.get(a));
  }
  function r(a) {
    a.isInterleavedBufferAttribute && (a = a.data);
    let c = t.get(a);
    c && (i.deleteBuffer(c.buffer), t.delete(a));
  }
  function o(a, c) {
    if ((a.isInterleavedBufferAttribute && (a = a.data), a.isGLBufferAttribute)) {
      let h = t.get(a);
      (!h || h.version < a.version) &&
        t.set(a, {
          buffer: a.buffer,
          type: a.type,
          bytesPerElement: a.elementSize,
          version: a.version,
        });
      return;
    }
    let l = t.get(a);
    if (l === void 0) t.set(a, e(a, c));
    else if (l.version < a.version) {
      if (l.size !== a.array.byteLength)
        throw new Error(
          "THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.",
        );
      (n(l.buffer, a, c), (l.version = a.version));
    }
  }
  return { get: s, remove: r, update: o };
}
var Bf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,
  Of = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,
  zf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,
  Vf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  kf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,
  Gf = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,
  Hf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,
  Wf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,
  Xf = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,
  qf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,
  Yf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,
  Zf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,
  Jf = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,
  $f = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,
  Kf = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,
  Qf = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,
  jf = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,
  td = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,
  ed = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,
  nd = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,
  id = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,
  sd = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,
  rd = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,
  od = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,
  ad = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,
  cd = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,
  ld = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,
  hd = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,
  ud = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,
  fd = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,
  dd = "gl_FragColor = linearToOutputTexel( gl_FragColor );",
  pd = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,
  md = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,
  xd = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,
  gd = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,
  _d = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,
  yd = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,
  vd = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,
  bd = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`,
  Md = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,
  Sd = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,
  Td = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,
  Ad = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,
  wd = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,
  Ed = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,
  Cd = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,
  Rd = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,
  Id = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,
  Pd = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,
  Ld = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,
  Dd = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,
  Ud = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,
  Nd = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,
  Fd = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,
  Bd = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,
  Od = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,
  zd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,
  Vd = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  kd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,
  Gd = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,
  Hd = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,
  Wd = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`,
  Xd = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,
  qd = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,
  Yd = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,
  Zd = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,
  Jd = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,
  $d = `#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,
  Kd = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  Qd = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,
  jd = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,
  tp = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,
  ep = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,
  np = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  ip = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,
  sp = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,
  rp = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,
  op = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,
  ap = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,
  cp = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,
  lp = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,
  hp = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,
  up = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,
  fp = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,
  dp = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,
  pp = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,
  mp = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,
  xp = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,
  gp = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,
  _p = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,
  yp = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,
  vp = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,
  bp = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,
  Mp = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,
  Sp = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,
  Tp = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,
  Ap = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,
  wp = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,
  Ep = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,
  Cp = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,
  Rp = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,
  Ip = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,
  Pp = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,
  Lp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  Dp = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,
  Up = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,
  Np = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,
  Fp = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,
  Bp = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Op = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  zp = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Vp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,
  kp = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Gp = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,
  Hp = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,
  Wp = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,
  Xp = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,
  qp = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,
  Yp = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,
  Zp = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  Jp = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  $p = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,
  Kp = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  Qp = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  jp = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  tm = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,
  em = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  nm = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,
  im = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,
  sm = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  rm = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  om = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,
  am = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  cm = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  lm = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,
  hm = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,
  um = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,
  fm = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,
  dm = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  pm = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,
  mm = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,
  Ft = {
    alphahash_fragment: Bf,
    alphahash_pars_fragment: Of,
    alphamap_fragment: zf,
    alphamap_pars_fragment: Vf,
    alphatest_fragment: kf,
    alphatest_pars_fragment: Gf,
    aomap_fragment: Hf,
    aomap_pars_fragment: Wf,
    batching_pars_vertex: Xf,
    batching_vertex: qf,
    begin_vertex: Yf,
    beginnormal_vertex: Zf,
    bsdfs: Jf,
    iridescence_fragment: $f,
    bumpmap_pars_fragment: Kf,
    clipping_planes_fragment: Qf,
    clipping_planes_pars_fragment: jf,
    clipping_planes_pars_vertex: td,
    clipping_planes_vertex: ed,
    color_fragment: nd,
    color_pars_fragment: id,
    color_pars_vertex: sd,
    color_vertex: rd,
    common: od,
    cube_uv_reflection_fragment: ad,
    defaultnormal_vertex: cd,
    displacementmap_pars_vertex: ld,
    displacementmap_vertex: hd,
    emissivemap_fragment: ud,
    emissivemap_pars_fragment: fd,
    colorspace_fragment: dd,
    colorspace_pars_fragment: pd,
    envmap_fragment: md,
    envmap_common_pars_fragment: xd,
    envmap_pars_fragment: gd,
    envmap_pars_vertex: _d,
    envmap_physical_pars_fragment: Rd,
    envmap_vertex: yd,
    fog_vertex: vd,
    fog_pars_vertex: bd,
    fog_fragment: Md,
    fog_pars_fragment: Sd,
    gradientmap_pars_fragment: Td,
    lightmap_pars_fragment: Ad,
    lights_lambert_fragment: wd,
    lights_lambert_pars_fragment: Ed,
    lights_pars_begin: Cd,
    lights_toon_fragment: Id,
    lights_toon_pars_fragment: Pd,
    lights_phong_fragment: Ld,
    lights_phong_pars_fragment: Dd,
    lights_physical_fragment: Ud,
    lights_physical_pars_fragment: Nd,
    lights_fragment_begin: Fd,
    lights_fragment_maps: Bd,
    lights_fragment_end: Od,
    logdepthbuf_fragment: zd,
    logdepthbuf_pars_fragment: Vd,
    logdepthbuf_pars_vertex: kd,
    logdepthbuf_vertex: Gd,
    map_fragment: Hd,
    map_pars_fragment: Wd,
    map_particle_fragment: Xd,
    map_particle_pars_fragment: qd,
    metalnessmap_fragment: Yd,
    metalnessmap_pars_fragment: Zd,
    morphinstance_vertex: Jd,
    morphcolor_vertex: $d,
    morphnormal_vertex: Kd,
    morphtarget_pars_vertex: Qd,
    morphtarget_vertex: jd,
    normal_fragment_begin: tp,
    normal_fragment_maps: ep,
    normal_pars_fragment: np,
    normal_pars_vertex: ip,
    normal_vertex: sp,
    normalmap_pars_fragment: rp,
    clearcoat_normal_fragment_begin: op,
    clearcoat_normal_fragment_maps: ap,
    clearcoat_pars_fragment: cp,
    iridescence_pars_fragment: lp,
    opaque_fragment: hp,
    packing: up,
    premultiplied_alpha_fragment: fp,
    project_vertex: dp,
    dithering_fragment: pp,
    dithering_pars_fragment: mp,
    roughnessmap_fragment: xp,
    roughnessmap_pars_fragment: gp,
    shadowmap_pars_fragment: _p,
    shadowmap_pars_vertex: yp,
    shadowmap_vertex: vp,
    shadowmask_pars_fragment: bp,
    skinbase_vertex: Mp,
    skinning_pars_vertex: Sp,
    skinning_vertex: Tp,
    skinnormal_vertex: Ap,
    specularmap_fragment: wp,
    specularmap_pars_fragment: Ep,
    tonemapping_fragment: Cp,
    tonemapping_pars_fragment: Rp,
    transmission_fragment: Ip,
    transmission_pars_fragment: Pp,
    uv_pars_fragment: Lp,
    uv_pars_vertex: Dp,
    uv_vertex: Up,
    worldpos_vertex: Np,
    background_vert: Fp,
    background_frag: Bp,
    backgroundCube_vert: Op,
    backgroundCube_frag: zp,
    cube_vert: Vp,
    cube_frag: kp,
    depth_vert: Gp,
    depth_frag: Hp,
    distanceRGBA_vert: Wp,
    distanceRGBA_frag: Xp,
    equirect_vert: qp,
    equirect_frag: Yp,
    linedashed_vert: Zp,
    linedashed_frag: Jp,
    meshbasic_vert: $p,
    meshbasic_frag: Kp,
    meshlambert_vert: Qp,
    meshlambert_frag: jp,
    meshmatcap_vert: tm,
    meshmatcap_frag: em,
    meshnormal_vert: nm,
    meshnormal_frag: im,
    meshphong_vert: sm,
    meshphong_frag: rm,
    meshphysical_vert: om,
    meshphysical_frag: am,
    meshtoon_vert: cm,
    meshtoon_frag: lm,
    points_vert: hm,
    points_frag: um,
    shadow_vert: fm,
    shadow_frag: dm,
    sprite_vert: pm,
    sprite_frag: mm,
  },
  ot = {
    common: {
      diffuse: { value: new Kt(16777215) },
      opacity: { value: 1 },
      map: { value: null },
      mapTransform: { value: new Dt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Dt() },
      alphaTest: { value: 0 },
    },
    specularmap: { specularMap: { value: null }, specularMapTransform: { value: new Dt() } },
    envmap: {
      envMap: { value: null },
      envMapRotation: { value: new Dt() },
      flipEnvMap: { value: -1 },
      reflectivity: { value: 1 },
      ior: { value: 1.5 },
      refractionRatio: { value: 0.98 },
      dfgLUT: { value: null },
    },
    aomap: {
      aoMap: { value: null },
      aoMapIntensity: { value: 1 },
      aoMapTransform: { value: new Dt() },
    },
    lightmap: {
      lightMap: { value: null },
      lightMapIntensity: { value: 1 },
      lightMapTransform: { value: new Dt() },
    },
    bumpmap: {
      bumpMap: { value: null },
      bumpMapTransform: { value: new Dt() },
      bumpScale: { value: 1 },
    },
    normalmap: {
      normalMap: { value: null },
      normalMapTransform: { value: new Dt() },
      normalScale: { value: new Nt(1, 1) },
    },
    displacementmap: {
      displacementMap: { value: null },
      displacementMapTransform: { value: new Dt() },
      displacementScale: { value: 1 },
      displacementBias: { value: 0 },
    },
    emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new Dt() } },
    metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new Dt() } },
    roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new Dt() } },
    gradientmap: { gradientMap: { value: null } },
    fog: {
      fogDensity: { value: 25e-5 },
      fogNear: { value: 1 },
      fogFar: { value: 2e3 },
      fogColor: { value: new Kt(16777215) },
    },
    lights: {
      ambientLightColor: { value: [] },
      lightProbe: { value: [] },
      directionalLights: { value: [], properties: { direction: {}, color: {} } },
      directionalLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      directionalShadowMap: { value: [] },
      directionalShadowMatrix: { value: [] },
      spotLights: {
        value: [],
        properties: {
          color: {},
          position: {},
          direction: {},
          distance: {},
          coneCos: {},
          penumbraCos: {},
          decay: {},
        },
      },
      spotLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
        },
      },
      spotLightMap: { value: [] },
      spotShadowMap: { value: [] },
      spotLightMatrix: { value: [] },
      pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } },
      pointLightShadows: {
        value: [],
        properties: {
          shadowIntensity: 1,
          shadowBias: {},
          shadowNormalBias: {},
          shadowRadius: {},
          shadowMapSize: {},
          shadowCameraNear: {},
          shadowCameraFar: {},
        },
      },
      pointShadowMap: { value: [] },
      pointShadowMatrix: { value: [] },
      hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } },
      rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } },
      ltc_1: { value: null },
      ltc_2: { value: null },
    },
    points: {
      diffuse: { value: new Kt(16777215) },
      opacity: { value: 1 },
      size: { value: 1 },
      scale: { value: 1 },
      map: { value: null },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Dt() },
      alphaTest: { value: 0 },
      uvTransform: { value: new Dt() },
    },
    sprite: {
      diffuse: { value: new Kt(16777215) },
      opacity: { value: 1 },
      center: { value: new Nt(0.5, 0.5) },
      rotation: { value: 0 },
      map: { value: null },
      mapTransform: { value: new Dt() },
      alphaMap: { value: null },
      alphaMapTransform: { value: new Dt() },
      alphaTest: { value: 0 },
    },
  },
  Cn = {
    basic: {
      uniforms: Ue([ot.common, ot.specularmap, ot.envmap, ot.aomap, ot.lightmap, ot.fog]),
      vertexShader: Ft.meshbasic_vert,
      fragmentShader: Ft.meshbasic_frag,
    },
    lambert: {
      uniforms: Ue([
        ot.common,
        ot.specularmap,
        ot.envmap,
        ot.aomap,
        ot.lightmap,
        ot.emissivemap,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        ot.fog,
        ot.lights,
        { emissive: { value: new Kt(0) } },
      ]),
      vertexShader: Ft.meshlambert_vert,
      fragmentShader: Ft.meshlambert_frag,
    },
    phong: {
      uniforms: Ue([
        ot.common,
        ot.specularmap,
        ot.envmap,
        ot.aomap,
        ot.lightmap,
        ot.emissivemap,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        ot.fog,
        ot.lights,
        {
          emissive: { value: new Kt(0) },
          specular: { value: new Kt(1118481) },
          shininess: { value: 30 },
        },
      ]),
      vertexShader: Ft.meshphong_vert,
      fragmentShader: Ft.meshphong_frag,
    },
    standard: {
      uniforms: Ue([
        ot.common,
        ot.envmap,
        ot.aomap,
        ot.lightmap,
        ot.emissivemap,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        ot.roughnessmap,
        ot.metalnessmap,
        ot.fog,
        ot.lights,
        {
          emissive: { value: new Kt(0) },
          roughness: { value: 1 },
          metalness: { value: 0 },
          envMapIntensity: { value: 1 },
        },
      ]),
      vertexShader: Ft.meshphysical_vert,
      fragmentShader: Ft.meshphysical_frag,
    },
    toon: {
      uniforms: Ue([
        ot.common,
        ot.aomap,
        ot.lightmap,
        ot.emissivemap,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        ot.gradientmap,
        ot.fog,
        ot.lights,
        { emissive: { value: new Kt(0) } },
      ]),
      vertexShader: Ft.meshtoon_vert,
      fragmentShader: Ft.meshtoon_frag,
    },
    matcap: {
      uniforms: Ue([
        ot.common,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        ot.fog,
        { matcap: { value: null } },
      ]),
      vertexShader: Ft.meshmatcap_vert,
      fragmentShader: Ft.meshmatcap_frag,
    },
    points: {
      uniforms: Ue([ot.points, ot.fog]),
      vertexShader: Ft.points_vert,
      fragmentShader: Ft.points_frag,
    },
    dashed: {
      uniforms: Ue([
        ot.common,
        ot.fog,
        { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } },
      ]),
      vertexShader: Ft.linedashed_vert,
      fragmentShader: Ft.linedashed_frag,
    },
    depth: {
      uniforms: Ue([ot.common, ot.displacementmap]),
      vertexShader: Ft.depth_vert,
      fragmentShader: Ft.depth_frag,
    },
    normal: {
      uniforms: Ue([
        ot.common,
        ot.bumpmap,
        ot.normalmap,
        ot.displacementmap,
        { opacity: { value: 1 } },
      ]),
      vertexShader: Ft.meshnormal_vert,
      fragmentShader: Ft.meshnormal_frag,
    },
    sprite: {
      uniforms: Ue([ot.sprite, ot.fog]),
      vertexShader: Ft.sprite_vert,
      fragmentShader: Ft.sprite_frag,
    },
    background: {
      uniforms: {
        uvTransform: { value: new Dt() },
        t2D: { value: null },
        backgroundIntensity: { value: 1 },
      },
      vertexShader: Ft.background_vert,
      fragmentShader: Ft.background_frag,
    },
    backgroundCube: {
      uniforms: {
        envMap: { value: null },
        flipEnvMap: { value: -1 },
        backgroundBlurriness: { value: 0 },
        backgroundIntensity: { value: 1 },
        backgroundRotation: { value: new Dt() },
      },
      vertexShader: Ft.backgroundCube_vert,
      fragmentShader: Ft.backgroundCube_frag,
    },
    cube: {
      uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } },
      vertexShader: Ft.cube_vert,
      fragmentShader: Ft.cube_frag,
    },
    equirect: {
      uniforms: { tEquirect: { value: null } },
      vertexShader: Ft.equirect_vert,
      fragmentShader: Ft.equirect_frag,
    },
    distanceRGBA: {
      uniforms: Ue([
        ot.common,
        ot.displacementmap,
        {
          referencePosition: { value: new N() },
          nearDistance: { value: 1 },
          farDistance: { value: 1e3 },
        },
      ]),
      vertexShader: Ft.distanceRGBA_vert,
      fragmentShader: Ft.distanceRGBA_frag,
    },
    shadow: {
      uniforms: Ue([ot.lights, ot.fog, { color: { value: new Kt(0) }, opacity: { value: 1 } }]),
      vertexShader: Ft.shadow_vert,
      fragmentShader: Ft.shadow_frag,
    },
  };
Cn.physical = {
  uniforms: Ue([
    Cn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: new Dt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: new Dt() },
      clearcoatNormalScale: { value: new Nt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: new Dt() },
      dispersion: { value: 0 },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: new Dt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: new Dt() },
      sheen: { value: 0 },
      sheenColor: { value: new Kt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: new Dt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: new Dt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: new Dt() },
      transmissionSamplerSize: { value: new Nt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: new Dt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: new Kt(0) },
      specularColor: { value: new Kt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: new Dt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: new Dt() },
      anisotropyVector: { value: new Nt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: new Dt() },
    },
  ]),
  vertexShader: Ft.meshphysical_vert,
  fragmentShader: Ft.meshphysical_frag,
};
var Zo = { r: 0, b: 0, g: 0 },
  wi = new Sn(),
  xm = new Xt();
function gm(i, t, e, n, s, r, o) {
  let a = new Kt(0),
    c = r === !0 ? 0 : 1,
    l,
    h,
    u = null,
    f = 0,
    p = null;
  function x(v) {
    let b = v.isScene === !0 ? v.background : null;
    return (b && b.isTexture && (b = (v.backgroundBlurriness > 0 ? e : t).get(b)), b);
  }
  function g(v) {
    let b = !1,
      T = x(v);
    T === null ? d(a, c) : T && T.isColor && (d(T, 1), (b = !0));
    let A = i.xr.getEnvironmentBlendMode();
    (A === "additive"
      ? n.buffers.color.setClear(0, 0, 0, 1, o)
      : A === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, o),
      (i.autoClear || b) &&
        (n.buffers.depth.setTest(!0),
        n.buffers.depth.setMask(!0),
        n.buffers.color.setMask(!0),
        i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil)));
  }
  function m(v, b) {
    let T = x(b);
    T && (T.isCubeTexture || T.mapping === Ws)
      ? (h === void 0 &&
          ((h = new mn(
            new es(1, 1, 1),
            new Qe({
              name: "BackgroundCubeMaterial",
              uniforms: Ai(Cn.backgroundCube.uniforms),
              vertexShader: Cn.backgroundCube.vertexShader,
              fragmentShader: Cn.backgroundCube.fragmentShader,
              side: Re,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          h.geometry.deleteAttribute("normal"),
          h.geometry.deleteAttribute("uv"),
          (h.onBeforeRender = function (A, E, P) {
            this.matrixWorld.copyPosition(P.matrixWorld);
          }),
          Object.defineProperty(h.material, "envMap", {
            get: function () {
              return this.uniforms.envMap.value;
            },
          }),
          s.update(h)),
        wi.copy(b.backgroundRotation),
        (wi.x *= -1),
        (wi.y *= -1),
        (wi.z *= -1),
        T.isCubeTexture && T.isRenderTargetTexture === !1 && ((wi.y *= -1), (wi.z *= -1)),
        (h.material.uniforms.envMap.value = T),
        (h.material.uniforms.flipEnvMap.value =
          T.isCubeTexture && T.isRenderTargetTexture === !1 ? -1 : 1),
        (h.material.uniforms.backgroundBlurriness.value = b.backgroundBlurriness),
        (h.material.uniforms.backgroundIntensity.value = b.backgroundIntensity),
        h.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(wi)),
        (h.material.toneMapped = Zt.getTransfer(T.colorSpace) !== ee),
        (u !== T || f !== T.version || p !== i.toneMapping) &&
          ((h.material.needsUpdate = !0), (u = T), (f = T.version), (p = i.toneMapping)),
        h.layers.enableAll(),
        v.unshift(h, h.geometry, h.material, 0, 0, null))
      : T &&
        T.isTexture &&
        (l === void 0 &&
          ((l = new mn(
            new Gs(2, 2),
            new Qe({
              name: "BackgroundMaterial",
              uniforms: Ai(Cn.background.uniforms),
              vertexShader: Cn.background.vertexShader,
              fragmentShader: Cn.background.fragmentShader,
              side: rn,
              depthTest: !1,
              depthWrite: !1,
              fog: !1,
              allowOverride: !1,
            }),
          )),
          l.geometry.deleteAttribute("normal"),
          Object.defineProperty(l.material, "map", {
            get: function () {
              return this.uniforms.t2D.value;
            },
          }),
          s.update(l)),
        (l.material.uniforms.t2D.value = T),
        (l.material.uniforms.backgroundIntensity.value = b.backgroundIntensity),
        (l.material.toneMapped = Zt.getTransfer(T.colorSpace) !== ee),
        T.matrixAutoUpdate === !0 && T.updateMatrix(),
        l.material.uniforms.uvTransform.value.copy(T.matrix),
        (u !== T || f !== T.version || p !== i.toneMapping) &&
          ((l.material.needsUpdate = !0), (u = T), (f = T.version), (p = i.toneMapping)),
        l.layers.enableAll(),
        v.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function d(v, b) {
    (v.getRGB(Zo, Tc(i)), n.buffers.color.setClear(Zo.r, Zo.g, Zo.b, b, o));
  }
  function _() {
    (h !== void 0 && (h.geometry.dispose(), h.material.dispose(), (h = void 0)),
      l !== void 0 && (l.geometry.dispose(), l.material.dispose(), (l = void 0)));
  }
  return {
    getClearColor: function () {
      return a;
    },
    setClearColor: function (v, b = 1) {
      (a.set(v), (c = b), d(a, c));
    },
    getClearAlpha: function () {
      return c;
    },
    setClearAlpha: function (v) {
      ((c = v), d(a, c));
    },
    render: g,
    addToRenderList: m,
    dispose: _,
  };
}
function _m(i, t) {
  let e = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    n = {},
    s = f(null),
    r = s,
    o = !1;
  function a(y, C, I, U, F) {
    let V = !1,
      H = u(U, I, C);
    (r !== H && ((r = H), l(r.object)),
      (V = p(y, U, I, F)),
      V && x(y, U, I, F),
      F !== null && t.update(F, i.ELEMENT_ARRAY_BUFFER),
      (V || o) &&
        ((o = !1),
        b(y, C, I, U),
        F !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, t.get(F).buffer)));
  }
  function c() {
    return i.createVertexArray();
  }
  function l(y) {
    return i.bindVertexArray(y);
  }
  function h(y) {
    return i.deleteVertexArray(y);
  }
  function u(y, C, I) {
    let U = I.wireframe === !0,
      F = n[y.id];
    F === void 0 && ((F = {}), (n[y.id] = F));
    let V = F[C.id];
    V === void 0 && ((V = {}), (F[C.id] = V));
    let H = V[U];
    return (H === void 0 && ((H = f(c())), (V[U] = H)), H);
  }
  function f(y) {
    let C = [],
      I = [],
      U = [];
    for (let F = 0; F < e; F++) ((C[F] = 0), (I[F] = 0), (U[F] = 0));
    return {
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: C,
      enabledAttributes: I,
      attributeDivisors: U,
      object: y,
      attributes: {},
      index: null,
    };
  }
  function p(y, C, I, U) {
    let F = r.attributes,
      V = C.attributes,
      H = 0,
      j = I.getAttributes();
    for (let X in j)
      if (j[X].location >= 0) {
        let nt = F[X],
          gt = V[X];
        if (
          (gt === void 0 &&
            (X === "instanceMatrix" && y.instanceMatrix && (gt = y.instanceMatrix),
            X === "instanceColor" && y.instanceColor && (gt = y.instanceColor)),
          nt === void 0 || nt.attribute !== gt || (gt && nt.data !== gt.data))
        )
          return !0;
        H++;
      }
    return r.attributesNum !== H || r.index !== U;
  }
  function x(y, C, I, U) {
    let F = {},
      V = C.attributes,
      H = 0,
      j = I.getAttributes();
    for (let X in j)
      if (j[X].location >= 0) {
        let nt = V[X];
        nt === void 0 &&
          (X === "instanceMatrix" && y.instanceMatrix && (nt = y.instanceMatrix),
          X === "instanceColor" && y.instanceColor && (nt = y.instanceColor));
        let gt = {};
        ((gt.attribute = nt), nt && nt.data && (gt.data = nt.data), (F[X] = gt), H++);
      }
    ((r.attributes = F), (r.attributesNum = H), (r.index = U));
  }
  function g() {
    let y = r.newAttributes;
    for (let C = 0, I = y.length; C < I; C++) y[C] = 0;
  }
  function m(y) {
    d(y, 0);
  }
  function d(y, C) {
    let I = r.newAttributes,
      U = r.enabledAttributes,
      F = r.attributeDivisors;
    ((I[y] = 1),
      U[y] === 0 && (i.enableVertexAttribArray(y), (U[y] = 1)),
      F[y] !== C && (i.vertexAttribDivisor(y, C), (F[y] = C)));
  }
  function _() {
    let y = r.newAttributes,
      C = r.enabledAttributes;
    for (let I = 0, U = C.length; I < U; I++)
      C[I] !== y[I] && (i.disableVertexAttribArray(I), (C[I] = 0));
  }
  function v(y, C, I, U, F, V, H) {
    H === !0 ? i.vertexAttribIPointer(y, C, I, F, V) : i.vertexAttribPointer(y, C, I, U, F, V);
  }
  function b(y, C, I, U) {
    g();
    let F = U.attributes,
      V = I.getAttributes(),
      H = C.defaultAttributeValues;
    for (let j in V) {
      let X = V[j];
      if (X.location >= 0) {
        let tt = F[j];
        if (
          (tt === void 0 &&
            (j === "instanceMatrix" && y.instanceMatrix && (tt = y.instanceMatrix),
            j === "instanceColor" && y.instanceColor && (tt = y.instanceColor)),
          tt !== void 0)
        ) {
          let nt = tt.normalized,
            gt = tt.itemSize,
            Bt = t.get(tt);
          if (Bt === void 0) continue;
          let $t = Bt.buffer,
            oe = Bt.type,
            Yt = Bt.bytesPerElement,
            q = oe === i.INT || oe === i.UNSIGNED_INT || tt.gpuType === fo;
          if (tt.isInterleavedBufferAttribute) {
            let J = tt.data,
              ut = J.stride,
              It = tt.offset;
            if (J.isInstancedInterleavedBuffer) {
              for (let _t = 0; _t < X.locationSize; _t++) d(X.location + _t, J.meshPerAttribute);
              y.isInstancedMesh !== !0 &&
                U._maxInstanceCount === void 0 &&
                (U._maxInstanceCount = J.meshPerAttribute * J.count);
            } else for (let _t = 0; _t < X.locationSize; _t++) m(X.location + _t);
            i.bindBuffer(i.ARRAY_BUFFER, $t);
            for (let _t = 0; _t < X.locationSize; _t++)
              v(
                X.location + _t,
                gt / X.locationSize,
                oe,
                nt,
                ut * Yt,
                (It + (gt / X.locationSize) * _t) * Yt,
                q,
              );
          } else {
            if (tt.isInstancedBufferAttribute) {
              for (let J = 0; J < X.locationSize; J++) d(X.location + J, tt.meshPerAttribute);
              y.isInstancedMesh !== !0 &&
                U._maxInstanceCount === void 0 &&
                (U._maxInstanceCount = tt.meshPerAttribute * tt.count);
            } else for (let J = 0; J < X.locationSize; J++) m(X.location + J);
            i.bindBuffer(i.ARRAY_BUFFER, $t);
            for (let J = 0; J < X.locationSize; J++)
              v(
                X.location + J,
                gt / X.locationSize,
                oe,
                nt,
                gt * Yt,
                (gt / X.locationSize) * J * Yt,
                q,
              );
          }
        } else if (H !== void 0) {
          let nt = H[j];
          if (nt !== void 0)
            switch (nt.length) {
              case 2:
                i.vertexAttrib2fv(X.location, nt);
                break;
              case 3:
                i.vertexAttrib3fv(X.location, nt);
                break;
              case 4:
                i.vertexAttrib4fv(X.location, nt);
                break;
              default:
                i.vertexAttrib1fv(X.location, nt);
            }
        }
      }
    }
    _();
  }
  function T() {
    P();
    for (let y in n) {
      let C = n[y];
      for (let I in C) {
        let U = C[I];
        for (let F in U) (h(U[F].object), delete U[F]);
        delete C[I];
      }
      delete n[y];
    }
  }
  function A(y) {
    if (n[y.id] === void 0) return;
    let C = n[y.id];
    for (let I in C) {
      let U = C[I];
      for (let F in U) (h(U[F].object), delete U[F]);
      delete C[I];
    }
    delete n[y.id];
  }
  function E(y) {
    for (let C in n) {
      let I = n[C];
      if (I[y.id] === void 0) continue;
      let U = I[y.id];
      for (let F in U) (h(U[F].object), delete U[F]);
      delete I[y.id];
    }
  }
  function P() {
    (M(), (o = !0), r !== s && ((r = s), l(r.object)));
  }
  function M() {
    ((s.geometry = null), (s.program = null), (s.wireframe = !1));
  }
  return {
    setup: a,
    reset: P,
    resetDefaultState: M,
    dispose: T,
    releaseStatesOfGeometry: A,
    releaseStatesOfProgram: E,
    initAttributes: g,
    enableAttribute: m,
    disableUnusedAttributes: _,
  };
}
function ym(i, t, e) {
  let n;
  function s(l) {
    n = l;
  }
  function r(l, h) {
    (i.drawArrays(n, l, h), e.update(h, n, 1));
  }
  function o(l, h, u) {
    u !== 0 && (i.drawArraysInstanced(n, l, h, u), e.update(h, n, u));
  }
  function a(l, h, u) {
    if (u === 0) return;
    t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, h, 0, u);
    let p = 0;
    for (let x = 0; x < u; x++) p += h[x];
    e.update(p, n, 1);
  }
  function c(l, h, u, f) {
    if (u === 0) return;
    let p = t.get("WEBGL_multi_draw");
    if (p === null) for (let x = 0; x < l.length; x++) o(l[x], h[x], f[x]);
    else {
      p.multiDrawArraysInstancedWEBGL(n, l, 0, h, 0, f, 0, u);
      let x = 0;
      for (let g = 0; g < u; g++) x += h[g] * f[g];
      e.update(x, n, 1);
    }
  }
  ((this.setMode = s),
    (this.render = r),
    (this.renderInstances = o),
    (this.renderMultiDraw = a),
    (this.renderMultiDrawInstances = c));
}
function vm(i, t, e, n) {
  let s;
  function r() {
    if (s !== void 0) return s;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      let E = t.get("EXT_texture_filter_anisotropic");
      s = i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else s = 0;
    return s;
  }
  function o(E) {
    return !(E !== cn && n.convert(E) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
  }
  function a(E) {
    let P = E === Ti && (t.has("EXT_color_buffer_half_float") || t.has("EXT_color_buffer_float"));
    return !(
      E !== wn &&
      n.convert(E) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE) &&
      E !== En &&
      !P
    );
  }
  function c(E) {
    if (E === "highp") {
      if (
        i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 &&
        i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0
      )
        return "highp";
      E = "mediump";
    }
    return E === "mediump" &&
      i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 &&
      i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0
      ? "mediump"
      : "lowp";
  }
  let l = e.precision !== void 0 ? e.precision : "highp",
    h = c(l);
  h !== l && (Rt("WebGLRenderer:", l, "not supported, using", h, "instead."), (l = h));
  let u = e.logarithmicDepthBuffer === !0,
    f = e.reversedDepthBuffer === !0 && t.has("EXT_clip_control"),
    p = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),
    x = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
    g = i.getParameter(i.MAX_TEXTURE_SIZE),
    m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),
    d = i.getParameter(i.MAX_VERTEX_ATTRIBS),
    _ = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),
    v = i.getParameter(i.MAX_VARYING_VECTORS),
    b = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),
    T = x > 0,
    A = i.getParameter(i.MAX_SAMPLES);
  return {
    isWebGL2: !0,
    getMaxAnisotropy: r,
    getMaxPrecision: c,
    textureFormatReadable: o,
    textureTypeReadable: a,
    precision: l,
    logarithmicDepthBuffer: u,
    reversedDepthBuffer: f,
    maxTextures: p,
    maxVertexTextures: x,
    maxTextureSize: g,
    maxCubemapSize: m,
    maxAttributes: d,
    maxVertexUniforms: _,
    maxVaryings: v,
    maxFragmentUniforms: b,
    vertexTextures: T,
    maxSamples: A,
  };
}
function bm(i) {
  let t = this,
    e = null,
    n = 0,
    s = !1,
    r = !1,
    o = new We(),
    a = new Dt(),
    c = { value: null, needsUpdate: !1 };
  ((this.uniform = c),
    (this.numPlanes = 0),
    (this.numIntersection = 0),
    (this.init = function (u, f) {
      let p = u.length !== 0 || f || n !== 0 || s;
      return ((s = f), (n = u.length), p);
    }),
    (this.beginShadows = function () {
      ((r = !0), h(null));
    }),
    (this.endShadows = function () {
      r = !1;
    }),
    (this.setGlobalState = function (u, f) {
      e = h(u, f, 0);
    }),
    (this.setState = function (u, f, p) {
      let x = u.clippingPlanes,
        g = u.clipIntersection,
        m = u.clipShadows,
        d = i.get(u);
      if (!s || x === null || x.length === 0 || (r && !m)) r ? h(null) : l();
      else {
        let _ = r ? 0 : n,
          v = _ * 4,
          b = d.clippingState || null;
        ((c.value = b), (b = h(x, f, v, p)));
        for (let T = 0; T !== v; ++T) b[T] = e[T];
        ((d.clippingState = b),
          (this.numIntersection = g ? this.numPlanes : 0),
          (this.numPlanes += _));
      }
    }));
  function l() {
    (c.value !== e && ((c.value = e), (c.needsUpdate = n > 0)),
      (t.numPlanes = n),
      (t.numIntersection = 0));
  }
  function h(u, f, p, x) {
    let g = u !== null ? u.length : 0,
      m = null;
    if (g !== 0) {
      if (((m = c.value), x !== !0 || m === null)) {
        let d = p + g * 4,
          _ = f.matrixWorldInverse;
        (a.getNormalMatrix(_), (m === null || m.length < d) && (m = new Float32Array(d)));
        for (let v = 0, b = p; v !== g; ++v, b += 4)
          (o.copy(u[v]).applyMatrix4(_, a), o.normal.toArray(m, b), (m[b + 3] = o.constant));
      }
      ((c.value = m), (c.needsUpdate = !0));
    }
    return ((t.numPlanes = g), (t.numIntersection = 0), m);
  }
}
function Mm(i) {
  let t = new WeakMap();
  function e(o, a) {
    return (a === lo ? (o.mapping = Mi) : a === ho && (o.mapping = Si), o);
  }
  function n(o) {
    if (o && o.isTexture) {
      let a = o.mapping;
      if (a === lo || a === ho)
        if (t.has(o)) {
          let c = t.get(o).texture;
          return e(c, o.mapping);
        } else {
          let c = o.image;
          if (c && c.height > 0) {
            let l = new kr(c.height);
            return (
              l.fromEquirectangularTexture(i, o),
              t.set(o, l),
              o.addEventListener("dispose", s),
              e(l.texture, o.mapping)
            );
          } else return null;
        }
    }
    return o;
  }
  function s(o) {
    let a = o.target;
    a.removeEventListener("dispose", s);
    let c = t.get(a);
    c !== void 0 && (t.delete(a), c.dispose());
  }
  function r() {
    t = new WeakMap();
  }
  return { get: n, dispose: r };
}
var ni = 4,
  Ph = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582],
  Ci = 20,
  Sm = 256,
  $s = new to(),
  Lh = new Kt(),
  Cc = null,
  Rc = 0,
  Ic = 0,
  Pc = !1,
  Tm = new N(),
  $o = class {
    constructor(t) {
      ((this._renderer = t),
        (this._pingPongRenderTarget = null),
        (this._lodMax = 0),
        (this._cubeSize = 0),
        (this._sizeLods = []),
        (this._sigmas = []),
        (this._lodMeshes = []),
        (this._backgroundBox = null),
        (this._cubemapMaterial = null),
        (this._equirectMaterial = null),
        (this._blurMaterial = null),
        (this._ggxMaterial = null));
    }
    fromScene(t, e = 0, n = 0.1, s = 100, r = {}) {
      let { size: o = 256, position: a = Tm } = r;
      ((Cc = this._renderer.getRenderTarget()),
        (Rc = this._renderer.getActiveCubeFace()),
        (Ic = this._renderer.getActiveMipmapLevel()),
        (Pc = this._renderer.xr.enabled),
        (this._renderer.xr.enabled = !1),
        this._setSize(o));
      let c = this._allocateTargets();
      return (
        (c.depthBuffer = !0),
        this._sceneToCubeUV(t, n, s, c, a),
        e > 0 && this._blur(c, 0, 0, e),
        this._applyPMREM(c),
        this._cleanup(c),
        c
      );
    }
    fromEquirectangular(t, e = null) {
      return this._fromTexture(t, e);
    }
    fromCubemap(t, e = null) {
      return this._fromTexture(t, e);
    }
    compileCubemapShader() {
      this._cubemapMaterial === null &&
        ((this._cubemapMaterial = Nh()), this._compileMaterial(this._cubemapMaterial));
    }
    compileEquirectangularShader() {
      this._equirectMaterial === null &&
        ((this._equirectMaterial = Uh()), this._compileMaterial(this._equirectMaterial));
    }
    dispose() {
      (this._dispose(),
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(),
        this._equirectMaterial !== null && this._equirectMaterial.dispose(),
        this._backgroundBox !== null &&
          (this._backgroundBox.geometry.dispose(), this._backgroundBox.material.dispose()));
    }
    _setSize(t) {
      ((this._lodMax = Math.floor(Math.log2(t))), (this._cubeSize = Math.pow(2, this._lodMax)));
    }
    _dispose() {
      (this._blurMaterial !== null && this._blurMaterial.dispose(),
        this._ggxMaterial !== null && this._ggxMaterial.dispose(),
        this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose());
      for (let t = 0; t < this._lodMeshes.length; t++) this._lodMeshes[t].geometry.dispose();
    }
    _cleanup(t) {
      (this._renderer.setRenderTarget(Cc, Rc, Ic),
        (this._renderer.xr.enabled = Pc),
        (t.scissorTest = !1),
        os(t, 0, 0, t.width, t.height));
    }
    _fromTexture(t, e) {
      (t.mapping === Mi || t.mapping === Si
        ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width)
        : this._setSize(t.image.width / 4),
        (Cc = this._renderer.getRenderTarget()),
        (Rc = this._renderer.getActiveCubeFace()),
        (Ic = this._renderer.getActiveMipmapLevel()),
        (Pc = this._renderer.xr.enabled),
        (this._renderer.xr.enabled = !1));
      let n = e || this._allocateTargets();
      return (this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n);
    }
    _allocateTargets() {
      let t = 3 * Math.max(this._cubeSize, 112),
        e = 4 * this._cubeSize,
        n = {
          magFilter: Ke,
          minFilter: Ke,
          generateMipmaps: !1,
          type: Ti,
          format: cn,
          colorSpace: _i,
          depthBuffer: !1,
        },
        s = Dh(t, e, n);
      if (
        this._pingPongRenderTarget === null ||
        this._pingPongRenderTarget.width !== t ||
        this._pingPongRenderTarget.height !== e
      ) {
        (this._pingPongRenderTarget !== null && this._dispose(),
          (this._pingPongRenderTarget = Dh(t, e, n)));
        let { _lodMax: r } = this;
        (({ lodMeshes: this._lodMeshes, sizeLods: this._sizeLods, sigmas: this._sigmas } = Am(r)),
          (this._blurMaterial = Em(r, t, e)),
          (this._ggxMaterial = wm(r, t, e)));
      }
      return s;
    }
    _compileMaterial(t) {
      let e = new mn(new zn(), t);
      this._renderer.compile(e, $s);
    }
    _sceneToCubeUV(t, e, n, s, r) {
      let c = new He(90, 1, e, n),
        l = [1, -1, 1, 1, 1, 1],
        h = [1, 1, 1, -1, -1, -1],
        u = this._renderer,
        f = u.autoClear,
        p = u.toneMapping;
      (u.getClearColor(Lh),
        (u.toneMapping = Vn),
        (u.autoClear = !1),
        u.state.buffers.depth.getReversed() &&
          (u.setRenderTarget(s), u.clearDepth(), u.setRenderTarget(null)),
        this._backgroundBox === null &&
          (this._backgroundBox = new mn(
            new es(),
            new Us({ name: "PMREM.Background", side: Re, depthWrite: !1, depthTest: !1 }),
          )));
      let g = this._backgroundBox,
        m = g.material,
        d = !1,
        _ = t.background;
      _
        ? _.isColor && (m.color.copy(_), (t.background = null), (d = !0))
        : (m.color.copy(Lh), (d = !0));
      for (let v = 0; v < 6; v++) {
        let b = v % 3;
        b === 0
          ? (c.up.set(0, l[v], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x + h[v], r.y, r.z))
          : b === 1
            ? (c.up.set(0, 0, l[v]), c.position.set(r.x, r.y, r.z), c.lookAt(r.x, r.y + h[v], r.z))
            : (c.up.set(0, l[v], 0), c.position.set(r.x, r.y, r.z), c.lookAt(r.x, r.y, r.z + h[v]));
        let T = this._cubeSize;
        (os(s, b * T, v > 2 ? T : 0, T, T),
          u.setRenderTarget(s),
          d && u.render(g, c),
          u.render(t, c));
      }
      ((u.toneMapping = p), (u.autoClear = f), (t.background = _));
    }
    _textureToCubeUV(t, e) {
      let n = this._renderer,
        s = t.mapping === Mi || t.mapping === Si;
      s
        ? (this._cubemapMaterial === null && (this._cubemapMaterial = Nh()),
          (this._cubemapMaterial.uniforms.flipEnvMap.value =
            t.isRenderTargetTexture === !1 ? -1 : 1))
        : this._equirectMaterial === null && (this._equirectMaterial = Uh());
      let r = s ? this._cubemapMaterial : this._equirectMaterial,
        o = this._lodMeshes[0];
      o.material = r;
      let a = r.uniforms;
      a.envMap.value = t;
      let c = this._cubeSize;
      (os(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(o, $s));
    }
    _applyPMREM(t) {
      let e = this._renderer,
        n = e.autoClear;
      e.autoClear = !1;
      let s = this._lodMeshes.length;
      for (let r = 1; r < s; r++) this._applyGGXFilter(t, r - 1, r);
      e.autoClear = n;
    }
    _applyGGXFilter(t, e, n) {
      let s = this._renderer,
        r = this._pingPongRenderTarget,
        o = this._ggxMaterial,
        a = this._lodMeshes[n];
      a.material = o;
      let c = o.uniforms,
        l = n / (this._lodMeshes.length - 1),
        h = e / (this._lodMeshes.length - 1),
        u = Math.sqrt(l * l - h * h),
        f = 0.05 + l * 0.95,
        p = u * f,
        { _lodMax: x } = this,
        g = this._sizeLods[n],
        m = 3 * g * (n > x - ni ? n - x + ni : 0),
        d = 4 * (this._cubeSize - g);
      ((c.envMap.value = t.texture),
        (c.roughness.value = p),
        (c.mipInt.value = x - e),
        os(r, m, d, 3 * g, 2 * g),
        s.setRenderTarget(r),
        s.render(a, $s),
        (c.envMap.value = r.texture),
        (c.roughness.value = 0),
        (c.mipInt.value = x - n),
        os(t, m, d, 3 * g, 2 * g),
        s.setRenderTarget(t),
        s.render(a, $s));
    }
    _blur(t, e, n, s, r) {
      let o = this._pingPongRenderTarget;
      (this._halfBlur(t, o, e, n, s, "latitudinal", r),
        this._halfBlur(o, t, n, n, s, "longitudinal", r));
    }
    _halfBlur(t, e, n, s, r, o, a) {
      let c = this._renderer,
        l = this._blurMaterial;
      o !== "latitudinal" &&
        o !== "longitudinal" &&
        zt("blur direction must be either latitudinal or longitudinal!");
      let h = 3,
        u = this._lodMeshes[s];
      u.material = l;
      let f = l.uniforms,
        p = this._sizeLods[n] - 1,
        x = isFinite(r) ? Math.PI / (2 * p) : (2 * Math.PI) / (2 * Ci - 1),
        g = r / x,
        m = isFinite(r) ? 1 + Math.floor(h * g) : Ci;
      m > Ci &&
        Rt(
          `sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`,
        );
      let d = [],
        _ = 0;
      for (let E = 0; E < Ci; ++E) {
        let P = E / g,
          M = Math.exp((-P * P) / 2);
        (d.push(M), E === 0 ? (_ += M) : E < m && (_ += 2 * M));
      }
      for (let E = 0; E < d.length; E++) d[E] = d[E] / _;
      ((f.envMap.value = t.texture),
        (f.samples.value = m),
        (f.weights.value = d),
        (f.latitudinal.value = o === "latitudinal"),
        a && (f.poleAxis.value = a));
      let { _lodMax: v } = this;
      ((f.dTheta.value = x), (f.mipInt.value = v - n));
      let b = this._sizeLods[s],
        T = 3 * b * (s > v - ni ? s - v + ni : 0),
        A = 4 * (this._cubeSize - b);
      (os(e, T, A, 3 * b, 2 * b), c.setRenderTarget(e), c.render(u, $s));
    }
  };
function Am(i) {
  let t = [],
    e = [],
    n = [],
    s = i,
    r = i - ni + 1 + Ph.length;
  for (let o = 0; o < r; o++) {
    let a = Math.pow(2, s);
    t.push(a);
    let c = 1 / a;
    (o > i - ni ? (c = Ph[o - i + ni - 1]) : o === 0 && (c = 0), e.push(c));
    let l = 1 / (a - 2),
      h = -l,
      u = 1 + l,
      f = [h, h, u, h, u, u, h, h, u, u, h, u],
      p = 6,
      x = 6,
      g = 3,
      m = 2,
      d = 1,
      _ = new Float32Array(g * x * p),
      v = new Float32Array(m * x * p),
      b = new Float32Array(d * x * p);
    for (let A = 0; A < p; A++) {
      let E = ((A % 3) * 2) / 3 - 1,
        P = A > 2 ? 0 : -1,
        M = [
          E,
          P,
          0,
          E + 2 / 3,
          P,
          0,
          E + 2 / 3,
          P + 1,
          0,
          E,
          P,
          0,
          E + 2 / 3,
          P + 1,
          0,
          E,
          P + 1,
          0,
        ];
      (_.set(M, g * x * A), v.set(f, m * x * A));
      let y = [A, A, A, A, A, A];
      b.set(y, d * x * A);
    }
    let T = new zn();
    (T.setAttribute("position", new Ce(_, g)),
      T.setAttribute("uv", new Ce(v, m)),
      T.setAttribute("faceIndex", new Ce(b, d)),
      n.push(new mn(T, null)),
      s > ni && s--);
  }
  return { lodMeshes: n, sizeLods: t, sigmas: e };
}
function Dh(i, t, e) {
  let n = new Mn(i, t, e);
  return ((n.texture.mapping = Ws), (n.texture.name = "PMREM.cubeUv"), (n.scissorTest = !0), n);
}
function os(i, t, e, n, s) {
  (i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s));
}
function wm(i, t, e) {
  return new Qe({
    name: "PMREMGGXConvolution",
    defines: {
      GGX_SAMPLES: Sm,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`,
    },
    uniforms: { envMap: { value: null }, roughness: { value: 0 }, mipInt: { value: 0 } },
    vertexShader: Qo(),
    fragmentShader: `

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,
    blending: An,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Em(i, t, e) {
  let n = new Float32Array(Ci),
    s = new N(0, 1, 0);
  return new Qe({
    name: "SphericalGaussianBlur",
    defines: {
      n: Ci,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`,
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s },
    },
    vertexShader: Qo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,
    blending: An,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Uh() {
  return new Qe({
    name: "EquirectangularToCubeUV",
    uniforms: { envMap: { value: null } },
    vertexShader: Qo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,
    blending: An,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Nh() {
  return new Qe({
    name: "CubemapToCubeUV",
    uniforms: { envMap: { value: null }, flipEnvMap: { value: -1 } },
    vertexShader: Qo(),
    fragmentShader: `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,
    blending: An,
    depthTest: !1,
    depthWrite: !1,
  });
}
function Qo() {
  return `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`;
}
function Cm(i) {
  let t = new WeakMap(),
    e = null;
  function n(a) {
    if (a && a.isTexture) {
      let c = a.mapping,
        l = c === lo || c === ho,
        h = c === Mi || c === Si;
      if (l || h) {
        let u = t.get(a),
          f = u !== void 0 ? u.texture.pmremVersion : 0;
        if (a.isRenderTargetTexture && a.pmremVersion !== f)
          return (
            e === null && (e = new $o(i)),
            (u = l ? e.fromEquirectangular(a, u) : e.fromCubemap(a, u)),
            (u.texture.pmremVersion = a.pmremVersion),
            t.set(a, u),
            u.texture
          );
        if (u !== void 0) return u.texture;
        {
          let p = a.image;
          return (l && p && p.height > 0) || (h && p && s(p))
            ? (e === null && (e = new $o(i)),
              (u = l ? e.fromEquirectangular(a) : e.fromCubemap(a)),
              (u.texture.pmremVersion = a.pmremVersion),
              t.set(a, u),
              a.addEventListener("dispose", r),
              u.texture)
            : null;
        }
      }
    }
    return a;
  }
  function s(a) {
    let c = 0,
      l = 6;
    for (let h = 0; h < l; h++) a[h] !== void 0 && c++;
    return c === l;
  }
  function r(a) {
    let c = a.target;
    c.removeEventListener("dispose", r);
    let l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function o() {
    ((t = new WeakMap()), e !== null && (e.dispose(), (e = null)));
  }
  return { get: n, dispose: o };
}
function Rm(i) {
  let t = {};
  function e(n) {
    if (t[n] !== void 0) return t[n];
    let s = i.getExtension(n);
    return ((t[n] = s), s);
  }
  return {
    has: function (n) {
      return e(n) !== null;
    },
    init: function () {
      (e("EXT_color_buffer_float"),
        e("WEBGL_clip_cull_distance"),
        e("OES_texture_float_linear"),
        e("EXT_color_buffer_half_float"),
        e("WEBGL_multisampled_render_to_texture"),
        e("WEBGL_render_shared_exponent"));
    },
    get: function (n) {
      let s = e(n);
      return (s === null && Ki("WebGLRenderer: " + n + " extension not supported."), s);
    },
  };
}
function Im(i, t, e, n) {
  let s = {},
    r = new WeakMap();
  function o(u) {
    let f = u.target;
    f.index !== null && t.remove(f.index);
    for (let x in f.attributes) t.remove(f.attributes[x]);
    (f.removeEventListener("dispose", o), delete s[f.id]);
    let p = r.get(f);
    (p && (t.remove(p), r.delete(f)),
      n.releaseStatesOfGeometry(f),
      f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount,
      e.memory.geometries--);
  }
  function a(u, f) {
    return (
      s[f.id] === !0 || (f.addEventListener("dispose", o), (s[f.id] = !0), e.memory.geometries++),
      f
    );
  }
  function c(u) {
    let f = u.attributes;
    for (let p in f) t.update(f[p], i.ARRAY_BUFFER);
  }
  function l(u) {
    let f = [],
      p = u.index,
      x = u.attributes.position,
      g = 0;
    if (p !== null) {
      let _ = p.array;
      g = p.version;
      for (let v = 0, b = _.length; v < b; v += 3) {
        let T = _[v + 0],
          A = _[v + 1],
          E = _[v + 2];
        f.push(T, A, A, E, E, T);
      }
    } else if (x !== void 0) {
      let _ = x.array;
      g = x.version;
      for (let v = 0, b = _.length / 3 - 1; v < b; v += 3) {
        let T = v + 0,
          A = v + 1,
          E = v + 2;
        f.push(T, A, A, E, E, T);
      }
    } else return;
    let m = new (Sc(f) ? Fs : Ns)(f, 1);
    m.version = g;
    let d = r.get(u);
    (d && t.remove(d), r.set(u, m));
  }
  function h(u) {
    let f = r.get(u);
    if (f) {
      let p = u.index;
      p !== null && f.version < p.version && l(u);
    } else l(u);
    return r.get(u);
  }
  return { get: a, update: c, getWireframeAttribute: h };
}
function Pm(i, t, e) {
  let n;
  function s(f) {
    n = f;
  }
  let r, o;
  function a(f) {
    ((r = f.type), (o = f.bytesPerElement));
  }
  function c(f, p) {
    (i.drawElements(n, p, r, f * o), e.update(p, n, 1));
  }
  function l(f, p, x) {
    x !== 0 && (i.drawElementsInstanced(n, p, r, f * o, x), e.update(p, n, x));
  }
  function h(f, p, x) {
    if (x === 0) return;
    t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, p, 0, r, f, 0, x);
    let m = 0;
    for (let d = 0; d < x; d++) m += p[d];
    e.update(m, n, 1);
  }
  function u(f, p, x, g) {
    if (x === 0) return;
    let m = t.get("WEBGL_multi_draw");
    if (m === null) for (let d = 0; d < f.length; d++) l(f[d] / o, p[d], g[d]);
    else {
      m.multiDrawElementsInstancedWEBGL(n, p, 0, r, f, 0, g, 0, x);
      let d = 0;
      for (let _ = 0; _ < x; _++) d += p[_] * g[_];
      e.update(d, n, 1);
    }
  }
  ((this.setMode = s),
    (this.setIndex = a),
    (this.render = c),
    (this.renderInstances = l),
    (this.renderMultiDraw = h),
    (this.renderMultiDrawInstances = u));
}
function Lm(i) {
  let t = { geometries: 0, textures: 0 },
    e = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
  function n(r, o, a) {
    switch ((e.calls++, o)) {
      case i.TRIANGLES:
        e.triangles += a * (r / 3);
        break;
      case i.LINES:
        e.lines += a * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += a * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += a * r;
        break;
      case i.POINTS:
        e.points += a * r;
        break;
      default:
        zt("WebGLInfo: Unknown draw mode:", o);
        break;
    }
  }
  function s() {
    ((e.calls = 0), (e.triangles = 0), (e.points = 0), (e.lines = 0));
  }
  return { memory: t, render: e, programs: null, autoReset: !0, reset: s, update: n };
}
function Dm(i, t, e) {
  let n = new WeakMap(),
    s = new ve();
  function r(o, a, c) {
    let l = o.morphTargetInfluences,
      h = a.morphAttributes.position || a.morphAttributes.normal || a.morphAttributes.color,
      u = h !== void 0 ? h.length : 0,
      f = n.get(a);
    if (f === void 0 || f.count !== u) {
      let M = function () {
        (E.dispose(), n.delete(a), a.removeEventListener("dispose", M));
      };
      f !== void 0 && f.texture.dispose();
      let p = a.morphAttributes.position !== void 0,
        x = a.morphAttributes.normal !== void 0,
        g = a.morphAttributes.color !== void 0,
        m = a.morphAttributes.position || [],
        d = a.morphAttributes.normal || [],
        _ = a.morphAttributes.color || [],
        v = 0;
      (p === !0 && (v = 1), x === !0 && (v = 2), g === !0 && (v = 3));
      let b = a.attributes.position.count * v,
        T = 1;
      b > t.maxTextureSize && ((T = Math.ceil(b / t.maxTextureSize)), (b = t.maxTextureSize));
      let A = new Float32Array(b * T * 4 * u),
        E = new Ds(A, b, T, u);
      ((E.type = En), (E.needsUpdate = !0));
      let P = v * 4;
      for (let y = 0; y < u; y++) {
        let C = m[y],
          I = d[y],
          U = _[y],
          F = b * T * 4 * y;
        for (let V = 0; V < C.count; V++) {
          let H = V * P;
          (p === !0 &&
            (s.fromBufferAttribute(C, V),
            (A[F + H + 0] = s.x),
            (A[F + H + 1] = s.y),
            (A[F + H + 2] = s.z),
            (A[F + H + 3] = 0)),
            x === !0 &&
              (s.fromBufferAttribute(I, V),
              (A[F + H + 4] = s.x),
              (A[F + H + 5] = s.y),
              (A[F + H + 6] = s.z),
              (A[F + H + 7] = 0)),
            g === !0 &&
              (s.fromBufferAttribute(U, V),
              (A[F + H + 8] = s.x),
              (A[F + H + 9] = s.y),
              (A[F + H + 10] = s.z),
              (A[F + H + 11] = U.itemSize === 4 ? s.w : 1)));
        }
      }
      ((f = { count: u, texture: E, size: new Nt(b, T) }),
        n.set(a, f),
        a.addEventListener("dispose", M));
    }
    if (o.isInstancedMesh === !0 && o.morphTexture !== null)
      c.getUniforms().setValue(i, "morphTexture", o.morphTexture, e);
    else {
      let p = 0;
      for (let g = 0; g < l.length; g++) p += l[g];
      let x = a.morphTargetsRelative ? 1 : 1 - p;
      (c.getUniforms().setValue(i, "morphTargetBaseInfluence", x),
        c.getUniforms().setValue(i, "morphTargetInfluences", l));
    }
    (c.getUniforms().setValue(i, "morphTargetsTexture", f.texture, e),
      c.getUniforms().setValue(i, "morphTargetsTextureSize", f.size));
  }
  return { update: r };
}
function Um(i, t, e, n) {
  let s = new WeakMap();
  function r(c) {
    let l = n.render.frame,
      h = c.geometry,
      u = t.get(c, h);
    if (
      (s.get(u) !== l && (t.update(u), s.set(u, l)),
      c.isInstancedMesh &&
        (c.hasEventListener("dispose", a) === !1 && c.addEventListener("dispose", a),
        s.get(c) !== l &&
          (e.update(c.instanceMatrix, i.ARRAY_BUFFER),
          c.instanceColor !== null && e.update(c.instanceColor, i.ARRAY_BUFFER),
          s.set(c, l))),
      c.isSkinnedMesh)
    ) {
      let f = c.skeleton;
      s.get(f) !== l && (f.update(), s.set(f, l));
    }
    return u;
  }
  function o() {
    s = new WeakMap();
  }
  function a(c) {
    let l = c.target;
    (l.removeEventListener("dispose", a),
      e.remove(l.instanceMatrix),
      l.instanceColor !== null && e.remove(l.instanceColor));
  }
  return { update: r, dispose: o };
}
var eu = new Oe(),
  Fh = new Vs(1, 1),
  nu = new Ds(),
  iu = new zr(),
  su = new Os(),
  Bh = [],
  Oh = [],
  zh = new Float32Array(16),
  Vh = new Float32Array(9),
  kh = new Float32Array(4);
function cs(i, t, e) {
  let n = i[0];
  if (n <= 0 || n > 0) return i;
  let s = t * e,
    r = Bh[s];
  if ((r === void 0 && ((r = new Float32Array(s)), (Bh[s] = r)), t !== 0)) {
    n.toArray(r, 0);
    for (let o = 1, a = 0; o !== t; ++o) ((a += e), i[o].toArray(r, a));
  }
  return r;
}
function Ae(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++) if (i[e] !== t[e]) return !1;
  return !0;
}
function we(i, t) {
  for (let e = 0, n = t.length; e < n; e++) i[e] = t[e];
}
function jo(i, t) {
  let e = Oh[t];
  e === void 0 && ((e = new Int32Array(t)), (Oh[t] = e));
  for (let n = 0; n !== t; ++n) e[n] = i.allocateTextureUnit();
  return e;
}
function Nm(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), (e[0] = t));
}
function Fm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2f(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ae(e, t)) return;
    (i.uniform2fv(this.addr, t), we(e, t));
  }
}
function Bm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3f(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) &&
      (i.uniform3f(this.addr, t.r, t.g, t.b), (e[0] = t.r), (e[1] = t.g), (e[2] = t.b));
  else {
    if (Ae(e, t)) return;
    (i.uniform3fv(this.addr, t), we(e, t));
  }
}
function Om(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4f(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ae(e, t)) return;
    (i.uniform4fv(this.addr, t), we(e, t));
  }
}
function zm(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ae(e, t)) return;
    (i.uniformMatrix2fv(this.addr, !1, t), we(e, t));
  } else {
    if (Ae(e, n)) return;
    (kh.set(n), i.uniformMatrix2fv(this.addr, !1, kh), we(e, n));
  }
}
function Vm(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ae(e, t)) return;
    (i.uniformMatrix3fv(this.addr, !1, t), we(e, t));
  } else {
    if (Ae(e, n)) return;
    (Vh.set(n), i.uniformMatrix3fv(this.addr, !1, Vh), we(e, n));
  }
}
function km(i, t) {
  let e = this.cache,
    n = t.elements;
  if (n === void 0) {
    if (Ae(e, t)) return;
    (i.uniformMatrix4fv(this.addr, !1, t), we(e, t));
  } else {
    if (Ae(e, n)) return;
    (zh.set(n), i.uniformMatrix4fv(this.addr, !1, zh), we(e, n));
  }
}
function Gm(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), (e[0] = t));
}
function Hm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2i(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ae(e, t)) return;
    (i.uniform2iv(this.addr, t), we(e, t));
  }
}
function Wm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3i(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else {
    if (Ae(e, t)) return;
    (i.uniform3iv(this.addr, t), we(e, t));
  }
}
function Xm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4i(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ae(e, t)) return;
    (i.uniform4iv(this.addr, t), we(e, t));
  }
}
function qm(i, t) {
  let e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), (e[0] = t));
}
function Ym(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) &&
      (i.uniform2ui(this.addr, t.x, t.y), (e[0] = t.x), (e[1] = t.y));
  else {
    if (Ae(e, t)) return;
    (i.uniform2uiv(this.addr, t), we(e, t));
  }
}
function Zm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) &&
      (i.uniform3ui(this.addr, t.x, t.y, t.z), (e[0] = t.x), (e[1] = t.y), (e[2] = t.z));
  else {
    if (Ae(e, t)) return;
    (i.uniform3uiv(this.addr, t), we(e, t));
  }
}
function Jm(i, t) {
  let e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) &&
      (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w),
      (e[0] = t.x),
      (e[1] = t.y),
      (e[2] = t.z),
      (e[3] = t.w));
  else {
    if (Ae(e, t)) return;
    (i.uniform4uiv(this.addr, t), we(e, t));
  }
}
function $m(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s));
  let r;
  (this.type === i.SAMPLER_2D_SHADOW ? ((Fh.compareFunction = bc), (r = Fh)) : (r = eu),
    e.setTexture2D(t || r, s));
}
function Km(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture3D(t || iu, s));
}
function Qm(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTextureCube(t || su, s));
}
function jm(i, t, e) {
  let n = this.cache,
    s = e.allocateTextureUnit();
  (n[0] !== s && (i.uniform1i(this.addr, s), (n[0] = s)), e.setTexture2DArray(t || nu, s));
}
function t0(i) {
  switch (i) {
    case 5126:
      return Nm;
    case 35664:
      return Fm;
    case 35665:
      return Bm;
    case 35666:
      return Om;
    case 35674:
      return zm;
    case 35675:
      return Vm;
    case 35676:
      return km;
    case 5124:
    case 35670:
      return Gm;
    case 35667:
    case 35671:
      return Hm;
    case 35668:
    case 35672:
      return Wm;
    case 35669:
    case 35673:
      return Xm;
    case 5125:
      return qm;
    case 36294:
      return Ym;
    case 36295:
      return Zm;
    case 36296:
      return Jm;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return $m;
    case 35679:
    case 36299:
    case 36307:
      return Km;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return Qm;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return jm;
  }
}
function e0(i, t) {
  i.uniform1fv(this.addr, t);
}
function n0(i, t) {
  let e = cs(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function i0(i, t) {
  let e = cs(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function s0(i, t) {
  let e = cs(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function r0(i, t) {
  let e = cs(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function o0(i, t) {
  let e = cs(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function a0(i, t) {
  let e = cs(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function c0(i, t) {
  i.uniform1iv(this.addr, t);
}
function l0(i, t) {
  i.uniform2iv(this.addr, t);
}
function h0(i, t) {
  i.uniform3iv(this.addr, t);
}
function u0(i, t) {
  i.uniform4iv(this.addr, t);
}
function f0(i, t) {
  i.uniform1uiv(this.addr, t);
}
function d0(i, t) {
  i.uniform2uiv(this.addr, t);
}
function p0(i, t) {
  i.uniform3uiv(this.addr, t);
}
function m0(i, t) {
  i.uniform4uiv(this.addr, t);
}
function x0(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = jo(e, s);
  Ae(n, r) || (i.uniform1iv(this.addr, r), we(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2D(t[o] || eu, r[o]);
}
function g0(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = jo(e, s);
  Ae(n, r) || (i.uniform1iv(this.addr, r), we(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture3D(t[o] || iu, r[o]);
}
function _0(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = jo(e, s);
  Ae(n, r) || (i.uniform1iv(this.addr, r), we(n, r));
  for (let o = 0; o !== s; ++o) e.setTextureCube(t[o] || su, r[o]);
}
function y0(i, t, e) {
  let n = this.cache,
    s = t.length,
    r = jo(e, s);
  Ae(n, r) || (i.uniform1iv(this.addr, r), we(n, r));
  for (let o = 0; o !== s; ++o) e.setTexture2DArray(t[o] || nu, r[o]);
}
function v0(i) {
  switch (i) {
    case 5126:
      return e0;
    case 35664:
      return n0;
    case 35665:
      return i0;
    case 35666:
      return s0;
    case 35674:
      return r0;
    case 35675:
      return o0;
    case 35676:
      return a0;
    case 5124:
    case 35670:
      return c0;
    case 35667:
    case 35671:
      return l0;
    case 35668:
    case 35672:
      return h0;
    case 35669:
    case 35673:
      return u0;
    case 5125:
      return f0;
    case 36294:
      return d0;
    case 36295:
      return p0;
    case 36296:
      return m0;
    case 35678:
    case 36198:
    case 36298:
    case 36306:
    case 35682:
      return x0;
    case 35679:
    case 36299:
    case 36307:
      return g0;
    case 35680:
    case 36300:
    case 36308:
    case 36293:
      return _0;
    case 36289:
    case 36303:
    case 36311:
    case 36292:
      return y0;
  }
}
var Dc = class {
    constructor(t, e, n) {
      ((this.id = t),
        (this.addr = n),
        (this.cache = []),
        (this.type = e.type),
        (this.setValue = t0(e.type)));
    }
  },
  Uc = class {
    constructor(t, e, n) {
      ((this.id = t),
        (this.addr = n),
        (this.cache = []),
        (this.type = e.type),
        (this.size = e.size),
        (this.setValue = v0(e.type)));
    }
  },
  Nc = class {
    constructor(t) {
      ((this.id = t), (this.seq = []), (this.map = {}));
    }
    setValue(t, e, n) {
      let s = this.seq;
      for (let r = 0, o = s.length; r !== o; ++r) {
        let a = s[r];
        a.setValue(t, e[a.id], n);
      }
    }
  },
  Lc = /(\w+)(\])?(\[|\.)?/g;
function Gh(i, t) {
  (i.seq.push(t), (i.map[t.id] = t));
}
function b0(i, t, e) {
  let n = i.name,
    s = n.length;
  for (Lc.lastIndex = 0; ;) {
    let r = Lc.exec(n),
      o = Lc.lastIndex,
      a = r[1],
      c = r[2] === "]",
      l = r[3];
    if ((c && (a = a | 0), l === void 0 || (l === "[" && o + 2 === s))) {
      Gh(e, l === void 0 ? new Dc(a, i, t) : new Uc(a, i, t));
      break;
    } else {
      let u = e.map[a];
      (u === void 0 && ((u = new Nc(a)), Gh(e, u)), (e = u));
    }
  }
}
var as = class {
  constructor(t, e) {
    ((this.seq = []), (this.map = {}));
    let n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      let r = t.getActiveUniform(e, s),
        o = t.getUniformLocation(e, r.name);
      b0(r, o, this);
    }
  }
  setValue(t, e, n, s) {
    let r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    let s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, o = e.length; r !== o; ++r) {
      let a = e[r],
        c = n[a.id];
      c.needsUpdate !== !1 && a.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    let n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      let o = t[s];
      o.id in e && n.push(o);
    }
    return n;
  }
};
function Hh(i, t, e) {
  let n = i.createShader(t);
  return (i.shaderSource(n, e), i.compileShader(n), n);
}
var M0 = 37297,
  S0 = 0;
function T0(i, t) {
  let e = i.split(`
`),
    n = [],
    s = Math.max(t - 6, 0),
    r = Math.min(t + 6, e.length);
  for (let o = s; o < r; o++) {
    let a = o + 1;
    n.push(`${a === t ? ">" : " "} ${a}: ${e[o]}`);
  }
  return n.join(`
`);
}
var Wh = new Dt();
function A0(i) {
  Zt._getMatrix(Wh, Zt.workingColorSpace, i);
  let t = `mat3( ${Wh.elements.map((e) => e.toFixed(4))} )`;
  switch (Zt.getTransfer(i)) {
    case Rs:
      return [t, "LinearTransferOETF"];
    case ee:
      return [t, "sRGBTransferOETF"];
    default:
      return (Rt("WebGLProgram: Unsupported color space: ", i), [t, "LinearTransferOETF"]);
  }
}
function Xh(i, t, e) {
  let n = i.getShaderParameter(t, i.COMPILE_STATUS),
    r = (i.getShaderInfoLog(t) || "").trim();
  if (n && r === "") return "";
  let o = /ERROR: 0:(\d+)/.exec(r);
  if (o) {
    let a = parseInt(o[1]);
    return (
      e.toUpperCase() +
      `

` +
      r +
      `

` +
      T0(i.getShaderSource(t), a)
    );
  } else return r;
}
function w0(i, t) {
  let e = A0(t);
  return [
    `vec4 ${i}( vec4 value ) {`,
    `	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,
    "}",
  ].join(`
`);
}
function E0(i, t) {
  let e;
  switch (t) {
    case ah:
      e = "Linear";
      break;
    case ch:
      e = "Reinhard";
      break;
    case lh:
      e = "Cineon";
      break;
    case hh:
      e = "ACESFilmic";
      break;
    case fh:
      e = "AgX";
      break;
    case dh:
      e = "Neutral";
      break;
    case uh:
      e = "Custom";
      break;
    default:
      (Rt("WebGLProgram: Unsupported toneMapping:", t), (e = "Linear"));
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
var Jo = new N();
function C0() {
  Zt.getLuminanceCoefficients(Jo);
  let i = Jo.x.toFixed(4),
    t = Jo.y.toFixed(4),
    e = Jo.z.toFixed(4);
  return [
    "float luminance( const in vec3 rgb ) {",
    `	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,
    "	return dot( weights, rgb );",
    "}",
  ].join(`
`);
}
function R0(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "",
    i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : "",
  ].filter(Ks).join(`
`);
}
function I0(i) {
  let t = [];
  for (let e in i) {
    let n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function P0(i, t) {
  let e = {},
    n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    let r = i.getActiveAttrib(t, s),
      o = r.name,
      a = 1;
    (r.type === i.FLOAT_MAT2 && (a = 2),
      r.type === i.FLOAT_MAT3 && (a = 3),
      r.type === i.FLOAT_MAT4 && (a = 4),
      (e[o] = { type: r.type, location: i.getAttribLocation(t, o), locationSize: a }));
  }
  return e;
}
function Ks(i) {
  return i !== "";
}
function qh(i, t) {
  let e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i
    .replace(/NUM_DIR_LIGHTS/g, t.numDirLights)
    .replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights)
    .replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps)
    .replace(/NUM_SPOT_LIGHT_COORDS/g, e)
    .replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights)
    .replace(/NUM_POINT_LIGHTS/g, t.numPointLights)
    .replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights)
    .replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows)
    .replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps)
    .replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows)
    .replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function Yh(i, t) {
  return i
    .replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes)
    .replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
var L0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
function Fc(i) {
  return i.replace(L0, U0);
}
var D0 = new Map();
function U0(i, t) {
  let e = Ft[t];
  if (e === void 0) {
    let n = D0.get(t);
    if (n !== void 0)
      ((e = Ft[n]),
        Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n));
    else throw new Error("Can not resolve #include <" + t + ">");
  }
  return Fc(e);
}
var N0 =
  /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function Zh(i) {
  return i.replace(N0, F0);
}
function F0(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function Jh(i) {
  let t = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
  return (
    i.precision === "highp"
      ? (t += `
#define HIGH_PRECISION`)
      : i.precision === "mediump"
        ? (t += `
#define MEDIUM_PRECISION`)
        : i.precision === "lowp" &&
          (t += `
#define LOW_PRECISION`),
    t
  );
}
function B0(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return (
    i.shadowMapType === cc
      ? (t = "SHADOWMAP_TYPE_PCF")
      : i.shadowMapType === Vl
        ? (t = "SHADOWMAP_TYPE_PCF_SOFT")
        : i.shadowMapType === Tn && (t = "SHADOWMAP_TYPE_VSM"),
    t
  );
}
function O0(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Mi:
      case Si:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case Ws:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function z0(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  if (i.envMap)
    switch (i.envMapMode) {
      case Si:
        t = "ENVMAP_MODE_REFRACTION";
        break;
    }
  return t;
}
function V0(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case fc:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case rh:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case oh:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function k0(i) {
  let t = i.envMapCubeUVHeight;
  if (t === null) return null;
  let e = Math.log2(t) - 2,
    n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function G0(i, t, e, n) {
  let s = i.getContext(),
    r = e.defines,
    o = e.vertexShader,
    a = e.fragmentShader,
    c = B0(e),
    l = O0(e),
    h = z0(e),
    u = V0(e),
    f = k0(e),
    p = R0(e),
    x = I0(r),
    g = s.createProgram(),
    m,
    d,
    _ = e.glslVersion
      ? "#version " +
        e.glslVersion +
        `
`
      : "";
  (e.isRawShaderMaterial
    ? ((m = [
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        x,
      ].filter(Ks).join(`
`)),
      m.length > 0 &&
        (m += `
`),
      (d = ["#define SHADER_TYPE " + e.shaderType, "#define SHADER_NAME " + e.shaderName, x].filter(
        Ks,
      ).join(`
`)),
      d.length > 0 &&
        (d += `
`))
    : ((m = [
        Jh(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        x,
        e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
        e.batching ? "#define USE_BATCHING" : "",
        e.batchingColor ? "#define USE_BATCHING_COLOR" : "",
        e.instancing ? "#define USE_INSTANCING" : "",
        e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
        e.instancingMorph ? "#define USE_INSTANCING_MORPH" : "",
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.map ? "#define USE_MAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + h : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.mapUv ? "#define MAP_UV " + e.mapUv : "",
        e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
        e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
        e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
        e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
        e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
        e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
        e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
        e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
        e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
        e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
        e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
        e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
        e.clearcoatRoughnessMapUv
          ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv
          : "",
        e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
        e.iridescenceThicknessMapUv
          ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv
          : "",
        e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
        e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
        e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
        e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
        e.specularIntensityMapUv
          ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv
          : "",
        e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
        e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.skinning ? "#define USE_SKINNING" : "",
        e.morphTargets ? "#define USE_MORPHTARGETS" : "",
        e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
        e.morphColors ? "#define USE_MORPHCOLORS" : "",
        e.morphTargetsCount > 0
          ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride
          : "",
        e.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + c : "",
        e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 modelMatrix;",
        "uniform mat4 modelViewMatrix;",
        "uniform mat4 projectionMatrix;",
        "uniform mat4 viewMatrix;",
        "uniform mat3 normalMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        "#ifdef USE_INSTANCING",
        "	attribute mat4 instanceMatrix;",
        "#endif",
        "#ifdef USE_INSTANCING_COLOR",
        "	attribute vec3 instanceColor;",
        "#endif",
        "#ifdef USE_INSTANCING_MORPH",
        "	uniform sampler2D morphTexture;",
        "#endif",
        "attribute vec3 position;",
        "attribute vec3 normal;",
        "attribute vec2 uv;",
        "#ifdef USE_UV1",
        "	attribute vec2 uv1;",
        "#endif",
        "#ifdef USE_UV2",
        "	attribute vec2 uv2;",
        "#endif",
        "#ifdef USE_UV3",
        "	attribute vec2 uv3;",
        "#endif",
        "#ifdef USE_TANGENT",
        "	attribute vec4 tangent;",
        "#endif",
        "#if defined( USE_COLOR_ALPHA )",
        "	attribute vec4 color;",
        "#elif defined( USE_COLOR )",
        "	attribute vec3 color;",
        "#endif",
        "#ifdef USE_SKINNING",
        "	attribute vec4 skinIndex;",
        "	attribute vec4 skinWeight;",
        "#endif",
        `
`,
      ].filter(Ks).join(`
`)),
      (d = [
        Jh(e),
        "#define SHADER_TYPE " + e.shaderType,
        "#define SHADER_NAME " + e.shaderName,
        x,
        e.useFog && e.fog ? "#define USE_FOG" : "",
        e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
        e.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "",
        e.map ? "#define USE_MAP" : "",
        e.matcap ? "#define USE_MATCAP" : "",
        e.envMap ? "#define USE_ENVMAP" : "",
        e.envMap ? "#define " + l : "",
        e.envMap ? "#define " + h : "",
        e.envMap ? "#define " + u : "",
        f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
        f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
        f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
        e.lightMap ? "#define USE_LIGHTMAP" : "",
        e.aoMap ? "#define USE_AOMAP" : "",
        e.bumpMap ? "#define USE_BUMPMAP" : "",
        e.normalMap ? "#define USE_NORMALMAP" : "",
        e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
        e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
        e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
        e.anisotropy ? "#define USE_ANISOTROPY" : "",
        e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
        e.clearcoat ? "#define USE_CLEARCOAT" : "",
        e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
        e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
        e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
        e.dispersion ? "#define USE_DISPERSION" : "",
        e.iridescence ? "#define USE_IRIDESCENCE" : "",
        e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
        e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
        e.specularMap ? "#define USE_SPECULARMAP" : "",
        e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
        e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
        e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
        e.metalnessMap ? "#define USE_METALNESSMAP" : "",
        e.alphaMap ? "#define USE_ALPHAMAP" : "",
        e.alphaTest ? "#define USE_ALPHATEST" : "",
        e.alphaHash ? "#define USE_ALPHAHASH" : "",
        e.sheen ? "#define USE_SHEEN" : "",
        e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
        e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
        e.transmission ? "#define USE_TRANSMISSION" : "",
        e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
        e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
        e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
        e.vertexColors || e.instancingColor || e.batchingColor ? "#define USE_COLOR" : "",
        e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
        e.vertexUv1s ? "#define USE_UV1" : "",
        e.vertexUv2s ? "#define USE_UV2" : "",
        e.vertexUv3s ? "#define USE_UV3" : "",
        e.pointsUvs ? "#define USE_POINTS_UV" : "",
        e.gradientMap ? "#define USE_GRADIENTMAP" : "",
        e.flatShading ? "#define FLAT_SHADED" : "",
        e.doubleSided ? "#define DOUBLE_SIDED" : "",
        e.flipSided ? "#define FLIP_SIDED" : "",
        e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
        e.shadowMapEnabled ? "#define " + c : "",
        e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
        e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
        e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
        e.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "",
        e.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "",
        e.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "",
        "uniform mat4 viewMatrix;",
        "uniform vec3 cameraPosition;",
        "uniform bool isOrthographic;",
        e.toneMapping !== Vn ? "#define TONE_MAPPING" : "",
        e.toneMapping !== Vn ? Ft.tonemapping_pars_fragment : "",
        e.toneMapping !== Vn ? E0("toneMapping", e.toneMapping) : "",
        e.dithering ? "#define DITHERING" : "",
        e.opaque ? "#define OPAQUE" : "",
        Ft.colorspace_pars_fragment,
        w0("linearToOutputTexel", e.outputColorSpace),
        C0(),
        e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
        `
`,
      ].filter(Ks).join(`
`))),
    (o = Fc(o)),
    (o = qh(o, e)),
    (o = Yh(o, e)),
    (a = Fc(a)),
    (a = qh(a, e)),
    (a = Yh(a, e)),
    (o = Zh(o)),
    (a = Zh(a)),
    e.isRawShaderMaterial !== !0 &&
      ((_ = `#version 300 es
`),
      (m =
        [p, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) +
        `
` +
        m),
      (d =
        [
          "#define varying in",
          e.glslVersion === Mc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
          e.glslVersion === Mc ? "" : "#define gl_FragColor pc_fragColor",
          "#define gl_FragDepthEXT gl_FragDepth",
          "#define texture2D texture",
          "#define textureCube texture",
          "#define texture2DProj textureProj",
          "#define texture2DLodEXT textureLod",
          "#define texture2DProjLodEXT textureProjLod",
          "#define textureCubeLodEXT textureLod",
          "#define texture2DGradEXT textureGrad",
          "#define texture2DProjGradEXT textureProjGrad",
          "#define textureCubeGradEXT textureGrad",
        ].join(`
`) +
        `
` +
        d)));
  let v = _ + m + o,
    b = _ + d + a,
    T = Hh(s, s.VERTEX_SHADER, v),
    A = Hh(s, s.FRAGMENT_SHADER, b);
  (s.attachShader(g, T),
    s.attachShader(g, A),
    e.index0AttributeName !== void 0
      ? s.bindAttribLocation(g, 0, e.index0AttributeName)
      : e.morphTargets === !0 && s.bindAttribLocation(g, 0, "position"),
    s.linkProgram(g));
  function E(C) {
    if (i.debug.checkShaderErrors) {
      let I = s.getProgramInfoLog(g) || "",
        U = s.getShaderInfoLog(T) || "",
        F = s.getShaderInfoLog(A) || "",
        V = I.trim(),
        H = U.trim(),
        j = F.trim(),
        X = !0,
        tt = !0;
      if (s.getProgramParameter(g, s.LINK_STATUS) === !1)
        if (((X = !1), typeof i.debug.onShaderError == "function"))
          i.debug.onShaderError(s, g, T, A);
        else {
          let nt = Xh(s, T, "vertex"),
            gt = Xh(s, A, "fragment");
          zt(
            "THREE.WebGLProgram: Shader Error " +
              s.getError() +
              " - VALIDATE_STATUS " +
              s.getProgramParameter(g, s.VALIDATE_STATUS) +
              `

Material Name: ` +
              C.name +
              `
Material Type: ` +
              C.type +
              `

Program Info Log: ` +
              V +
              `
` +
              nt +
              `
` +
              gt,
          );
        }
      else
        V !== "" ? Rt("WebGLProgram: Program Info Log:", V) : (H === "" || j === "") && (tt = !1);
      tt &&
        (C.diagnostics = {
          runnable: X,
          programLog: V,
          vertexShader: { log: H, prefix: m },
          fragmentShader: { log: j, prefix: d },
        });
    }
    (s.deleteShader(T), s.deleteShader(A), (P = new as(s, g)), (M = P0(s, g)));
  }
  let P;
  this.getUniforms = function () {
    return (P === void 0 && E(this), P);
  };
  let M;
  this.getAttributes = function () {
    return (M === void 0 && E(this), M);
  };
  let y = e.rendererExtensionParallelShaderCompile === !1;
  return (
    (this.isReady = function () {
      return (y === !1 && (y = s.getProgramParameter(g, M0)), y);
    }),
    (this.destroy = function () {
      (n.releaseStatesOfProgram(this), s.deleteProgram(g), (this.program = void 0));
    }),
    (this.type = e.shaderType),
    (this.name = e.shaderName),
    (this.id = S0++),
    (this.cacheKey = t),
    (this.usedTimes = 1),
    (this.program = g),
    (this.vertexShader = T),
    (this.fragmentShader = A),
    this
  );
}
var H0 = 0,
  Bc = class {
    constructor() {
      ((this.shaderCache = new Map()), (this.materialCache = new Map()));
    }
    update(t) {
      let e = t.vertexShader,
        n = t.fragmentShader,
        s = this._getShaderStage(e),
        r = this._getShaderStage(n),
        o = this._getShaderCacheForMaterial(t);
      return (
        o.has(s) === !1 && (o.add(s), s.usedTimes++),
        o.has(r) === !1 && (o.add(r), r.usedTimes++),
        this
      );
    }
    remove(t) {
      let e = this.materialCache.get(t);
      for (let n of e) (n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code));
      return (this.materialCache.delete(t), this);
    }
    getVertexShaderID(t) {
      return this._getShaderStage(t.vertexShader).id;
    }
    getFragmentShaderID(t) {
      return this._getShaderStage(t.fragmentShader).id;
    }
    dispose() {
      (this.shaderCache.clear(), this.materialCache.clear());
    }
    _getShaderCacheForMaterial(t) {
      let e = this.materialCache,
        n = e.get(t);
      return (n === void 0 && ((n = new Set()), e.set(t, n)), n);
    }
    _getShaderStage(t) {
      let e = this.shaderCache,
        n = e.get(t);
      return (n === void 0 && ((n = new Oc(t)), e.set(t, n)), n);
    }
  },
  Oc = class {
    constructor(t) {
      ((this.id = H0++), (this.code = t), (this.usedTimes = 0));
    }
  };
function W0(i, t, e, n, s, r, o) {
  let a = new ts(),
    c = new Bc(),
    l = new Set(),
    h = [],
    u = s.logarithmicDepthBuffer,
    f = s.vertexTextures,
    p = s.precision,
    x = {
      MeshDepthMaterial: "depth",
      MeshDistanceMaterial: "distanceRGBA",
      MeshNormalMaterial: "normal",
      MeshBasicMaterial: "basic",
      MeshLambertMaterial: "lambert",
      MeshPhongMaterial: "phong",
      MeshToonMaterial: "toon",
      MeshStandardMaterial: "physical",
      MeshPhysicalMaterial: "physical",
      MeshMatcapMaterial: "matcap",
      LineBasicMaterial: "basic",
      LineDashedMaterial: "dashed",
      PointsMaterial: "points",
      ShadowMaterial: "shadow",
      SpriteMaterial: "sprite",
    };
  function g(M) {
    return (l.add(M), M === 0 ? "uv" : `uv${M}`);
  }
  function m(M, y, C, I, U) {
    let F = I.fog,
      V = U.geometry,
      H = M.isMeshStandardMaterial ? I.environment : null,
      j = (M.isMeshStandardMaterial ? e : t).get(M.envMap || H),
      X = j && j.mapping === Ws ? j.image.height : null,
      tt = x[M.type];
    M.precision !== null &&
      ((p = s.getMaxPrecision(M.precision)),
      p !== M.precision &&
        Rt("WebGLProgram.getParameters:", M.precision, "not supported, using", p, "instead."));
    let nt = V.morphAttributes.position || V.morphAttributes.normal || V.morphAttributes.color,
      gt = nt !== void 0 ? nt.length : 0,
      Bt = 0;
    (V.morphAttributes.position !== void 0 && (Bt = 1),
      V.morphAttributes.normal !== void 0 && (Bt = 2),
      V.morphAttributes.color !== void 0 && (Bt = 3));
    let $t, oe, Yt, q;
    if (tt) {
      let ne = Cn[tt];
      (($t = ne.vertexShader), (oe = ne.fragmentShader));
    } else
      (($t = M.vertexShader),
        (oe = M.fragmentShader),
        c.update(M),
        (Yt = c.getVertexShaderID(M)),
        (q = c.getFragmentShaderID(M)));
    let J = i.getRenderTarget(),
      ut = i.state.buffers.depth.getReversed(),
      It = U.isInstancedMesh === !0,
      _t = U.isBatchedMesh === !0,
      Ot = !!M.map,
      Me = !!M.matcap,
      Vt = !!j,
      de = !!M.aoMap,
      L = !!M.lightMap,
      Gt = !!M.bumpMap,
      Ht = !!M.normalMap,
      he = !!M.displacementMap,
      mt = !!M.emissiveMap,
      me = !!M.metalnessMap,
      bt = !!M.roughnessMap,
      Lt = M.anisotropy > 0,
      R = M.clearcoat > 0,
      S = M.dispersion > 0,
      z = M.iridescence > 0,
      Y = M.sheen > 0,
      $ = M.transmission > 0,
      W = Lt && !!M.anisotropyMap,
      yt = R && !!M.clearcoatMap,
      at = R && !!M.clearcoatNormalMap,
      Mt = R && !!M.clearcoatRoughnessMap,
      xt = z && !!M.iridescenceMap,
      K = z && !!M.iridescenceThicknessMap,
      it = Y && !!M.sheenColorMap,
      wt = Y && !!M.sheenRoughnessMap,
      Tt = !!M.specularMap,
      ht = !!M.specularColorMap,
      Ct = !!M.specularIntensityMap,
      D = $ && !!M.transmissionMap,
      ct = $ && !!M.thicknessMap,
      st = !!M.gradientMap,
      rt = !!M.alphaMap,
      Q = M.alphaTest > 0,
      Z = !!M.alphaHash,
      dt = !!M.extensions,
      Pt = Vn;
    M.toneMapped && (J === null || J.isXRRenderTarget === !0) && (Pt = i.toneMapping);
    let ue = {
      shaderID: tt,
      shaderType: M.type,
      shaderName: M.name,
      vertexShader: $t,
      fragmentShader: oe,
      defines: M.defines,
      customVertexShaderID: Yt,
      customFragmentShaderID: q,
      isRawShaderMaterial: M.isRawShaderMaterial === !0,
      glslVersion: M.glslVersion,
      precision: p,
      batching: _t,
      batchingColor: _t && U._colorsTexture !== null,
      instancing: It,
      instancingColor: It && U.instanceColor !== null,
      instancingMorph: It && U.morphTexture !== null,
      supportsVertexTextures: f,
      outputColorSpace:
        J === null ? i.outputColorSpace : J.isXRRenderTarget === !0 ? J.texture.colorSpace : _i,
      alphaToCoverage: !!M.alphaToCoverage,
      map: Ot,
      matcap: Me,
      envMap: Vt,
      envMapMode: Vt && j.mapping,
      envMapCubeUVHeight: X,
      aoMap: de,
      lightMap: L,
      bumpMap: Gt,
      normalMap: Ht,
      displacementMap: f && he,
      emissiveMap: mt,
      normalMapObjectSpace: Ht && M.normalMapType === _h,
      normalMapTangentSpace: Ht && M.normalMapType === gh,
      metalnessMap: me,
      roughnessMap: bt,
      anisotropy: Lt,
      anisotropyMap: W,
      clearcoat: R,
      clearcoatMap: yt,
      clearcoatNormalMap: at,
      clearcoatRoughnessMap: Mt,
      dispersion: S,
      iridescence: z,
      iridescenceMap: xt,
      iridescenceThicknessMap: K,
      sheen: Y,
      sheenColorMap: it,
      sheenRoughnessMap: wt,
      specularMap: Tt,
      specularColorMap: ht,
      specularIntensityMap: Ct,
      transmission: $,
      transmissionMap: D,
      thicknessMap: ct,
      gradientMap: st,
      opaque: M.transparent === !1 && M.blending === xi && M.alphaToCoverage === !1,
      alphaMap: rt,
      alphaTest: Q,
      alphaHash: Z,
      combine: M.combine,
      mapUv: Ot && g(M.map.channel),
      aoMapUv: de && g(M.aoMap.channel),
      lightMapUv: L && g(M.lightMap.channel),
      bumpMapUv: Gt && g(M.bumpMap.channel),
      normalMapUv: Ht && g(M.normalMap.channel),
      displacementMapUv: he && g(M.displacementMap.channel),
      emissiveMapUv: mt && g(M.emissiveMap.channel),
      metalnessMapUv: me && g(M.metalnessMap.channel),
      roughnessMapUv: bt && g(M.roughnessMap.channel),
      anisotropyMapUv: W && g(M.anisotropyMap.channel),
      clearcoatMapUv: yt && g(M.clearcoatMap.channel),
      clearcoatNormalMapUv: at && g(M.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: Mt && g(M.clearcoatRoughnessMap.channel),
      iridescenceMapUv: xt && g(M.iridescenceMap.channel),
      iridescenceThicknessMapUv: K && g(M.iridescenceThicknessMap.channel),
      sheenColorMapUv: it && g(M.sheenColorMap.channel),
      sheenRoughnessMapUv: wt && g(M.sheenRoughnessMap.channel),
      specularMapUv: Tt && g(M.specularMap.channel),
      specularColorMapUv: ht && g(M.specularColorMap.channel),
      specularIntensityMapUv: Ct && g(M.specularIntensityMap.channel),
      transmissionMapUv: D && g(M.transmissionMap.channel),
      thicknessMapUv: ct && g(M.thicknessMap.channel),
      alphaMapUv: rt && g(M.alphaMap.channel),
      vertexTangents: !!V.attributes.tangent && (Ht || Lt),
      vertexColors: M.vertexColors,
      vertexAlphas:
        M.vertexColors === !0 && !!V.attributes.color && V.attributes.color.itemSize === 4,
      pointsUvs: U.isPoints === !0 && !!V.attributes.uv && (Ot || rt),
      fog: !!F,
      useFog: M.fog === !0,
      fogExp2: !!F && F.isFogExp2,
      flatShading: M.flatShading === !0 && M.wireframe === !1,
      sizeAttenuation: M.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      reversedDepthBuffer: ut,
      skinning: U.isSkinnedMesh === !0,
      morphTargets: V.morphAttributes.position !== void 0,
      morphNormals: V.morphAttributes.normal !== void 0,
      morphColors: V.morphAttributes.color !== void 0,
      morphTargetsCount: gt,
      morphTextureStride: Bt,
      numDirLights: y.directional.length,
      numPointLights: y.point.length,
      numSpotLights: y.spot.length,
      numSpotLightMaps: y.spotLightMap.length,
      numRectAreaLights: y.rectArea.length,
      numHemiLights: y.hemi.length,
      numDirLightShadows: y.directionalShadowMap.length,
      numPointLightShadows: y.pointShadowMap.length,
      numSpotLightShadows: y.spotShadowMap.length,
      numSpotLightShadowsWithMaps: y.numSpotLightShadowsWithMaps,
      numLightProbes: y.numLightProbes,
      numClippingPlanes: o.numPlanes,
      numClipIntersection: o.numIntersection,
      dithering: M.dithering,
      shadowMapEnabled: i.shadowMap.enabled && C.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: Pt,
      decodeVideoTexture:
        Ot && M.map.isVideoTexture === !0 && Zt.getTransfer(M.map.colorSpace) === ee,
      decodeVideoTextureEmissive:
        mt &&
        M.emissiveMap.isVideoTexture === !0 &&
        Zt.getTransfer(M.emissiveMap.colorSpace) === ee,
      premultipliedAlpha: M.premultipliedAlpha,
      doubleSided: M.side === an,
      flipSided: M.side === Re,
      useDepthPacking: M.depthPacking >= 0,
      depthPacking: M.depthPacking || 0,
      index0AttributeName: M.index0AttributeName,
      extensionClipCullDistance:
        dt && M.extensions.clipCullDistance === !0 && n.has("WEBGL_clip_cull_distance"),
      extensionMultiDraw:
        ((dt && M.extensions.multiDraw === !0) || _t) && n.has("WEBGL_multi_draw"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: M.customProgramCacheKey(),
    };
    return (
      (ue.vertexUv1s = l.has(1)),
      (ue.vertexUv2s = l.has(2)),
      (ue.vertexUv3s = l.has(3)),
      l.clear(),
      ue
    );
  }
  function d(M) {
    let y = [];
    if (
      (M.shaderID
        ? y.push(M.shaderID)
        : (y.push(M.customVertexShaderID), y.push(M.customFragmentShaderID)),
      M.defines !== void 0)
    )
      for (let C in M.defines) (y.push(C), y.push(M.defines[C]));
    return (
      M.isRawShaderMaterial === !1 && (_(y, M), v(y, M), y.push(i.outputColorSpace)),
      y.push(M.customProgramCacheKey),
      y.join()
    );
  }
  function _(M, y) {
    (M.push(y.precision),
      M.push(y.outputColorSpace),
      M.push(y.envMapMode),
      M.push(y.envMapCubeUVHeight),
      M.push(y.mapUv),
      M.push(y.alphaMapUv),
      M.push(y.lightMapUv),
      M.push(y.aoMapUv),
      M.push(y.bumpMapUv),
      M.push(y.normalMapUv),
      M.push(y.displacementMapUv),
      M.push(y.emissiveMapUv),
      M.push(y.metalnessMapUv),
      M.push(y.roughnessMapUv),
      M.push(y.anisotropyMapUv),
      M.push(y.clearcoatMapUv),
      M.push(y.clearcoatNormalMapUv),
      M.push(y.clearcoatRoughnessMapUv),
      M.push(y.iridescenceMapUv),
      M.push(y.iridescenceThicknessMapUv),
      M.push(y.sheenColorMapUv),
      M.push(y.sheenRoughnessMapUv),
      M.push(y.specularMapUv),
      M.push(y.specularColorMapUv),
      M.push(y.specularIntensityMapUv),
      M.push(y.transmissionMapUv),
      M.push(y.thicknessMapUv),
      M.push(y.combine),
      M.push(y.fogExp2),
      M.push(y.sizeAttenuation),
      M.push(y.morphTargetsCount),
      M.push(y.morphAttributeCount),
      M.push(y.numDirLights),
      M.push(y.numPointLights),
      M.push(y.numSpotLights),
      M.push(y.numSpotLightMaps),
      M.push(y.numHemiLights),
      M.push(y.numRectAreaLights),
      M.push(y.numDirLightShadows),
      M.push(y.numPointLightShadows),
      M.push(y.numSpotLightShadows),
      M.push(y.numSpotLightShadowsWithMaps),
      M.push(y.numLightProbes),
      M.push(y.shadowMapType),
      M.push(y.toneMapping),
      M.push(y.numClippingPlanes),
      M.push(y.numClipIntersection),
      M.push(y.depthPacking));
  }
  function v(M, y) {
    (a.disableAll(),
      y.supportsVertexTextures && a.enable(0),
      y.instancing && a.enable(1),
      y.instancingColor && a.enable(2),
      y.instancingMorph && a.enable(3),
      y.matcap && a.enable(4),
      y.envMap && a.enable(5),
      y.normalMapObjectSpace && a.enable(6),
      y.normalMapTangentSpace && a.enable(7),
      y.clearcoat && a.enable(8),
      y.iridescence && a.enable(9),
      y.alphaTest && a.enable(10),
      y.vertexColors && a.enable(11),
      y.vertexAlphas && a.enable(12),
      y.vertexUv1s && a.enable(13),
      y.vertexUv2s && a.enable(14),
      y.vertexUv3s && a.enable(15),
      y.vertexTangents && a.enable(16),
      y.anisotropy && a.enable(17),
      y.alphaHash && a.enable(18),
      y.batching && a.enable(19),
      y.dispersion && a.enable(20),
      y.batchingColor && a.enable(21),
      y.gradientMap && a.enable(22),
      M.push(a.mask),
      a.disableAll(),
      y.fog && a.enable(0),
      y.useFog && a.enable(1),
      y.flatShading && a.enable(2),
      y.logarithmicDepthBuffer && a.enable(3),
      y.reversedDepthBuffer && a.enable(4),
      y.skinning && a.enable(5),
      y.morphTargets && a.enable(6),
      y.morphNormals && a.enable(7),
      y.morphColors && a.enable(8),
      y.premultipliedAlpha && a.enable(9),
      y.shadowMapEnabled && a.enable(10),
      y.doubleSided && a.enable(11),
      y.flipSided && a.enable(12),
      y.useDepthPacking && a.enable(13),
      y.dithering && a.enable(14),
      y.transmission && a.enable(15),
      y.sheen && a.enable(16),
      y.opaque && a.enable(17),
      y.pointsUvs && a.enable(18),
      y.decodeVideoTexture && a.enable(19),
      y.decodeVideoTextureEmissive && a.enable(20),
      y.alphaToCoverage && a.enable(21),
      M.push(a.mask));
  }
  function b(M) {
    let y = x[M.type],
      C;
    if (y) {
      let I = Cn[y];
      C = Rh.clone(I.uniforms);
    } else C = M.uniforms;
    return C;
  }
  function T(M, y) {
    let C;
    for (let I = 0, U = h.length; I < U; I++) {
      let F = h[I];
      if (F.cacheKey === y) {
        ((C = F), ++C.usedTimes);
        break;
      }
    }
    return (C === void 0 && ((C = new G0(i, y, M, r)), h.push(C)), C);
  }
  function A(M) {
    if (--M.usedTimes === 0) {
      let y = h.indexOf(M);
      ((h[y] = h[h.length - 1]), h.pop(), M.destroy());
    }
  }
  function E(M) {
    c.remove(M);
  }
  function P() {
    c.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: b,
    acquireProgram: T,
    releaseProgram: A,
    releaseShaderCache: E,
    programs: h,
    dispose: P,
  };
}
function X0() {
  let i = new WeakMap();
  function t(o) {
    return i.has(o);
  }
  function e(o) {
    let a = i.get(o);
    return (a === void 0 && ((a = {}), i.set(o, a)), a);
  }
  function n(o) {
    i.delete(o);
  }
  function s(o, a, c) {
    i.get(o)[a] = c;
  }
  function r() {
    i = new WeakMap();
  }
  return { has: t, get: e, remove: n, update: s, dispose: r };
}
function q0(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.material.id !== t.material.id
        ? i.material.id - t.material.id
        : i.z !== t.z
          ? i.z - t.z
          : i.id - t.id;
}
function $h(i, t) {
  return i.groupOrder !== t.groupOrder
    ? i.groupOrder - t.groupOrder
    : i.renderOrder !== t.renderOrder
      ? i.renderOrder - t.renderOrder
      : i.z !== t.z
        ? t.z - i.z
        : i.id - t.id;
}
function Kh() {
  let i = [],
    t = 0,
    e = [],
    n = [],
    s = [];
  function r() {
    ((t = 0), (e.length = 0), (n.length = 0), (s.length = 0));
  }
  function o(u, f, p, x, g, m) {
    let d = i[t];
    return (
      d === void 0
        ? ((d = {
            id: u.id,
            object: u,
            geometry: f,
            material: p,
            groupOrder: x,
            renderOrder: u.renderOrder,
            z: g,
            group: m,
          }),
          (i[t] = d))
        : ((d.id = u.id),
          (d.object = u),
          (d.geometry = f),
          (d.material = p),
          (d.groupOrder = x),
          (d.renderOrder = u.renderOrder),
          (d.z = g),
          (d.group = m)),
      t++,
      d
    );
  }
  function a(u, f, p, x, g, m) {
    let d = o(u, f, p, x, g, m);
    p.transmission > 0 ? n.push(d) : p.transparent === !0 ? s.push(d) : e.push(d);
  }
  function c(u, f, p, x, g, m) {
    let d = o(u, f, p, x, g, m);
    p.transmission > 0 ? n.unshift(d) : p.transparent === !0 ? s.unshift(d) : e.unshift(d);
  }
  function l(u, f) {
    (e.length > 1 && e.sort(u || q0),
      n.length > 1 && n.sort(f || $h),
      s.length > 1 && s.sort(f || $h));
  }
  function h() {
    for (let u = t, f = i.length; u < f; u++) {
      let p = i[u];
      if (p.id === null) break;
      ((p.id = null),
        (p.object = null),
        (p.geometry = null),
        (p.material = null),
        (p.group = null));
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: a,
    unshift: c,
    finish: h,
    sort: l,
  };
}
function Y0() {
  let i = new WeakMap();
  function t(n, s) {
    let r = i.get(n),
      o;
    return (
      r === void 0
        ? ((o = new Kh()), i.set(n, [o]))
        : s >= r.length
          ? ((o = new Kh()), r.push(o))
          : (o = r[s]),
      o
    );
  }
  function e() {
    i = new WeakMap();
  }
  return { get: t, dispose: e };
}
function Z0() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = { direction: new N(), color: new Kt() };
          break;
        case "SpotLight":
          e = {
            position: new N(),
            direction: new N(),
            color: new Kt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0,
          };
          break;
        case "PointLight":
          e = { position: new N(), color: new Kt(), distance: 0, decay: 0 };
          break;
        case "HemisphereLight":
          e = { direction: new N(), skyColor: new Kt(), groundColor: new Kt() };
          break;
        case "RectAreaLight":
          e = { color: new Kt(), position: new N(), halfWidth: new N(), halfHeight: new N() };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
function J0() {
  let i = {};
  return {
    get: function (t) {
      if (i[t.id] !== void 0) return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Nt(),
          };
          break;
        case "SpotLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Nt(),
          };
          break;
        case "PointLight":
          e = {
            shadowIntensity: 1,
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new Nt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3,
          };
          break;
      }
      return ((i[t.id] = e), e);
    },
  };
}
var $0 = 0;
function K0(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Q0(i) {
  let t = new Z0(),
    e = J0(),
    n = {
      version: 0,
      hash: {
        directionalLength: -1,
        pointLength: -1,
        spotLength: -1,
        rectAreaLength: -1,
        hemiLength: -1,
        numDirectionalShadows: -1,
        numPointShadows: -1,
        numSpotShadows: -1,
        numSpotMaps: -1,
        numLightProbes: -1,
      },
      ambient: [0, 0, 0],
      probe: [],
      directional: [],
      directionalShadow: [],
      directionalShadowMap: [],
      directionalShadowMatrix: [],
      spot: [],
      spotLightMap: [],
      spotShadow: [],
      spotShadowMap: [],
      spotLightMatrix: [],
      rectArea: [],
      rectAreaLTC1: null,
      rectAreaLTC2: null,
      point: [],
      pointShadow: [],
      pointShadowMap: [],
      pointShadowMatrix: [],
      hemi: [],
      numSpotLightShadowsWithMaps: 0,
      numLightProbes: 0,
    };
  for (let l = 0; l < 9; l++) n.probe.push(new N());
  let s = new N(),
    r = new Xt(),
    o = new Xt();
  function a(l) {
    let h = 0,
      u = 0,
      f = 0;
    for (let M = 0; M < 9; M++) n.probe[M].set(0, 0, 0);
    let p = 0,
      x = 0,
      g = 0,
      m = 0,
      d = 0,
      _ = 0,
      v = 0,
      b = 0,
      T = 0,
      A = 0,
      E = 0;
    l.sort(K0);
    for (let M = 0, y = l.length; M < y; M++) {
      let C = l[M],
        I = C.color,
        U = C.intensity,
        F = C.distance,
        V = C.shadow && C.shadow.map ? C.shadow.map.texture : null;
      if (C.isAmbientLight) ((h += I.r * U), (u += I.g * U), (f += I.b * U));
      else if (C.isLightProbe) {
        for (let H = 0; H < 9; H++) n.probe[H].addScaledVector(C.sh.coefficients[H], U);
        E++;
      } else if (C.isDirectionalLight) {
        let H = t.get(C);
        if ((H.color.copy(C.color).multiplyScalar(C.intensity), C.castShadow)) {
          let j = C.shadow,
            X = e.get(C);
          ((X.shadowIntensity = j.intensity),
            (X.shadowBias = j.bias),
            (X.shadowNormalBias = j.normalBias),
            (X.shadowRadius = j.radius),
            (X.shadowMapSize = j.mapSize),
            (n.directionalShadow[p] = X),
            (n.directionalShadowMap[p] = V),
            (n.directionalShadowMatrix[p] = C.shadow.matrix),
            _++);
        }
        ((n.directional[p] = H), p++);
      } else if (C.isSpotLight) {
        let H = t.get(C);
        (H.position.setFromMatrixPosition(C.matrixWorld),
          H.color.copy(I).multiplyScalar(U),
          (H.distance = F),
          (H.coneCos = Math.cos(C.angle)),
          (H.penumbraCos = Math.cos(C.angle * (1 - C.penumbra))),
          (H.decay = C.decay),
          (n.spot[g] = H));
        let j = C.shadow;
        if (
          (C.map && ((n.spotLightMap[T] = C.map), T++, j.updateMatrices(C), C.castShadow && A++),
          (n.spotLightMatrix[g] = j.matrix),
          C.castShadow)
        ) {
          let X = e.get(C);
          ((X.shadowIntensity = j.intensity),
            (X.shadowBias = j.bias),
            (X.shadowNormalBias = j.normalBias),
            (X.shadowRadius = j.radius),
            (X.shadowMapSize = j.mapSize),
            (n.spotShadow[g] = X),
            (n.spotShadowMap[g] = V),
            b++);
        }
        g++;
      } else if (C.isRectAreaLight) {
        let H = t.get(C);
        (H.color.copy(I).multiplyScalar(U),
          H.halfWidth.set(C.width * 0.5, 0, 0),
          H.halfHeight.set(0, C.height * 0.5, 0),
          (n.rectArea[m] = H),
          m++);
      } else if (C.isPointLight) {
        let H = t.get(C);
        if (
          (H.color.copy(C.color).multiplyScalar(C.intensity),
          (H.distance = C.distance),
          (H.decay = C.decay),
          C.castShadow)
        ) {
          let j = C.shadow,
            X = e.get(C);
          ((X.shadowIntensity = j.intensity),
            (X.shadowBias = j.bias),
            (X.shadowNormalBias = j.normalBias),
            (X.shadowRadius = j.radius),
            (X.shadowMapSize = j.mapSize),
            (X.shadowCameraNear = j.camera.near),
            (X.shadowCameraFar = j.camera.far),
            (n.pointShadow[x] = X),
            (n.pointShadowMap[x] = V),
            (n.pointShadowMatrix[x] = C.shadow.matrix),
            v++);
        }
        ((n.point[x] = H), x++);
      } else if (C.isHemisphereLight) {
        let H = t.get(C);
        (H.skyColor.copy(C.color).multiplyScalar(U),
          H.groundColor.copy(C.groundColor).multiplyScalar(U),
          (n.hemi[d] = H),
          d++);
      }
    }
    (m > 0 &&
      (i.has("OES_texture_float_linear") === !0
        ? ((n.rectAreaLTC1 = ot.LTC_FLOAT_1), (n.rectAreaLTC2 = ot.LTC_FLOAT_2))
        : ((n.rectAreaLTC1 = ot.LTC_HALF_1), (n.rectAreaLTC2 = ot.LTC_HALF_2))),
      (n.ambient[0] = h),
      (n.ambient[1] = u),
      (n.ambient[2] = f));
    let P = n.hash;
    (P.directionalLength !== p ||
      P.pointLength !== x ||
      P.spotLength !== g ||
      P.rectAreaLength !== m ||
      P.hemiLength !== d ||
      P.numDirectionalShadows !== _ ||
      P.numPointShadows !== v ||
      P.numSpotShadows !== b ||
      P.numSpotMaps !== T ||
      P.numLightProbes !== E) &&
      ((n.directional.length = p),
      (n.spot.length = g),
      (n.rectArea.length = m),
      (n.point.length = x),
      (n.hemi.length = d),
      (n.directionalShadow.length = _),
      (n.directionalShadowMap.length = _),
      (n.pointShadow.length = v),
      (n.pointShadowMap.length = v),
      (n.spotShadow.length = b),
      (n.spotShadowMap.length = b),
      (n.directionalShadowMatrix.length = _),
      (n.pointShadowMatrix.length = v),
      (n.spotLightMatrix.length = b + T - A),
      (n.spotLightMap.length = T),
      (n.numSpotLightShadowsWithMaps = A),
      (n.numLightProbes = E),
      (P.directionalLength = p),
      (P.pointLength = x),
      (P.spotLength = g),
      (P.rectAreaLength = m),
      (P.hemiLength = d),
      (P.numDirectionalShadows = _),
      (P.numPointShadows = v),
      (P.numSpotShadows = b),
      (P.numSpotMaps = T),
      (P.numLightProbes = E),
      (n.version = $0++));
  }
  function c(l, h) {
    let u = 0,
      f = 0,
      p = 0,
      x = 0,
      g = 0,
      m = h.matrixWorldInverse;
    for (let d = 0, _ = l.length; d < _; d++) {
      let v = l[d];
      if (v.isDirectionalLight) {
        let b = n.directional[u];
        (b.direction.setFromMatrixPosition(v.matrixWorld),
          s.setFromMatrixPosition(v.target.matrixWorld),
          b.direction.sub(s),
          b.direction.transformDirection(m),
          u++);
      } else if (v.isSpotLight) {
        let b = n.spot[p];
        (b.position.setFromMatrixPosition(v.matrixWorld),
          b.position.applyMatrix4(m),
          b.direction.setFromMatrixPosition(v.matrixWorld),
          s.setFromMatrixPosition(v.target.matrixWorld),
          b.direction.sub(s),
          b.direction.transformDirection(m),
          p++);
      } else if (v.isRectAreaLight) {
        let b = n.rectArea[x];
        (b.position.setFromMatrixPosition(v.matrixWorld),
          b.position.applyMatrix4(m),
          o.identity(),
          r.copy(v.matrixWorld),
          r.premultiply(m),
          o.extractRotation(r),
          b.halfWidth.set(v.width * 0.5, 0, 0),
          b.halfHeight.set(0, v.height * 0.5, 0),
          b.halfWidth.applyMatrix4(o),
          b.halfHeight.applyMatrix4(o),
          x++);
      } else if (v.isPointLight) {
        let b = n.point[f];
        (b.position.setFromMatrixPosition(v.matrixWorld), b.position.applyMatrix4(m), f++);
      } else if (v.isHemisphereLight) {
        let b = n.hemi[g];
        (b.direction.setFromMatrixPosition(v.matrixWorld), b.direction.transformDirection(m), g++);
      }
    }
  }
  return { setup: a, setupView: c, state: n };
}
function Qh(i) {
  let t = new Q0(i),
    e = [],
    n = [];
  function s(h) {
    ((l.camera = h), (e.length = 0), (n.length = 0));
  }
  function r(h) {
    e.push(h);
  }
  function o(h) {
    n.push(h);
  }
  function a() {
    t.setup(e);
  }
  function c(h) {
    t.setupView(e, h);
  }
  let l = {
    lightsArray: e,
    shadowsArray: n,
    camera: null,
    lights: t,
    transmissionRenderTarget: {},
  };
  return { init: s, state: l, setupLights: a, setupLightsView: c, pushLight: r, pushShadow: o };
}
function j0(i) {
  let t = new WeakMap();
  function e(s, r = 0) {
    let o = t.get(s),
      a;
    return (
      o === void 0
        ? ((a = new Qh(i)), t.set(s, [a]))
        : r >= o.length
          ? ((a = new Qh(i)), o.push(a))
          : (a = o[r]),
      a
    );
  }
  function n() {
    t = new WeakMap();
  }
  return { get: e, dispose: n };
}
var tx = `void main() {
	gl_Position = vec4( position, 1.0 );
}`,
  ex = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function nx(i, t, e) {
  let n = new zs(),
    s = new Nt(),
    r = new Nt(),
    o = new ve(),
    a = new Hr({ depthPacking: xh }),
    c = new Wr(),
    l = {},
    h = e.maxTextureSize,
    u = { [rn]: Re, [Re]: rn, [an]: an },
    f = new Qe({
      defines: { VSM_SAMPLES: 8 },
      uniforms: {
        shadow_pass: { value: null },
        resolution: { value: new Nt() },
        radius: { value: 4 },
      },
      vertexShader: tx,
      fragmentShader: ex,
    }),
    p = f.clone();
  p.defines.HORIZONTAL_PASS = 1;
  let x = new zn();
  x.setAttribute("position", new Ce(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
  let g = new mn(x, f),
    m = this;
  ((this.enabled = !1), (this.autoUpdate = !0), (this.needsUpdate = !1), (this.type = cc));
  let d = this.type;
  this.render = function (A, E, P) {
    if (m.enabled === !1 || (m.autoUpdate === !1 && m.needsUpdate === !1) || A.length === 0) return;
    let M = i.getRenderTarget(),
      y = i.getActiveCubeFace(),
      C = i.getActiveMipmapLevel(),
      I = i.state;
    (I.setBlending(An),
      I.buffers.depth.getReversed() === !0
        ? I.buffers.color.setClear(0, 0, 0, 0)
        : I.buffers.color.setClear(1, 1, 1, 1),
      I.buffers.depth.setTest(!0),
      I.setScissorTest(!1));
    let U = d !== Tn && this.type === Tn,
      F = d === Tn && this.type !== Tn;
    for (let V = 0, H = A.length; V < H; V++) {
      let j = A[V],
        X = j.shadow;
      if (X === void 0) {
        Rt("WebGLShadowMap:", j, "has no shadow.");
        continue;
      }
      if (X.autoUpdate === !1 && X.needsUpdate === !1) continue;
      s.copy(X.mapSize);
      let tt = X.getFrameExtents();
      if (
        (s.multiply(tt),
        r.copy(X.mapSize),
        (s.x > h || s.y > h) &&
          (s.x > h && ((r.x = Math.floor(h / tt.x)), (s.x = r.x * tt.x), (X.mapSize.x = r.x)),
          s.y > h && ((r.y = Math.floor(h / tt.y)), (s.y = r.y * tt.y), (X.mapSize.y = r.y))),
        X.map === null || U === !0 || F === !0)
      ) {
        let gt = this.type !== Tn ? { minFilter: Xe, magFilter: Xe } : {};
        (X.map !== null && X.map.dispose(),
          (X.map = new Mn(s.x, s.y, gt)),
          (X.map.texture.name = j.name + ".shadowMap"),
          X.camera.updateProjectionMatrix());
      }
      (i.setRenderTarget(X.map), i.clear());
      let nt = X.getViewportCount();
      for (let gt = 0; gt < nt; gt++) {
        let Bt = X.getViewport(gt);
        (o.set(r.x * Bt.x, r.y * Bt.y, r.x * Bt.z, r.y * Bt.w),
          I.viewport(o),
          X.updateMatrices(j, gt),
          (n = X.getFrustum()),
          b(E, P, X.camera, j, this.type));
      }
      (X.isPointLightShadow !== !0 && this.type === Tn && _(X, P), (X.needsUpdate = !1));
    }
    ((d = this.type), (m.needsUpdate = !1), i.setRenderTarget(M, y, C));
  };
  function _(A, E) {
    let P = t.update(g);
    (f.defines.VSM_SAMPLES !== A.blurSamples &&
      ((f.defines.VSM_SAMPLES = A.blurSamples),
      (p.defines.VSM_SAMPLES = A.blurSamples),
      (f.needsUpdate = !0),
      (p.needsUpdate = !0)),
      A.mapPass === null && (A.mapPass = new Mn(s.x, s.y)),
      (f.uniforms.shadow_pass.value = A.map.texture),
      (f.uniforms.resolution.value = A.mapSize),
      (f.uniforms.radius.value = A.radius),
      i.setRenderTarget(A.mapPass),
      i.clear(),
      i.renderBufferDirect(E, null, P, f, g, null),
      (p.uniforms.shadow_pass.value = A.mapPass.texture),
      (p.uniforms.resolution.value = A.mapSize),
      (p.uniforms.radius.value = A.radius),
      i.setRenderTarget(A.map),
      i.clear(),
      i.renderBufferDirect(E, null, P, p, g, null));
  }
  function v(A, E, P, M) {
    let y = null,
      C = P.isPointLight === !0 ? A.customDistanceMaterial : A.customDepthMaterial;
    if (C !== void 0) y = C;
    else if (
      ((y = P.isPointLight === !0 ? c : a),
      (i.localClippingEnabled &&
        E.clipShadows === !0 &&
        Array.isArray(E.clippingPlanes) &&
        E.clippingPlanes.length !== 0) ||
        (E.displacementMap && E.displacementScale !== 0) ||
        (E.alphaMap && E.alphaTest > 0) ||
        (E.map && E.alphaTest > 0) ||
        E.alphaToCoverage === !0)
    ) {
      let I = y.uuid,
        U = E.uuid,
        F = l[I];
      F === void 0 && ((F = {}), (l[I] = F));
      let V = F[U];
      (V === void 0 && ((V = y.clone()), (F[U] = V), E.addEventListener("dispose", T)), (y = V));
    }
    if (
      ((y.visible = E.visible),
      (y.wireframe = E.wireframe),
      M === Tn
        ? (y.side = E.shadowSide !== null ? E.shadowSide : E.side)
        : (y.side = E.shadowSide !== null ? E.shadowSide : u[E.side]),
      (y.alphaMap = E.alphaMap),
      (y.alphaTest = E.alphaToCoverage === !0 ? 0.5 : E.alphaTest),
      (y.map = E.map),
      (y.clipShadows = E.clipShadows),
      (y.clippingPlanes = E.clippingPlanes),
      (y.clipIntersection = E.clipIntersection),
      (y.displacementMap = E.displacementMap),
      (y.displacementScale = E.displacementScale),
      (y.displacementBias = E.displacementBias),
      (y.wireframeLinewidth = E.wireframeLinewidth),
      (y.linewidth = E.linewidth),
      P.isPointLight === !0 && y.isMeshDistanceMaterial === !0)
    ) {
      let I = i.properties.get(y);
      I.light = P;
    }
    return y;
  }
  function b(A, E, P, M, y) {
    if (A.visible === !1) return;
    if (
      A.layers.test(E.layers) &&
      (A.isMesh || A.isLine || A.isPoints) &&
      (A.castShadow || (A.receiveShadow && y === Tn)) &&
      (!A.frustumCulled || n.intersectsObject(A))
    ) {
      A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse, A.matrixWorld);
      let U = t.update(A),
        F = A.material;
      if (Array.isArray(F)) {
        let V = U.groups;
        for (let H = 0, j = V.length; H < j; H++) {
          let X = V[H],
            tt = F[X.materialIndex];
          if (tt && tt.visible) {
            let nt = v(A, tt, M, y);
            (A.onBeforeShadow(i, A, E, P, U, nt, X),
              i.renderBufferDirect(P, null, U, nt, A, X),
              A.onAfterShadow(i, A, E, P, U, nt, X));
          }
        }
      } else if (F.visible) {
        let V = v(A, F, M, y);
        (A.onBeforeShadow(i, A, E, P, U, V, null),
          i.renderBufferDirect(P, null, U, V, A, null),
          A.onAfterShadow(i, A, E, P, U, V, null));
      }
    }
    let I = A.children;
    for (let U = 0, F = I.length; U < F; U++) b(I[U], E, P, M, y);
  }
  function T(A) {
    A.target.removeEventListener("dispose", T);
    for (let P in l) {
      let M = l[P],
        y = A.target.uuid;
      y in M && (M[y].dispose(), delete M[y]);
    }
  }
}
var ix = { [no]: io, [so]: ao, [ro]: co, [gi]: oo, [io]: no, [ao]: so, [co]: ro, [oo]: gi };
function sx(i, t) {
  function e() {
    let D = !1,
      ct = new ve(),
      st = null,
      rt = new ve(0, 0, 0, 0);
    return {
      setMask: function (Q) {
        st !== Q && !D && (i.colorMask(Q, Q, Q, Q), (st = Q));
      },
      setLocked: function (Q) {
        D = Q;
      },
      setClear: function (Q, Z, dt, Pt, ue) {
        (ue === !0 && ((Q *= Pt), (Z *= Pt), (dt *= Pt)),
          ct.set(Q, Z, dt, Pt),
          rt.equals(ct) === !1 && (i.clearColor(Q, Z, dt, Pt), rt.copy(ct)));
      },
      reset: function () {
        ((D = !1), (st = null), rt.set(-1, 0, 0, 0));
      },
    };
  }
  function n() {
    let D = !1,
      ct = !1,
      st = null,
      rt = null,
      Q = null;
    return {
      setReversed: function (Z) {
        if (ct !== Z) {
          let dt = t.get("EXT_clip_control");
          (Z
            ? dt.clipControlEXT(dt.LOWER_LEFT_EXT, dt.ZERO_TO_ONE_EXT)
            : dt.clipControlEXT(dt.LOWER_LEFT_EXT, dt.NEGATIVE_ONE_TO_ONE_EXT),
            (ct = Z));
          let Pt = Q;
          ((Q = null), this.setClear(Pt));
        }
      },
      getReversed: function () {
        return ct;
      },
      setTest: function (Z) {
        Z ? J(i.DEPTH_TEST) : ut(i.DEPTH_TEST);
      },
      setMask: function (Z) {
        st !== Z && !D && (i.depthMask(Z), (st = Z));
      },
      setFunc: function (Z) {
        if ((ct && (Z = ix[Z]), rt !== Z)) {
          switch (Z) {
            case no:
              i.depthFunc(i.NEVER);
              break;
            case io:
              i.depthFunc(i.ALWAYS);
              break;
            case so:
              i.depthFunc(i.LESS);
              break;
            case gi:
              i.depthFunc(i.LEQUAL);
              break;
            case ro:
              i.depthFunc(i.EQUAL);
              break;
            case oo:
              i.depthFunc(i.GEQUAL);
              break;
            case ao:
              i.depthFunc(i.GREATER);
              break;
            case co:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          rt = Z;
        }
      },
      setLocked: function (Z) {
        D = Z;
      },
      setClear: function (Z) {
        Q !== Z && (ct && (Z = 1 - Z), i.clearDepth(Z), (Q = Z));
      },
      reset: function () {
        ((D = !1), (st = null), (rt = null), (Q = null), (ct = !1));
      },
    };
  }
  function s() {
    let D = !1,
      ct = null,
      st = null,
      rt = null,
      Q = null,
      Z = null,
      dt = null,
      Pt = null,
      ue = null;
    return {
      setTest: function (ne) {
        D || (ne ? J(i.STENCIL_TEST) : ut(i.STENCIL_TEST));
      },
      setMask: function (ne) {
        ct !== ne && !D && (i.stencilMask(ne), (ct = ne));
      },
      setFunc: function (ne, _n, hn) {
        (st !== ne || rt !== _n || Q !== hn) &&
          (i.stencilFunc(ne, _n, hn), (st = ne), (rt = _n), (Q = hn));
      },
      setOp: function (ne, _n, hn) {
        (Z !== ne || dt !== _n || Pt !== hn) &&
          (i.stencilOp(ne, _n, hn), (Z = ne), (dt = _n), (Pt = hn));
      },
      setLocked: function (ne) {
        D = ne;
      },
      setClear: function (ne) {
        ue !== ne && (i.clearStencil(ne), (ue = ne));
      },
      reset: function () {
        ((D = !1),
          (ct = null),
          (st = null),
          (rt = null),
          (Q = null),
          (Z = null),
          (dt = null),
          (Pt = null),
          (ue = null));
      },
    };
  }
  let r = new e(),
    o = new n(),
    a = new s(),
    c = new WeakMap(),
    l = new WeakMap(),
    h = {},
    u = {},
    f = new WeakMap(),
    p = [],
    x = null,
    g = !1,
    m = null,
    d = null,
    _ = null,
    v = null,
    b = null,
    T = null,
    A = null,
    E = new Kt(0, 0, 0),
    P = 0,
    M = !1,
    y = null,
    C = null,
    I = null,
    U = null,
    F = null,
    V = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
    H = !1,
    j = 0,
    X = i.getParameter(i.VERSION);
  X.indexOf("WebGL") !== -1
    ? ((j = parseFloat(/^WebGL (\d)/.exec(X)[1])), (H = j >= 1))
    : X.indexOf("OpenGL ES") !== -1 &&
      ((j = parseFloat(/^OpenGL ES (\d)/.exec(X)[1])), (H = j >= 2));
  let tt = null,
    nt = {},
    gt = i.getParameter(i.SCISSOR_BOX),
    Bt = i.getParameter(i.VIEWPORT),
    $t = new ve().fromArray(gt),
    oe = new ve().fromArray(Bt);
  function Yt(D, ct, st, rt) {
    let Q = new Uint8Array(4),
      Z = i.createTexture();
    (i.bindTexture(D, Z),
      i.texParameteri(D, i.TEXTURE_MIN_FILTER, i.NEAREST),
      i.texParameteri(D, i.TEXTURE_MAG_FILTER, i.NEAREST));
    for (let dt = 0; dt < st; dt++)
      D === i.TEXTURE_3D || D === i.TEXTURE_2D_ARRAY
        ? i.texImage3D(ct, 0, i.RGBA, 1, 1, rt, 0, i.RGBA, i.UNSIGNED_BYTE, Q)
        : i.texImage2D(ct + dt, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Q);
    return Z;
  }
  let q = {};
  ((q[i.TEXTURE_2D] = Yt(i.TEXTURE_2D, i.TEXTURE_2D, 1)),
    (q[i.TEXTURE_CUBE_MAP] = Yt(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6)),
    (q[i.TEXTURE_2D_ARRAY] = Yt(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1)),
    (q[i.TEXTURE_3D] = Yt(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)),
    r.setClear(0, 0, 0, 1),
    o.setClear(1),
    a.setClear(0),
    J(i.DEPTH_TEST),
    o.setFunc(gi),
    Gt(!1),
    Ht(ac),
    J(i.CULL_FACE),
    de(An));
  function J(D) {
    h[D] !== !0 && (i.enable(D), (h[D] = !0));
  }
  function ut(D) {
    h[D] !== !1 && (i.disable(D), (h[D] = !1));
  }
  function It(D, ct) {
    return u[D] !== ct
      ? (i.bindFramebuffer(D, ct),
        (u[D] = ct),
        D === i.DRAW_FRAMEBUFFER && (u[i.FRAMEBUFFER] = ct),
        D === i.FRAMEBUFFER && (u[i.DRAW_FRAMEBUFFER] = ct),
        !0)
      : !1;
  }
  function _t(D, ct) {
    let st = p,
      rt = !1;
    if (D) {
      ((st = f.get(ct)), st === void 0 && ((st = []), f.set(ct, st)));
      let Q = D.textures;
      if (st.length !== Q.length || st[0] !== i.COLOR_ATTACHMENT0) {
        for (let Z = 0, dt = Q.length; Z < dt; Z++) st[Z] = i.COLOR_ATTACHMENT0 + Z;
        ((st.length = Q.length), (rt = !0));
      }
    } else st[0] !== i.BACK && ((st[0] = i.BACK), (rt = !0));
    rt && i.drawBuffers(st);
  }
  function Ot(D) {
    return x !== D ? (i.useProgram(D), (x = D), !0) : !1;
  }
  let Me = { [Kn]: i.FUNC_ADD, [Gl]: i.FUNC_SUBTRACT, [Hl]: i.FUNC_REVERSE_SUBTRACT };
  ((Me[Wl] = i.MIN), (Me[Xl] = i.MAX));
  let Vt = {
    [ql]: i.ZERO,
    [Yl]: i.ONE,
    [Zl]: i.SRC_COLOR,
    [Ir]: i.SRC_ALPHA,
    [th]: i.SRC_ALPHA_SATURATE,
    [Ql]: i.DST_COLOR,
    [$l]: i.DST_ALPHA,
    [Jl]: i.ONE_MINUS_SRC_COLOR,
    [Pr]: i.ONE_MINUS_SRC_ALPHA,
    [jl]: i.ONE_MINUS_DST_COLOR,
    [Kl]: i.ONE_MINUS_DST_ALPHA,
    [eh]: i.CONSTANT_COLOR,
    [nh]: i.ONE_MINUS_CONSTANT_COLOR,
    [ih]: i.CONSTANT_ALPHA,
    [sh]: i.ONE_MINUS_CONSTANT_ALPHA,
  };
  function de(D, ct, st, rt, Q, Z, dt, Pt, ue, ne) {
    if (D === An) {
      g === !0 && (ut(i.BLEND), (g = !1));
      return;
    }
    if ((g === !1 && (J(i.BLEND), (g = !0)), D !== kl)) {
      if (D !== m || ne !== M) {
        if (((d !== Kn || b !== Kn) && (i.blendEquation(i.FUNC_ADD), (d = Kn), (b = Kn)), ne))
          switch (D) {
            case xi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case lc:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case hc:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case uc:
              i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
              break;
            default:
              zt("WebGLState: Invalid blending: ", D);
              break;
          }
        else
          switch (D) {
            case xi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case lc:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
              break;
            case hc:
              zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
              break;
            case uc:
              zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
              break;
            default:
              zt("WebGLState: Invalid blending: ", D);
              break;
          }
        ((_ = null),
          (v = null),
          (T = null),
          (A = null),
          E.set(0, 0, 0),
          (P = 0),
          (m = D),
          (M = ne));
      }
      return;
    }
    ((Q = Q || ct),
      (Z = Z || st),
      (dt = dt || rt),
      (ct !== d || Q !== b) && (i.blendEquationSeparate(Me[ct], Me[Q]), (d = ct), (b = Q)),
      (st !== _ || rt !== v || Z !== T || dt !== A) &&
        (i.blendFuncSeparate(Vt[st], Vt[rt], Vt[Z], Vt[dt]), (_ = st), (v = rt), (T = Z), (A = dt)),
      (Pt.equals(E) === !1 || ue !== P) &&
        (i.blendColor(Pt.r, Pt.g, Pt.b, ue), E.copy(Pt), (P = ue)),
      (m = D),
      (M = !1));
  }
  function L(D, ct) {
    D.side === an ? ut(i.CULL_FACE) : J(i.CULL_FACE);
    let st = D.side === Re;
    (ct && (st = !st),
      Gt(st),
      D.blending === xi && D.transparent === !1
        ? de(An)
        : de(
            D.blending,
            D.blendEquation,
            D.blendSrc,
            D.blendDst,
            D.blendEquationAlpha,
            D.blendSrcAlpha,
            D.blendDstAlpha,
            D.blendColor,
            D.blendAlpha,
            D.premultipliedAlpha,
          ),
      o.setFunc(D.depthFunc),
      o.setTest(D.depthTest),
      o.setMask(D.depthWrite),
      r.setMask(D.colorWrite));
    let rt = D.stencilWrite;
    (a.setTest(rt),
      rt &&
        (a.setMask(D.stencilWriteMask),
        a.setFunc(D.stencilFunc, D.stencilRef, D.stencilFuncMask),
        a.setOp(D.stencilFail, D.stencilZFail, D.stencilZPass)),
      mt(D.polygonOffset, D.polygonOffsetFactor, D.polygonOffsetUnits),
      D.alphaToCoverage === !0 ? J(i.SAMPLE_ALPHA_TO_COVERAGE) : ut(i.SAMPLE_ALPHA_TO_COVERAGE));
  }
  function Gt(D) {
    y !== D && (D ? i.frontFace(i.CW) : i.frontFace(i.CCW), (y = D));
  }
  function Ht(D) {
    (D !== Ol
      ? (J(i.CULL_FACE),
        D !== C &&
          (D === ac
            ? i.cullFace(i.BACK)
            : D === zl
              ? i.cullFace(i.FRONT)
              : i.cullFace(i.FRONT_AND_BACK)))
      : ut(i.CULL_FACE),
      (C = D));
  }
  function he(D) {
    D !== I && (H && i.lineWidth(D), (I = D));
  }
  function mt(D, ct, st) {
    D
      ? (J(i.POLYGON_OFFSET_FILL),
        (U !== ct || F !== st) && (i.polygonOffset(ct, st), (U = ct), (F = st)))
      : ut(i.POLYGON_OFFSET_FILL);
  }
  function me(D) {
    D ? J(i.SCISSOR_TEST) : ut(i.SCISSOR_TEST);
  }
  function bt(D) {
    (D === void 0 && (D = i.TEXTURE0 + V - 1), tt !== D && (i.activeTexture(D), (tt = D)));
  }
  function Lt(D, ct, st) {
    st === void 0 && (tt === null ? (st = i.TEXTURE0 + V - 1) : (st = tt));
    let rt = nt[st];
    (rt === void 0 && ((rt = { type: void 0, texture: void 0 }), (nt[st] = rt)),
      (rt.type !== D || rt.texture !== ct) &&
        (tt !== st && (i.activeTexture(st), (tt = st)),
        i.bindTexture(D, ct || q[D]),
        (rt.type = D),
        (rt.texture = ct)));
  }
  function R() {
    let D = nt[tt];
    D !== void 0 &&
      D.type !== void 0 &&
      (i.bindTexture(D.type, null), (D.type = void 0), (D.texture = void 0));
  }
  function S() {
    try {
      i.compressedTexImage2D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function z() {
    try {
      i.compressedTexImage3D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function Y() {
    try {
      i.texSubImage2D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function $() {
    try {
      i.texSubImage3D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function W() {
    try {
      i.compressedTexSubImage2D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function yt() {
    try {
      i.compressedTexSubImage3D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function at() {
    try {
      i.texStorage2D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function Mt() {
    try {
      i.texStorage3D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function xt() {
    try {
      i.texImage2D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function K() {
    try {
      i.texImage3D(...arguments);
    } catch (D) {
      D("WebGLState:", D);
    }
  }
  function it(D) {
    $t.equals(D) === !1 && (i.scissor(D.x, D.y, D.z, D.w), $t.copy(D));
  }
  function wt(D) {
    oe.equals(D) === !1 && (i.viewport(D.x, D.y, D.z, D.w), oe.copy(D));
  }
  function Tt(D, ct) {
    let st = l.get(ct);
    st === void 0 && ((st = new WeakMap()), l.set(ct, st));
    let rt = st.get(D);
    rt === void 0 && ((rt = i.getUniformBlockIndex(ct, D.name)), st.set(D, rt));
  }
  function ht(D, ct) {
    let rt = l.get(ct).get(D);
    c.get(ct) !== rt && (i.uniformBlockBinding(ct, rt, D.__bindingPointIndex), c.set(ct, rt));
  }
  function Ct() {
    (i.disable(i.BLEND),
      i.disable(i.CULL_FACE),
      i.disable(i.DEPTH_TEST),
      i.disable(i.POLYGON_OFFSET_FILL),
      i.disable(i.SCISSOR_TEST),
      i.disable(i.STENCIL_TEST),
      i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),
      i.blendEquation(i.FUNC_ADD),
      i.blendFunc(i.ONE, i.ZERO),
      i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO),
      i.blendColor(0, 0, 0, 0),
      i.colorMask(!0, !0, !0, !0),
      i.clearColor(0, 0, 0, 0),
      i.depthMask(!0),
      i.depthFunc(i.LESS),
      o.setReversed(!1),
      i.clearDepth(1),
      i.stencilMask(4294967295),
      i.stencilFunc(i.ALWAYS, 0, 4294967295),
      i.stencilOp(i.KEEP, i.KEEP, i.KEEP),
      i.clearStencil(0),
      i.cullFace(i.BACK),
      i.frontFace(i.CCW),
      i.polygonOffset(0, 0),
      i.activeTexture(i.TEXTURE0),
      i.bindFramebuffer(i.FRAMEBUFFER, null),
      i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
      i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
      i.useProgram(null),
      i.lineWidth(1),
      i.scissor(0, 0, i.canvas.width, i.canvas.height),
      i.viewport(0, 0, i.canvas.width, i.canvas.height),
      (h = {}),
      (tt = null),
      (nt = {}),
      (u = {}),
      (f = new WeakMap()),
      (p = []),
      (x = null),
      (g = !1),
      (m = null),
      (d = null),
      (_ = null),
      (v = null),
      (b = null),
      (T = null),
      (A = null),
      (E = new Kt(0, 0, 0)),
      (P = 0),
      (M = !1),
      (y = null),
      (C = null),
      (I = null),
      (U = null),
      (F = null),
      $t.set(0, 0, i.canvas.width, i.canvas.height),
      oe.set(0, 0, i.canvas.width, i.canvas.height),
      r.reset(),
      o.reset(),
      a.reset());
  }
  return {
    buffers: { color: r, depth: o, stencil: a },
    enable: J,
    disable: ut,
    bindFramebuffer: It,
    drawBuffers: _t,
    useProgram: Ot,
    setBlending: de,
    setMaterial: L,
    setFlipSided: Gt,
    setCullFace: Ht,
    setLineWidth: he,
    setPolygonOffset: mt,
    setScissorTest: me,
    activeTexture: bt,
    bindTexture: Lt,
    unbindTexture: R,
    compressedTexImage2D: S,
    compressedTexImage3D: z,
    texImage2D: xt,
    texImage3D: K,
    updateUBOMapping: Tt,
    uniformBlockBinding: ht,
    texStorage2D: at,
    texStorage3D: Mt,
    texSubImage2D: Y,
    texSubImage3D: $,
    compressedTexSubImage2D: W,
    compressedTexSubImage3D: yt,
    scissor: it,
    viewport: wt,
    reset: Ct,
  };
}
function rx(i, t, e, n, s, r, o) {
  let a = t.has("WEBGL_multisampled_render_to_texture")
      ? t.get("WEBGL_multisampled_render_to_texture")
      : null,
    c = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent),
    l = new Nt(),
    h = new WeakMap(),
    u,
    f = new WeakMap(),
    p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {}
  function x(R, S) {
    return p ? new OffscreenCanvas(R, S) : Ps("canvas");
  }
  function g(R, S, z) {
    let Y = 1,
      $ = Lt(R);
    if ((($.width > z || $.height > z) && (Y = z / Math.max($.width, $.height)), Y < 1))
      if (
        (typeof HTMLImageElement < "u" && R instanceof HTMLImageElement) ||
        (typeof HTMLCanvasElement < "u" && R instanceof HTMLCanvasElement) ||
        (typeof ImageBitmap < "u" && R instanceof ImageBitmap) ||
        (typeof VideoFrame < "u" && R instanceof VideoFrame)
      ) {
        let W = Math.floor(Y * $.width),
          yt = Math.floor(Y * $.height);
        u === void 0 && (u = x(W, yt));
        let at = S ? x(W, yt) : u;
        return (
          (at.width = W),
          (at.height = yt),
          at.getContext("2d").drawImage(R, 0, 0, W, yt),
          Rt(
            "WebGLRenderer: Texture has been resized from (" +
              $.width +
              "x" +
              $.height +
              ") to (" +
              W +
              "x" +
              yt +
              ").",
          ),
          at
        );
      } else
        return (
          "data" in R &&
            Rt(
              "WebGLRenderer: Image in DataTexture is too big (" + $.width + "x" + $.height + ").",
            ),
          R
        );
    return R;
  }
  function m(R) {
    return R.generateMipmaps;
  }
  function d(R) {
    i.generateMipmap(R);
  }
  function _(R) {
    return R.isWebGLCubeRenderTarget
      ? i.TEXTURE_CUBE_MAP
      : R.isWebGL3DRenderTarget
        ? i.TEXTURE_3D
        : R.isWebGLArrayRenderTarget || R.isCompressedArrayTexture
          ? i.TEXTURE_2D_ARRAY
          : i.TEXTURE_2D;
  }
  function v(R, S, z, Y, $ = !1) {
    if (R !== null) {
      if (i[R] !== void 0) return i[R];
      Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + R + "'");
    }
    let W = S;
    if (
      (S === i.RED &&
        (z === i.FLOAT && (W = i.R32F),
        z === i.HALF_FLOAT && (W = i.R16F),
        z === i.UNSIGNED_BYTE && (W = i.R8)),
      S === i.RED_INTEGER &&
        (z === i.UNSIGNED_BYTE && (W = i.R8UI),
        z === i.UNSIGNED_SHORT && (W = i.R16UI),
        z === i.UNSIGNED_INT && (W = i.R32UI),
        z === i.BYTE && (W = i.R8I),
        z === i.SHORT && (W = i.R16I),
        z === i.INT && (W = i.R32I)),
      S === i.RG &&
        (z === i.FLOAT && (W = i.RG32F),
        z === i.HALF_FLOAT && (W = i.RG16F),
        z === i.UNSIGNED_BYTE && (W = i.RG8)),
      S === i.RG_INTEGER &&
        (z === i.UNSIGNED_BYTE && (W = i.RG8UI),
        z === i.UNSIGNED_SHORT && (W = i.RG16UI),
        z === i.UNSIGNED_INT && (W = i.RG32UI),
        z === i.BYTE && (W = i.RG8I),
        z === i.SHORT && (W = i.RG16I),
        z === i.INT && (W = i.RG32I)),
      S === i.RGB_INTEGER &&
        (z === i.UNSIGNED_BYTE && (W = i.RGB8UI),
        z === i.UNSIGNED_SHORT && (W = i.RGB16UI),
        z === i.UNSIGNED_INT && (W = i.RGB32UI),
        z === i.BYTE && (W = i.RGB8I),
        z === i.SHORT && (W = i.RGB16I),
        z === i.INT && (W = i.RGB32I)),
      S === i.RGBA_INTEGER &&
        (z === i.UNSIGNED_BYTE && (W = i.RGBA8UI),
        z === i.UNSIGNED_SHORT && (W = i.RGBA16UI),
        z === i.UNSIGNED_INT && (W = i.RGBA32UI),
        z === i.BYTE && (W = i.RGBA8I),
        z === i.SHORT && (W = i.RGBA16I),
        z === i.INT && (W = i.RGBA32I)),
      S === i.RGB &&
        (z === i.UNSIGNED_INT_5_9_9_9_REV && (W = i.RGB9_E5),
        z === i.UNSIGNED_INT_10F_11F_11F_REV && (W = i.R11F_G11F_B10F)),
      S === i.RGBA)
    ) {
      let yt = $ ? Rs : Zt.getTransfer(Y);
      (z === i.FLOAT && (W = i.RGBA32F),
        z === i.HALF_FLOAT && (W = i.RGBA16F),
        z === i.UNSIGNED_BYTE && (W = yt === ee ? i.SRGB8_ALPHA8 : i.RGBA8),
        z === i.UNSIGNED_SHORT_4_4_4_4 && (W = i.RGBA4),
        z === i.UNSIGNED_SHORT_5_5_5_1 && (W = i.RGB5_A1));
    }
    return (
      (W === i.R16F ||
        W === i.R32F ||
        W === i.RG16F ||
        W === i.RG32F ||
        W === i.RGBA16F ||
        W === i.RGBA32F) &&
        t.get("EXT_color_buffer_float"),
      W
    );
  }
  function b(R, S) {
    let z;
    return (
      R
        ? S === null || S === ei || S === ss
          ? (z = i.DEPTH24_STENCIL8)
          : S === En
            ? (z = i.DEPTH32F_STENCIL8)
            : S === is &&
              ((z = i.DEPTH24_STENCIL8),
              Rt(
                "DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.",
              ))
        : S === null || S === ei || S === ss
          ? (z = i.DEPTH_COMPONENT24)
          : S === En
            ? (z = i.DEPTH_COMPONENT32F)
            : S === is && (z = i.DEPTH_COMPONENT16),
      z
    );
  }
  function T(R, S) {
    return m(R) === !0 || (R.isFramebufferTexture && R.minFilter !== Xe && R.minFilter !== Ke)
      ? Math.log2(Math.max(S.width, S.height)) + 1
      : R.mipmaps !== void 0 && R.mipmaps.length > 0
        ? R.mipmaps.length
        : R.isCompressedTexture && Array.isArray(R.image)
          ? S.mipmaps.length
          : 1;
  }
  function A(R) {
    let S = R.target;
    (S.removeEventListener("dispose", A), P(S), S.isVideoTexture && h.delete(S));
  }
  function E(R) {
    let S = R.target;
    (S.removeEventListener("dispose", E), y(S));
  }
  function P(R) {
    let S = n.get(R);
    if (S.__webglInit === void 0) return;
    let z = R.source,
      Y = f.get(z);
    if (Y) {
      let $ = Y[S.__cacheKey];
      ($.usedTimes--, $.usedTimes === 0 && M(R), Object.keys(Y).length === 0 && f.delete(z));
    }
    n.remove(R);
  }
  function M(R) {
    let S = n.get(R);
    i.deleteTexture(S.__webglTexture);
    let z = R.source,
      Y = f.get(z);
    (delete Y[S.__cacheKey], o.memory.textures--);
  }
  function y(R) {
    let S = n.get(R);
    if (
      (R.depthTexture && (R.depthTexture.dispose(), n.remove(R.depthTexture)),
      R.isWebGLCubeRenderTarget)
    )
      for (let Y = 0; Y < 6; Y++) {
        if (Array.isArray(S.__webglFramebuffer[Y]))
          for (let $ = 0; $ < S.__webglFramebuffer[Y].length; $++)
            i.deleteFramebuffer(S.__webglFramebuffer[Y][$]);
        else i.deleteFramebuffer(S.__webglFramebuffer[Y]);
        S.__webglDepthbuffer && i.deleteRenderbuffer(S.__webglDepthbuffer[Y]);
      }
    else {
      if (Array.isArray(S.__webglFramebuffer))
        for (let Y = 0; Y < S.__webglFramebuffer.length; Y++)
          i.deleteFramebuffer(S.__webglFramebuffer[Y]);
      else i.deleteFramebuffer(S.__webglFramebuffer);
      if (
        (S.__webglDepthbuffer && i.deleteRenderbuffer(S.__webglDepthbuffer),
        S.__webglMultisampledFramebuffer && i.deleteFramebuffer(S.__webglMultisampledFramebuffer),
        S.__webglColorRenderbuffer)
      )
        for (let Y = 0; Y < S.__webglColorRenderbuffer.length; Y++)
          S.__webglColorRenderbuffer[Y] && i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);
      S.__webglDepthRenderbuffer && i.deleteRenderbuffer(S.__webglDepthRenderbuffer);
    }
    let z = R.textures;
    for (let Y = 0, $ = z.length; Y < $; Y++) {
      let W = n.get(z[Y]);
      (W.__webglTexture && (i.deleteTexture(W.__webglTexture), o.memory.textures--),
        n.remove(z[Y]));
    }
    n.remove(R);
  }
  let C = 0;
  function I() {
    C = 0;
  }
  function U() {
    let R = C;
    return (
      R >= s.maxTextures &&
        Rt(
          "WebGLTextures: Trying to use " +
            R +
            " texture units while this GPU supports only " +
            s.maxTextures,
        ),
      (C += 1),
      R
    );
  }
  function F(R) {
    let S = [];
    return (
      S.push(R.wrapS),
      S.push(R.wrapT),
      S.push(R.wrapR || 0),
      S.push(R.magFilter),
      S.push(R.minFilter),
      S.push(R.anisotropy),
      S.push(R.internalFormat),
      S.push(R.format),
      S.push(R.type),
      S.push(R.generateMipmaps),
      S.push(R.premultiplyAlpha),
      S.push(R.flipY),
      S.push(R.unpackAlignment),
      S.push(R.colorSpace),
      S.join()
    );
  }
  function V(R, S) {
    let z = n.get(R);
    if (
      (R.isVideoTexture && me(R),
      R.isRenderTargetTexture === !1 &&
        R.isExternalTexture !== !0 &&
        R.version > 0 &&
        z.__version !== R.version)
    ) {
      let Y = R.image;
      if (Y === null) Rt("WebGLRenderer: Texture marked for update but no image data found.");
      else if (Y.complete === !1)
        Rt("WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        q(z, R, S);
        return;
      }
    } else R.isExternalTexture && (z.__webglTexture = R.sourceTexture ? R.sourceTexture : null);
    e.bindTexture(i.TEXTURE_2D, z.__webglTexture, i.TEXTURE0 + S);
  }
  function H(R, S) {
    let z = n.get(R);
    if (R.isRenderTargetTexture === !1 && R.version > 0 && z.__version !== R.version) {
      q(z, R, S);
      return;
    } else R.isExternalTexture && (z.__webglTexture = R.sourceTexture ? R.sourceTexture : null);
    e.bindTexture(i.TEXTURE_2D_ARRAY, z.__webglTexture, i.TEXTURE0 + S);
  }
  function j(R, S) {
    let z = n.get(R);
    if (R.isRenderTargetTexture === !1 && R.version > 0 && z.__version !== R.version) {
      q(z, R, S);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, z.__webglTexture, i.TEXTURE0 + S);
  }
  function X(R, S) {
    let z = n.get(R);
    if (R.version > 0 && z.__version !== R.version) {
      J(z, R, S);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, z.__webglTexture, i.TEXTURE0 + S);
  }
  let tt = { [Lr]: i.REPEAT, [vn]: i.CLAMP_TO_EDGE, [Dr]: i.MIRRORED_REPEAT },
    nt = {
      [Xe]: i.NEAREST,
      [ph]: i.NEAREST_MIPMAP_NEAREST,
      [Xs]: i.NEAREST_MIPMAP_LINEAR,
      [Ke]: i.LINEAR,
      [uo]: i.LINEAR_MIPMAP_NEAREST,
      [ti]: i.LINEAR_MIPMAP_LINEAR,
    },
    gt = {
      [yh]: i.NEVER,
      [Ah]: i.ALWAYS,
      [vh]: i.LESS,
      [bc]: i.LEQUAL,
      [bh]: i.EQUAL,
      [Th]: i.GEQUAL,
      [Mh]: i.GREATER,
      [Sh]: i.NOTEQUAL,
    };
  function Bt(R, S) {
    if (
      (S.type === En &&
        t.has("OES_texture_float_linear") === !1 &&
        (S.magFilter === Ke ||
          S.magFilter === uo ||
          S.magFilter === Xs ||
          S.magFilter === ti ||
          S.minFilter === Ke ||
          S.minFilter === uo ||
          S.minFilter === Xs ||
          S.minFilter === ti) &&
        Rt(
          "WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.",
        ),
      i.texParameteri(R, i.TEXTURE_WRAP_S, tt[S.wrapS]),
      i.texParameteri(R, i.TEXTURE_WRAP_T, tt[S.wrapT]),
      (R === i.TEXTURE_3D || R === i.TEXTURE_2D_ARRAY) &&
        i.texParameteri(R, i.TEXTURE_WRAP_R, tt[S.wrapR]),
      i.texParameteri(R, i.TEXTURE_MAG_FILTER, nt[S.magFilter]),
      i.texParameteri(R, i.TEXTURE_MIN_FILTER, nt[S.minFilter]),
      S.compareFunction &&
        (i.texParameteri(R, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE),
        i.texParameteri(R, i.TEXTURE_COMPARE_FUNC, gt[S.compareFunction])),
      t.has("EXT_texture_filter_anisotropic") === !0)
    ) {
      if (
        S.magFilter === Xe ||
        (S.minFilter !== Xs && S.minFilter !== ti) ||
        (S.type === En && t.has("OES_texture_float_linear") === !1)
      )
        return;
      if (S.anisotropy > 1 || n.get(S).__currentAnisotropy) {
        let z = t.get("EXT_texture_filter_anisotropic");
        (i.texParameterf(
          R,
          z.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(S.anisotropy, s.getMaxAnisotropy()),
        ),
          (n.get(S).__currentAnisotropy = S.anisotropy));
      }
    }
  }
  function $t(R, S) {
    let z = !1;
    R.__webglInit === void 0 && ((R.__webglInit = !0), S.addEventListener("dispose", A));
    let Y = S.source,
      $ = f.get(Y);
    $ === void 0 && (($ = {}), f.set(Y, $));
    let W = F(S);
    if (W !== R.__cacheKey) {
      ($[W] === void 0 &&
        (($[W] = { texture: i.createTexture(), usedTimes: 0 }), o.memory.textures++, (z = !0)),
        $[W].usedTimes++);
      let yt = $[R.__cacheKey];
      (yt !== void 0 && ($[R.__cacheKey].usedTimes--, yt.usedTimes === 0 && M(S)),
        (R.__cacheKey = W),
        (R.__webglTexture = $[W].texture));
    }
    return z;
  }
  function oe(R, S, z) {
    return Math.floor(Math.floor(R / z) / S);
  }
  function Yt(R, S, z, Y) {
    let W = R.updateRanges;
    if (W.length === 0) e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, S.width, S.height, z, Y, S.data);
    else {
      W.sort((K, it) => K.start - it.start);
      let yt = 0;
      for (let K = 1; K < W.length; K++) {
        let it = W[yt],
          wt = W[K],
          Tt = it.start + it.count,
          ht = oe(wt.start, S.width, 4),
          Ct = oe(it.start, S.width, 4);
        wt.start <= Tt + 1 && ht === Ct && oe(wt.start + wt.count - 1, S.width, 4) === ht
          ? (it.count = Math.max(it.count, wt.start + wt.count - it.start))
          : (++yt, (W[yt] = wt));
      }
      W.length = yt + 1;
      let at = i.getParameter(i.UNPACK_ROW_LENGTH),
        Mt = i.getParameter(i.UNPACK_SKIP_PIXELS),
        xt = i.getParameter(i.UNPACK_SKIP_ROWS);
      i.pixelStorei(i.UNPACK_ROW_LENGTH, S.width);
      for (let K = 0, it = W.length; K < it; K++) {
        let wt = W[K],
          Tt = Math.floor(wt.start / 4),
          ht = Math.ceil(wt.count / 4),
          Ct = Tt % S.width,
          D = Math.floor(Tt / S.width),
          ct = ht,
          st = 1;
        (i.pixelStorei(i.UNPACK_SKIP_PIXELS, Ct),
          i.pixelStorei(i.UNPACK_SKIP_ROWS, D),
          e.texSubImage2D(i.TEXTURE_2D, 0, Ct, D, ct, st, z, Y, S.data));
      }
      (R.clearUpdateRanges(),
        i.pixelStorei(i.UNPACK_ROW_LENGTH, at),
        i.pixelStorei(i.UNPACK_SKIP_PIXELS, Mt),
        i.pixelStorei(i.UNPACK_SKIP_ROWS, xt));
    }
  }
  function q(R, S, z) {
    let Y = i.TEXTURE_2D;
    ((S.isDataArrayTexture || S.isCompressedArrayTexture) && (Y = i.TEXTURE_2D_ARRAY),
      S.isData3DTexture && (Y = i.TEXTURE_3D));
    let $ = $t(R, S),
      W = S.source;
    e.bindTexture(Y, R.__webglTexture, i.TEXTURE0 + z);
    let yt = n.get(W);
    if (W.version !== yt.__version || $ === !0) {
      e.activeTexture(i.TEXTURE0 + z);
      let at = Zt.getPrimaries(Zt.workingColorSpace),
        Mt = S.colorSpace === kn ? null : Zt.getPrimaries(S.colorSpace),
        xt = S.colorSpace === kn || at === Mt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, S.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, S.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, xt));
      let K = g(S.image, !1, s.maxTextureSize);
      K = bt(S, K);
      let it = r.convert(S.format, S.colorSpace),
        wt = r.convert(S.type),
        Tt = v(S.internalFormat, it, wt, S.colorSpace, S.isVideoTexture);
      Bt(Y, S);
      let ht,
        Ct = S.mipmaps,
        D = S.isVideoTexture !== !0,
        ct = yt.__version === void 0 || $ === !0,
        st = W.dataReady,
        rt = T(S, K);
      if (S.isDepthTexture)
        ((Tt = b(S.format === rs, S.type)),
          ct &&
            (D
              ? e.texStorage2D(i.TEXTURE_2D, 1, Tt, K.width, K.height)
              : e.texImage2D(i.TEXTURE_2D, 0, Tt, K.width, K.height, 0, it, wt, null)));
      else if (S.isDataTexture)
        if (Ct.length > 0) {
          D && ct && e.texStorage2D(i.TEXTURE_2D, rt, Tt, Ct[0].width, Ct[0].height);
          for (let Q = 0, Z = Ct.length; Q < Z; Q++)
            ((ht = Ct[Q]),
              D
                ? st && e.texSubImage2D(i.TEXTURE_2D, Q, 0, 0, ht.width, ht.height, it, wt, ht.data)
                : e.texImage2D(i.TEXTURE_2D, Q, Tt, ht.width, ht.height, 0, it, wt, ht.data));
          S.generateMipmaps = !1;
        } else
          D
            ? (ct && e.texStorage2D(i.TEXTURE_2D, rt, Tt, K.width, K.height),
              st && Yt(S, K, it, wt))
            : e.texImage2D(i.TEXTURE_2D, 0, Tt, K.width, K.height, 0, it, wt, K.data);
      else if (S.isCompressedTexture)
        if (S.isCompressedArrayTexture) {
          D && ct && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, Tt, Ct[0].width, Ct[0].height, K.depth);
          for (let Q = 0, Z = Ct.length; Q < Z; Q++)
            if (((ht = Ct[Q]), S.format !== cn))
              if (it !== null)
                if (D) {
                  if (st)
                    if (S.layerUpdates.size > 0) {
                      let dt = Ec(ht.width, ht.height, S.format, S.type);
                      for (let Pt of S.layerUpdates) {
                        let ue = ht.data.subarray(
                          (Pt * dt) / ht.data.BYTES_PER_ELEMENT,
                          ((Pt + 1) * dt) / ht.data.BYTES_PER_ELEMENT,
                        );
                        e.compressedTexSubImage3D(
                          i.TEXTURE_2D_ARRAY,
                          Q,
                          0,
                          0,
                          Pt,
                          ht.width,
                          ht.height,
                          1,
                          it,
                          ue,
                        );
                      }
                      S.clearLayerUpdates();
                    } else
                      e.compressedTexSubImage3D(
                        i.TEXTURE_2D_ARRAY,
                        Q,
                        0,
                        0,
                        0,
                        ht.width,
                        ht.height,
                        K.depth,
                        it,
                        ht.data,
                      );
                } else
                  e.compressedTexImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Q,
                    Tt,
                    ht.width,
                    ht.height,
                    K.depth,
                    0,
                    ht.data,
                    0,
                    0,
                  );
              else
                Rt(
                  "WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                );
            else
              D
                ? st &&
                  e.texSubImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Q,
                    0,
                    0,
                    0,
                    ht.width,
                    ht.height,
                    K.depth,
                    it,
                    wt,
                    ht.data,
                  )
                : e.texImage3D(
                    i.TEXTURE_2D_ARRAY,
                    Q,
                    Tt,
                    ht.width,
                    ht.height,
                    K.depth,
                    0,
                    it,
                    wt,
                    ht.data,
                  );
        } else {
          D && ct && e.texStorage2D(i.TEXTURE_2D, rt, Tt, Ct[0].width, Ct[0].height);
          for (let Q = 0, Z = Ct.length; Q < Z; Q++)
            ((ht = Ct[Q]),
              S.format !== cn
                ? it !== null
                  ? D
                    ? st &&
                      e.compressedTexSubImage2D(
                        i.TEXTURE_2D,
                        Q,
                        0,
                        0,
                        ht.width,
                        ht.height,
                        it,
                        ht.data,
                      )
                    : e.compressedTexImage2D(i.TEXTURE_2D, Q, Tt, ht.width, ht.height, 0, ht.data)
                  : Rt(
                      "WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()",
                    )
                : D
                  ? st &&
                    e.texSubImage2D(i.TEXTURE_2D, Q, 0, 0, ht.width, ht.height, it, wt, ht.data)
                  : e.texImage2D(i.TEXTURE_2D, Q, Tt, ht.width, ht.height, 0, it, wt, ht.data));
        }
      else if (S.isDataArrayTexture)
        if (D) {
          if ((ct && e.texStorage3D(i.TEXTURE_2D_ARRAY, rt, Tt, K.width, K.height, K.depth), st))
            if (S.layerUpdates.size > 0) {
              let Q = Ec(K.width, K.height, S.format, S.type);
              for (let Z of S.layerUpdates) {
                let dt = K.data.subarray(
                  (Z * Q) / K.data.BYTES_PER_ELEMENT,
                  ((Z + 1) * Q) / K.data.BYTES_PER_ELEMENT,
                );
                e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Z, K.width, K.height, 1, it, wt, dt);
              }
              S.clearLayerUpdates();
            } else
              e.texSubImage3D(
                i.TEXTURE_2D_ARRAY,
                0,
                0,
                0,
                0,
                K.width,
                K.height,
                K.depth,
                it,
                wt,
                K.data,
              );
        } else
          e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Tt, K.width, K.height, K.depth, 0, it, wt, K.data);
      else if (S.isData3DTexture)
        D
          ? (ct && e.texStorage3D(i.TEXTURE_3D, rt, Tt, K.width, K.height, K.depth),
            st &&
              e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, K.width, K.height, K.depth, it, wt, K.data))
          : e.texImage3D(i.TEXTURE_3D, 0, Tt, K.width, K.height, K.depth, 0, it, wt, K.data);
      else if (S.isFramebufferTexture) {
        if (ct)
          if (D) e.texStorage2D(i.TEXTURE_2D, rt, Tt, K.width, K.height);
          else {
            let Q = K.width,
              Z = K.height;
            for (let dt = 0; dt < rt; dt++)
              (e.texImage2D(i.TEXTURE_2D, dt, Tt, Q, Z, 0, it, wt, null), (Q >>= 1), (Z >>= 1));
          }
      } else if (Ct.length > 0) {
        if (D && ct) {
          let Q = Lt(Ct[0]);
          e.texStorage2D(i.TEXTURE_2D, rt, Tt, Q.width, Q.height);
        }
        for (let Q = 0, Z = Ct.length; Q < Z; Q++)
          ((ht = Ct[Q]),
            D
              ? st && e.texSubImage2D(i.TEXTURE_2D, Q, 0, 0, it, wt, ht)
              : e.texImage2D(i.TEXTURE_2D, Q, Tt, it, wt, ht));
        S.generateMipmaps = !1;
      } else if (D) {
        if (ct) {
          let Q = Lt(K);
          e.texStorage2D(i.TEXTURE_2D, rt, Tt, Q.width, Q.height);
        }
        st && e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, it, wt, K);
      } else e.texImage2D(i.TEXTURE_2D, 0, Tt, it, wt, K);
      (m(S) && d(Y), (yt.__version = W.version), S.onUpdate && S.onUpdate(S));
    }
    R.__version = S.version;
  }
  function J(R, S, z) {
    if (S.image.length !== 6) return;
    let Y = $t(R, S),
      $ = S.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, R.__webglTexture, i.TEXTURE0 + z);
    let W = n.get($);
    if ($.version !== W.__version || Y === !0) {
      e.activeTexture(i.TEXTURE0 + z);
      let yt = Zt.getPrimaries(Zt.workingColorSpace),
        at = S.colorSpace === kn ? null : Zt.getPrimaries(S.colorSpace),
        Mt = S.colorSpace === kn || yt === at ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      (i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, S.flipY),
        i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha),
        i.pixelStorei(i.UNPACK_ALIGNMENT, S.unpackAlignment),
        i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Mt));
      let xt = S.isCompressedTexture || S.image[0].isCompressedTexture,
        K = S.image[0] && S.image[0].isDataTexture,
        it = [];
      for (let Z = 0; Z < 6; Z++)
        (!xt && !K
          ? (it[Z] = g(S.image[Z], !0, s.maxCubemapSize))
          : (it[Z] = K ? S.image[Z].image : S.image[Z]),
          (it[Z] = bt(S, it[Z])));
      let wt = it[0],
        Tt = r.convert(S.format, S.colorSpace),
        ht = r.convert(S.type),
        Ct = v(S.internalFormat, Tt, ht, S.colorSpace),
        D = S.isVideoTexture !== !0,
        ct = W.__version === void 0 || Y === !0,
        st = $.dataReady,
        rt = T(S, wt);
      Bt(i.TEXTURE_CUBE_MAP, S);
      let Q;
      if (xt) {
        D && ct && e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Ct, wt.width, wt.height);
        for (let Z = 0; Z < 6; Z++) {
          Q = it[Z].mipmaps;
          for (let dt = 0; dt < Q.length; dt++) {
            let Pt = Q[dt];
            S.format !== cn
              ? Tt !== null
                ? D
                  ? st &&
                    e.compressedTexSubImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      dt,
                      0,
                      0,
                      Pt.width,
                      Pt.height,
                      Tt,
                      Pt.data,
                    )
                  : e.compressedTexImage2D(
                      i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                      dt,
                      Ct,
                      Pt.width,
                      Pt.height,
                      0,
                      Pt.data,
                    )
                : Rt(
                    "WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()",
                  )
              : D
                ? st &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    dt,
                    0,
                    0,
                    Pt.width,
                    Pt.height,
                    Tt,
                    ht,
                    Pt.data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    dt,
                    Ct,
                    Pt.width,
                    Pt.height,
                    0,
                    Tt,
                    ht,
                    Pt.data,
                  );
          }
        }
      } else {
        if (((Q = S.mipmaps), D && ct)) {
          Q.length > 0 && rt++;
          let Z = Lt(it[0]);
          e.texStorage2D(i.TEXTURE_CUBE_MAP, rt, Ct, Z.width, Z.height);
        }
        for (let Z = 0; Z < 6; Z++)
          if (K) {
            D
              ? st &&
                e.texSubImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  0,
                  0,
                  it[Z].width,
                  it[Z].height,
                  Tt,
                  ht,
                  it[Z].data,
                )
              : e.texImage2D(
                  i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                  0,
                  Ct,
                  it[Z].width,
                  it[Z].height,
                  0,
                  Tt,
                  ht,
                  it[Z].data,
                );
            for (let dt = 0; dt < Q.length; dt++) {
              let ue = Q[dt].image[Z].image;
              D
                ? st &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    dt + 1,
                    0,
                    0,
                    ue.width,
                    ue.height,
                    Tt,
                    ht,
                    ue.data,
                  )
                : e.texImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    dt + 1,
                    Ct,
                    ue.width,
                    ue.height,
                    0,
                    Tt,
                    ht,
                    ue.data,
                  );
            }
          } else {
            D
              ? st && e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, 0, 0, Tt, ht, it[Z])
              : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, 0, Ct, Tt, ht, it[Z]);
            for (let dt = 0; dt < Q.length; dt++) {
              let Pt = Q[dt];
              D
                ? st &&
                  e.texSubImage2D(
                    i.TEXTURE_CUBE_MAP_POSITIVE_X + Z,
                    dt + 1,
                    0,
                    0,
                    Tt,
                    ht,
                    Pt.image[Z],
                  )
                : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Z, dt + 1, Ct, Tt, ht, Pt.image[Z]);
            }
          }
      }
      (m(S) && d(i.TEXTURE_CUBE_MAP), (W.__version = $.version), S.onUpdate && S.onUpdate(S));
    }
    R.__version = S.version;
  }
  function ut(R, S, z, Y, $, W) {
    let yt = r.convert(z.format, z.colorSpace),
      at = r.convert(z.type),
      Mt = v(z.internalFormat, yt, at, z.colorSpace),
      xt = n.get(S),
      K = n.get(z);
    if (((K.__renderTarget = S), !xt.__hasExternalTextures)) {
      let it = Math.max(1, S.width >> W),
        wt = Math.max(1, S.height >> W);
      $ === i.TEXTURE_3D || $ === i.TEXTURE_2D_ARRAY
        ? e.texImage3D($, W, Mt, it, wt, S.depth, 0, yt, at, null)
        : e.texImage2D($, W, Mt, it, wt, 0, yt, at, null);
    }
    (e.bindFramebuffer(i.FRAMEBUFFER, R),
      mt(S)
        ? a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, Y, $, K.__webglTexture, 0, he(S))
        : ($ === i.TEXTURE_2D ||
            ($ >= i.TEXTURE_CUBE_MAP_POSITIVE_X && $ <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z)) &&
          i.framebufferTexture2D(i.FRAMEBUFFER, Y, $, K.__webglTexture, W),
      e.bindFramebuffer(i.FRAMEBUFFER, null));
  }
  function It(R, S, z) {
    if ((i.bindRenderbuffer(i.RENDERBUFFER, R), S.depthBuffer)) {
      let Y = S.depthTexture,
        $ = Y && Y.isDepthTexture ? Y.type : null,
        W = b(S.stencilBuffer, $),
        yt = S.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
        at = he(S);
      (mt(S)
        ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, at, W, S.width, S.height)
        : z
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, at, W, S.width, S.height)
          : i.renderbufferStorage(i.RENDERBUFFER, W, S.width, S.height),
        i.framebufferRenderbuffer(i.FRAMEBUFFER, yt, i.RENDERBUFFER, R));
    } else {
      let Y = S.textures;
      for (let $ = 0; $ < Y.length; $++) {
        let W = Y[$],
          yt = r.convert(W.format, W.colorSpace),
          at = r.convert(W.type),
          Mt = v(W.internalFormat, yt, at, W.colorSpace),
          xt = he(S);
        z && mt(S) === !1
          ? i.renderbufferStorageMultisample(i.RENDERBUFFER, xt, Mt, S.width, S.height)
          : mt(S)
            ? a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, xt, Mt, S.width, S.height)
            : i.renderbufferStorage(i.RENDERBUFFER, Mt, S.width, S.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function _t(R, S) {
    if (S && S.isWebGLCubeRenderTarget)
      throw new Error("Depth Texture with cube render targets is not supported");
    if ((e.bindFramebuffer(i.FRAMEBUFFER, R), !(S.depthTexture && S.depthTexture.isDepthTexture)))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    let Y = n.get(S.depthTexture);
    ((Y.__renderTarget = S),
      (!Y.__webglTexture ||
        S.depthTexture.image.width !== S.width ||
        S.depthTexture.image.height !== S.height) &&
        ((S.depthTexture.image.width = S.width),
        (S.depthTexture.image.height = S.height),
        (S.depthTexture.needsUpdate = !0)),
      V(S.depthTexture, 0));
    let $ = Y.__webglTexture,
      W = he(S);
    if (S.depthTexture.format === Ji)
      mt(S)
        ? a.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_ATTACHMENT,
            i.TEXTURE_2D,
            $,
            0,
            W,
          )
        : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, $, 0);
    else if (S.depthTexture.format === rs)
      mt(S)
        ? a.framebufferTexture2DMultisampleEXT(
            i.FRAMEBUFFER,
            i.DEPTH_STENCIL_ATTACHMENT,
            i.TEXTURE_2D,
            $,
            0,
            W,
          )
        : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, $, 0);
    else throw new Error("Unknown depthTexture format");
  }
  function Ot(R) {
    let S = n.get(R),
      z = R.isWebGLCubeRenderTarget === !0;
    if (S.__boundDepthTexture !== R.depthTexture) {
      let Y = R.depthTexture;
      if ((S.__depthDisposeCallback && S.__depthDisposeCallback(), Y)) {
        let $ = () => {
          (delete S.__boundDepthTexture,
            delete S.__depthDisposeCallback,
            Y.removeEventListener("dispose", $));
        };
        (Y.addEventListener("dispose", $), (S.__depthDisposeCallback = $));
      }
      S.__boundDepthTexture = Y;
    }
    if (R.depthTexture && !S.__autoAllocateDepthBuffer) {
      if (z) throw new Error("target.depthTexture not supported in Cube render targets");
      let Y = R.texture.mipmaps;
      Y && Y.length > 0 ? _t(S.__webglFramebuffer[0], R) : _t(S.__webglFramebuffer, R);
    } else if (z) {
      S.__webglDepthbuffer = [];
      for (let Y = 0; Y < 6; Y++)
        if (
          (e.bindFramebuffer(i.FRAMEBUFFER, S.__webglFramebuffer[Y]),
          S.__webglDepthbuffer[Y] === void 0)
        )
          ((S.__webglDepthbuffer[Y] = i.createRenderbuffer()), It(S.__webglDepthbuffer[Y], R, !1));
        else {
          let $ = R.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
            W = S.__webglDepthbuffer[Y];
          (i.bindRenderbuffer(i.RENDERBUFFER, W),
            i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, W));
        }
    } else {
      let Y = R.texture.mipmaps;
      if (
        (Y && Y.length > 0
          ? e.bindFramebuffer(i.FRAMEBUFFER, S.__webglFramebuffer[0])
          : e.bindFramebuffer(i.FRAMEBUFFER, S.__webglFramebuffer),
        S.__webglDepthbuffer === void 0)
      )
        ((S.__webglDepthbuffer = i.createRenderbuffer()), It(S.__webglDepthbuffer, R, !1));
      else {
        let $ = R.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          W = S.__webglDepthbuffer;
        (i.bindRenderbuffer(i.RENDERBUFFER, W),
          i.framebufferRenderbuffer(i.FRAMEBUFFER, $, i.RENDERBUFFER, W));
      }
    }
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function Me(R, S, z) {
    let Y = n.get(R);
    (S !== void 0 && ut(Y.__webglFramebuffer, R, R.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0),
      z !== void 0 && Ot(R));
  }
  function Vt(R) {
    let S = R.texture,
      z = n.get(R),
      Y = n.get(S);
    R.addEventListener("dispose", E);
    let $ = R.textures,
      W = R.isWebGLCubeRenderTarget === !0,
      yt = $.length > 1;
    if (
      (yt ||
        (Y.__webglTexture === void 0 && (Y.__webglTexture = i.createTexture()),
        (Y.__version = S.version),
        o.memory.textures++),
      W)
    ) {
      z.__webglFramebuffer = [];
      for (let at = 0; at < 6; at++)
        if (S.mipmaps && S.mipmaps.length > 0) {
          z.__webglFramebuffer[at] = [];
          for (let Mt = 0; Mt < S.mipmaps.length; Mt++)
            z.__webglFramebuffer[at][Mt] = i.createFramebuffer();
        } else z.__webglFramebuffer[at] = i.createFramebuffer();
    } else {
      if (S.mipmaps && S.mipmaps.length > 0) {
        z.__webglFramebuffer = [];
        for (let at = 0; at < S.mipmaps.length; at++)
          z.__webglFramebuffer[at] = i.createFramebuffer();
      } else z.__webglFramebuffer = i.createFramebuffer();
      if (yt)
        for (let at = 0, Mt = $.length; at < Mt; at++) {
          let xt = n.get($[at]);
          xt.__webglTexture === void 0 &&
            ((xt.__webglTexture = i.createTexture()), o.memory.textures++);
        }
      if (R.samples > 0 && mt(R) === !1) {
        ((z.__webglMultisampledFramebuffer = i.createFramebuffer()),
          (z.__webglColorRenderbuffer = []),
          e.bindFramebuffer(i.FRAMEBUFFER, z.__webglMultisampledFramebuffer));
        for (let at = 0; at < $.length; at++) {
          let Mt = $[at];
          ((z.__webglColorRenderbuffer[at] = i.createRenderbuffer()),
            i.bindRenderbuffer(i.RENDERBUFFER, z.__webglColorRenderbuffer[at]));
          let xt = r.convert(Mt.format, Mt.colorSpace),
            K = r.convert(Mt.type),
            it = v(Mt.internalFormat, xt, K, Mt.colorSpace, R.isXRRenderTarget === !0),
            wt = he(R);
          (i.renderbufferStorageMultisample(i.RENDERBUFFER, wt, it, R.width, R.height),
            i.framebufferRenderbuffer(
              i.FRAMEBUFFER,
              i.COLOR_ATTACHMENT0 + at,
              i.RENDERBUFFER,
              z.__webglColorRenderbuffer[at],
            ));
        }
        (i.bindRenderbuffer(i.RENDERBUFFER, null),
          R.depthBuffer &&
            ((z.__webglDepthRenderbuffer = i.createRenderbuffer()),
            It(z.__webglDepthRenderbuffer, R, !0)),
          e.bindFramebuffer(i.FRAMEBUFFER, null));
      }
    }
    if (W) {
      (e.bindTexture(i.TEXTURE_CUBE_MAP, Y.__webglTexture), Bt(i.TEXTURE_CUBE_MAP, S));
      for (let at = 0; at < 6; at++)
        if (S.mipmaps && S.mipmaps.length > 0)
          for (let Mt = 0; Mt < S.mipmaps.length; Mt++)
            ut(
              z.__webglFramebuffer[at][Mt],
              R,
              S,
              i.COLOR_ATTACHMENT0,
              i.TEXTURE_CUBE_MAP_POSITIVE_X + at,
              Mt,
            );
        else
          ut(
            z.__webglFramebuffer[at],
            R,
            S,
            i.COLOR_ATTACHMENT0,
            i.TEXTURE_CUBE_MAP_POSITIVE_X + at,
            0,
          );
      (m(S) && d(i.TEXTURE_CUBE_MAP), e.unbindTexture());
    } else if (yt) {
      for (let at = 0, Mt = $.length; at < Mt; at++) {
        let xt = $[at],
          K = n.get(xt),
          it = i.TEXTURE_2D;
        ((R.isWebGL3DRenderTarget || R.isWebGLArrayRenderTarget) &&
          (it = R.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
          e.bindTexture(it, K.__webglTexture),
          Bt(it, xt),
          ut(z.__webglFramebuffer, R, xt, i.COLOR_ATTACHMENT0 + at, it, 0),
          m(xt) && d(it));
      }
      e.unbindTexture();
    } else {
      let at = i.TEXTURE_2D;
      if (
        ((R.isWebGL3DRenderTarget || R.isWebGLArrayRenderTarget) &&
          (at = R.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY),
        e.bindTexture(at, Y.__webglTexture),
        Bt(at, S),
        S.mipmaps && S.mipmaps.length > 0)
      )
        for (let Mt = 0; Mt < S.mipmaps.length; Mt++)
          ut(z.__webglFramebuffer[Mt], R, S, i.COLOR_ATTACHMENT0, at, Mt);
      else ut(z.__webglFramebuffer, R, S, i.COLOR_ATTACHMENT0, at, 0);
      (m(S) && d(at), e.unbindTexture());
    }
    R.depthBuffer && Ot(R);
  }
  function de(R) {
    let S = R.textures;
    for (let z = 0, Y = S.length; z < Y; z++) {
      let $ = S[z];
      if (m($)) {
        let W = _(R),
          yt = n.get($).__webglTexture;
        (e.bindTexture(W, yt), d(W), e.unbindTexture());
      }
    }
  }
  let L = [],
    Gt = [];
  function Ht(R) {
    if (R.samples > 0) {
      if (mt(R) === !1) {
        let S = R.textures,
          z = R.width,
          Y = R.height,
          $ = i.COLOR_BUFFER_BIT,
          W = R.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT,
          yt = n.get(R),
          at = S.length > 1;
        if (at)
          for (let xt = 0; xt < S.length; xt++)
            (e.bindFramebuffer(i.FRAMEBUFFER, yt.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + xt,
                i.RENDERBUFFER,
                null,
              ),
              e.bindFramebuffer(i.FRAMEBUFFER, yt.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + xt,
                i.TEXTURE_2D,
                null,
                0,
              ));
        e.bindFramebuffer(i.READ_FRAMEBUFFER, yt.__webglMultisampledFramebuffer);
        let Mt = R.texture.mipmaps;
        Mt && Mt.length > 0
          ? e.bindFramebuffer(i.DRAW_FRAMEBUFFER, yt.__webglFramebuffer[0])
          : e.bindFramebuffer(i.DRAW_FRAMEBUFFER, yt.__webglFramebuffer);
        for (let xt = 0; xt < S.length; xt++) {
          if (
            (R.resolveDepthBuffer &&
              (R.depthBuffer && ($ |= i.DEPTH_BUFFER_BIT),
              R.stencilBuffer && R.resolveStencilBuffer && ($ |= i.STENCIL_BUFFER_BIT)),
            at)
          ) {
            i.framebufferRenderbuffer(
              i.READ_FRAMEBUFFER,
              i.COLOR_ATTACHMENT0,
              i.RENDERBUFFER,
              yt.__webglColorRenderbuffer[xt],
            );
            let K = n.get(S[xt]).__webglTexture;
            i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, K, 0);
          }
          (i.blitFramebuffer(0, 0, z, Y, 0, 0, z, Y, $, i.NEAREST),
            c === !0 &&
              ((L.length = 0),
              (Gt.length = 0),
              L.push(i.COLOR_ATTACHMENT0 + xt),
              R.depthBuffer &&
                R.resolveDepthBuffer === !1 &&
                (L.push(W), Gt.push(W), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, Gt)),
              i.invalidateFramebuffer(i.READ_FRAMEBUFFER, L)));
        }
        if (
          (e.bindFramebuffer(i.READ_FRAMEBUFFER, null),
          e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
          at)
        )
          for (let xt = 0; xt < S.length; xt++) {
            (e.bindFramebuffer(i.FRAMEBUFFER, yt.__webglMultisampledFramebuffer),
              i.framebufferRenderbuffer(
                i.FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + xt,
                i.RENDERBUFFER,
                yt.__webglColorRenderbuffer[xt],
              ));
            let K = n.get(S[xt]).__webglTexture;
            (e.bindFramebuffer(i.FRAMEBUFFER, yt.__webglFramebuffer),
              i.framebufferTexture2D(
                i.DRAW_FRAMEBUFFER,
                i.COLOR_ATTACHMENT0 + xt,
                i.TEXTURE_2D,
                K,
                0,
              ));
          }
        e.bindFramebuffer(i.DRAW_FRAMEBUFFER, yt.__webglMultisampledFramebuffer);
      } else if (R.depthBuffer && R.resolveDepthBuffer === !1 && c) {
        let S = R.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [S]);
      }
    }
  }
  function he(R) {
    return Math.min(s.maxSamples, R.samples);
  }
  function mt(R) {
    let S = n.get(R);
    return (
      R.samples > 0 &&
      t.has("WEBGL_multisampled_render_to_texture") === !0 &&
      S.__useRenderToTexture !== !1
    );
  }
  function me(R) {
    let S = o.render.frame;
    h.get(R) !== S && (h.set(R, S), R.update());
  }
  function bt(R, S) {
    let z = R.colorSpace,
      Y = R.format,
      $ = R.type;
    return (
      R.isCompressedTexture === !0 ||
        R.isVideoTexture === !0 ||
        (z !== _i &&
          z !== kn &&
          (Zt.getTransfer(z) === ee
            ? (Y !== cn || $ !== wn) &&
              Rt(
                "WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.",
              )
            : zt("WebGLTextures: Unsupported texture color space:", z))),
      S
    );
  }
  function Lt(R) {
    return (
      typeof HTMLImageElement < "u" && R instanceof HTMLImageElement
        ? ((l.width = R.naturalWidth || R.width), (l.height = R.naturalHeight || R.height))
        : typeof VideoFrame < "u" && R instanceof VideoFrame
          ? ((l.width = R.displayWidth), (l.height = R.displayHeight))
          : ((l.width = R.width), (l.height = R.height)),
      l
    );
  }
  ((this.allocateTextureUnit = U),
    (this.resetTextureUnits = I),
    (this.setTexture2D = V),
    (this.setTexture2DArray = H),
    (this.setTexture3D = j),
    (this.setTextureCube = X),
    (this.rebindTextures = Me),
    (this.setupRenderTarget = Vt),
    (this.updateRenderTargetMipmap = de),
    (this.updateMultisampleRenderTarget = Ht),
    (this.setupDepthRenderbuffer = Ot),
    (this.setupFrameBufferTexture = ut),
    (this.useMultisampledRTT = mt));
}
function ox(i, t) {
  function e(n, s = kn) {
    let r,
      o = Zt.getTransfer(s);
    if (n === wn) return i.UNSIGNED_BYTE;
    if (n === po) return i.UNSIGNED_SHORT_4_4_4_4;
    if (n === mo) return i.UNSIGNED_SHORT_5_5_5_1;
    if (n === xc) return i.UNSIGNED_INT_5_9_9_9_REV;
    if (n === gc) return i.UNSIGNED_INT_10F_11F_11F_REV;
    if (n === pc) return i.BYTE;
    if (n === mc) return i.SHORT;
    if (n === is) return i.UNSIGNED_SHORT;
    if (n === fo) return i.INT;
    if (n === ei) return i.UNSIGNED_INT;
    if (n === En) return i.FLOAT;
    if (n === Ti) return i.HALF_FLOAT;
    if (n === _c) return i.ALPHA;
    if (n === yc) return i.RGB;
    if (n === cn) return i.RGBA;
    if (n === Ji) return i.DEPTH_COMPONENT;
    if (n === rs) return i.DEPTH_STENCIL;
    if (n === vc) return i.RED;
    if (n === xo) return i.RED_INTEGER;
    if (n === go) return i.RG;
    if (n === _o) return i.RG_INTEGER;
    if (n === yo) return i.RGBA_INTEGER;
    if (n === qs || n === Ys || n === Zs || n === Js)
      if (o === ee)
        if (((r = t.get("WEBGL_compressed_texture_s3tc_srgb")), r !== null)) {
          if (n === qs) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === Ys) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === Zs) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === Js) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
      else if (((r = t.get("WEBGL_compressed_texture_s3tc")), r !== null)) {
        if (n === qs) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (n === Ys) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (n === Zs) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (n === Js) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else return null;
    if (n === vo || n === bo || n === Mo || n === So)
      if (((r = t.get("WEBGL_compressed_texture_pvrtc")), r !== null)) {
        if (n === vo) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (n === bo) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (n === Mo) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (n === So) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else return null;
    if (n === To || n === Ao || n === wo)
      if (((r = t.get("WEBGL_compressed_texture_etc")), r !== null)) {
        if (n === To || n === Ao)
          return o === ee ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
        if (n === wo)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
      } else return null;
    if (
      n === Eo ||
      n === Co ||
      n === Ro ||
      n === Io ||
      n === Po ||
      n === Lo ||
      n === Do ||
      n === Uo ||
      n === No ||
      n === Fo ||
      n === Bo ||
      n === Oo ||
      n === zo ||
      n === Vo
    )
      if (((r = t.get("WEBGL_compressed_texture_astc")), r !== null)) {
        if (n === Eo)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (n === Co)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (n === Ro)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (n === Io)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (n === Po)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (n === Lo)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (n === Do)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (n === Uo)
          return o === ee ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (n === No)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR
            : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (n === Fo)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR
            : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (n === Bo)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR
            : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (n === Oo)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR
            : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (n === zo)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR
            : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (n === Vo)
          return o === ee
            ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR
            : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else return null;
    if (n === ko || n === Go || n === Ho)
      if (((r = t.get("EXT_texture_compression_bptc")), r !== null)) {
        if (n === ko)
          return o === ee
            ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT
            : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (n === Go) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (n === Ho) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else return null;
    if (n === Wo || n === Xo || n === qo || n === Yo)
      if (((r = t.get("EXT_texture_compression_rgtc")), r !== null)) {
        if (n === Wo) return r.COMPRESSED_RED_RGTC1_EXT;
        if (n === Xo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (n === qo) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (n === Yo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else return null;
    return n === ss ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
  }
  return { convert: e };
}
var ax = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`,
  cx = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,
  zc = class {
    constructor() {
      ((this.texture = null), (this.mesh = null), (this.depthNear = 0), (this.depthFar = 0));
    }
    init(t, e) {
      if (this.texture === null) {
        let n = new ks(t.texture);
        ((t.depthNear !== e.depthNear || t.depthFar !== e.depthFar) &&
          ((this.depthNear = t.depthNear), (this.depthFar = t.depthFar)),
          (this.texture = n));
      }
    }
    getMesh(t) {
      if (this.texture !== null && this.mesh === null) {
        let e = t.cameras[0].viewport,
          n = new Qe({
            vertexShader: ax,
            fragmentShader: cx,
            uniforms: {
              depthColor: { value: this.texture },
              depthWidth: { value: e.z },
              depthHeight: { value: e.w },
            },
          });
        this.mesh = new mn(new Gs(20, 20), n);
      }
      return this.mesh;
    }
    reset() {
      ((this.texture = null), (this.mesh = null));
    }
    getDepthTexture() {
      return this.texture;
    }
  },
  Vc = class extends Bn {
    constructor(t, e) {
      super();
      let n = this,
        s = null,
        r = 1,
        o = null,
        a = "local-floor",
        c = 1,
        l = null,
        h = null,
        u = null,
        f = null,
        p = null,
        x = null,
        g = typeof XRWebGLBinding < "u",
        m = new zc(),
        d = {},
        _ = e.getContextAttributes(),
        v = null,
        b = null,
        T = [],
        A = [],
        E = new Nt(),
        P = null,
        M = new He();
      M.viewport = new ve();
      let y = new He();
      y.viewport = new ve();
      let C = [M, y],
        I = new eo(),
        U = null,
        F = null;
      ((this.cameraAutoUpdate = !0),
        (this.enabled = !1),
        (this.isPresenting = !1),
        (this.getController = function (q) {
          let J = T[q];
          return (J === void 0 && ((J = new ns()), (T[q] = J)), J.getTargetRaySpace());
        }),
        (this.getControllerGrip = function (q) {
          let J = T[q];
          return (J === void 0 && ((J = new ns()), (T[q] = J)), J.getGripSpace());
        }),
        (this.getHand = function (q) {
          let J = T[q];
          return (J === void 0 && ((J = new ns()), (T[q] = J)), J.getHandSpace());
        }));
      function V(q) {
        let J = A.indexOf(q.inputSource);
        if (J === -1) return;
        let ut = T[J];
        ut !== void 0 &&
          (ut.update(q.inputSource, q.frame, l || o),
          ut.dispatchEvent({ type: q.type, data: q.inputSource }));
      }
      function H() {
        (s.removeEventListener("select", V),
          s.removeEventListener("selectstart", V),
          s.removeEventListener("selectend", V),
          s.removeEventListener("squeeze", V),
          s.removeEventListener("squeezestart", V),
          s.removeEventListener("squeezeend", V),
          s.removeEventListener("end", H),
          s.removeEventListener("inputsourceschange", j));
        for (let q = 0; q < T.length; q++) {
          let J = A[q];
          J !== null && ((A[q] = null), T[q].disconnect(J));
        }
        ((U = null), (F = null), m.reset());
        for (let q in d) delete d[q];
        (t.setRenderTarget(v),
          (p = null),
          (f = null),
          (u = null),
          (s = null),
          (b = null),
          Yt.stop(),
          (n.isPresenting = !1),
          t.setPixelRatio(P),
          t.setSize(E.width, E.height, !1),
          n.dispatchEvent({ type: "sessionend" }));
      }
      ((this.setFramebufferScaleFactor = function (q) {
        ((r = q),
          n.isPresenting === !0 &&
            Rt("WebXRManager: Cannot change framebuffer scale while presenting."));
      }),
        (this.setReferenceSpaceType = function (q) {
          ((a = q),
            n.isPresenting === !0 &&
              Rt("WebXRManager: Cannot change reference space type while presenting."));
        }),
        (this.getReferenceSpace = function () {
          return l || o;
        }),
        (this.setReferenceSpace = function (q) {
          l = q;
        }),
        (this.getBaseLayer = function () {
          return f !== null ? f : p;
        }),
        (this.getBinding = function () {
          return (u === null && g && (u = new XRWebGLBinding(s, e)), u);
        }),
        (this.getFrame = function () {
          return x;
        }),
        (this.getSession = function () {
          return s;
        }),
        (this.setSession = async function (q) {
          if (((s = q), s !== null)) {
            if (
              ((v = t.getRenderTarget()),
              s.addEventListener("select", V),
              s.addEventListener("selectstart", V),
              s.addEventListener("selectend", V),
              s.addEventListener("squeeze", V),
              s.addEventListener("squeezestart", V),
              s.addEventListener("squeezeend", V),
              s.addEventListener("end", H),
              s.addEventListener("inputsourceschange", j),
              _.xrCompatible !== !0 && (await e.makeXRCompatible()),
              (P = t.getPixelRatio()),
              t.getSize(E),
              g && "createProjectionLayer" in XRWebGLBinding.prototype)
            ) {
              let ut = null,
                It = null,
                _t = null;
              _.depth &&
                ((_t = _.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24),
                (ut = _.stencil ? rs : Ji),
                (It = _.stencil ? ss : ei));
              let Ot = { colorFormat: e.RGBA8, depthFormat: _t, scaleFactor: r };
              ((u = this.getBinding()),
                (f = u.createProjectionLayer(Ot)),
                s.updateRenderState({ layers: [f] }),
                t.setPixelRatio(1),
                t.setSize(f.textureWidth, f.textureHeight, !1),
                (b = new Mn(f.textureWidth, f.textureHeight, {
                  format: cn,
                  type: wn,
                  depthTexture: new Vs(
                    f.textureWidth,
                    f.textureHeight,
                    It,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    void 0,
                    ut,
                  ),
                  stencilBuffer: _.stencil,
                  colorSpace: t.outputColorSpace,
                  samples: _.antialias ? 4 : 0,
                  resolveDepthBuffer: f.ignoreDepthValues === !1,
                  resolveStencilBuffer: f.ignoreDepthValues === !1,
                })));
            } else {
              let ut = {
                antialias: _.antialias,
                alpha: !0,
                depth: _.depth,
                stencil: _.stencil,
                framebufferScaleFactor: r,
              };
              ((p = new XRWebGLLayer(s, e, ut)),
                s.updateRenderState({ baseLayer: p }),
                t.setPixelRatio(1),
                t.setSize(p.framebufferWidth, p.framebufferHeight, !1),
                (b = new Mn(p.framebufferWidth, p.framebufferHeight, {
                  format: cn,
                  type: wn,
                  colorSpace: t.outputColorSpace,
                  stencilBuffer: _.stencil,
                  resolveDepthBuffer: p.ignoreDepthValues === !1,
                  resolveStencilBuffer: p.ignoreDepthValues === !1,
                })));
            }
            ((b.isXRRenderTarget = !0),
              this.setFoveation(c),
              (l = null),
              (o = await s.requestReferenceSpace(a)),
              Yt.setContext(s),
              Yt.start(),
              (n.isPresenting = !0),
              n.dispatchEvent({ type: "sessionstart" }));
          }
        }),
        (this.getEnvironmentBlendMode = function () {
          if (s !== null) return s.environmentBlendMode;
        }),
        (this.getDepthTexture = function () {
          return m.getDepthTexture();
        }));
      function j(q) {
        for (let J = 0; J < q.removed.length; J++) {
          let ut = q.removed[J],
            It = A.indexOf(ut);
          It >= 0 && ((A[It] = null), T[It].disconnect(ut));
        }
        for (let J = 0; J < q.added.length; J++) {
          let ut = q.added[J],
            It = A.indexOf(ut);
          if (It === -1) {
            for (let Ot = 0; Ot < T.length; Ot++)
              if (Ot >= A.length) {
                (A.push(ut), (It = Ot));
                break;
              } else if (A[Ot] === null) {
                ((A[Ot] = ut), (It = Ot));
                break;
              }
            if (It === -1) break;
          }
          let _t = T[It];
          _t && _t.connect(ut);
        }
      }
      let X = new N(),
        tt = new N();
      function nt(q, J, ut) {
        (X.setFromMatrixPosition(J.matrixWorld), tt.setFromMatrixPosition(ut.matrixWorld));
        let It = X.distanceTo(tt),
          _t = J.projectionMatrix.elements,
          Ot = ut.projectionMatrix.elements,
          Me = _t[14] / (_t[10] - 1),
          Vt = _t[14] / (_t[10] + 1),
          de = (_t[9] + 1) / _t[5],
          L = (_t[9] - 1) / _t[5],
          Gt = (_t[8] - 1) / _t[0],
          Ht = (Ot[8] + 1) / Ot[0],
          he = Me * Gt,
          mt = Me * Ht,
          me = It / (-Gt + Ht),
          bt = me * -Gt;
        if (
          (J.matrixWorld.decompose(q.position, q.quaternion, q.scale),
          q.translateX(bt),
          q.translateZ(me),
          q.matrixWorld.compose(q.position, q.quaternion, q.scale),
          q.matrixWorldInverse.copy(q.matrixWorld).invert(),
          _t[10] === -1)
        )
          (q.projectionMatrix.copy(J.projectionMatrix),
            q.projectionMatrixInverse.copy(J.projectionMatrixInverse));
        else {
          let Lt = Me + me,
            R = Vt + me,
            S = he - bt,
            z = mt + (It - bt),
            Y = ((de * Vt) / R) * Lt,
            $ = ((L * Vt) / R) * Lt;
          (q.projectionMatrix.makePerspective(S, z, Y, $, Lt, R),
            q.projectionMatrixInverse.copy(q.projectionMatrix).invert());
        }
      }
      function gt(q, J) {
        (J === null
          ? q.matrixWorld.copy(q.matrix)
          : q.matrixWorld.multiplyMatrices(J.matrixWorld, q.matrix),
          q.matrixWorldInverse.copy(q.matrixWorld).invert());
      }
      this.updateCamera = function (q) {
        if (s === null) return;
        let J = q.near,
          ut = q.far;
        (m.texture !== null &&
          (m.depthNear > 0 && (J = m.depthNear), m.depthFar > 0 && (ut = m.depthFar)),
          (I.near = y.near = M.near = J),
          (I.far = y.far = M.far = ut),
          (U !== I.near || F !== I.far) &&
            (s.updateRenderState({ depthNear: I.near, depthFar: I.far }),
            (U = I.near),
            (F = I.far)),
          (I.layers.mask = q.layers.mask | 6),
          (M.layers.mask = I.layers.mask & 3),
          (y.layers.mask = I.layers.mask & 5));
        let It = q.parent,
          _t = I.cameras;
        gt(I, It);
        for (let Ot = 0; Ot < _t.length; Ot++) gt(_t[Ot], It);
        (_t.length === 2 ? nt(I, M, y) : I.projectionMatrix.copy(M.projectionMatrix), Bt(q, I, It));
      };
      function Bt(q, J, ut) {
        (ut === null
          ? q.matrix.copy(J.matrixWorld)
          : (q.matrix.copy(ut.matrixWorld), q.matrix.invert(), q.matrix.multiply(J.matrixWorld)),
          q.matrix.decompose(q.position, q.quaternion, q.scale),
          q.updateMatrixWorld(!0),
          q.projectionMatrix.copy(J.projectionMatrix),
          q.projectionMatrixInverse.copy(J.projectionMatrixInverse),
          q.isPerspectiveCamera &&
            ((q.fov = Fr * 2 * Math.atan(1 / q.projectionMatrix.elements[5])), (q.zoom = 1)));
      }
      ((this.getCamera = function () {
        return I;
      }),
        (this.getFoveation = function () {
          if (!(f === null && p === null)) return c;
        }),
        (this.setFoveation = function (q) {
          ((c = q),
            f !== null && (f.fixedFoveation = q),
            p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = q));
        }),
        (this.hasDepthSensing = function () {
          return m.texture !== null;
        }),
        (this.getDepthSensingMesh = function () {
          return m.getMesh(I);
        }),
        (this.getCameraTexture = function (q) {
          return d[q];
        }));
      let $t = null;
      function oe(q, J) {
        if (((h = J.getViewerPose(l || o)), (x = J), h !== null)) {
          let ut = h.views;
          p !== null && (t.setRenderTargetFramebuffer(b, p.framebuffer), t.setRenderTarget(b));
          let It = !1;
          ut.length !== I.cameras.length && ((I.cameras.length = 0), (It = !0));
          for (let Vt = 0; Vt < ut.length; Vt++) {
            let de = ut[Vt],
              L = null;
            if (p !== null) L = p.getViewport(de);
            else {
              let Ht = u.getViewSubImage(f, de);
              ((L = Ht.viewport),
                Vt === 0 &&
                  (t.setRenderTargetTextures(b, Ht.colorTexture, Ht.depthStencilTexture),
                  t.setRenderTarget(b)));
            }
            let Gt = C[Vt];
            (Gt === void 0 &&
              ((Gt = new He()), Gt.layers.enable(Vt), (Gt.viewport = new ve()), (C[Vt] = Gt)),
              Gt.matrix.fromArray(de.transform.matrix),
              Gt.matrix.decompose(Gt.position, Gt.quaternion, Gt.scale),
              Gt.projectionMatrix.fromArray(de.projectionMatrix),
              Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),
              Gt.viewport.set(L.x, L.y, L.width, L.height),
              Vt === 0 &&
                (I.matrix.copy(Gt.matrix), I.matrix.decompose(I.position, I.quaternion, I.scale)),
              It === !0 && I.cameras.push(Gt));
          }
          let _t = s.enabledFeatures;
          if (_t && _t.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && g) {
            u = n.getBinding();
            let Vt = u.getDepthInformation(ut[0]);
            Vt && Vt.isValid && Vt.texture && m.init(Vt, s.renderState);
          }
          if (_t && _t.includes("camera-access") && g) {
            (t.state.unbindTexture(), (u = n.getBinding()));
            for (let Vt = 0; Vt < ut.length; Vt++) {
              let de = ut[Vt].camera;
              if (de) {
                let L = d[de];
                L || ((L = new ks()), (d[de] = L));
                let Gt = u.getCameraImage(de);
                L.sourceTexture = Gt;
              }
            }
          }
        }
        for (let ut = 0; ut < T.length; ut++) {
          let It = A[ut],
            _t = T[ut];
          It !== null && _t !== void 0 && _t.update(It, J, l || o);
        }
        ($t && $t(q, J),
          J.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: J }),
          (x = null));
      }
      let Yt = new tu();
      (Yt.setAnimationLoop(oe),
        (this.setAnimationLoop = function (q) {
          $t = q;
        }),
        (this.dispose = function () {}));
    }
  },
  Ei = new Sn(),
  lx = new Xt();
function hx(i, t) {
  function e(m, d) {
    (m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix));
  }
  function n(m, d) {
    (d.color.getRGB(m.fogColor.value, Tc(i)),
      d.isFog
        ? ((m.fogNear.value = d.near), (m.fogFar.value = d.far))
        : d.isFogExp2 && (m.fogDensity.value = d.density));
  }
  function s(m, d, _, v, b) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial
      ? r(m, d)
      : d.isMeshToonMaterial
        ? (r(m, d), u(m, d))
        : d.isMeshPhongMaterial
          ? (r(m, d), h(m, d))
          : d.isMeshStandardMaterial
            ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, b))
            : d.isMeshMatcapMaterial
              ? (r(m, d), x(m, d))
              : d.isMeshDepthMaterial
                ? r(m, d)
                : d.isMeshDistanceMaterial
                  ? (r(m, d), g(m, d))
                  : d.isMeshNormalMaterial
                    ? r(m, d)
                    : d.isLineBasicMaterial
                      ? (o(m, d), d.isLineDashedMaterial && a(m, d))
                      : d.isPointsMaterial
                        ? c(m, d, _, v)
                        : d.isSpriteMaterial
                          ? l(m, d)
                          : d.isShadowMaterial
                            ? (m.color.value.copy(d.color), (m.opacity.value = d.opacity))
                            : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    ((m.opacity.value = d.opacity),
      d.color && m.diffuse.value.copy(d.color),
      d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),
      d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.bumpMap &&
        ((m.bumpMap.value = d.bumpMap),
        e(d.bumpMap, m.bumpMapTransform),
        (m.bumpScale.value = d.bumpScale),
        d.side === Re && (m.bumpScale.value *= -1)),
      d.normalMap &&
        ((m.normalMap.value = d.normalMap),
        e(d.normalMap, m.normalMapTransform),
        m.normalScale.value.copy(d.normalScale),
        d.side === Re && m.normalScale.value.negate()),
      d.displacementMap &&
        ((m.displacementMap.value = d.displacementMap),
        e(d.displacementMap, m.displacementMapTransform),
        (m.displacementScale.value = d.displacementScale),
        (m.displacementBias.value = d.displacementBias)),
      d.emissiveMap &&
        ((m.emissiveMap.value = d.emissiveMap), e(d.emissiveMap, m.emissiveMapTransform)),
      d.specularMap &&
        ((m.specularMap.value = d.specularMap), e(d.specularMap, m.specularMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
    let _ = t.get(d),
      v = _.envMap,
      b = _.envMapRotation;
    (v &&
      ((m.envMap.value = v),
      Ei.copy(b),
      (Ei.x *= -1),
      (Ei.y *= -1),
      (Ei.z *= -1),
      v.isCubeTexture && v.isRenderTargetTexture === !1 && ((Ei.y *= -1), (Ei.z *= -1)),
      m.envMapRotation.value.setFromMatrix4(lx.makeRotationFromEuler(Ei)),
      (m.flipEnvMap.value = v.isCubeTexture && v.isRenderTargetTexture === !1 ? -1 : 1),
      (m.reflectivity.value = d.reflectivity),
      (m.ior.value = d.ior),
      (m.refractionRatio.value = d.refractionRatio)),
      d.lightMap &&
        ((m.lightMap.value = d.lightMap),
        (m.lightMapIntensity.value = d.lightMapIntensity),
        e(d.lightMap, m.lightMapTransform)),
      d.aoMap &&
        ((m.aoMap.value = d.aoMap),
        (m.aoMapIntensity.value = d.aoMapIntensity),
        e(d.aoMap, m.aoMapTransform)));
  }
  function o(m, d) {
    (m.diffuse.value.copy(d.color),
      (m.opacity.value = d.opacity),
      d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)));
  }
  function a(m, d) {
    ((m.dashSize.value = d.dashSize),
      (m.totalSize.value = d.dashSize + d.gapSize),
      (m.scale.value = d.scale));
  }
  function c(m, d, _, v) {
    (m.diffuse.value.copy(d.color),
      (m.opacity.value = d.opacity),
      (m.size.value = d.size * _),
      (m.scale.value = v * 0.5),
      d.map && ((m.map.value = d.map), e(d.map, m.uvTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
  }
  function l(m, d) {
    (m.diffuse.value.copy(d.color),
      (m.opacity.value = d.opacity),
      (m.rotation.value = d.rotation),
      d.map && ((m.map.value = d.map), e(d.map, m.mapTransform)),
      d.alphaMap && ((m.alphaMap.value = d.alphaMap), e(d.alphaMap, m.alphaMapTransform)),
      d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest));
  }
  function h(m, d) {
    (m.specular.value.copy(d.specular), (m.shininess.value = Math.max(d.shininess, 1e-4)));
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function f(m, d) {
    ((m.metalness.value = d.metalness),
      d.metalnessMap &&
        ((m.metalnessMap.value = d.metalnessMap), e(d.metalnessMap, m.metalnessMapTransform)),
      (m.roughness.value = d.roughness),
      d.roughnessMap &&
        ((m.roughnessMap.value = d.roughnessMap), e(d.roughnessMap, m.roughnessMapTransform)),
      d.envMap && (m.envMapIntensity.value = d.envMapIntensity));
  }
  function p(m, d, _) {
    ((m.ior.value = d.ior),
      d.sheen > 0 &&
        (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),
        (m.sheenRoughness.value = d.sheenRoughness),
        d.sheenColorMap &&
          ((m.sheenColorMap.value = d.sheenColorMap), e(d.sheenColorMap, m.sheenColorMapTransform)),
        d.sheenRoughnessMap &&
          ((m.sheenRoughnessMap.value = d.sheenRoughnessMap),
          e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))),
      d.clearcoat > 0 &&
        ((m.clearcoat.value = d.clearcoat),
        (m.clearcoatRoughness.value = d.clearcoatRoughness),
        d.clearcoatMap &&
          ((m.clearcoatMap.value = d.clearcoatMap), e(d.clearcoatMap, m.clearcoatMapTransform)),
        d.clearcoatRoughnessMap &&
          ((m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap),
          e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)),
        d.clearcoatNormalMap &&
          ((m.clearcoatNormalMap.value = d.clearcoatNormalMap),
          e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform),
          m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),
          d.side === Re && m.clearcoatNormalScale.value.negate())),
      d.dispersion > 0 && (m.dispersion.value = d.dispersion),
      d.iridescence > 0 &&
        ((m.iridescence.value = d.iridescence),
        (m.iridescenceIOR.value = d.iridescenceIOR),
        (m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0]),
        (m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1]),
        d.iridescenceMap &&
          ((m.iridescenceMap.value = d.iridescenceMap),
          e(d.iridescenceMap, m.iridescenceMapTransform)),
        d.iridescenceThicknessMap &&
          ((m.iridescenceThicknessMap.value = d.iridescenceThicknessMap),
          e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))),
      d.transmission > 0 &&
        ((m.transmission.value = d.transmission),
        (m.transmissionSamplerMap.value = _.texture),
        m.transmissionSamplerSize.value.set(_.width, _.height),
        d.transmissionMap &&
          ((m.transmissionMap.value = d.transmissionMap),
          e(d.transmissionMap, m.transmissionMapTransform)),
        (m.thickness.value = d.thickness),
        d.thicknessMap &&
          ((m.thicknessMap.value = d.thicknessMap), e(d.thicknessMap, m.thicknessMapTransform)),
        (m.attenuationDistance.value = d.attenuationDistance),
        m.attenuationColor.value.copy(d.attenuationColor)),
      d.anisotropy > 0 &&
        (m.anisotropyVector.value.set(
          d.anisotropy * Math.cos(d.anisotropyRotation),
          d.anisotropy * Math.sin(d.anisotropyRotation),
        ),
        d.anisotropyMap &&
          ((m.anisotropyMap.value = d.anisotropyMap),
          e(d.anisotropyMap, m.anisotropyMapTransform))),
      (m.specularIntensity.value = d.specularIntensity),
      m.specularColor.value.copy(d.specularColor),
      d.specularColorMap &&
        ((m.specularColorMap.value = d.specularColorMap),
        e(d.specularColorMap, m.specularColorMapTransform)),
      d.specularIntensityMap &&
        ((m.specularIntensityMap.value = d.specularIntensityMap),
        e(d.specularIntensityMap, m.specularIntensityMapTransform)));
  }
  function x(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function g(m, d) {
    let _ = t.get(d).light;
    (m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),
      (m.nearDistance.value = _.shadow.camera.near),
      (m.farDistance.value = _.shadow.camera.far));
  }
  return { refreshFogUniforms: n, refreshMaterialUniforms: s };
}
function ux(i, t, e, n) {
  let s = {},
    r = {},
    o = [],
    a = i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);
  function c(_, v) {
    let b = v.program;
    n.uniformBlockBinding(_, b);
  }
  function l(_, v) {
    let b = s[_.id];
    b === void 0 && (x(_), (b = h(_)), (s[_.id] = b), _.addEventListener("dispose", m));
    let T = v.program;
    n.updateUBOMapping(_, T);
    let A = t.render.frame;
    r[_.id] !== A && (f(_), (r[_.id] = A));
  }
  function h(_) {
    let v = u();
    _.__bindingPointIndex = v;
    let b = i.createBuffer(),
      T = _.__size,
      A = _.usage;
    return (
      i.bindBuffer(i.UNIFORM_BUFFER, b),
      i.bufferData(i.UNIFORM_BUFFER, T, A),
      i.bindBuffer(i.UNIFORM_BUFFER, null),
      i.bindBufferBase(i.UNIFORM_BUFFER, v, b),
      b
    );
  }
  function u() {
    for (let _ = 0; _ < a; _++) if (o.indexOf(_) === -1) return (o.push(_), _);
    return (
      zt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),
      0
    );
  }
  function f(_) {
    let v = s[_.id],
      b = _.uniforms,
      T = _.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, v);
    for (let A = 0, E = b.length; A < E; A++) {
      let P = Array.isArray(b[A]) ? b[A] : [b[A]];
      for (let M = 0, y = P.length; M < y; M++) {
        let C = P[M];
        if (p(C, A, M, T) === !0) {
          let I = C.__offset,
            U = Array.isArray(C.value) ? C.value : [C.value],
            F = 0;
          for (let V = 0; V < U.length; V++) {
            let H = U[V],
              j = g(H);
            typeof H == "number" || typeof H == "boolean"
              ? ((C.__data[0] = H), i.bufferSubData(i.UNIFORM_BUFFER, I + F, C.__data))
              : H.isMatrix3
                ? ((C.__data[0] = H.elements[0]),
                  (C.__data[1] = H.elements[1]),
                  (C.__data[2] = H.elements[2]),
                  (C.__data[3] = 0),
                  (C.__data[4] = H.elements[3]),
                  (C.__data[5] = H.elements[4]),
                  (C.__data[6] = H.elements[5]),
                  (C.__data[7] = 0),
                  (C.__data[8] = H.elements[6]),
                  (C.__data[9] = H.elements[7]),
                  (C.__data[10] = H.elements[8]),
                  (C.__data[11] = 0))
                : (H.toArray(C.__data, F), (F += j.storage / Float32Array.BYTES_PER_ELEMENT));
          }
          i.bufferSubData(i.UNIFORM_BUFFER, I, C.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(_, v, b, T) {
    let A = _.value,
      E = v + "_" + b;
    if (T[E] === void 0)
      return (typeof A == "number" || typeof A == "boolean" ? (T[E] = A) : (T[E] = A.clone()), !0);
    {
      let P = T[E];
      if (typeof A == "number" || typeof A == "boolean") {
        if (P !== A) return ((T[E] = A), !0);
      } else if (P.equals(A) === !1) return (P.copy(A), !0);
    }
    return !1;
  }
  function x(_) {
    let v = _.uniforms,
      b = 0,
      T = 16;
    for (let E = 0, P = v.length; E < P; E++) {
      let M = Array.isArray(v[E]) ? v[E] : [v[E]];
      for (let y = 0, C = M.length; y < C; y++) {
        let I = M[y],
          U = Array.isArray(I.value) ? I.value : [I.value];
        for (let F = 0, V = U.length; F < V; F++) {
          let H = U[F],
            j = g(H),
            X = b % T,
            tt = X % j.boundary,
            nt = X + tt;
          ((b += tt),
            nt !== 0 && T - nt < j.storage && (b += T - nt),
            (I.__data = new Float32Array(j.storage / Float32Array.BYTES_PER_ELEMENT)),
            (I.__offset = b),
            (b += j.storage));
        }
      }
    }
    let A = b % T;
    return (A > 0 && (b += T - A), (_.__size = b), (_.__cache = {}), this);
  }
  function g(_) {
    let v = { boundary: 0, storage: 0 };
    return (
      typeof _ == "number" || typeof _ == "boolean"
        ? ((v.boundary = 4), (v.storage = 4))
        : _.isVector2
          ? ((v.boundary = 8), (v.storage = 8))
          : _.isVector3 || _.isColor
            ? ((v.boundary = 16), (v.storage = 12))
            : _.isVector4
              ? ((v.boundary = 16), (v.storage = 16))
              : _.isMatrix3
                ? ((v.boundary = 48), (v.storage = 48))
                : _.isMatrix4
                  ? ((v.boundary = 64), (v.storage = 64))
                  : _.isTexture
                    ? Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group.")
                    : Rt("WebGLRenderer: Unsupported uniform value type.", _),
      v
    );
  }
  function m(_) {
    let v = _.target;
    v.removeEventListener("dispose", m);
    let b = o.indexOf(v.__bindingPointIndex);
    (o.splice(b, 1), i.deleteBuffer(s[v.id]), delete s[v.id], delete r[v.id]);
  }
  function d() {
    for (let _ in s) i.deleteBuffer(s[_]);
    ((o = []), (s = {}), (r = {}));
  }
  return { bind: c, update: l, dispose: d };
}
var fx = new Uint16Array([
    11481, 15204, 11534, 15171, 11808, 15015, 12385, 14843, 12894, 14716, 13396, 14600, 13693,
    14483, 13976, 14366, 14237, 14171, 14405, 13961, 14511, 13770, 14605, 13598, 14687, 13444,
    14760, 13305, 14822, 13066, 14876, 12857, 14923, 12675, 14963, 12517, 14997, 12379, 15025,
    12230, 15049, 12023, 15070, 11843, 15086, 11687, 15100, 11551, 15111, 11433, 15120, 11330,
    15127, 11217, 15132, 11060, 15135, 10922, 15138, 10801, 15139, 10695, 15139, 10600, 13012,
    14923, 13020, 14917, 13064, 14886, 13176, 14800, 13349, 14666, 13513, 14526, 13724, 14398,
    13960, 14230, 14200, 14020, 14383, 13827, 14488, 13651, 14583, 13491, 14667, 13348, 14740,
    13132, 14803, 12908, 14856, 12713, 14901, 12542, 14938, 12394, 14968, 12241, 14992, 12017,
    15010, 11822, 15024, 11654, 15034, 11507, 15041, 11380, 15044, 11269, 15044, 11081, 15042,
    10913, 15037, 10764, 15031, 10635, 15023, 10520, 15014, 10419, 15003, 10330, 13657, 14676,
    13658, 14673, 13670, 14660, 13698, 14622, 13750, 14547, 13834, 14442, 13956, 14317, 14112,
    14093, 14291, 13889, 14407, 13704, 14499, 13538, 14586, 13389, 14664, 13201, 14733, 12966,
    14792, 12758, 14842, 12577, 14882, 12418, 14915, 12272, 14940, 12033, 14959, 11826, 14972,
    11646, 14980, 11490, 14983, 11355, 14983, 11212, 14979, 11008, 14971, 10830, 14961, 10675,
    14950, 10540, 14936, 10420, 14923, 10315, 14909, 10204, 14894, 10041, 14089, 14460, 14090,
    14459, 14096, 14452, 14112, 14431, 14141, 14388, 14186, 14305, 14252, 14130, 14341, 13941,
    14399, 13756, 14467, 13585, 14539, 13430, 14610, 13272, 14677, 13026, 14737, 12808, 14790,
    12617, 14833, 12449, 14869, 12303, 14896, 12065, 14916, 11845, 14929, 11655, 14937, 11490,
    14939, 11347, 14936, 11184, 14930, 10970, 14921, 10783, 14912, 10621, 14900, 10480, 14885,
    10356, 14867, 10247, 14848, 10062, 14827, 9894, 14805, 9745, 14400, 14208, 14400, 14206, 14402,
    14198, 14406, 14174, 14415, 14122, 14427, 14035, 14444, 13913, 14469, 13767, 14504, 13613,
    14548, 13463, 14598, 13324, 14651, 13082, 14704, 12858, 14752, 12658, 14795, 12483, 14831,
    12330, 14860, 12106, 14881, 11875, 14895, 11675, 14903, 11501, 14905, 11351, 14903, 11178,
    14900, 10953, 14892, 10757, 14880, 10589, 14865, 10442, 14847, 10313, 14827, 10162, 14805, 9965,
    14782, 9792, 14757, 9642, 14731, 9507, 14562, 13883, 14562, 13883, 14563, 13877, 14566, 13862,
    14570, 13830, 14576, 13773, 14584, 13689, 14595, 13582, 14613, 13461, 14637, 13336, 14668,
    13120, 14704, 12897, 14741, 12695, 14776, 12516, 14808, 12358, 14835, 12150, 14856, 11910,
    14870, 11701, 14878, 11519, 14882, 11361, 14884, 11187, 14880, 10951, 14871, 10748, 14858,
    10572, 14842, 10418, 14823, 10286, 14801, 10099, 14777, 9897, 14751, 9722, 14725, 9567, 14696,
    9430, 14666, 9309, 14702, 13604, 14702, 13604, 14702, 13600, 14703, 13591, 14705, 13570, 14707,
    13533, 14709, 13477, 14712, 13400, 14718, 13305, 14727, 13106, 14743, 12907, 14762, 12716,
    14784, 12539, 14807, 12380, 14827, 12190, 14844, 11943, 14855, 11727, 14863, 11539, 14870,
    11376, 14871, 11204, 14868, 10960, 14858, 10748, 14845, 10565, 14829, 10406, 14809, 10269,
    14786, 10058, 14761, 9852, 14734, 9671, 14705, 9512, 14674, 9374, 14641, 9253, 14608, 9076,
    14821, 13366, 14821, 13365, 14821, 13364, 14821, 13358, 14821, 13344, 14821, 13320, 14819,
    13252, 14817, 13145, 14815, 13011, 14814, 12858, 14817, 12698, 14823, 12539, 14832, 12389,
    14841, 12214, 14850, 11968, 14856, 11750, 14861, 11558, 14866, 11390, 14867, 11226, 14862,
    10972, 14853, 10754, 14840, 10565, 14823, 10401, 14803, 10259, 14780, 10032, 14754, 9820, 14725,
    9635, 14694, 9473, 14661, 9333, 14627, 9203, 14593, 8988, 14557, 8798, 14923, 13014, 14922,
    13014, 14922, 13012, 14922, 13004, 14920, 12987, 14919, 12957, 14915, 12907, 14909, 12834,
    14902, 12738, 14894, 12623, 14888, 12498, 14883, 12370, 14880, 12203, 14878, 11970, 14875,
    11759, 14873, 11569, 14874, 11401, 14872, 11243, 14865, 10986, 14855, 10762, 14842, 10568,
    14825, 10401, 14804, 10255, 14781, 10017, 14754, 9799, 14725, 9611, 14692, 9445, 14658, 9301,
    14623, 9139, 14587, 8920, 14548, 8729, 14509, 8562, 15008, 12672, 15008, 12672, 15008, 12671,
    15007, 12667, 15005, 12656, 15001, 12637, 14997, 12605, 14989, 12556, 14978, 12490, 14966,
    12407, 14953, 12313, 14940, 12136, 14927, 11934, 14914, 11742, 14903, 11563, 14896, 11401,
    14889, 11247, 14879, 10992, 14866, 10767, 14851, 10570, 14833, 10400, 14812, 10252, 14789,
    10007, 14761, 9784, 14731, 9592, 14698, 9424, 14663, 9279, 14627, 9088, 14588, 8868, 14548,
    8676, 14508, 8508, 14467, 8360, 15080, 12386, 15080, 12386, 15079, 12385, 15078, 12383, 15076,
    12378, 15072, 12367, 15066, 12347, 15057, 12315, 15045, 12253, 15030, 12138, 15012, 11998,
    14993, 11845, 14972, 11685, 14951, 11530, 14935, 11383, 14920, 11228, 14904, 10981, 14887,
    10762, 14870, 10567, 14850, 10397, 14827, 10248, 14803, 9997, 14774, 9771, 14743, 9578, 14710,
    9407, 14674, 9259, 14637, 9048, 14596, 8826, 14555, 8632, 14514, 8464, 14471, 8317, 14427, 8182,
    15139, 12008, 15139, 12008, 15138, 12008, 15137, 12007, 15135, 12003, 15130, 11990, 15124,
    11969, 15115, 11929, 15102, 11872, 15086, 11794, 15064, 11693, 15041, 11581, 15013, 11459,
    14987, 11336, 14966, 11170, 14944, 10944, 14921, 10738, 14898, 10552, 14875, 10387, 14850,
    10239, 14824, 9983, 14794, 9758, 14762, 9563, 14728, 9392, 14692, 9244, 14653, 9014, 14611,
    8791, 14569, 8597, 14526, 8427, 14481, 8281, 14436, 8110, 14391, 7885, 15188, 11617, 15188,
    11617, 15187, 11617, 15186, 11618, 15183, 11617, 15179, 11612, 15173, 11601, 15163, 11581,
    15150, 11546, 15133, 11495, 15110, 11427, 15083, 11346, 15051, 11246, 15024, 11057, 14996,
    10868, 14967, 10687, 14938, 10517, 14911, 10362, 14882, 10206, 14853, 9956, 14821, 9737, 14787,
    9543, 14752, 9375, 14715, 9228, 14675, 8980, 14632, 8760, 14589, 8565, 14544, 8395, 14498, 8248,
    14451, 8049, 14404, 7824, 14357, 7630, 15228, 11298, 15228, 11298, 15227, 11299, 15226, 11301,
    15223, 11303, 15219, 11302, 15213, 11299, 15204, 11290, 15191, 11271, 15174, 11217, 15150,
    11129, 15119, 11015, 15087, 10886, 15057, 10744, 15024, 10599, 14990, 10455, 14957, 10318,
    14924, 10143, 14891, 9911, 14856, 9701, 14820, 9516, 14782, 9352, 14744, 9200, 14703, 8946,
    14659, 8725, 14615, 8533, 14568, 8366, 14521, 8220, 14472, 7992, 14423, 7770, 14374, 7578,
    14315, 7408, 15260, 10819, 15260, 10819, 15259, 10822, 15258, 10826, 15256, 10832, 15251, 10836,
    15246, 10841, 15237, 10838, 15225, 10821, 15207, 10788, 15183, 10734, 15151, 10660, 15120,
    10571, 15087, 10469, 15049, 10359, 15012, 10249, 14974, 10041, 14937, 9837, 14900, 9647, 14860,
    9475, 14820, 9320, 14779, 9147, 14736, 8902, 14691, 8688, 14646, 8499, 14598, 8335, 14549, 8189,
    14499, 7940, 14448, 7720, 14397, 7529, 14347, 7363, 14256, 7218, 15285, 10410, 15285, 10411,
    15285, 10413, 15284, 10418, 15282, 10425, 15278, 10434, 15272, 10442, 15264, 10449, 15252,
    10445, 15235, 10433, 15210, 10403, 15179, 10358, 15149, 10301, 15113, 10218, 15073, 10059,
    15033, 9894, 14991, 9726, 14951, 9565, 14909, 9413, 14865, 9273, 14822, 9073, 14777, 8845,
    14730, 8641, 14682, 8459, 14633, 8300, 14583, 8129, 14531, 7883, 14479, 7670, 14426, 7482,
    14373, 7321, 14305, 7176, 14201, 6939, 15305, 9939, 15305, 9940, 15305, 9945, 15304, 9955,
    15302, 9967, 15298, 9989, 15293, 10010, 15286, 10033, 15274, 10044, 15258, 10045, 15233, 10022,
    15205, 9975, 15174, 9903, 15136, 9808, 15095, 9697, 15053, 9578, 15009, 9451, 14965, 9327,
    14918, 9198, 14871, 8973, 14825, 8766, 14775, 8579, 14725, 8408, 14675, 8259, 14622, 8058,
    14569, 7821, 14515, 7615, 14460, 7435, 14405, 7276, 14350, 7108, 14256, 6866, 14149, 6653,
    15321, 9444, 15321, 9445, 15321, 9448, 15320, 9458, 15317, 9470, 15314, 9490, 15310, 9515,
    15302, 9540, 15292, 9562, 15276, 9579, 15251, 9577, 15226, 9559, 15195, 9519, 15156, 9463,
    15116, 9389, 15071, 9304, 15025, 9208, 14978, 9023, 14927, 8838, 14878, 8661, 14827, 8496,
    14774, 8344, 14722, 8206, 14667, 7973, 14612, 7749, 14556, 7555, 14499, 7382, 14443, 7229,
    14385, 7025, 14322, 6791, 14210, 6588, 14100, 6409, 15333, 8920, 15333, 8921, 15332, 8927,
    15332, 8943, 15329, 8965, 15326, 9002, 15322, 9048, 15316, 9106, 15307, 9162, 15291, 9204,
    15267, 9221, 15244, 9221, 15212, 9196, 15175, 9134, 15133, 9043, 15088, 8930, 15040, 8801,
    14990, 8665, 14938, 8526, 14886, 8391, 14830, 8261, 14775, 8087, 14719, 7866, 14661, 7664,
    14603, 7482, 14544, 7322, 14485, 7178, 14426, 6936, 14367, 6713, 14281, 6517, 14166, 6348,
    14054, 6198, 15341, 8360, 15341, 8361, 15341, 8366, 15341, 8379, 15339, 8399, 15336, 8431,
    15332, 8473, 15326, 8527, 15318, 8585, 15302, 8632, 15281, 8670, 15258, 8690, 15227, 8690,
    15191, 8664, 15149, 8612, 15104, 8543, 15055, 8456, 15001, 8360, 14948, 8259, 14892, 8122,
    14834, 7923, 14776, 7734, 14716, 7558, 14656, 7397, 14595, 7250, 14534, 7070, 14472, 6835,
    14410, 6628, 14350, 6443, 14243, 6283, 14125, 6135, 14010, 5889, 15348, 7715, 15348, 7717,
    15348, 7725, 15347, 7745, 15345, 7780, 15343, 7836, 15339, 7905, 15334, 8e3, 15326, 8103, 15310,
    8193, 15293, 8239, 15270, 8270, 15240, 8287, 15204, 8283, 15163, 8260, 15118, 8223, 15067, 8143,
    15014, 8014, 14958, 7873, 14899, 7723, 14839, 7573, 14778, 7430, 14715, 7293, 14652, 7164,
    14588, 6931, 14524, 6720, 14460, 6531, 14396, 6362, 14330, 6210, 14207, 6015, 14086, 5781,
    13969, 5576, 15352, 7114, 15352, 7116, 15352, 7128, 15352, 7159, 15350, 7195, 15348, 7237,
    15345, 7299, 15340, 7374, 15332, 7457, 15317, 7544, 15301, 7633, 15280, 7703, 15251, 7754,
    15216, 7775, 15176, 7767, 15131, 7733, 15079, 7670, 15026, 7588, 14967, 7492, 14906, 7387,
    14844, 7278, 14779, 7171, 14714, 6965, 14648, 6770, 14581, 6587, 14515, 6420, 14448, 6269,
    14382, 6123, 14299, 5881, 14172, 5665, 14049, 5477, 13929, 5310, 15355, 6329, 15355, 6330,
    15355, 6339, 15355, 6362, 15353, 6410, 15351, 6472, 15349, 6572, 15344, 6688, 15337, 6835,
    15323, 6985, 15309, 7142, 15287, 7220, 15260, 7277, 15226, 7310, 15188, 7326, 15142, 7318,
    15090, 7285, 15036, 7239, 14976, 7177, 14914, 7045, 14849, 6892, 14782, 6736, 14714, 6581,
    14645, 6433, 14576, 6293, 14506, 6164, 14438, 5946, 14369, 5733, 14270, 5540, 14140, 5369,
    14014, 5216, 13892, 5043, 15357, 5483, 15357, 5484, 15357, 5496, 15357, 5528, 15356, 5597,
    15354, 5692, 15351, 5835, 15347, 6011, 15339, 6195, 15328, 6317, 15314, 6446, 15293, 6566,
    15268, 6668, 15235, 6746, 15197, 6796, 15152, 6811, 15101, 6790, 15046, 6748, 14985, 6673,
    14921, 6583, 14854, 6479, 14785, 6371, 14714, 6259, 14643, 6149, 14571, 5946, 14499, 5750,
    14428, 5567, 14358, 5401, 14242, 5250, 14109, 5111, 13980, 4870, 13856, 4657, 15359, 4555,
    15359, 4557, 15358, 4573, 15358, 4633, 15357, 4715, 15355, 4841, 15353, 5061, 15349, 5216,
    15342, 5391, 15331, 5577, 15318, 5770, 15299, 5967, 15274, 6150, 15243, 6223, 15206, 6280,
    15161, 6310, 15111, 6317, 15055, 6300, 14994, 6262, 14928, 6208, 14860, 6141, 14788, 5994,
    14715, 5838, 14641, 5684, 14566, 5529, 14492, 5384, 14418, 5247, 14346, 5121, 14216, 4892,
    14079, 4682, 13948, 4496, 13822, 4330, 15359, 3498, 15359, 3501, 15359, 3520, 15359, 3598,
    15358, 3719, 15356, 3860, 15355, 4137, 15351, 4305, 15344, 4563, 15334, 4809, 15321, 5116,
    15303, 5273, 15280, 5418, 15250, 5547, 15214, 5653, 15170, 5722, 15120, 5761, 15064, 5763,
    15002, 5733, 14935, 5673, 14865, 5597, 14792, 5504, 14716, 5400, 14640, 5294, 14563, 5185,
    14486, 5041, 14410, 4841, 14335, 4655, 14191, 4482, 14051, 4325, 13918, 4183, 13790, 4012,
    15360, 2282, 15360, 2285, 15360, 2306, 15360, 2401, 15359, 2547, 15357, 2748, 15355, 3103,
    15352, 3349, 15345, 3675, 15336, 4020, 15324, 4272, 15307, 4496, 15285, 4716, 15255, 4908,
    15220, 5086, 15178, 5170, 15128, 5214, 15072, 5234, 15010, 5231, 14943, 5206, 14871, 5166,
    14796, 5102, 14718, 4971, 14639, 4833, 14559, 4687, 14480, 4541, 14402, 4401, 14315, 4268,
    14167, 4142, 14025, 3958, 13888, 3747, 13759, 3556, 15360, 923, 15360, 925, 15360, 946, 15360,
    1052, 15359, 1214, 15357, 1494, 15356, 1892, 15352, 2274, 15346, 2663, 15338, 3099, 15326, 3393,
    15309, 3679, 15288, 3980, 15260, 4183, 15226, 4325, 15185, 4437, 15136, 4517, 15080, 4570,
    15018, 4591, 14950, 4581, 14877, 4545, 14800, 4485, 14720, 4411, 14638, 4325, 14556, 4231,
    14475, 4136, 14395, 3988, 14297, 3803, 14145, 3628, 13999, 3465, 13861, 3314, 13729, 3177,
    15360, 263, 15360, 264, 15360, 272, 15360, 325, 15359, 407, 15358, 548, 15356, 780, 15352, 1144,
    15347, 1580, 15339, 2099, 15328, 2425, 15312, 2795, 15292, 3133, 15264, 3329, 15232, 3517,
    15191, 3689, 15143, 3819, 15088, 3923, 15025, 3978, 14956, 3999, 14882, 3979, 14804, 3931,
    14722, 3855, 14639, 3756, 14554, 3645, 14470, 3529, 14388, 3409, 14279, 3289, 14124, 3173,
    13975, 3055, 13834, 2848, 13701, 2658, 15360, 49, 15360, 49, 15360, 52, 15360, 75, 15359, 111,
    15358, 201, 15356, 283, 15353, 519, 15348, 726, 15340, 1045, 15329, 1415, 15314, 1795, 15295,
    2173, 15269, 2410, 15237, 2649, 15197, 2866, 15150, 3054, 15095, 3140, 15032, 3196, 14963, 3228,
    14888, 3236, 14808, 3224, 14725, 3191, 14639, 3146, 14553, 3088, 14466, 2976, 14382, 2836,
    14262, 2692, 14103, 2549, 13952, 2409, 13808, 2278, 13674, 2154, 15360, 4, 15360, 4, 15360, 4,
    15360, 13, 15359, 33, 15358, 59, 15357, 112, 15353, 199, 15348, 302, 15341, 456, 15331, 628,
    15316, 827, 15297, 1082, 15272, 1332, 15241, 1601, 15202, 1851, 15156, 2069, 15101, 2172, 15039,
    2256, 14970, 2314, 14894, 2348, 14813, 2358, 14728, 2344, 14640, 2311, 14551, 2263, 14463, 2203,
    14376, 2133, 14247, 2059, 14084, 1915, 13930, 1761, 13784, 1609, 13648, 1464, 15360, 0, 15360,
    0, 15360, 0, 15360, 3, 15359, 18, 15358, 26, 15357, 53, 15354, 80, 15348, 97, 15341, 165, 15332,
    238, 15318, 326, 15299, 427, 15275, 529, 15245, 654, 15207, 771, 15161, 885, 15108, 994, 15046,
    1089, 14976, 1170, 14900, 1229, 14817, 1266, 14731, 1284, 14641, 1282, 14550, 1260, 14460, 1223,
    14370, 1174, 14232, 1116, 14066, 1050, 13909, 981, 13761, 910, 13623, 839,
  ]),
  Gn = null;
function dx() {
  return (
    Gn === null &&
      ((Gn = new Gr(fx, 32, 32, go, Ti)),
      (Gn.minFilter = Ke),
      (Gn.magFilter = Ke),
      (Gn.wrapS = vn),
      (Gn.wrapT = vn),
      (Gn.generateMipmaps = !1),
      (Gn.needsUpdate = !0)),
    Gn
  );
}
var jh = class {
  constructor(t = {}) {
    let {
      canvas: e = wh(),
      context: n = null,
      depth: s = !0,
      stencil: r = !1,
      alpha: o = !1,
      antialias: a = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1,
      reversedDepthBuffer: f = !1,
    } = t;
    this.isWebGLRenderer = !0;
    let p;
    if (n !== null) {
      if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext)
        throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
      p = n.getContextAttributes().alpha;
    } else p = o;
    let x = new Set([yo, _o, xo]),
      g = new Set([wn, ei, is, ss, po, mo]),
      m = new Uint32Array(4),
      d = new Int32Array(4),
      _ = null,
      v = null,
      b = [],
      T = [];
    ((this.domElement = e),
      (this.debug = { checkShaderErrors: !0, onShaderError: null }),
      (this.autoClear = !0),
      (this.autoClearColor = !0),
      (this.autoClearDepth = !0),
      (this.autoClearStencil = !0),
      (this.sortObjects = !0),
      (this.clippingPlanes = []),
      (this.localClippingEnabled = !1),
      (this.toneMapping = Vn),
      (this.toneMappingExposure = 1),
      (this.transmissionResolutionScale = 1));
    let A = this,
      E = !1;
    this._outputColorSpace = $e;
    let P = 0,
      M = 0,
      y = null,
      C = -1,
      I = null,
      U = new ve(),
      F = new ve(),
      V = null,
      H = new Kt(0),
      j = 0,
      X = e.width,
      tt = e.height,
      nt = 1,
      gt = null,
      Bt = null,
      $t = new ve(0, 0, X, tt),
      oe = new ve(0, 0, X, tt),
      Yt = !1,
      q = new zs(),
      J = !1,
      ut = !1,
      It = new Xt(),
      _t = new N(),
      Ot = new ve(),
      Me = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 },
      Vt = !1;
    function de() {
      return y === null ? nt : 1;
    }
    let L = n;
    function Gt(w, B) {
      return e.getContext(w, B);
    }
    try {
      let w = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: a,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u,
      };
      if (
        ("setAttribute" in e && e.setAttribute("data-engine", `three.js r${"181"}`),
        e.addEventListener("webglcontextlost", Q, !1),
        e.addEventListener("webglcontextrestored", Z, !1),
        e.addEventListener("webglcontextcreationerror", dt, !1),
        L === null)
      ) {
        let B = "webgl2";
        if (((L = Gt(B, w)), L === null))
          throw Gt(B)
            ? new Error("Error creating WebGL context with your selected attributes.")
            : new Error("Error creating WebGL context.");
      }
    } catch (w) {
      throw (w("WebGLRenderer: " + w.message), w);
    }
    let Ht, he, mt, me, bt, Lt, R, S, z, Y, $, W, yt, at, Mt, xt, K, it, wt, Tt, ht, Ct, D, ct;
    function st() {
      ((Ht = new Rm(L)),
        Ht.init(),
        (Ct = new ox(L, Ht)),
        (he = new vm(L, Ht, t, Ct)),
        (mt = new sx(L, Ht)),
        he.reversedDepthBuffer && f && mt.buffers.depth.setReversed(!0),
        (me = new Lm(L)),
        (bt = new X0()),
        (Lt = new rx(L, Ht, mt, bt, he, Ct, me)),
        (R = new Mm(A)),
        (S = new Cm(A)),
        (z = new Ff(L)),
        (D = new _m(L, z)),
        (Y = new Im(L, z, me, D)),
        ($ = new Um(L, Y, z, me)),
        (wt = new Dm(L, he, Lt)),
        (xt = new bm(bt)),
        (W = new W0(A, R, S, Ht, he, D, xt)),
        (yt = new hx(A, bt)),
        (at = new Y0()),
        (Mt = new j0(Ht)),
        (it = new gm(A, R, S, mt, $, p, c)),
        (K = new nx(A, $, he)),
        (ct = new ux(L, me, he, mt)),
        (Tt = new ym(L, Ht, me)),
        (ht = new Pm(L, Ht, me)),
        (me.programs = W.programs),
        (A.capabilities = he),
        (A.extensions = Ht),
        (A.properties = bt),
        (A.renderLists = at),
        (A.shadowMap = K),
        (A.state = mt),
        (A.info = me));
    }
    st();
    let rt = new Vc(A, L);
    ((this.xr = rt),
      (this.getContext = function () {
        return L;
      }),
      (this.getContextAttributes = function () {
        return L.getContextAttributes();
      }),
      (this.forceContextLoss = function () {
        let w = Ht.get("WEBGL_lose_context");
        w && w.loseContext();
      }),
      (this.forceContextRestore = function () {
        let w = Ht.get("WEBGL_lose_context");
        w && w.restoreContext();
      }),
      (this.getPixelRatio = function () {
        return nt;
      }),
      (this.setPixelRatio = function (w) {
        w !== void 0 && ((nt = w), this.setSize(X, tt, !1));
      }),
      (this.getSize = function (w) {
        return w.set(X, tt);
      }),
      (this.setSize = function (w, B, k = !0) {
        if (rt.isPresenting) {
          Rt("WebGLRenderer: Can't change size while VR device is presenting.");
          return;
        }
        ((X = w),
          (tt = B),
          (e.width = Math.floor(w * nt)),
          (e.height = Math.floor(B * nt)),
          k === !0 && ((e.style.width = w + "px"), (e.style.height = B + "px")),
          this.setViewport(0, 0, w, B));
      }),
      (this.getDrawingBufferSize = function (w) {
        return w.set(X * nt, tt * nt).floor();
      }),
      (this.setDrawingBufferSize = function (w, B, k) {
        ((X = w),
          (tt = B),
          (nt = k),
          (e.width = Math.floor(w * k)),
          (e.height = Math.floor(B * k)),
          this.setViewport(0, 0, w, B));
      }),
      (this.getCurrentViewport = function (w) {
        return w.copy(U);
      }),
      (this.getViewport = function (w) {
        return w.copy($t);
      }),
      (this.setViewport = function (w, B, k, G) {
        (w.isVector4 ? $t.set(w.x, w.y, w.z, w.w) : $t.set(w, B, k, G),
          mt.viewport(U.copy($t).multiplyScalar(nt).round()));
      }),
      (this.getScissor = function (w) {
        return w.copy(oe);
      }),
      (this.setScissor = function (w, B, k, G) {
        (w.isVector4 ? oe.set(w.x, w.y, w.z, w.w) : oe.set(w, B, k, G),
          mt.scissor(F.copy(oe).multiplyScalar(nt).round()));
      }),
      (this.getScissorTest = function () {
        return Yt;
      }),
      (this.setScissorTest = function (w) {
        mt.setScissorTest((Yt = w));
      }),
      (this.setOpaqueSort = function (w) {
        gt = w;
      }),
      (this.setTransparentSort = function (w) {
        Bt = w;
      }),
      (this.getClearColor = function (w) {
        return w.copy(it.getClearColor());
      }),
      (this.setClearColor = function () {
        it.setClearColor(...arguments);
      }),
      (this.getClearAlpha = function () {
        return it.getClearAlpha();
      }),
      (this.setClearAlpha = function () {
        it.setClearAlpha(...arguments);
      }),
      (this.clear = function (w = !0, B = !0, k = !0) {
        let G = 0;
        if (w) {
          let O = !1;
          if (y !== null) {
            let et = y.texture.format;
            O = x.has(et);
          }
          if (O) {
            let et = y.texture.type,
              lt = g.has(et),
              pt = it.getClearColor(),
              ft = it.getClearAlpha(),
              At = pt.r,
              Et = pt.g,
              vt = pt.b;
            lt
              ? ((m[0] = At),
                (m[1] = Et),
                (m[2] = vt),
                (m[3] = ft),
                L.clearBufferuiv(L.COLOR, 0, m))
              : ((d[0] = At),
                (d[1] = Et),
                (d[2] = vt),
                (d[3] = ft),
                L.clearBufferiv(L.COLOR, 0, d));
          } else G |= L.COLOR_BUFFER_BIT;
        }
        (B && (G |= L.DEPTH_BUFFER_BIT),
          k && ((G |= L.STENCIL_BUFFER_BIT), this.state.buffers.stencil.setMask(4294967295)),
          L.clear(G));
      }),
      (this.clearColor = function () {
        this.clear(!0, !1, !1);
      }),
      (this.clearDepth = function () {
        this.clear(!1, !0, !1);
      }),
      (this.clearStencil = function () {
        this.clear(!1, !1, !0);
      }),
      (this.dispose = function () {
        (e.removeEventListener("webglcontextlost", Q, !1),
          e.removeEventListener("webglcontextrestored", Z, !1),
          e.removeEventListener("webglcontextcreationerror", dt, !1),
          it.dispose(),
          at.dispose(),
          Mt.dispose(),
          bt.dispose(),
          R.dispose(),
          S.dispose(),
          $.dispose(),
          D.dispose(),
          ct.dispose(),
          W.dispose(),
          rt.dispose(),
          rt.removeEventListener("sessionstart", ul),
          rt.removeEventListener("sessionend", fl),
          ci.stop());
      }));
    function Q(w) {
      (w.preventDefault(), Ls("WebGLRenderer: Context Lost."), (E = !0));
    }
    function Z() {
      (Ls("WebGLRenderer: Context Restored."), (E = !1));
      let w = me.autoReset,
        B = K.enabled,
        k = K.autoUpdate,
        G = K.needsUpdate,
        O = K.type;
      (st(),
        (me.autoReset = w),
        (K.enabled = B),
        (K.autoUpdate = k),
        (K.needsUpdate = G),
        (K.type = O));
    }
    function dt(w) {
      zt("WebGLRenderer: A WebGL context could not be created. Reason: ", w.statusMessage);
    }
    function Pt(w) {
      let B = w.target;
      (B.removeEventListener("dispose", Pt), ue(B));
    }
    function ue(w) {
      (ne(w), bt.remove(w));
    }
    function ne(w) {
      let B = bt.get(w).programs;
      B !== void 0 &&
        (B.forEach(function (k) {
          W.releaseProgram(k);
        }),
        w.isShaderMaterial && W.releaseShaderCache(w));
    }
    this.renderBufferDirect = function (w, B, k, G, O, et) {
      B === null && (B = Me);
      let lt = O.isMesh && O.matrixWorld.determinant() < 0,
        pt = Zu(w, B, k, G, O);
      mt.setMaterial(G, lt);
      let ft = k.index,
        At = 1;
      if (G.wireframe === !0) {
        if (((ft = Y.getWireframeAttribute(k)), ft === void 0)) return;
        At = 2;
      }
      let Et = k.drawRange,
        vt = k.attributes.position,
        Wt = Et.start * At,
        ie = (Et.start + Et.count) * At;
      (et !== null &&
        ((Wt = Math.max(Wt, et.start * At)), (ie = Math.min(ie, (et.start + et.count) * At))),
        ft !== null
          ? ((Wt = Math.max(Wt, 0)), (ie = Math.min(ie, ft.count)))
          : vt != null && ((Wt = Math.max(Wt, 0)), (ie = Math.min(ie, vt.count))));
      let _e = ie - Wt;
      if (_e < 0 || _e === 1 / 0) return;
      D.setup(O, G, pt, k, ft);
      let ye,
        ae = Tt;
      if ((ft !== null && ((ye = z.get(ft)), (ae = ht), ae.setIndex(ye)), O.isMesh))
        G.wireframe === !0
          ? (mt.setLineWidth(G.wireframeLinewidth * de()), ae.setMode(L.LINES))
          : ae.setMode(L.TRIANGLES);
      else if (O.isLine) {
        let St = G.linewidth;
        (St === void 0 && (St = 1),
          mt.setLineWidth(St * de()),
          O.isLineSegments
            ? ae.setMode(L.LINES)
            : O.isLineLoop
              ? ae.setMode(L.LINE_LOOP)
              : ae.setMode(L.LINE_STRIP));
      } else O.isPoints ? ae.setMode(L.POINTS) : O.isSprite && ae.setMode(L.TRIANGLES);
      if (O.isBatchedMesh)
        if (O._multiDrawInstances !== null)
          (Ki(
            "WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.",
          ),
            ae.renderMultiDrawInstances(
              O._multiDrawStarts,
              O._multiDrawCounts,
              O._multiDrawCount,
              O._multiDrawInstances,
            ));
        else if (Ht.get("WEBGL_multi_draw"))
          ae.renderMultiDraw(O._multiDrawStarts, O._multiDrawCounts, O._multiDrawCount);
        else {
          let St = O._multiDrawStarts,
            xe = O._multiDrawCounts,
            Jt = O._multiDrawCount,
            qe = ft ? z.get(ft).bytesPerElement : 1,
            Di = bt.get(G).currentProgram.getUniforms();
          for (let Ye = 0; Ye < Jt; Ye++)
            (Di.setValue(L, "_gl_DrawID", Ye), ae.render(St[Ye] / qe, xe[Ye]));
        }
      else if (O.isInstancedMesh) ae.renderInstances(Wt, _e, O.count);
      else if (k.isInstancedBufferGeometry) {
        let St = k._maxInstanceCount !== void 0 ? k._maxInstanceCount : 1 / 0,
          xe = Math.min(k.instanceCount, St);
        ae.renderInstances(Wt, _e, xe);
      } else ae.render(Wt, _e);
    };
    function _n(w, B, k) {
      w.transparent === !0 && w.side === an && w.forceSinglePass === !1
        ? ((w.side = Re),
          (w.needsUpdate = !0),
          lr(w, B, k),
          (w.side = rn),
          (w.needsUpdate = !0),
          lr(w, B, k),
          (w.side = an))
        : lr(w, B, k);
    }
    ((this.compile = function (w, B, k = null) {
      (k === null && (k = w),
        (v = Mt.get(k)),
        v.init(B),
        T.push(v),
        k.traverseVisible(function (O) {
          O.isLight && O.layers.test(B.layers) && (v.pushLight(O), O.castShadow && v.pushShadow(O));
        }),
        w !== k &&
          w.traverseVisible(function (O) {
            O.isLight &&
              O.layers.test(B.layers) &&
              (v.pushLight(O), O.castShadow && v.pushShadow(O));
          }),
        v.setupLights());
      let G = new Set();
      return (
        w.traverse(function (O) {
          if (!(O.isMesh || O.isPoints || O.isLine || O.isSprite)) return;
          let et = O.material;
          if (et)
            if (Array.isArray(et))
              for (let lt = 0; lt < et.length; lt++) {
                let pt = et[lt];
                (_n(pt, k, O), G.add(pt));
              }
            else (_n(et, k, O), G.add(et));
        }),
        (v = T.pop()),
        G
      );
    }),
      (this.compileAsync = function (w, B, k = null) {
        let G = this.compile(w, B, k);
        return new Promise((O) => {
          function et() {
            if (
              (G.forEach(function (lt) {
                bt.get(lt).currentProgram.isReady() && G.delete(lt);
              }),
              G.size === 0)
            ) {
              O(w);
              return;
            }
            setTimeout(et, 10);
          }
          Ht.get("KHR_parallel_shader_compile") !== null ? et() : setTimeout(et, 10);
        });
      }));
    let hn = null;
    function Yu(w) {
      hn && hn(w);
    }
    function ul() {
      ci.stop();
    }
    function fl() {
      ci.start();
    }
    let ci = new tu();
    (ci.setAnimationLoop(Yu),
      typeof self < "u" && ci.setContext(self),
      (this.setAnimationLoop = function (w) {
        ((hn = w), rt.setAnimationLoop(w), w === null ? ci.stop() : ci.start());
      }),
      rt.addEventListener("sessionstart", ul),
      rt.addEventListener("sessionend", fl),
      (this.render = function (w, B) {
        if (B !== void 0 && B.isCamera !== !0) {
          zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
          return;
        }
        if (E === !0) return;
        if (
          (w.matrixWorldAutoUpdate === !0 && w.updateMatrixWorld(),
          B.parent === null && B.matrixWorldAutoUpdate === !0 && B.updateMatrixWorld(),
          rt.enabled === !0 &&
            rt.isPresenting === !0 &&
            (rt.cameraAutoUpdate === !0 && rt.updateCamera(B), (B = rt.getCamera())),
          w.isScene === !0 && w.onBeforeRender(A, w, B, y),
          (v = Mt.get(w, T.length)),
          v.init(B),
          T.push(v),
          It.multiplyMatrices(B.projectionMatrix, B.matrixWorldInverse),
          q.setFromProjectionMatrix(It, pn, B.reversedDepth),
          (ut = this.localClippingEnabled),
          (J = xt.init(this.clippingPlanes, ut)),
          (_ = at.get(w, b.length)),
          _.init(),
          b.push(_),
          rt.enabled === !0 && rt.isPresenting === !0)
        ) {
          let et = A.xr.getDepthSensingMesh();
          et !== null && Sa(et, B, -1 / 0, A.sortObjects);
        }
        (Sa(w, B, 0, A.sortObjects),
          _.finish(),
          A.sortObjects === !0 && _.sort(gt, Bt),
          (Vt = rt.enabled === !1 || rt.isPresenting === !1 || rt.hasDepthSensing() === !1),
          Vt && it.addToRenderList(_, w),
          this.info.render.frame++,
          J === !0 && xt.beginShadows());
        let k = v.state.shadowsArray;
        (K.render(k, w, B),
          J === !0 && xt.endShadows(),
          this.info.autoReset === !0 && this.info.reset());
        let G = _.opaque,
          O = _.transmissive;
        if ((v.setupLights(), B.isArrayCamera)) {
          let et = B.cameras;
          if (O.length > 0)
            for (let lt = 0, pt = et.length; lt < pt; lt++) {
              let ft = et[lt];
              pl(G, O, w, ft);
            }
          Vt && it.render(w);
          for (let lt = 0, pt = et.length; lt < pt; lt++) {
            let ft = et[lt];
            dl(_, w, ft, ft.viewport);
          }
        } else (O.length > 0 && pl(G, O, w, B), Vt && it.render(w), dl(_, w, B));
        (y !== null &&
          M === 0 &&
          (Lt.updateMultisampleRenderTarget(y), Lt.updateRenderTargetMipmap(y)),
          w.isScene === !0 && w.onAfterRender(A, w, B),
          D.resetDefaultState(),
          (C = -1),
          (I = null),
          T.pop(),
          T.length > 0
            ? ((v = T[T.length - 1]),
              J === !0 && xt.setGlobalState(A.clippingPlanes, v.state.camera))
            : (v = null),
          b.pop(),
          b.length > 0 ? (_ = b[b.length - 1]) : (_ = null));
      }));
    function Sa(w, B, k, G) {
      if (w.visible === !1) return;
      if (w.layers.test(B.layers)) {
        if (w.isGroup) k = w.renderOrder;
        else if (w.isLOD) w.autoUpdate === !0 && w.update(B);
        else if (w.isLight) (v.pushLight(w), w.castShadow && v.pushShadow(w));
        else if (w.isSprite) {
          if (!w.frustumCulled || q.intersectsSprite(w)) {
            G && Ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);
            let lt = $.update(w),
              pt = w.material;
            pt.visible && _.push(w, lt, pt, k, Ot.z, null);
          }
        } else if (
          (w.isMesh || w.isLine || w.isPoints) &&
          (!w.frustumCulled || q.intersectsObject(w))
        ) {
          let lt = $.update(w),
            pt = w.material;
          if (
            (G &&
              (w.boundingSphere !== void 0
                ? (w.boundingSphere === null && w.computeBoundingSphere(),
                  Ot.copy(w.boundingSphere.center))
                : (lt.boundingSphere === null && lt.computeBoundingSphere(),
                  Ot.copy(lt.boundingSphere.center)),
              Ot.applyMatrix4(w.matrixWorld).applyMatrix4(It)),
            Array.isArray(pt))
          ) {
            let ft = lt.groups;
            for (let At = 0, Et = ft.length; At < Et; At++) {
              let vt = ft[At],
                Wt = pt[vt.materialIndex];
              Wt && Wt.visible && _.push(w, lt, Wt, k, Ot.z, vt);
            }
          } else pt.visible && _.push(w, lt, pt, k, Ot.z, null);
        }
      }
      let et = w.children;
      for (let lt = 0, pt = et.length; lt < pt; lt++) Sa(et[lt], B, k, G);
    }
    function dl(w, B, k, G) {
      let { opaque: O, transmissive: et, transparent: lt } = w;
      (v.setupLightsView(k),
        J === !0 && xt.setGlobalState(A.clippingPlanes, k),
        G && mt.viewport(U.copy(G)),
        O.length > 0 && cr(O, B, k),
        et.length > 0 && cr(et, B, k),
        lt.length > 0 && cr(lt, B, k),
        mt.buffers.depth.setTest(!0),
        mt.buffers.depth.setMask(!0),
        mt.buffers.color.setMask(!0),
        mt.setPolygonOffset(!1));
    }
    function pl(w, B, k, G) {
      if ((k.isScene === !0 ? k.overrideMaterial : null) !== null) return;
      v.state.transmissionRenderTarget[G.id] === void 0 &&
        (v.state.transmissionRenderTarget[G.id] = new Mn(1, 1, {
          generateMipmaps: !0,
          type: Ht.has("EXT_color_buffer_half_float") || Ht.has("EXT_color_buffer_float") ? Ti : wn,
          minFilter: ti,
          samples: 4,
          stencilBuffer: r,
          resolveDepthBuffer: !1,
          resolveStencilBuffer: !1,
          colorSpace: Zt.workingColorSpace,
        }));
      let et = v.state.transmissionRenderTarget[G.id],
        lt = G.viewport || U;
      et.setSize(lt.z * A.transmissionResolutionScale, lt.w * A.transmissionResolutionScale);
      let pt = A.getRenderTarget(),
        ft = A.getActiveCubeFace(),
        At = A.getActiveMipmapLevel();
      (A.setRenderTarget(et),
        A.getClearColor(H),
        (j = A.getClearAlpha()),
        j < 1 && A.setClearColor(16777215, 0.5),
        A.clear(),
        Vt && it.render(k));
      let Et = A.toneMapping;
      A.toneMapping = Vn;
      let vt = G.viewport;
      if (
        (G.viewport !== void 0 && (G.viewport = void 0),
        v.setupLightsView(G),
        J === !0 && xt.setGlobalState(A.clippingPlanes, G),
        cr(w, k, G),
        Lt.updateMultisampleRenderTarget(et),
        Lt.updateRenderTargetMipmap(et),
        Ht.has("WEBGL_multisampled_render_to_texture") === !1)
      ) {
        let Wt = !1;
        for (let ie = 0, _e = B.length; ie < _e; ie++) {
          let ye = B[ie],
            { object: ae, geometry: St, material: xe, group: Jt } = ye;
          if (xe.side === an && ae.layers.test(G.layers)) {
            let qe = xe.side;
            ((xe.side = Re),
              (xe.needsUpdate = !0),
              ml(ae, k, G, St, xe, Jt),
              (xe.side = qe),
              (xe.needsUpdate = !0),
              (Wt = !0));
          }
        }
        Wt === !0 && (Lt.updateMultisampleRenderTarget(et), Lt.updateRenderTargetMipmap(et));
      }
      (A.setRenderTarget(pt, ft, At),
        A.setClearColor(H, j),
        vt !== void 0 && (G.viewport = vt),
        (A.toneMapping = Et));
    }
    function cr(w, B, k) {
      let G = B.isScene === !0 ? B.overrideMaterial : null;
      for (let O = 0, et = w.length; O < et; O++) {
        let lt = w[O],
          { object: pt, geometry: ft, group: At } = lt,
          Et = lt.material;
        (Et.allowOverride === !0 && G !== null && (Et = G),
          pt.layers.test(k.layers) && ml(pt, B, k, ft, Et, At));
      }
    }
    function ml(w, B, k, G, O, et) {
      (w.onBeforeRender(A, B, k, G, O, et),
        w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse, w.matrixWorld),
        w.normalMatrix.getNormalMatrix(w.modelViewMatrix),
        O.onBeforeRender(A, B, k, G, w, et),
        O.transparent === !0 && O.side === an && O.forceSinglePass === !1
          ? ((O.side = Re),
            (O.needsUpdate = !0),
            A.renderBufferDirect(k, B, G, O, w, et),
            (O.side = rn),
            (O.needsUpdate = !0),
            A.renderBufferDirect(k, B, G, O, w, et),
            (O.side = an))
          : A.renderBufferDirect(k, B, G, O, w, et),
        w.onAfterRender(A, B, k, G, O, et));
    }
    function lr(w, B, k) {
      B.isScene !== !0 && (B = Me);
      let G = bt.get(w),
        O = v.state.lights,
        et = v.state.shadowsArray,
        lt = O.state.version,
        pt = W.getParameters(w, O.state, et, B, k),
        ft = W.getProgramCacheKey(pt),
        At = G.programs;
      ((G.environment = w.isMeshStandardMaterial ? B.environment : null),
        (G.fog = B.fog),
        (G.envMap = (w.isMeshStandardMaterial ? S : R).get(w.envMap || G.environment)),
        (G.envMapRotation =
          G.environment !== null && w.envMap === null ? B.environmentRotation : w.envMapRotation),
        At === void 0 && (w.addEventListener("dispose", Pt), (At = new Map()), (G.programs = At)));
      let Et = At.get(ft);
      if (Et !== void 0) {
        if (G.currentProgram === Et && G.lightsStateVersion === lt) return (gl(w, pt), Et);
      } else
        ((pt.uniforms = W.getUniforms(w)),
          w.onBeforeCompile(pt, A),
          (Et = W.acquireProgram(pt, ft)),
          At.set(ft, Et),
          (G.uniforms = pt.uniforms));
      let vt = G.uniforms;
      return (
        ((!w.isShaderMaterial && !w.isRawShaderMaterial) || w.clipping === !0) &&
          (vt.clippingPlanes = xt.uniform),
        gl(w, pt),
        (G.needsLights = $u(w)),
        (G.lightsStateVersion = lt),
        G.needsLights &&
          ((vt.ambientLightColor.value = O.state.ambient),
          (vt.lightProbe.value = O.state.probe),
          (vt.directionalLights.value = O.state.directional),
          (vt.directionalLightShadows.value = O.state.directionalShadow),
          (vt.spotLights.value = O.state.spot),
          (vt.spotLightShadows.value = O.state.spotShadow),
          (vt.rectAreaLights.value = O.state.rectArea),
          (vt.ltc_1.value = O.state.rectAreaLTC1),
          (vt.ltc_2.value = O.state.rectAreaLTC2),
          (vt.pointLights.value = O.state.point),
          (vt.pointLightShadows.value = O.state.pointShadow),
          (vt.hemisphereLights.value = O.state.hemi),
          (vt.directionalShadowMap.value = O.state.directionalShadowMap),
          (vt.directionalShadowMatrix.value = O.state.directionalShadowMatrix),
          (vt.spotShadowMap.value = O.state.spotShadowMap),
          (vt.spotLightMatrix.value = O.state.spotLightMatrix),
          (vt.spotLightMap.value = O.state.spotLightMap),
          (vt.pointShadowMap.value = O.state.pointShadowMap),
          (vt.pointShadowMatrix.value = O.state.pointShadowMatrix)),
        (G.currentProgram = Et),
        (G.uniformsList = null),
        Et
      );
    }
    function xl(w) {
      if (w.uniformsList === null) {
        let B = w.currentProgram.getUniforms();
        w.uniformsList = as.seqWithValue(B.seq, w.uniforms);
      }
      return w.uniformsList;
    }
    function gl(w, B) {
      let k = bt.get(w);
      ((k.outputColorSpace = B.outputColorSpace),
        (k.batching = B.batching),
        (k.batchingColor = B.batchingColor),
        (k.instancing = B.instancing),
        (k.instancingColor = B.instancingColor),
        (k.instancingMorph = B.instancingMorph),
        (k.skinning = B.skinning),
        (k.morphTargets = B.morphTargets),
        (k.morphNormals = B.morphNormals),
        (k.morphColors = B.morphColors),
        (k.morphTargetsCount = B.morphTargetsCount),
        (k.numClippingPlanes = B.numClippingPlanes),
        (k.numIntersection = B.numClipIntersection),
        (k.vertexAlphas = B.vertexAlphas),
        (k.vertexTangents = B.vertexTangents),
        (k.toneMapping = B.toneMapping));
    }
    function Zu(w, B, k, G, O) {
      (B.isScene !== !0 && (B = Me), Lt.resetTextureUnits());
      let et = B.fog,
        lt = G.isMeshStandardMaterial ? B.environment : null,
        pt =
          y === null ? A.outputColorSpace : y.isXRRenderTarget === !0 ? y.texture.colorSpace : _i,
        ft = (G.isMeshStandardMaterial ? S : R).get(G.envMap || lt),
        At = G.vertexColors === !0 && !!k.attributes.color && k.attributes.color.itemSize === 4,
        Et = !!k.attributes.tangent && (!!G.normalMap || G.anisotropy > 0),
        vt = !!k.morphAttributes.position,
        Wt = !!k.morphAttributes.normal,
        ie = !!k.morphAttributes.color,
        _e = Vn;
      G.toneMapped && (y === null || y.isXRRenderTarget === !0) && (_e = A.toneMapping);
      let ye = k.morphAttributes.position || k.morphAttributes.normal || k.morphAttributes.color,
        ae = ye !== void 0 ? ye.length : 0,
        St = bt.get(G),
        xe = v.state.lights;
      if (J === !0 && (ut === !0 || w !== I)) {
        let Fe = w === I && G.id === C;
        xt.setState(G, w, Fe);
      }
      let Jt = !1;
      G.version === St.__version
        ? ((St.needsLights && St.lightsStateVersion !== xe.state.version) ||
            St.outputColorSpace !== pt ||
            (O.isBatchedMesh && St.batching === !1) ||
            (!O.isBatchedMesh && St.batching === !0) ||
            (O.isBatchedMesh && St.batchingColor === !0 && O.colorTexture === null) ||
            (O.isBatchedMesh && St.batchingColor === !1 && O.colorTexture !== null) ||
            (O.isInstancedMesh && St.instancing === !1) ||
            (!O.isInstancedMesh && St.instancing === !0) ||
            (O.isSkinnedMesh && St.skinning === !1) ||
            (!O.isSkinnedMesh && St.skinning === !0) ||
            (O.isInstancedMesh && St.instancingColor === !0 && O.instanceColor === null) ||
            (O.isInstancedMesh && St.instancingColor === !1 && O.instanceColor !== null) ||
            (O.isInstancedMesh && St.instancingMorph === !0 && O.morphTexture === null) ||
            (O.isInstancedMesh && St.instancingMorph === !1 && O.morphTexture !== null) ||
            St.envMap !== ft ||
            (G.fog === !0 && St.fog !== et) ||
            (St.numClippingPlanes !== void 0 &&
              (St.numClippingPlanes !== xt.numPlanes ||
                St.numIntersection !== xt.numIntersection)) ||
            St.vertexAlphas !== At ||
            St.vertexTangents !== Et ||
            St.morphTargets !== vt ||
            St.morphNormals !== Wt ||
            St.morphColors !== ie ||
            St.toneMapping !== _e ||
            St.morphTargetsCount !== ae) &&
          (Jt = !0)
        : ((Jt = !0), (St.__version = G.version));
      let qe = St.currentProgram;
      Jt === !0 && (qe = lr(G, B, O));
      let Di = !1,
        Ye = !1,
        Ss = !1,
        ge = qe.getUniforms(),
        ke = St.uniforms;
      if (
        (mt.useProgram(qe.program) && ((Di = !0), (Ye = !0), (Ss = !0)),
        G.id !== C && ((C = G.id), (Ye = !0)),
        Di || I !== w)
      ) {
        (mt.buffers.depth.getReversed() &&
          w.reversedDepth !== !0 &&
          ((w._reversedDepth = !0), w.updateProjectionMatrix()),
          ge.setValue(L, "projectionMatrix", w.projectionMatrix),
          ge.setValue(L, "viewMatrix", w.matrixWorldInverse));
        let Ge = ge.map.cameraPosition;
        (Ge !== void 0 && Ge.setValue(L, _t.setFromMatrixPosition(w.matrixWorld)),
          he.logarithmicDepthBuffer &&
            ge.setValue(L, "logDepthBufFC", 2 / (Math.log(w.far + 1) / Math.LN2)),
          (G.isMeshPhongMaterial ||
            G.isMeshToonMaterial ||
            G.isMeshLambertMaterial ||
            G.isMeshBasicMaterial ||
            G.isMeshStandardMaterial ||
            G.isShaderMaterial) &&
            ge.setValue(L, "isOrthographic", w.isOrthographicCamera === !0),
          I !== w && ((I = w), (Ye = !0), (Ss = !0)));
      }
      if (O.isSkinnedMesh) {
        (ge.setOptional(L, O, "bindMatrix"), ge.setOptional(L, O, "bindMatrixInverse"));
        let Fe = O.skeleton;
        Fe &&
          (Fe.boneTexture === null && Fe.computeBoneTexture(),
          ge.setValue(L, "boneTexture", Fe.boneTexture, Lt));
      }
      O.isBatchedMesh &&
        (ge.setOptional(L, O, "batchingTexture"),
        ge.setValue(L, "batchingTexture", O._matricesTexture, Lt),
        ge.setOptional(L, O, "batchingIdTexture"),
        ge.setValue(L, "batchingIdTexture", O._indirectTexture, Lt),
        ge.setOptional(L, O, "batchingColorTexture"),
        O._colorsTexture !== null && ge.setValue(L, "batchingColorTexture", O._colorsTexture, Lt));
      let nn = k.morphAttributes;
      if (
        ((nn.position !== void 0 || nn.normal !== void 0 || nn.color !== void 0) &&
          wt.update(O, k, qe),
        (Ye || St.receiveShadow !== O.receiveShadow) &&
          ((St.receiveShadow = O.receiveShadow), ge.setValue(L, "receiveShadow", O.receiveShadow)),
        G.isMeshGouraudMaterial &&
          G.envMap !== null &&
          ((ke.envMap.value = ft),
          (ke.flipEnvMap.value = ft.isCubeTexture && ft.isRenderTargetTexture === !1 ? -1 : 1)),
        G.isMeshStandardMaterial &&
          G.envMap === null &&
          B.environment !== null &&
          (ke.envMapIntensity.value = B.environmentIntensity),
        ke.dfgLUT !== void 0 && (ke.dfgLUT.value = dx()),
        Ye &&
          (ge.setValue(L, "toneMappingExposure", A.toneMappingExposure),
          St.needsLights && Ju(ke, Ss),
          et && G.fog === !0 && yt.refreshFogUniforms(ke, et),
          yt.refreshMaterialUniforms(ke, G, nt, tt, v.state.transmissionRenderTarget[w.id]),
          as.upload(L, xl(St), ke, Lt)),
        G.isShaderMaterial &&
          G.uniformsNeedUpdate === !0 &&
          (as.upload(L, xl(St), ke, Lt), (G.uniformsNeedUpdate = !1)),
        G.isSpriteMaterial && ge.setValue(L, "center", O.center),
        ge.setValue(L, "modelViewMatrix", O.modelViewMatrix),
        ge.setValue(L, "normalMatrix", O.normalMatrix),
        ge.setValue(L, "modelMatrix", O.matrixWorld),
        G.isShaderMaterial || G.isRawShaderMaterial)
      ) {
        let Fe = G.uniformsGroups;
        for (let Ge = 0, Ta = Fe.length; Ge < Ta; Ge++) {
          let li = Fe[Ge];
          (ct.update(li, qe), ct.bind(li, qe));
        }
      }
      return qe;
    }
    function Ju(w, B) {
      ((w.ambientLightColor.needsUpdate = B),
        (w.lightProbe.needsUpdate = B),
        (w.directionalLights.needsUpdate = B),
        (w.directionalLightShadows.needsUpdate = B),
        (w.pointLights.needsUpdate = B),
        (w.pointLightShadows.needsUpdate = B),
        (w.spotLights.needsUpdate = B),
        (w.spotLightShadows.needsUpdate = B),
        (w.rectAreaLights.needsUpdate = B),
        (w.hemisphereLights.needsUpdate = B));
    }
    function $u(w) {
      return (
        w.isMeshLambertMaterial ||
        w.isMeshToonMaterial ||
        w.isMeshPhongMaterial ||
        w.isMeshStandardMaterial ||
        w.isShadowMaterial ||
        (w.isShaderMaterial && w.lights === !0)
      );
    }
    ((this.getActiveCubeFace = function () {
      return P;
    }),
      (this.getActiveMipmapLevel = function () {
        return M;
      }),
      (this.getRenderTarget = function () {
        return y;
      }),
      (this.setRenderTargetTextures = function (w, B, k) {
        let G = bt.get(w);
        ((G.__autoAllocateDepthBuffer = w.resolveDepthBuffer === !1),
          G.__autoAllocateDepthBuffer === !1 && (G.__useRenderToTexture = !1),
          (bt.get(w.texture).__webglTexture = B),
          (bt.get(w.depthTexture).__webglTexture = G.__autoAllocateDepthBuffer ? void 0 : k),
          (G.__hasExternalTextures = !0));
      }),
      (this.setRenderTargetFramebuffer = function (w, B) {
        let k = bt.get(w);
        ((k.__webglFramebuffer = B), (k.__useDefaultFramebuffer = B === void 0));
      }));
    let Ku = L.createFramebuffer();
    ((this.setRenderTarget = function (w, B = 0, k = 0) {
      ((y = w), (P = B), (M = k));
      let G = !0,
        O = null,
        et = !1,
        lt = !1;
      if (w) {
        let ft = bt.get(w);
        if (ft.__useDefaultFramebuffer !== void 0)
          (mt.bindFramebuffer(L.FRAMEBUFFER, null), (G = !1));
        else if (ft.__webglFramebuffer === void 0) Lt.setupRenderTarget(w);
        else if (ft.__hasExternalTextures)
          Lt.rebindTextures(
            w,
            bt.get(w.texture).__webglTexture,
            bt.get(w.depthTexture).__webglTexture,
          );
        else if (w.depthBuffer) {
          let vt = w.depthTexture;
          if (ft.__boundDepthTexture !== vt) {
            if (
              vt !== null &&
              bt.has(vt) &&
              (w.width !== vt.image.width || w.height !== vt.image.height)
            )
              throw new Error(
                "WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.",
              );
            Lt.setupDepthRenderbuffer(w);
          }
        }
        let At = w.texture;
        (At.isData3DTexture || At.isDataArrayTexture || At.isCompressedArrayTexture) && (lt = !0);
        let Et = bt.get(w).__webglFramebuffer;
        (w.isWebGLCubeRenderTarget
          ? (Array.isArray(Et[B]) ? (O = Et[B][k]) : (O = Et[B]), (et = !0))
          : w.samples > 0 && Lt.useMultisampledRTT(w) === !1
            ? (O = bt.get(w).__webglMultisampledFramebuffer)
            : Array.isArray(Et)
              ? (O = Et[k])
              : (O = Et),
          U.copy(w.viewport),
          F.copy(w.scissor),
          (V = w.scissorTest));
      } else
        (U.copy($t).multiplyScalar(nt).floor(), F.copy(oe).multiplyScalar(nt).floor(), (V = Yt));
      if (
        (k !== 0 && (O = Ku),
        mt.bindFramebuffer(L.FRAMEBUFFER, O) && G && mt.drawBuffers(w, O),
        mt.viewport(U),
        mt.scissor(F),
        mt.setScissorTest(V),
        et)
      ) {
        let ft = bt.get(w.texture);
        L.framebufferTexture2D(
          L.FRAMEBUFFER,
          L.COLOR_ATTACHMENT0,
          L.TEXTURE_CUBE_MAP_POSITIVE_X + B,
          ft.__webglTexture,
          k,
        );
      } else if (lt) {
        let ft = B;
        for (let At = 0; At < w.textures.length; At++) {
          let Et = bt.get(w.textures[At]);
          L.framebufferTextureLayer(
            L.FRAMEBUFFER,
            L.COLOR_ATTACHMENT0 + At,
            Et.__webglTexture,
            k,
            ft,
          );
        }
      } else if (w !== null && k !== 0) {
        let ft = bt.get(w.texture);
        L.framebufferTexture2D(
          L.FRAMEBUFFER,
          L.COLOR_ATTACHMENT0,
          L.TEXTURE_2D,
          ft.__webglTexture,
          k,
        );
      }
      C = -1;
    }),
      (this.readRenderTargetPixels = function (w, B, k, G, O, et, lt, pt = 0) {
        if (!(w && w.isWebGLRenderTarget)) {
          zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          return;
        }
        let ft = bt.get(w).__webglFramebuffer;
        if ((w.isWebGLCubeRenderTarget && lt !== void 0 && (ft = ft[lt]), ft)) {
          mt.bindFramebuffer(L.FRAMEBUFFER, ft);
          try {
            let At = w.textures[pt],
              Et = At.format,
              vt = At.type;
            if (!he.textureFormatReadable(Et)) {
              zt(
                "WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.",
              );
              return;
            }
            if (!he.textureTypeReadable(vt)) {
              zt(
                "WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
              return;
            }
            B >= 0 &&
              B <= w.width - G &&
              k >= 0 &&
              k <= w.height - O &&
              (w.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + pt),
              L.readPixels(B, k, G, O, Ct.convert(Et), Ct.convert(vt), et));
          } finally {
            let At = y !== null ? bt.get(y).__webglFramebuffer : null;
            mt.bindFramebuffer(L.FRAMEBUFFER, At);
          }
        }
      }),
      (this.readRenderTargetPixelsAsync = async function (w, B, k, G, O, et, lt, pt = 0) {
        if (!(w && w.isWebGLRenderTarget))
          throw new Error(
            "THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.",
          );
        let ft = bt.get(w).__webglFramebuffer;
        if ((w.isWebGLCubeRenderTarget && lt !== void 0 && (ft = ft[lt]), ft))
          if (B >= 0 && B <= w.width - G && k >= 0 && k <= w.height - O) {
            mt.bindFramebuffer(L.FRAMEBUFFER, ft);
            let At = w.textures[pt],
              Et = At.format,
              vt = At.type;
            if (!he.textureFormatReadable(Et))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.",
              );
            if (!he.textureTypeReadable(vt))
              throw new Error(
                "THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.",
              );
            let Wt = L.createBuffer();
            (L.bindBuffer(L.PIXEL_PACK_BUFFER, Wt),
              L.bufferData(L.PIXEL_PACK_BUFFER, et.byteLength, L.STREAM_READ),
              w.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + pt),
              L.readPixels(B, k, G, O, Ct.convert(Et), Ct.convert(vt), 0));
            let ie = y !== null ? bt.get(y).__webglFramebuffer : null;
            mt.bindFramebuffer(L.FRAMEBUFFER, ie);
            let _e = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return (
              L.flush(),
              await Eh(L, _e, 4),
              L.bindBuffer(L.PIXEL_PACK_BUFFER, Wt),
              L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, et),
              L.deleteBuffer(Wt),
              L.deleteSync(_e),
              et
            );
          } else
            throw new Error(
              "THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.",
            );
      }),
      (this.copyFramebufferToTexture = function (w, B = null, k = 0) {
        let G = Math.pow(2, -k),
          O = Math.floor(w.image.width * G),
          et = Math.floor(w.image.height * G),
          lt = B !== null ? B.x : 0,
          pt = B !== null ? B.y : 0;
        (Lt.setTexture2D(w, 0),
          L.copyTexSubImage2D(L.TEXTURE_2D, k, 0, 0, lt, pt, O, et),
          mt.unbindTexture());
      }));
    let Qu = L.createFramebuffer(),
      ju = L.createFramebuffer();
    ((this.copyTextureToTexture = function (w, B, k = null, G = null, O = 0, et = null) {
      et === null &&
        (O !== 0
          ? (Ki(
              "WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.",
            ),
            (et = O),
            (O = 0))
          : (et = 0));
      let lt,
        pt,
        ft,
        At,
        Et,
        vt,
        Wt,
        ie,
        _e,
        ye = w.isCompressedTexture ? w.mipmaps[et] : w.image;
      if (k !== null)
        ((lt = k.max.x - k.min.x),
          (pt = k.max.y - k.min.y),
          (ft = k.isBox3 ? k.max.z - k.min.z : 1),
          (At = k.min.x),
          (Et = k.min.y),
          (vt = k.isBox3 ? k.min.z : 0));
      else {
        let nn = Math.pow(2, -O);
        ((lt = Math.floor(ye.width * nn)),
          (pt = Math.floor(ye.height * nn)),
          w.isDataArrayTexture
            ? (ft = ye.depth)
            : w.isData3DTexture
              ? (ft = Math.floor(ye.depth * nn))
              : (ft = 1),
          (At = 0),
          (Et = 0),
          (vt = 0));
      }
      G !== null ? ((Wt = G.x), (ie = G.y), (_e = G.z)) : ((Wt = 0), (ie = 0), (_e = 0));
      let ae = Ct.convert(B.format),
        St = Ct.convert(B.type),
        xe;
      (B.isData3DTexture
        ? (Lt.setTexture3D(B, 0), (xe = L.TEXTURE_3D))
        : B.isDataArrayTexture || B.isCompressedArrayTexture
          ? (Lt.setTexture2DArray(B, 0), (xe = L.TEXTURE_2D_ARRAY))
          : (Lt.setTexture2D(B, 0), (xe = L.TEXTURE_2D)),
        L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, B.flipY),
        L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, B.premultiplyAlpha),
        L.pixelStorei(L.UNPACK_ALIGNMENT, B.unpackAlignment));
      let Jt = L.getParameter(L.UNPACK_ROW_LENGTH),
        qe = L.getParameter(L.UNPACK_IMAGE_HEIGHT),
        Di = L.getParameter(L.UNPACK_SKIP_PIXELS),
        Ye = L.getParameter(L.UNPACK_SKIP_ROWS),
        Ss = L.getParameter(L.UNPACK_SKIP_IMAGES);
      (L.pixelStorei(L.UNPACK_ROW_LENGTH, ye.width),
        L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, ye.height),
        L.pixelStorei(L.UNPACK_SKIP_PIXELS, At),
        L.pixelStorei(L.UNPACK_SKIP_ROWS, Et),
        L.pixelStorei(L.UNPACK_SKIP_IMAGES, vt));
      let ge = w.isDataArrayTexture || w.isData3DTexture,
        ke = B.isDataArrayTexture || B.isData3DTexture;
      if (w.isDepthTexture) {
        let nn = bt.get(w),
          Fe = bt.get(B),
          Ge = bt.get(nn.__renderTarget),
          Ta = bt.get(Fe.__renderTarget);
        (mt.bindFramebuffer(L.READ_FRAMEBUFFER, Ge.__webglFramebuffer),
          mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, Ta.__webglFramebuffer));
        for (let li = 0; li < ft; li++)
          (ge &&
            (L.framebufferTextureLayer(
              L.READ_FRAMEBUFFER,
              L.COLOR_ATTACHMENT0,
              bt.get(w).__webglTexture,
              O,
              vt + li,
            ),
            L.framebufferTextureLayer(
              L.DRAW_FRAMEBUFFER,
              L.COLOR_ATTACHMENT0,
              bt.get(B).__webglTexture,
              et,
              _e + li,
            )),
            L.blitFramebuffer(At, Et, lt, pt, Wt, ie, lt, pt, L.DEPTH_BUFFER_BIT, L.NEAREST));
        (mt.bindFramebuffer(L.READ_FRAMEBUFFER, null),
          mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, null));
      } else if (O !== 0 || w.isRenderTargetTexture || bt.has(w)) {
        let nn = bt.get(w),
          Fe = bt.get(B);
        (mt.bindFramebuffer(L.READ_FRAMEBUFFER, Qu), mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, ju));
        for (let Ge = 0; Ge < ft; Ge++)
          (ge
            ? L.framebufferTextureLayer(
                L.READ_FRAMEBUFFER,
                L.COLOR_ATTACHMENT0,
                nn.__webglTexture,
                O,
                vt + Ge,
              )
            : L.framebufferTexture2D(
                L.READ_FRAMEBUFFER,
                L.COLOR_ATTACHMENT0,
                L.TEXTURE_2D,
                nn.__webglTexture,
                O,
              ),
            ke
              ? L.framebufferTextureLayer(
                  L.DRAW_FRAMEBUFFER,
                  L.COLOR_ATTACHMENT0,
                  Fe.__webglTexture,
                  et,
                  _e + Ge,
                )
              : L.framebufferTexture2D(
                  L.DRAW_FRAMEBUFFER,
                  L.COLOR_ATTACHMENT0,
                  L.TEXTURE_2D,
                  Fe.__webglTexture,
                  et,
                ),
            O !== 0
              ? L.blitFramebuffer(At, Et, lt, pt, Wt, ie, lt, pt, L.COLOR_BUFFER_BIT, L.NEAREST)
              : ke
                ? L.copyTexSubImage3D(xe, et, Wt, ie, _e + Ge, At, Et, lt, pt)
                : L.copyTexSubImage2D(xe, et, Wt, ie, At, Et, lt, pt));
        (mt.bindFramebuffer(L.READ_FRAMEBUFFER, null),
          mt.bindFramebuffer(L.DRAW_FRAMEBUFFER, null));
      } else
        ke
          ? w.isDataTexture || w.isData3DTexture
            ? L.texSubImage3D(xe, et, Wt, ie, _e, lt, pt, ft, ae, St, ye.data)
            : B.isCompressedArrayTexture
              ? L.compressedTexSubImage3D(xe, et, Wt, ie, _e, lt, pt, ft, ae, ye.data)
              : L.texSubImage3D(xe, et, Wt, ie, _e, lt, pt, ft, ae, St, ye)
          : w.isDataTexture
            ? L.texSubImage2D(L.TEXTURE_2D, et, Wt, ie, lt, pt, ae, St, ye.data)
            : w.isCompressedTexture
              ? L.compressedTexSubImage2D(
                  L.TEXTURE_2D,
                  et,
                  Wt,
                  ie,
                  ye.width,
                  ye.height,
                  ae,
                  ye.data,
                )
              : L.texSubImage2D(L.TEXTURE_2D, et, Wt, ie, lt, pt, ae, St, ye);
      (L.pixelStorei(L.UNPACK_ROW_LENGTH, Jt),
        L.pixelStorei(L.UNPACK_IMAGE_HEIGHT, qe),
        L.pixelStorei(L.UNPACK_SKIP_PIXELS, Di),
        L.pixelStorei(L.UNPACK_SKIP_ROWS, Ye),
        L.pixelStorei(L.UNPACK_SKIP_IMAGES, Ss),
        et === 0 && B.generateMipmaps && L.generateMipmap(xe),
        mt.unbindTexture());
    }),
      (this.initRenderTarget = function (w) {
        bt.get(w).__webglFramebuffer === void 0 && Lt.setupRenderTarget(w);
      }),
      (this.initTexture = function (w) {
        (w.isCubeTexture
          ? Lt.setTextureCube(w, 0)
          : w.isData3DTexture
            ? Lt.setTexture3D(w, 0)
            : w.isDataArrayTexture || w.isCompressedArrayTexture
              ? Lt.setTexture2DArray(w, 0)
              : Lt.setTexture2D(w, 0),
          mt.unbindTexture());
      }),
      (this.resetState = function () {
        ((P = 0), (M = 0), (y = null), mt.reset(), D.reset());
      }),
      typeof __THREE_DEVTOOLS__ < "u" &&
        __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this })));
  }
  get coordinateSystem() {
    return pn;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    let e = this.getContext();
    ((e.drawingBufferColorSpace = Zt._getDrawingBufferColorSpace(t)),
      (e.unpackColorSpace = Zt._getUnpackColorSpace()));
  }
};
var ls = Math.pow(2, -24),
  Qs = Symbol("SKIP_GENERATION"),
  ta = {
    strategy: 0,
    maxDepth: 40,
    targetLeafSize: 10,
    useSharedArrayBuffer: !1,
    setBoundingBox: !0,
    onProgress: null,
    indirect: !1,
    verbose: !0,
    range: null,
    [Qs]: !1,
  };
var tn = class {
  constructor() {
    ((this.min = 1 / 0), (this.max = -1 / 0));
  }
  setFromPointsField(t, e) {
    let n = 1 / 0,
      s = -1 / 0;
    for (let r = 0, o = t.length; r < o; r++) {
      let c = t[r][e];
      ((n = c < n ? c : n), (s = c > s ? c : s));
    }
    ((this.min = n), (this.max = s));
  }
  setFromPoints(t, e) {
    let n = 1 / 0,
      s = -1 / 0;
    for (let r = 0, o = e.length; r < o; r++) {
      let a = e[r],
        c = t.dot(a);
      ((n = c < n ? c : n), (s = c > s ? c : s));
    }
    ((this.min = n), (this.max = s));
  }
  isSeparated(t) {
    return this.min > t.max || t.min > this.max;
  }
};
tn.prototype.setFromBox = (function () {
  let i = new N();
  return function (e, n) {
    let s = n.min,
      r = n.max,
      o = 1 / 0,
      a = -1 / 0;
    for (let c = 0; c <= 1; c++)
      for (let l = 0; l <= 1; l++)
        for (let h = 0; h <= 1; h++) {
          ((i.x = s.x * c + r.x * (1 - c)),
            (i.y = s.y * l + r.y * (1 - l)),
            (i.z = s.z * h + r.z * (1 - h)));
          let u = e.dot(i);
          ((o = Math.min(u, o)), (a = Math.max(u, a)));
        }
    ((this.min = o), (this.max = a));
  };
})();
var px = (function () {
    let i = new N(),
      t = new N(),
      e = new N();
    return function (s, r, o) {
      let a = s.start,
        c = i,
        l = r.start,
        h = t;
      (e.subVectors(a, l), i.subVectors(s.end, s.start), t.subVectors(r.end, r.start));
      let u = e.dot(h),
        f = h.dot(c),
        p = h.dot(h),
        x = e.dot(c),
        m = c.dot(c) * p - f * f,
        d,
        _;
      (m !== 0 ? (d = (u * f - x * p) / m) : (d = 0), (_ = (u + d * f) / p), (o.x = d), (o.y = _));
    };
  })(),
  js = (function () {
    let i = new Nt(),
      t = new N(),
      e = new N();
    return function (s, r, o, a) {
      px(s, r, i);
      let c = i.x,
        l = i.y;
      if (c >= 0 && c <= 1 && l >= 0 && l <= 1) {
        (s.at(c, o), r.at(l, a));
        return;
      } else if (c >= 0 && c <= 1) {
        (l < 0 ? r.at(0, a) : r.at(1, a), s.closestPointToPoint(a, !0, o));
        return;
      } else if (l >= 0 && l <= 1) {
        (c < 0 ? s.at(0, o) : s.at(1, o), r.closestPointToPoint(o, !0, a));
        return;
      } else {
        let h;
        c < 0 ? (h = s.start) : (h = s.end);
        let u;
        l < 0 ? (u = r.start) : (u = r.end);
        let f = t,
          p = e;
        if (
          (s.closestPointToPoint(u, !0, t),
          r.closestPointToPoint(h, !0, e),
          f.distanceToSquared(u) <= p.distanceToSquared(h))
        ) {
          (o.copy(f), a.copy(u));
          return;
        } else {
          (o.copy(h), a.copy(p));
          return;
        }
      }
    };
  })(),
  ru = (function () {
    let i = new N(),
      t = new N(),
      e = new We(),
      n = new ze();
    return function (r, o) {
      let { radius: a, center: c } = r,
        { a: l, b: h, c: u } = o;
      if (
        ((n.start = l),
        (n.end = h),
        n.closestPointToPoint(c, !0, i).distanceTo(c) <= a ||
          ((n.start = l), (n.end = u), n.closestPointToPoint(c, !0, i).distanceTo(c) <= a) ||
          ((n.start = h), (n.end = u), n.closestPointToPoint(c, !0, i).distanceTo(c) <= a))
      )
        return !0;
      let g = o.getPlane(e);
      if (Math.abs(g.distanceToPoint(c)) <= a) {
        let d = g.projectPoint(c, t);
        if (o.containsPoint(d)) return !0;
      }
      return !1;
    };
  })();
var mx = ["x", "y", "z"],
  Hn = 1e-15,
  ou = Hn * Hn;
function ln(i) {
  return Math.abs(i) < Hn;
}
var Ie = class extends De {
  constructor(...t) {
    (super(...t),
      (this.isExtendedTriangle = !0),
      (this.satAxes = new Array(4).fill().map(() => new N())),
      (this.satBounds = new Array(4).fill().map(() => new tn())),
      (this.points = [this.a, this.b, this.c]),
      (this.plane = new We()),
      (this.isDegenerateIntoSegment = !1),
      (this.isDegenerateIntoPoint = !1),
      (this.degenerateSegment = new ze()),
      (this.needsUpdate = !0));
  }
  intersectsSphere(t) {
    return ru(t, this);
  }
  update() {
    let t = this.a,
      e = this.b,
      n = this.c,
      s = this.points,
      r = this.satAxes,
      o = this.satBounds,
      a = r[0],
      c = o[0];
    (this.getNormal(a), c.setFromPoints(a, s));
    let l = r[1],
      h = o[1];
    (l.subVectors(t, e), h.setFromPoints(l, s));
    let u = r[2],
      f = o[2];
    (u.subVectors(e, n), f.setFromPoints(u, s));
    let p = r[3],
      x = o[3];
    (p.subVectors(n, t), x.setFromPoints(p, s));
    let g = l.length(),
      m = u.length(),
      d = p.length();
    ((this.isDegenerateIntoPoint = !1),
      (this.isDegenerateIntoSegment = !1),
      g < Hn
        ? m < Hn || d < Hn
          ? (this.isDegenerateIntoPoint = !0)
          : ((this.isDegenerateIntoSegment = !0),
            this.degenerateSegment.start.copy(t),
            this.degenerateSegment.end.copy(n))
        : m < Hn
          ? d < Hn
            ? (this.isDegenerateIntoPoint = !0)
            : ((this.isDegenerateIntoSegment = !0),
              this.degenerateSegment.start.copy(e),
              this.degenerateSegment.end.copy(t))
          : d < Hn &&
            ((this.isDegenerateIntoSegment = !0),
            this.degenerateSegment.start.copy(n),
            this.degenerateSegment.end.copy(e)),
      this.plane.setFromNormalAndCoplanarPoint(a, t),
      (this.needsUpdate = !1));
  }
};
Ie.prototype.closestPointToSegment = (function () {
  let i = new N(),
    t = new N(),
    e = new ze();
  return function (s, r = null, o = null) {
    this.needsUpdate && this.update();
    let { start: a, end: c } = s,
      l = this.points,
      h,
      u = 1 / 0,
      f = this.plane.distanceToPoint(a),
      p = this.plane.distanceToPoint(c);
    if (f * p < 0 && this.plane.intersectLine(s, i) !== null && this.containsPoint(i))
      return (r && r.copy(i), o && o.copy(i), 0);
    for (let x = 0; x < 3; x++) {
      let g = (x + 1) % 3;
      (e.start.copy(l[x]),
        e.end.copy(l[g]),
        js(e, s, i, t),
        (h = i.distanceToSquared(t)),
        h < u && ((u = h), r && r.copy(i), o && o.copy(t)));
    }
    return (
      this.closestPointToPoint(a, i),
      (h = a.distanceToSquared(i)),
      h < u && ((u = h), r && r.copy(i), o && o.copy(a)),
      this.closestPointToPoint(c, i),
      (h = c.distanceToSquared(i)),
      h < u && ((u = h), r && r.copy(i), o && o.copy(c)),
      Math.sqrt(u)
    );
  };
})();
Ie.prototype.intersectsTriangle = (function () {
  let i = new Ie(),
    t = new tn(),
    e = new tn(),
    n = new N(),
    s = new N(),
    r = new N(),
    o = new N(),
    a = new ze(),
    c = new ze(),
    l = new N(),
    h = new Nt(),
    u = new Nt();
  function f(v, b, T, A) {
    let E = n;
    !v.isDegenerateIntoPoint && !v.isDegenerateIntoSegment
      ? E.copy(v.plane.normal)
      : E.copy(b.plane.normal);
    let P = v.satBounds,
      M = v.satAxes;
    for (let I = 1; I < 4; I++) {
      let U = P[I],
        F = M[I];
      if (
        (t.setFromPoints(F, b.points),
        U.isSeparated(t) ||
          (o.copy(E).cross(F),
          t.setFromPoints(o, v.points),
          e.setFromPoints(o, b.points),
          t.isSeparated(e)))
      )
        return !1;
    }
    let y = b.satBounds,
      C = b.satAxes;
    for (let I = 1; I < 4; I++) {
      let U = y[I],
        F = C[I];
      if (
        (t.setFromPoints(F, v.points),
        U.isSeparated(t) ||
          (o.crossVectors(E, F),
          t.setFromPoints(o, v.points),
          e.setFromPoints(o, b.points),
          t.isSeparated(e)))
      )
        return !1;
    }
    return (
      T &&
        (A ||
          console.warn(
            "ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.",
          ),
        T.start.set(0, 0, 0),
        T.end.set(0, 0, 0)),
      !0
    );
  }
  function p(v, b, T, A, E, P, M, y, C, I, U) {
    let F = M / (M - y);
    ((I.x = A + (E - A) * F),
      U.start.subVectors(b, v).multiplyScalar(F).add(v),
      (F = M / (M - C)),
      (I.y = A + (P - A) * F),
      U.end.subVectors(T, v).multiplyScalar(F).add(v));
  }
  function x(v, b, T, A, E, P, M, y, C, I, U) {
    if (E > 0) p(v.c, v.a, v.b, A, b, T, C, M, y, I, U);
    else if (P > 0) p(v.b, v.a, v.c, T, b, A, y, M, C, I, U);
    else if (y * C > 0 || M != 0) p(v.a, v.b, v.c, b, T, A, M, y, C, I, U);
    else if (y != 0) p(v.b, v.a, v.c, T, b, A, y, M, C, I, U);
    else if (C != 0) p(v.c, v.a, v.b, A, b, T, C, M, y, I, U);
    else return !0;
    return !1;
  }
  function g(v, b, T, A) {
    let E = b.degenerateSegment,
      P = v.plane.distanceToPoint(E.start),
      M = v.plane.distanceToPoint(E.end);
    return ln(P)
      ? ln(M)
        ? f(v, b, T, A)
        : (T && (T.start.copy(E.start), T.end.copy(E.start)), v.containsPoint(E.start))
      : ln(M)
        ? (T && (T.start.copy(E.end), T.end.copy(E.end)), v.containsPoint(E.end))
        : v.plane.intersectLine(E, n) != null
          ? (T && (T.start.copy(n), T.end.copy(n)), v.containsPoint(n))
          : !1;
  }
  function m(v, b, T) {
    let A = b.a;
    return ln(v.plane.distanceToPoint(A)) && v.containsPoint(A)
      ? (T && (T.start.copy(A), T.end.copy(A)), !0)
      : !1;
  }
  function d(v, b, T) {
    let A = v.degenerateSegment,
      E = b.a;
    return (
      A.closestPointToPoint(E, !0, n),
      E.distanceToSquared(n) < ou ? (T && (T.start.copy(E), T.end.copy(E)), !0) : !1
    );
  }
  function _(v, b, T, A) {
    if (v.isDegenerateIntoSegment)
      if (b.isDegenerateIntoSegment) {
        let E = v.degenerateSegment,
          P = b.degenerateSegment,
          M = s,
          y = r;
        (E.delta(M), P.delta(y));
        let C = n.subVectors(P.start, E.start),
          I = M.x * y.y - M.y * y.x;
        if (ln(I)) return !1;
        let U = (C.x * y.y - C.y * y.x) / I,
          F = -(M.x * C.y - M.y * C.x) / I;
        if (U < 0 || U > 1 || F < 0 || F > 1) return !1;
        let V = E.start.z + M.z * U,
          H = P.start.z + y.z * F;
        return ln(V - H)
          ? (T &&
              (T.start.copy(E.start).addScaledVector(M, U),
              T.end.copy(E.start).addScaledVector(M, U)),
            !0)
          : !1;
      } else return b.isDegenerateIntoPoint ? d(v, b, T) : g(b, v, T, A);
    else {
      if (v.isDegenerateIntoPoint)
        return b.isDegenerateIntoPoint
          ? b.a.distanceToSquared(v.a) < ou
            ? (T && (T.start.copy(v.a), T.end.copy(v.a)), !0)
            : !1
          : b.isDegenerateIntoSegment
            ? d(b, v, T)
            : m(b, v, T);
      if (b.isDegenerateIntoPoint) return m(v, b, T);
      if (b.isDegenerateIntoSegment) return g(v, b, T, A);
    }
  }
  return function (b, T = null, A = !1) {
    (this.needsUpdate && this.update(),
      b.isExtendedTriangle ? b.needsUpdate && b.update() : (i.copy(b), i.update(), (b = i)));
    let E = _(this, b, T, A);
    if (E !== void 0) return E;
    let P = this.plane,
      M = b.plane,
      y = M.distanceToPoint(this.a),
      C = M.distanceToPoint(this.b),
      I = M.distanceToPoint(this.c);
    (ln(y) && (y = 0), ln(C) && (C = 0), ln(I) && (I = 0));
    let U = y * C,
      F = y * I;
    if (U > 0 && F > 0) return !1;
    let V = P.distanceToPoint(b.a),
      H = P.distanceToPoint(b.b),
      j = P.distanceToPoint(b.c);
    (ln(V) && (V = 0), ln(H) && (H = 0), ln(j) && (j = 0));
    let X = V * H,
      tt = V * j;
    if (X > 0 && tt > 0) return !1;
    (s.copy(P.normal), r.copy(M.normal));
    let nt = s.cross(r),
      gt = 0,
      Bt = Math.abs(nt.x),
      $t = Math.abs(nt.y);
    ($t > Bt && ((Bt = $t), (gt = 1)), Math.abs(nt.z) > Bt && (gt = 2));
    let Yt = mx[gt],
      q = this.a[Yt],
      J = this.b[Yt],
      ut = this.c[Yt],
      It = b.a[Yt],
      _t = b.b[Yt],
      Ot = b.c[Yt];
    if (x(this, q, J, ut, U, F, y, C, I, h, a)) return f(this, b, T, A);
    if (x(b, It, _t, Ot, X, tt, V, H, j, u, c)) return f(this, b, T, A);
    if (h.y < h.x) {
      let Me = h.y;
      ((h.y = h.x), (h.x = Me), l.copy(a.start), a.start.copy(a.end), a.end.copy(l));
    }
    if (u.y < u.x) {
      let Me = u.y;
      ((u.y = u.x), (u.x = Me), l.copy(c.start), c.start.copy(c.end), c.end.copy(l));
    }
    return h.y < u.x || u.y < h.x
      ? !1
      : (T &&
          (u.x > h.x ? T.start.copy(c.start) : T.start.copy(a.start),
          u.y < h.y ? T.end.copy(c.end) : T.end.copy(a.end)),
        !0);
  };
})();
Ie.prototype.distanceToPoint = (function () {
  let i = new N();
  return function (e) {
    return (this.closestPointToPoint(e, i), e.distanceTo(i));
  };
})();
Ie.prototype.distanceToTriangle = (function () {
  let i = new N(),
    t = new N(),
    e = ["a", "b", "c"],
    n = new ze(),
    s = new ze();
  return function (o, a = null, c = null) {
    let l = a || c ? n : null;
    if (this.intersectsTriangle(o, l, !0))
      return ((a || c) && (a && l.getCenter(a), c && l.getCenter(c)), 0);
    let h = 1 / 0;
    for (let u = 0; u < 3; u++) {
      let f,
        p = e[u],
        x = o[p];
      (this.closestPointToPoint(x, i),
        (f = x.distanceToSquared(i)),
        f < h && ((h = f), a && a.copy(i), c && c.copy(x)));
      let g = this[p];
      (o.closestPointToPoint(g, i),
        (f = g.distanceToSquared(i)),
        f < h && ((h = f), a && a.copy(g), c && c.copy(i)));
    }
    for (let u = 0; u < 3; u++) {
      let f = e[u],
        p = e[(u + 1) % 3];
      n.set(this[f], this[p]);
      for (let x = 0; x < 3; x++) {
        let g = e[x],
          m = e[(x + 1) % 3];
        (s.set(o[g], o[m]), js(n, s, i, t));
        let d = i.distanceToSquared(t);
        d < h && ((h = d), a && a.copy(i), c && c.copy(t));
      }
    }
    return Math.sqrt(h);
  };
})();
var be = class {
  constructor(t, e, n) {
    ((this.isOrientedBox = !0),
      (this.min = new N()),
      (this.max = new N()),
      (this.matrix = new Xt()),
      (this.invMatrix = new Xt()),
      (this.points = new Array(8).fill().map(() => new N())),
      (this.satAxes = new Array(3).fill().map(() => new N())),
      (this.satBounds = new Array(3).fill().map(() => new tn())),
      (this.alignedSatBounds = new Array(3).fill().map(() => new tn())),
      (this.needsUpdate = !1),
      t && this.min.copy(t),
      e && this.max.copy(e),
      n && this.matrix.copy(n));
  }
  set(t, e, n) {
    (this.min.copy(t), this.max.copy(e), this.matrix.copy(n), (this.needsUpdate = !0));
  }
  copy(t) {
    (this.min.copy(t.min),
      this.max.copy(t.max),
      this.matrix.copy(t.matrix),
      (this.needsUpdate = !0));
  }
};
be.prototype.update = (function () {
  return function () {
    let t = this.matrix,
      e = this.min,
      n = this.max,
      s = this.points;
    for (let l = 0; l <= 1; l++)
      for (let h = 0; h <= 1; h++)
        for (let u = 0; u <= 1; u++) {
          let f = (1 * l) | (2 * h) | (4 * u),
            p = s[f];
          ((p.x = l ? n.x : e.x), (p.y = h ? n.y : e.y), (p.z = u ? n.z : e.z), p.applyMatrix4(t));
        }
    let r = this.satBounds,
      o = this.satAxes,
      a = s[0];
    for (let l = 0; l < 3; l++) {
      let h = o[l],
        u = r[l],
        f = 1 << l,
        p = s[f];
      (h.subVectors(a, p), u.setFromPoints(h, s));
    }
    let c = this.alignedSatBounds;
    (c[0].setFromPointsField(s, "x"),
      c[1].setFromPointsField(s, "y"),
      c[2].setFromPointsField(s, "z"),
      this.invMatrix.copy(this.matrix).invert(),
      (this.needsUpdate = !1));
  };
})();
be.prototype.intersectsBox = (function () {
  let i = new tn();
  return function (e) {
    this.needsUpdate && this.update();
    let n = e.min,
      s = e.max,
      r = this.satBounds,
      o = this.satAxes,
      a = this.alignedSatBounds;
    if (
      ((i.min = n.x),
      (i.max = s.x),
      a[0].isSeparated(i) ||
        ((i.min = n.y), (i.max = s.y), a[1].isSeparated(i)) ||
        ((i.min = n.z), (i.max = s.z), a[2].isSeparated(i)))
    )
      return !1;
    for (let c = 0; c < 3; c++) {
      let l = o[c],
        h = r[c];
      if ((i.setFromBox(l, e), h.isSeparated(i))) return !1;
    }
    return !0;
  };
})();
be.prototype.intersectsTriangle = (function () {
  let i = new Ie(),
    t = new Array(3),
    e = new tn(),
    n = new tn(),
    s = new N();
  return function (o) {
    (this.needsUpdate && this.update(),
      o.isExtendedTriangle ? o.needsUpdate && o.update() : (i.copy(o), i.update(), (o = i)));
    let a = this.satBounds,
      c = this.satAxes;
    ((t[0] = o.a), (t[1] = o.b), (t[2] = o.c));
    for (let f = 0; f < 3; f++) {
      let p = a[f],
        x = c[f];
      if ((e.setFromPoints(x, t), p.isSeparated(e))) return !1;
    }
    let l = o.satBounds,
      h = o.satAxes,
      u = this.points;
    for (let f = 0; f < 3; f++) {
      let p = l[f],
        x = h[f];
      if ((e.setFromPoints(x, u), p.isSeparated(e))) return !1;
    }
    for (let f = 0; f < 3; f++) {
      let p = c[f];
      for (let x = 0; x < 4; x++) {
        let g = h[x];
        if ((s.crossVectors(p, g), e.setFromPoints(s, t), n.setFromPoints(s, u), e.isSeparated(n)))
          return !1;
      }
    }
    return !0;
  };
})();
be.prototype.closestPointToPoint = (function () {
  return function (t, e) {
    return (
      this.needsUpdate && this.update(),
      e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min, this.max).applyMatrix4(this.matrix),
      e
    );
  };
})();
be.prototype.distanceToPoint = (function () {
  let i = new N();
  return function (e) {
    return (this.closestPointToPoint(e, i), e.distanceTo(i));
  };
})();
be.prototype.distanceToBox = (function () {
  let i = ["x", "y", "z"],
    t = new Array(12).fill().map(() => new ze()),
    e = new Array(12).fill().map(() => new ze()),
    n = new N(),
    s = new N();
  return function (o, a = 0, c = null, l = null) {
    if ((this.needsUpdate && this.update(), this.intersectsBox(o)))
      return (
        (c || l) &&
          (o.getCenter(s),
          this.closestPointToPoint(s, n),
          o.closestPointToPoint(n, s),
          c && c.copy(n),
          l && l.copy(s)),
        0
      );
    let h = a * a,
      u = o.min,
      f = o.max,
      p = this.points,
      x = 1 / 0;
    for (let m = 0; m < 8; m++) {
      let d = p[m];
      s.copy(d).clamp(u, f);
      let _ = d.distanceToSquared(s);
      if (_ < x && ((x = _), c && c.copy(d), l && l.copy(s), _ < h)) return Math.sqrt(_);
    }
    let g = 0;
    for (let m = 0; m < 3; m++)
      for (let d = 0; d <= 1; d++)
        for (let _ = 0; _ <= 1; _++) {
          let v = (m + 1) % 3,
            b = (m + 2) % 3,
            T = (d << v) | (_ << b),
            A = (1 << m) | (d << v) | (_ << b),
            E = p[T],
            P = p[A];
          t[g].set(E, P);
          let y = i[m],
            C = i[v],
            I = i[b],
            U = e[g],
            F = U.start,
            V = U.end;
          ((F[y] = u[y]),
            (F[C] = d ? u[C] : f[C]),
            (F[I] = _ ? u[I] : f[I]),
            (V[y] = f[y]),
            (V[C] = d ? u[C] : f[C]),
            (V[I] = _ ? u[I] : f[I]),
            g++);
        }
    for (let m = 0; m <= 1; m++)
      for (let d = 0; d <= 1; d++)
        for (let _ = 0; _ <= 1; _++) {
          ((s.x = m ? f.x : u.x),
            (s.y = d ? f.y : u.y),
            (s.z = _ ? f.z : u.z),
            this.closestPointToPoint(s, n));
          let v = s.distanceToSquared(n);
          if (v < x && ((x = v), c && c.copy(n), l && l.copy(s), v < h)) return Math.sqrt(v);
        }
    for (let m = 0; m < 12; m++) {
      let d = t[m];
      for (let _ = 0; _ < 12; _++) {
        let v = e[_];
        js(d, v, n, s);
        let b = n.distanceToSquared(s);
        if (b < x && ((x = b), c && c.copy(n), l && l.copy(s), b < h)) return Math.sqrt(b);
      }
    }
    return Math.sqrt(x);
  };
})();
var ii = class {
  constructor(t) {
    ((this._getNewPrimitive = t), (this._primitives = []));
  }
  getPrimitive() {
    let t = this._primitives;
    return t.length === 0 ? this._getNewPrimitive() : t.pop();
  }
  releasePrimitive(t) {
    this._primitives.push(t);
  }
};
var kc = class extends ii {
    constructor() {
      super(() => new Ie());
    }
  },
  Ve = new kc();
var tr = new N(),
  Gc = new N();
function au(i, t, e = {}, n = 0, s = 1 / 0) {
  let r = n * n,
    o = s * s,
    a = 1 / 0,
    c = null;
  if (
    (i.shapecast({
      boundsTraverseOrder: (h) => (tr.copy(t).clamp(h.min, h.max), tr.distanceToSquared(t)),
      intersectsBounds: (h, u, f) => f < a && f < o,
      intersectsTriangle: (h, u) => {
        h.closestPointToPoint(t, tr);
        let f = t.distanceToSquared(tr);
        return (f < a && (Gc.copy(tr), (a = f), (c = u)), f < r);
      },
    }),
    a === 1 / 0)
  )
    return null;
  let l = Math.sqrt(a);
  return (
    e.point ? e.point.copy(Gc) : (e.point = Gc.clone()),
    (e.distance = l),
    (e.faceIndex = c),
    e
  );
}
function qt(i, t) {
  return t[i + 15] === 65535;
}
function te(i, t) {
  return t[i + 6];
}
function re(i, t) {
  return t[i + 14];
}
function Qt(i) {
  return i + 8;
}
function jt(i, t) {
  let e = t[i + 6];
  return i + e * 8;
}
function hs(i, t) {
  return t[i + 7];
}
var ea = parseInt("181") >= 169,
  gx = parseInt("181") <= 161,
  Ri = new N(),
  Ii = new N(),
  Pi = new N(),
  na = new Nt(),
  ia = new Nt(),
  sa = new Nt(),
  cu = new N(),
  lu = new N(),
  hu = new N(),
  er = new N();
function _x(i, t, e, n, s, r, o, a) {
  let c;
  if (
    (r === Re
      ? (c = i.intersectTriangle(n, e, t, !0, s))
      : (c = i.intersectTriangle(t, e, n, r !== an, s)),
    c === null)
  )
    return null;
  let l = i.origin.distanceTo(s);
  return l < o || l > a ? null : { distance: l, point: s.clone() };
}
function uu(i, t, e, n, s, r, o, a, c, l, h) {
  (Ri.fromBufferAttribute(t, r), Ii.fromBufferAttribute(t, o), Pi.fromBufferAttribute(t, a));
  let u = _x(i, Ri, Ii, Pi, er, c, l, h);
  if (u) {
    if (n) {
      (na.fromBufferAttribute(n, r),
        ia.fromBufferAttribute(n, o),
        sa.fromBufferAttribute(n, a),
        (u.uv = new Nt()));
      let p = De.getInterpolation(er, Ri, Ii, Pi, na, ia, sa, u.uv);
      ea || (u.uv = p);
    }
    if (s) {
      (na.fromBufferAttribute(s, r),
        ia.fromBufferAttribute(s, o),
        sa.fromBufferAttribute(s, a),
        (u.uv1 = new Nt()));
      let p = De.getInterpolation(er, Ri, Ii, Pi, na, ia, sa, u.uv1);
      (ea || (u.uv1 = p), gx && (u.uv2 = u.uv1));
    }
    if (e) {
      (cu.fromBufferAttribute(e, r),
        lu.fromBufferAttribute(e, o),
        hu.fromBufferAttribute(e, a),
        (u.normal = new N()));
      let p = De.getInterpolation(er, Ri, Ii, Pi, cu, lu, hu, u.normal);
      (u.normal.dot(i.direction) > 0 && u.normal.multiplyScalar(-1), ea || (u.normal = p));
    }
    let f = { a: r, b: o, c: a, normal: new N(), materialIndex: 0 };
    if ((De.getNormal(Ri, Ii, Pi, f.normal), (u.face = f), (u.faceIndex = r), ea)) {
      let p = new N();
      (De.getBarycoord(er, Ri, Ii, Pi, p), (u.barycoord = p));
    }
  }
  return u;
}
function fu(i) {
  return i && i.isMaterial ? i.side : i;
}
function us(i, t, e, n, s, r, o) {
  let a = n * 3,
    c = a + 0,
    l = a + 1,
    h = a + 2,
    { index: u, groups: f } = i;
  i.index && ((c = u.getX(c)), (l = u.getX(l)), (h = u.getX(h)));
  let { position: p, normal: x, uv: g, uv1: m } = i.attributes;
  if (Array.isArray(t)) {
    let d = n * 3;
    for (let _ = 0, v = f.length; _ < v; _++) {
      let { start: b, count: T, materialIndex: A } = f[_];
      if (d >= b && d < b + T) {
        let E = fu(t[A]),
          P = uu(e, p, x, g, m, c, l, h, E, r, o);
        if (P)
          if (((P.faceIndex = n), (P.face.materialIndex = A), s)) s.push(P);
          else return P;
      }
    }
  } else {
    let d = fu(t),
      _ = uu(e, p, x, g, m, c, l, h, d, r, o);
    if (_)
      if (((_.faceIndex = n), (_.face.materialIndex = 0), s)) s.push(_);
      else return _;
  }
  return null;
}
function ce(i, t, e, n) {
  let s = i.a,
    r = i.b,
    o = i.c,
    a = t,
    c = t + 1,
    l = t + 2;
  (e && ((a = e.getX(a)), (c = e.getX(c)), (l = e.getX(l))),
    (s.x = n.getX(a)),
    (s.y = n.getY(a)),
    (s.z = n.getZ(a)),
    (r.x = n.getX(c)),
    (r.y = n.getY(c)),
    (r.z = n.getZ(c)),
    (o.x = n.getX(l)),
    (o.y = n.getY(l)),
    (o.z = n.getZ(l)));
}
function du(i, t, e, n, s, r, o, a) {
  let { geometry: c, _indirectBuffer: l } = i;
  for (let h = n, u = n + s; h < u; h++) us(c, t, e, h, r, o, a);
}
function pu(i, t, e, n, s, r, o) {
  let { geometry: a, _indirectBuffer: c } = i,
    l = 1 / 0,
    h = null;
  for (let u = n, f = n + s; u < f; u++) {
    let p;
    ((p = us(a, t, e, u, null, r, o)), p && p.distance < l && ((h = p), (l = p.distance)));
  }
  return h;
}
function mu(i, t, e, n, s, r, o) {
  let { geometry: a } = e,
    { index: c } = a,
    l = a.attributes.position;
  for (let h = i, u = t + i; h < u; h++) {
    let f;
    if (((f = h), ce(o, f * 3, c, l), (o.needsUpdate = !0), n(o, f, s, r))) return !0;
  }
  return !1;
}
function xu(i, t = null) {
  t && Array.isArray(t) && (t = new Set(t));
  let e = i.geometry,
    n = e.index ? e.index.array : null,
    s = e.attributes.position,
    r,
    o,
    a,
    c,
    l = 0,
    h = i._roots;
  for (let f = 0, p = h.length; f < p; f++)
    ((r = h[f]),
      (o = new Uint32Array(r)),
      (a = new Uint16Array(r)),
      (c = new Float32Array(r)),
      u(0, l),
      (l += r.byteLength));
  function u(f, p, x = !1) {
    let g = f * 2;
    if (qt(g, a)) {
      let m = te(f, o),
        d = re(g, a),
        _ = 1 / 0,
        v = 1 / 0,
        b = 1 / 0,
        T = -1 / 0,
        A = -1 / 0,
        E = -1 / 0;
      for (let P = 3 * m, M = 3 * (m + d); P < M; P++) {
        let y = n[P],
          C = s.getX(y),
          I = s.getY(y),
          U = s.getZ(y);
        (C < _ && (_ = C),
          C > T && (T = C),
          I < v && (v = I),
          I > A && (A = I),
          U < b && (b = U),
          U > E && (E = U));
      }
      return c[f + 0] !== _ ||
        c[f + 1] !== v ||
        c[f + 2] !== b ||
        c[f + 3] !== T ||
        c[f + 4] !== A ||
        c[f + 5] !== E
        ? ((c[f + 0] = _),
          (c[f + 1] = v),
          (c[f + 2] = b),
          (c[f + 3] = T),
          (c[f + 4] = A),
          (c[f + 5] = E),
          !0)
        : !1;
    } else {
      let m = Qt(f),
        d = jt(f, o),
        _ = x,
        v = !1,
        b = !1;
      if (t) {
        if (!_) {
          let y = m / 8 + p / 32,
            C = d / 8 + p / 32;
          ((v = t.has(y)), (b = t.has(C)), (_ = !v && !b));
        }
      } else ((v = !0), (b = !0));
      let T = _ || v,
        A = _ || b,
        E = !1;
      T && (E = u(m, p, _));
      let P = !1;
      A && (P = u(d, p, _));
      let M = E || P;
      if (M)
        for (let y = 0; y < 3; y++) {
          let C = m + y,
            I = d + y,
            U = c[C],
            F = c[C + 3],
            V = c[I],
            H = c[I + 3];
          ((c[f + y] = U < V ? U : V), (c[f + y + 3] = F > H ? F : H));
        }
      return M;
    }
  }
}
function Ne(i, t, e, n, s) {
  let r,
    o,
    a,
    c,
    l,
    h,
    u = 1 / e.direction.x,
    f = 1 / e.direction.y,
    p = 1 / e.direction.z,
    x = e.origin.x,
    g = e.origin.y,
    m = e.origin.z,
    d = t[i],
    _ = t[i + 3],
    v = t[i + 1],
    b = t[i + 3 + 1],
    T = t[i + 2],
    A = t[i + 3 + 2];
  return (
    u >= 0 ? ((r = (d - x) * u), (o = (_ - x) * u)) : ((r = (_ - x) * u), (o = (d - x) * u)),
    f >= 0 ? ((a = (v - g) * f), (c = (b - g) * f)) : ((a = (b - g) * f), (c = (v - g) * f)),
    r > c ||
    a > o ||
    ((a > r || isNaN(r)) && (r = a),
    (c < o || isNaN(o)) && (o = c),
    p >= 0 ? ((l = (T - m) * p), (h = (A - m) * p)) : ((l = (A - m) * p), (h = (T - m) * p)),
    r > h || l > o)
      ? !1
      : ((l > r || r !== r) && (r = l), (h < o || o !== o) && (o = h), r <= s && o >= n)
  );
}
var Hc = class {
    constructor() {
      ((this.float32Array = null), (this.uint16Array = null), (this.uint32Array = null));
      let t = [],
        e = null;
      ((this.setBuffer = (n) => {
        (e && t.push(e),
          (e = n),
          (this.float32Array = new Float32Array(n)),
          (this.uint16Array = new Uint16Array(n)),
          (this.uint32Array = new Uint32Array(n)));
      }),
        (this.clearBuffer = () => {
          ((e = null),
            (this.float32Array = null),
            (this.uint16Array = null),
            (this.uint32Array = null),
            t.length !== 0 && this.setBuffer(t.pop()));
        }));
    }
  },
  kt = new Hc();
function gu(i, t, e, n, s, r, o, a) {
  let { geometry: c, _indirectBuffer: l } = i;
  for (let h = n, u = n + s; h < u; h++) {
    let f = l ? l[h] : h;
    us(c, t, e, f, r, o, a);
  }
}
function _u(i, t, e, n, s, r, o) {
  let { geometry: a, _indirectBuffer: c } = i,
    l = 1 / 0,
    h = null;
  for (let u = n, f = n + s; u < f; u++) {
    let p;
    ((p = us(a, t, e, c ? c[u] : u, null, r, o)),
      p && p.distance < l && ((h = p), (l = p.distance)));
  }
  return h;
}
function yu(i, t, e, n, s, r, o) {
  let { geometry: a } = e,
    { index: c } = a,
    l = a.attributes.position;
  for (let h = i, u = t + i; h < u; h++) {
    let f;
    if (((f = e.resolveTriangleIndex(h)), ce(o, f * 3, c, l), (o.needsUpdate = !0), n(o, f, s, r)))
      return !0;
  }
  return !1;
}
function vu(i, t, e, n, s, r, o) {
  (kt.setBuffer(i._roots[t]),
    Ne(0, kt.float32Array, n, r, o) && Wc(0, i, e, n, s, r, o),
    kt.clearBuffer());
}
function Wc(i, t, e, n, s, r, o) {
  let { float32Array: a, uint16Array: c, uint32Array: l } = kt,
    h = i * 2;
  if (qt(h, c)) {
    let f = te(i, l),
      p = re(h, c);
    du(t, e, n, f, p, s, r, o);
  } else {
    let f = Qt(i);
    Ne(f, a, n, r, o) && Wc(f, t, e, n, s, r, o);
    let p = jt(i, l);
    Ne(p, a, n, r, o) && Wc(p, t, e, n, s, r, o);
  }
}
var yx = ["x", "y", "z"];
function bu(i, t, e, n, s, r) {
  kt.setBuffer(i._roots[t]);
  let o = null;
  return (Ne(0, kt.float32Array, n, s, r) && (o = Xc(0, i, e, n, s, r)), kt.clearBuffer(), o);
}
function Xc(i, t, e, n, s, r) {
  let { float32Array: o, uint16Array: a, uint32Array: c } = kt,
    l = i * 2;
  if (qt(l, a)) {
    let u = te(i, c),
      f = re(l, a);
    return pu(t, e, n, u, f, s, r);
  } else {
    let u = hs(i, c),
      f = yx[u],
      x = n.direction[f] >= 0,
      g,
      m;
    x ? ((g = Qt(i)), (m = jt(i, c))) : ((g = jt(i, c)), (m = Qt(i)));
    let _ = Ne(g, o, n, s, r) ? Xc(g, t, e, n, s, r) : null;
    if (_) {
      let T = _.point[f];
      if (x ? T <= o[m + u] : T >= o[m + u + 3]) return _;
    }
    let b = Ne(m, o, n, s, r) ? Xc(m, t, e, n, s, r) : null;
    return _ && b ? (_.distance <= b.distance ? _ : b) : _ || b || null;
  }
}
function le(i, t, e) {
  return (
    (e.min.x = t[i]),
    (e.min.y = t[i + 1]),
    (e.min.z = t[i + 2]),
    (e.max.x = t[i + 3]),
    (e.max.y = t[i + 4]),
    (e.max.z = t[i + 5]),
    e
  );
}
function nr(i) {
  let t = -1,
    e = -1 / 0;
  for (let n = 0; n < 3; n++) {
    let s = i[n + 3] - i[n];
    s > e && ((e = s), (t = n));
  }
  return t;
}
function qc(i, t, e) {
  for (let n = 0; n < 3; n++) {
    let s = t[i + 2 * n],
      r = t[i + 2 * n + 1],
      o = s - r,
      a = s + r;
    (o < e[n] && (e[n] = o), a > e[n + 3] && (e[n + 3] = a));
  }
}
function ra(i) {
  let t = i[3] - i[0],
    e = i[4] - i[1],
    n = i[5] - i[2];
  return 2 * (t * e + e * n + n * t);
}
function Yc(i) {
  return i.index ? i.index.count : i.attributes.position.count;
}
function si(i) {
  return Yc(i) / 3;
}
function vx(i, t = ArrayBuffer) {
  return i > 65535 ? new Uint32Array(new t(4 * i)) : new Uint16Array(new t(2 * i));
}
function Mu(i, t) {
  if (!i.index) {
    let e = i.attributes.position.count,
      n = t.useSharedArrayBuffer ? SharedArrayBuffer : ArrayBuffer,
      s = vx(e, n);
    i.setIndex(new Ce(s, 1));
    for (let r = 0; r < e; r++) s[r] = r;
  }
}
function bx(i, t, e) {
  let n = Yc(i) / e,
    s = t || i.drawRange,
    r = s.start / e,
    o = (s.start + s.count) / e,
    a = Math.max(0, r),
    c = Math.min(n, o) - a;
  return { offset: Math.floor(a), count: Math.floor(c) };
}
function Mx(i, t) {
  return i.groups.map((e) => ({ offset: e.start / t, count: e.count / t }));
}
function Zc(i, t, e) {
  let n = bx(i, t, e),
    s = Mx(i, e);
  if (!s.length) return [n];
  let r = [],
    o = n.offset,
    a = n.offset + n.count,
    c = Yc(i) / e,
    l = [];
  for (let f of s) {
    let { offset: p, count: x } = f,
      g = p,
      m = isFinite(x) ? x : c - p,
      d = p + m;
    g < a &&
      d > o &&
      (l.push({ pos: Math.max(o, g), isStart: !0 }), l.push({ pos: Math.min(a, d), isStart: !1 }));
  }
  l.sort((f, p) => (f.pos !== p.pos ? f.pos - p.pos : f.type === "end" ? -1 : 1));
  let h = 0,
    u = null;
  for (let f of l) {
    let p = f.pos;
    (h !== 0 && p !== u && r.push({ offset: u, count: p - u }), (h += f.isStart ? 1 : -1), (u = p));
  }
  return r;
}
var oa = new pe(),
  fs = new Ie(),
  ds = new Ie(),
  ir = new Xt(),
  Su = new be(),
  aa = new be();
function Tu(i, t, e, n) {
  kt.setBuffer(i._roots[t]);
  let s = Jc(0, i, e, n);
  return (kt.clearBuffer(), s);
}
function Jc(i, t, e, n, s = null) {
  let { float32Array: r, uint16Array: o, uint32Array: a } = kt,
    c = i * 2;
  if (
    (s === null &&
      (e.boundingBox || e.computeBoundingBox(),
      Su.set(e.boundingBox.min, e.boundingBox.max, n),
      (s = Su)),
    qt(c, o))
  ) {
    let h = t.geometry,
      u = h.index,
      f = h.attributes.position,
      p = e.index,
      x = e.attributes.position,
      g = te(i, a),
      m = re(c, o);
    if ((ir.copy(n).invert(), e.boundsTree))
      return (
        le(i, r, aa),
        aa.matrix.copy(ir),
        (aa.needsUpdate = !0),
        e.boundsTree.shapecast({
          intersectsBounds: (_) => aa.intersectsBox(_),
          intersectsTriangle: (_) => {
            (_.a.applyMatrix4(n), _.b.applyMatrix4(n), _.c.applyMatrix4(n), (_.needsUpdate = !0));
            for (let v = g * 3, b = (m + g) * 3; v < b; v += 3)
              if ((ce(ds, v, u, f), (ds.needsUpdate = !0), _.intersectsTriangle(ds))) return !0;
            return !1;
          },
        })
      );
    {
      let d = si(e);
      for (let _ = g * 3, v = (m + g) * 3; _ < v; _ += 3) {
        (ce(fs, _, u, f),
          fs.a.applyMatrix4(ir),
          fs.b.applyMatrix4(ir),
          fs.c.applyMatrix4(ir),
          (fs.needsUpdate = !0));
        for (let b = 0, T = d * 3; b < T; b += 3)
          if ((ce(ds, b, p, x), (ds.needsUpdate = !0), fs.intersectsTriangle(ds))) return !0;
      }
    }
  } else {
    let h = Qt(i),
      u = jt(i, a);
    return (
      le(h, r, oa),
      !!(
        (s.intersectsBox(oa) && Jc(h, t, e, n, s)) ||
        (le(u, r, oa), s.intersectsBox(oa) && Jc(u, t, e, n, s))
      )
    );
  }
}
var ca = new Xt(),
  Kc = new be(),
  sr = new be(),
  Sx = new N(),
  Tx = new N(),
  Ax = new N(),
  wx = new N();
function Au(i, t, e, n = {}, s = {}, r = 0, o = 1 / 0) {
  (t.boundingBox || t.computeBoundingBox(),
    Kc.set(t.boundingBox.min, t.boundingBox.max, e),
    (Kc.needsUpdate = !0));
  let a = i.geometry,
    c = a.attributes.position,
    l = a.index,
    h = t.attributes.position,
    u = t.index,
    f = Ve.getPrimitive(),
    p = Ve.getPrimitive(),
    x = Sx,
    g = Tx,
    m = null,
    d = null;
  s && ((m = Ax), (d = wx));
  let _ = 1 / 0,
    v = null,
    b = null;
  return (
    ca.copy(e).invert(),
    sr.matrix.copy(ca),
    i.shapecast({
      boundsTraverseOrder: (T) => Kc.distanceToBox(T),
      intersectsBounds: (T, A, E) =>
        E < _ && E < o
          ? (A && (sr.min.copy(T.min), sr.max.copy(T.max), (sr.needsUpdate = !0)), !0)
          : !1,
      intersectsRange: (T, A) => {
        if (t.boundsTree)
          return t.boundsTree.shapecast({
            boundsTraverseOrder: (P) => sr.distanceToBox(P),
            intersectsBounds: (P, M, y) => y < _ && y < o,
            intersectsRange: (P, M) => {
              for (let y = P, C = P + M; y < C; y++) {
                (ce(p, 3 * y, u, h),
                  p.a.applyMatrix4(e),
                  p.b.applyMatrix4(e),
                  p.c.applyMatrix4(e),
                  (p.needsUpdate = !0));
                for (let I = T, U = T + A; I < U; I++) {
                  (ce(f, 3 * I, l, c), (f.needsUpdate = !0));
                  let F = f.distanceToTriangle(p, x, m);
                  if ((F < _ && (g.copy(x), d && d.copy(m), (_ = F), (v = I), (b = y)), F < r))
                    return !0;
                }
              }
            },
          });
        {
          let E = si(t);
          for (let P = 0, M = E; P < M; P++) {
            (ce(p, 3 * P, u, h),
              p.a.applyMatrix4(e),
              p.b.applyMatrix4(e),
              p.c.applyMatrix4(e),
              (p.needsUpdate = !0));
            for (let y = T, C = T + A; y < C; y++) {
              (ce(f, 3 * y, l, c), (f.needsUpdate = !0));
              let I = f.distanceToTriangle(p, x, m);
              if ((I < _ && (g.copy(x), d && d.copy(m), (_ = I), (v = y), (b = P)), I < r))
                return !0;
            }
          }
        }
      },
    }),
    Ve.releasePrimitive(f),
    Ve.releasePrimitive(p),
    _ === 1 / 0
      ? null
      : (n.point ? n.point.copy(g) : (n.point = g.clone()),
        (n.distance = _),
        (n.faceIndex = v),
        s &&
          (s.point ? s.point.copy(d) : (s.point = d.clone()),
          s.point.applyMatrix4(ca),
          g.applyMatrix4(ca),
          (s.distance = g.sub(s.point).length()),
          (s.faceIndex = b)),
        n)
  );
}
function wu(i, t = null) {
  t && Array.isArray(t) && (t = new Set(t));
  let e = i.geometry,
    n = e.index ? e.index.array : null,
    s = e.attributes.position,
    r,
    o,
    a,
    c,
    l = 0,
    h = i._roots;
  for (let f = 0, p = h.length; f < p; f++)
    ((r = h[f]),
      (o = new Uint32Array(r)),
      (a = new Uint16Array(r)),
      (c = new Float32Array(r)),
      u(0, l),
      (l += r.byteLength));
  function u(f, p, x = !1) {
    let g = f * 2;
    if (qt(g, a)) {
      let m = te(f, o),
        d = re(g, a),
        _ = 1 / 0,
        v = 1 / 0,
        b = 1 / 0,
        T = -1 / 0,
        A = -1 / 0,
        E = -1 / 0;
      for (let P = m, M = m + d; P < M; P++) {
        let y = 3 * i.resolveTriangleIndex(P);
        for (let C = 0; C < 3; C++) {
          let I = y + C;
          I = n ? n[I] : I;
          let U = s.getX(I),
            F = s.getY(I),
            V = s.getZ(I);
          (U < _ && (_ = U),
            U > T && (T = U),
            F < v && (v = F),
            F > A && (A = F),
            V < b && (b = V),
            V > E && (E = V));
        }
      }
      return c[f + 0] !== _ ||
        c[f + 1] !== v ||
        c[f + 2] !== b ||
        c[f + 3] !== T ||
        c[f + 4] !== A ||
        c[f + 5] !== E
        ? ((c[f + 0] = _),
          (c[f + 1] = v),
          (c[f + 2] = b),
          (c[f + 3] = T),
          (c[f + 4] = A),
          (c[f + 5] = E),
          !0)
        : !1;
    } else {
      let m = Qt(f),
        d = jt(f, o),
        _ = x,
        v = !1,
        b = !1;
      if (t) {
        if (!_) {
          let y = m / 8 + p / 32,
            C = d / 8 + p / 32;
          ((v = t.has(y)), (b = t.has(C)), (_ = !v && !b));
        }
      } else ((v = !0), (b = !0));
      let T = _ || v,
        A = _ || b,
        E = !1;
      T && (E = u(m, p, _));
      let P = !1;
      A && (P = u(d, p, _));
      let M = E || P;
      if (M)
        for (let y = 0; y < 3; y++) {
          let C = m + y,
            I = d + y,
            U = c[C],
            F = c[C + 3],
            V = c[I],
            H = c[I + 3];
          ((c[f + y] = U < V ? U : V), (c[f + y + 3] = F > H ? F : H));
        }
      return M;
    }
  }
}
function Eu(i, t, e, n, s, r, o) {
  (kt.setBuffer(i._roots[t]),
    Ne(0, kt.float32Array, n, r, o) && Qc(0, i, e, n, s, r, o),
    kt.clearBuffer());
}
function Qc(i, t, e, n, s, r, o) {
  let { float32Array: a, uint16Array: c, uint32Array: l } = kt,
    h = i * 2;
  if (qt(h, c)) {
    let f = te(i, l),
      p = re(h, c);
    gu(t, e, n, f, p, s, r, o);
  } else {
    let f = Qt(i);
    Ne(f, a, n, r, o) && Qc(f, t, e, n, s, r, o);
    let p = jt(i, l);
    Ne(p, a, n, r, o) && Qc(p, t, e, n, s, r, o);
  }
}
var Ex = ["x", "y", "z"];
function Cu(i, t, e, n, s, r) {
  kt.setBuffer(i._roots[t]);
  let o = null;
  return (Ne(0, kt.float32Array, n, s, r) && (o = jc(0, i, e, n, s, r)), kt.clearBuffer(), o);
}
function jc(i, t, e, n, s, r) {
  let { float32Array: o, uint16Array: a, uint32Array: c } = kt,
    l = i * 2;
  if (qt(l, a)) {
    let u = te(i, c),
      f = re(l, a);
    return _u(t, e, n, u, f, s, r);
  } else {
    let u = hs(i, c),
      f = Ex[u],
      x = n.direction[f] >= 0,
      g,
      m;
    x ? ((g = Qt(i)), (m = jt(i, c))) : ((g = jt(i, c)), (m = Qt(i)));
    let _ = Ne(g, o, n, s, r) ? jc(g, t, e, n, s, r) : null;
    if (_) {
      let T = _.point[f];
      if (x ? T <= o[m + u] : T >= o[m + u + 3]) return _;
    }
    let b = Ne(m, o, n, s, r) ? jc(m, t, e, n, s, r) : null;
    return _ && b ? (_.distance <= b.distance ? _ : b) : _ || b || null;
  }
}
var la = new pe(),
  ps = new Ie(),
  ms = new Ie(),
  rr = new Xt(),
  Ru = new be(),
  ha = new be();
function Iu(i, t, e, n) {
  kt.setBuffer(i._roots[t]);
  let s = tl(0, i, e, n);
  return (kt.clearBuffer(), s);
}
function tl(i, t, e, n, s = null) {
  let { float32Array: r, uint16Array: o, uint32Array: a } = kt,
    c = i * 2;
  if (
    (s === null &&
      (e.boundingBox || e.computeBoundingBox(),
      Ru.set(e.boundingBox.min, e.boundingBox.max, n),
      (s = Ru)),
    qt(c, o))
  ) {
    let h = t.geometry,
      u = h.index,
      f = h.attributes.position,
      p = e.index,
      x = e.attributes.position,
      g = te(i, a),
      m = re(c, o);
    if ((rr.copy(n).invert(), e.boundsTree))
      return (
        le(i, r, ha),
        ha.matrix.copy(rr),
        (ha.needsUpdate = !0),
        e.boundsTree.shapecast({
          intersectsBounds: (_) => ha.intersectsBox(_),
          intersectsTriangle: (_) => {
            (_.a.applyMatrix4(n), _.b.applyMatrix4(n), _.c.applyMatrix4(n), (_.needsUpdate = !0));
            for (let v = g, b = m + g; v < b; v++)
              if (
                (ce(ms, 3 * t.resolveTriangleIndex(v), u, f),
                (ms.needsUpdate = !0),
                _.intersectsTriangle(ms))
              )
                return !0;
            return !1;
          },
        })
      );
    {
      let d = si(e);
      for (let _ = g, v = m + g; _ < v; _++) {
        let b = t.resolveTriangleIndex(_);
        (ce(ps, 3 * b, u, f),
          ps.a.applyMatrix4(rr),
          ps.b.applyMatrix4(rr),
          ps.c.applyMatrix4(rr),
          (ps.needsUpdate = !0));
        for (let T = 0, A = d * 3; T < A; T += 3)
          if ((ce(ms, T, p, x), (ms.needsUpdate = !0), ps.intersectsTriangle(ms))) return !0;
      }
    }
  } else {
    let h = Qt(i),
      u = jt(i, a);
    return (
      le(h, r, la),
      !!(
        (s.intersectsBox(la) && tl(h, t, e, n, s)) ||
        (le(u, r, la), s.intersectsBox(la) && tl(u, t, e, n, s))
      )
    );
  }
}
var ua = new Xt(),
  el = new be(),
  or = new be(),
  Cx = new N(),
  Rx = new N(),
  Ix = new N(),
  Px = new N();
function Pu(i, t, e, n = {}, s = {}, r = 0, o = 1 / 0) {
  (t.boundingBox || t.computeBoundingBox(),
    el.set(t.boundingBox.min, t.boundingBox.max, e),
    (el.needsUpdate = !0));
  let a = i.geometry,
    c = a.attributes.position,
    l = a.index,
    h = t.attributes.position,
    u = t.index,
    f = Ve.getPrimitive(),
    p = Ve.getPrimitive(),
    x = Cx,
    g = Rx,
    m = null,
    d = null;
  s && ((m = Ix), (d = Px));
  let _ = 1 / 0,
    v = null,
    b = null;
  return (
    ua.copy(e).invert(),
    or.matrix.copy(ua),
    i.shapecast({
      boundsTraverseOrder: (T) => el.distanceToBox(T),
      intersectsBounds: (T, A, E) =>
        E < _ && E < o
          ? (A && (or.min.copy(T.min), or.max.copy(T.max), (or.needsUpdate = !0)), !0)
          : !1,
      intersectsRange: (T, A) => {
        if (t.boundsTree) {
          let E = t.boundsTree;
          return E.shapecast({
            boundsTraverseOrder: (P) => or.distanceToBox(P),
            intersectsBounds: (P, M, y) => y < _ && y < o,
            intersectsRange: (P, M) => {
              for (let y = P, C = P + M; y < C; y++) {
                let I = E.resolveTriangleIndex(y);
                (ce(p, 3 * I, u, h),
                  p.a.applyMatrix4(e),
                  p.b.applyMatrix4(e),
                  p.c.applyMatrix4(e),
                  (p.needsUpdate = !0));
                for (let U = T, F = T + A; U < F; U++) {
                  let V = i.resolveTriangleIndex(U);
                  (ce(f, 3 * V, l, c), (f.needsUpdate = !0));
                  let H = f.distanceToTriangle(p, x, m);
                  if ((H < _ && (g.copy(x), d && d.copy(m), (_ = H), (v = U), (b = y)), H < r))
                    return !0;
                }
              }
            },
          });
        } else {
          let E = si(t);
          for (let P = 0, M = E; P < M; P++) {
            (ce(p, 3 * P, u, h),
              p.a.applyMatrix4(e),
              p.b.applyMatrix4(e),
              p.c.applyMatrix4(e),
              (p.needsUpdate = !0));
            for (let y = T, C = T + A; y < C; y++) {
              let I = i.resolveTriangleIndex(y);
              (ce(f, 3 * I, l, c), (f.needsUpdate = !0));
              let U = f.distanceToTriangle(p, x, m);
              if ((U < _ && (g.copy(x), d && d.copy(m), (_ = U), (v = y), (b = P)), U < r))
                return !0;
            }
          }
        }
      },
    }),
    Ve.releasePrimitive(f),
    Ve.releasePrimitive(p),
    _ === 1 / 0
      ? null
      : (n.point ? n.point.copy(g) : (n.point = g.clone()),
        (n.distance = _),
        (n.faceIndex = v),
        s &&
          (s.point ? s.point.copy(d) : (s.point = d.clone()),
          s.point.applyMatrix4(ua),
          g.applyMatrix4(ua),
          (s.distance = g.sub(s.point).length()),
          (s.faceIndex = b)),
        n)
  );
}
function nl(i, t, e) {
  return i === null
    ? null
    : (i.point.applyMatrix4(t.matrixWorld),
      (i.distance = i.point.distanceTo(e.ray.origin)),
      (i.object = t),
      i);
}
function Lu() {
  return typeof SharedArrayBuffer < "u";
}
function fa(i, t, e, n, s) {
  let r = 1 / 0,
    o = 1 / 0,
    a = 1 / 0,
    c = -1 / 0,
    l = -1 / 0,
    h = -1 / 0,
    u = 1 / 0,
    f = 1 / 0,
    p = 1 / 0,
    x = -1 / 0,
    g = -1 / 0,
    m = -1 / 0,
    d = i.offset || 0;
  for (let _ = (t - d) * 6, v = (t + e - d) * 6; _ < v; _ += 6) {
    let b = i[_ + 0],
      T = i[_ + 1],
      A = b - T,
      E = b + T;
    (A < r && (r = A), E > c && (c = E), b < u && (u = b), b > x && (x = b));
    let P = i[_ + 2],
      M = i[_ + 3],
      y = P - M,
      C = P + M;
    (y < o && (o = y), C > l && (l = C), P < f && (f = P), P > g && (g = P));
    let I = i[_ + 4],
      U = i[_ + 5],
      F = I - U,
      V = I + U;
    (F < a && (a = F), V > h && (h = V), I < p && (p = I), I > m && (m = I));
  }
  ((n[0] = r),
    (n[1] = o),
    (n[2] = a),
    (n[3] = c),
    (n[4] = l),
    (n[5] = h),
    (s[0] = u),
    (s[1] = f),
    (s[2] = p),
    (s[3] = x),
    (s[4] = g),
    (s[5] = m));
}
var In = 8,
  sl = 8,
  il = new Int32Array(In),
  Rn = new Float32Array(In * 6),
  xs = new Float32Array(In * 6),
  xn = new Float32Array(6),
  da = new Float32Array(6),
  ri = new Int32Array(sl),
  Uu = new Float32Array(sl * 6);
function Dx(i, t, e, n) {
  for (let s = 0; s < 3; s++) {
    let r = t[i + 2 * s],
      o = t[i + 2 * s + 1],
      a = r - o,
      c = r + o;
    (a < e[n + s] && (e[n + s] = a), c > e[n + s + 3] && (e[n + s + 3] = c));
  }
}
function Nu(i, t) {
  let e = i[t + 3] - i[t],
    n = i[t + 4] - i[t + 1],
    s = i[t + 5] - i[t + 2];
  return 2 * (e * n + n * s + s * e);
}
function Fu(i, t, e, n, s, r) {
  let o = -1,
    a = 0;
  if (r === 0) ((o = nr(t)), o !== -1 && (a = (t[o] + t[o + 3]) / 2));
  else if (r === 1) ((o = nr(i)), o !== -1 && (a = Ux(e, n, s, o)));
  else if (r === 2) {
    let c = ra(i),
      l = 1.25 * s,
      h = e.offset || 0,
      u = (n - h) * 6,
      f = (n + s - h) * 6;
    for (let p = 0; p < 3; p++) {
      let x = t[p],
        d = (t[p + 3] - x) / In;
      if (s < sl) {
        for (let _ = 0; _ < s; _++) {
          let v = u + _ * 6,
            b = e[v + 2 * p],
            T = _;
          for (; T > 0 && e[ri[T - 1] + 2 * p] > b;) ((ri[T] = ri[T - 1]), T--);
          ri[T] = v;
        }
        for (let _ = 0; _ < 3; _++)
          ((xn[_] = 1 / 0), (xn[_ + 3] = -1 / 0), (da[_] = 1 / 0), (da[_ + 3] = -1 / 0));
        for (let _ = s - 1; _ >= 0; _--) (qc(ri[_], e, da), Uu.set(da, _ * 6));
        for (let _ = 0; _ < s - 1; _++) {
          qc(ri[_], e, xn);
          let v = e[ri[_ + 1] + 2 * p];
          if (e[ri[_] + 2 * p] === v) continue;
          let b = _ + 1,
            T = s - b,
            A = ra(xn) / c,
            E = Nu(Uu, b * 6) / c,
            P = 1 + 1.25 * (A * b + E * T);
          P < l && ((o = p), (l = P), (a = v));
        }
      } else {
        for (let b = 0; b < In; b++) {
          il[b] = 0;
          for (let T = 0; T < 3; T++) ((Rn[b * 6 + T] = 1 / 0), (Rn[b * 6 + T + 3] = -1 / 0));
        }
        for (let b = u; b < f; b += 6) {
          let E = ~~((e[b + 2 * p] - x) / d);
          (E >= In && (E = In - 1), il[E]++, Dx(b, e, Rn, E * 6));
        }
        let _ = (In - 1) * 6;
        for (let b = 0; b < 6; b++) xs[_ + b] = Rn[_ + b];
        for (let b = In - 2; b >= 0; b--) {
          let T = b * 6,
            A = T + 6;
          for (let E = 0; E < 3; E++)
            ((xs[T + E] = Math.min(Rn[T + E], xs[A + E])),
              (xs[T + E + 3] = Math.max(Rn[T + E + 3], xs[A + E + 3])));
        }
        let v = 0;
        for (let b = 0; b < In - 1; b++) {
          let T = b * 6,
            A = il[b];
          if (A !== 0)
            for (let C = 0; C < 3; C++)
              v === 0
                ? ((xn[C] = Rn[T + C]), (xn[C + 3] = Rn[T + C + 3]))
                : ((xn[C] = Math.min(xn[C], Rn[T + C])),
                  (xn[C + 3] = Math.max(xn[C + 3], Rn[T + C + 3])));
          v += A;
          let E = 0,
            P = 0;
          v !== 0 && (E = ra(xn) / c);
          let M = s - v;
          M !== 0 && (P = Nu(xs, T + 6) / c);
          let y = 1 + 1.25 * (E * v + P * M);
          y < l && ((o = p), (l = y), (a = x + d + b * d));
        }
      }
    }
  } else console.warn(`BVH: Invalid build strategy value ${r} used.`);
  return { axis: o, pos: a };
}
function Ux(i, t, e, n) {
  let s = 0,
    r = i.offset;
  for (let o = t, a = t + e; o < a; o++) s += i[(o - r) * 6 + n * 2];
  return s / e;
}
function Bu(i, t, e, n, s, r) {
  let o = n,
    a = n + s - 1,
    c = r.pos,
    l = r.axis * 2,
    h = e.offset || 0;
  for (;;) {
    for (; o <= a && e[(o - h) * 6 + l] < c;) o++;
    for (; o <= a && e[(a - h) * 6 + l] >= c;) a--;
    if (o < a) {
      for (let u = 0; u < t; u++) {
        let f = i[o * t + u];
        ((i[o * t + u] = i[a * t + u]), (i[a * t + u] = f));
      }
      for (let u = 0; u < 6; u++) {
        let f = o - h,
          p = a - h,
          x = e[f * 6 + u];
        ((e[f * 6 + u] = e[p * 6 + u]), (e[p * 6 + u] = x));
      }
      (o++, a--);
    } else return o;
  }
}
var Nx = Math.pow(2, 32),
  gs = new Float32Array(6),
  pa = new Float32Array(6);
function Fx(i, t, e, n, s, r) {
  let {
      maxDepth: o,
      verbose: a,
      targetLeafSize: c,
      _strictLeafSize: l = 1 / 0,
      strategy: h,
      onProgress: u,
      useSharedArrayBuffer: f = !1,
    } = s,
    p = i.primitiveBuffer,
    x = i.primitiveBufferStride,
    g = f ? SharedArrayBuffer : ArrayBuffer,
    m = new g(32 * Math.max(1, 2 * Math.ceil(n) - 1)),
    d = new Float32Array(m),
    _ = new Uint32Array(m),
    v = new Uint16Array(m),
    b = 0,
    T = !1;
  return (fa(t, e, n, gs, pa), P(e, n, 0), m.slice(0, b * 32));
  function A(M) {
    u && u((M - r.offset) / r.count);
  }
  function E(M, y, C) {
    let I = M * 2;
    ((_[M + 6] = y), (v[I + 14] = C), (v[I + 15] = 65535), A(y + C));
  }
  function P(M, y, C) {
    let I = b++,
      U = I * 8;
    (d.set(gs, U),
      !T &&
        C >= o &&
        ((T = !0),
        a &&
          console.warn(
            `BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`,
          )));
    let F = y > l;
    if ((y <= c && !F) || C >= o) {
      E(U, M, y);
      return;
    }
    let V = Fu(gs, pa, t, M, y, h),
      H = V.axis === -1 ? -1 : Bu(p, x, t, M, y, V);
    if (V.axis === -1 || H === M || H === M + y) {
      if (!F) {
        E(U, M, y);
        return;
      }
      ((V.axis = Math.max(0, nr(gs))), (H = M + Math.max(1, Math.floor(y / 2))));
    }
    _[U + 7] = V.axis;
    let j = H - M;
    (fa(t, M, j, gs, pa), P(M, j, C + 1));
    let X = b - I;
    if (X > Nx)
      throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");
    _[U + 6] = X;
    let tt = y - j;
    (fa(t, H, tt, gs, pa), P(H, tt, C + 1));
  }
}
function Ou(i, t) {
  let e = i.getRootRanges(t.range),
    n = e[0],
    s = e[e.length - 1],
    r = { offset: n.offset, count: s.offset + s.count - n.offset },
    o = new Float32Array(6 * r.count);
  ((o.offset = r.offset),
    i.computePrimitiveBounds(r.offset, r.count, o),
    (i._roots = e.map((a) => Fx(i, o, a.offset, a.count, t, r))));
}
var oi,
  ys,
  _s = [],
  ma = new ii(() => new pe());
function zu(i, t, e, n, s, r) {
  ((oi = ma.getPrimitive()), (ys = ma.getPrimitive()), _s.push(oi, ys), kt.setBuffer(i._roots[t]));
  let o = rl(0, i.geometry, e, n, s, r);
  (kt.clearBuffer(), ma.releasePrimitive(oi), ma.releasePrimitive(ys), _s.pop(), _s.pop());
  let a = _s.length;
  return (a > 0 && ((ys = _s[a - 1]), (oi = _s[a - 2])), o);
}
function rl(i, t, e, n, s = null, r = 0, o = 0) {
  let { float32Array: a, uint16Array: c, uint32Array: l } = kt,
    h = i * 2;
  if (qt(h, c)) {
    let f = te(i, l),
      p = re(h, c);
    return (le(i, a, oi), n(f, p, !1, o, r + i / 8, oi));
  } else {
    let y = function (I) {
        let { uint16Array: U, uint32Array: F } = kt,
          V = I * 2;
        for (; !qt(V, U);) ((I = Qt(I)), (V = I * 2));
        return te(I, F);
      },
      C = function (I) {
        let { uint16Array: U, uint32Array: F } = kt,
          V = I * 2;
        for (; !qt(V, U);) ((I = jt(I, F)), (V = I * 2));
        return te(I, F) + re(V, U);
      },
      f = Qt(i),
      p = jt(i, l),
      x = f,
      g = p,
      m,
      d,
      _,
      v;
    if (s && ((_ = oi), (v = ys), le(x, a, _), le(g, a, v), (m = s(_)), (d = s(v)), d < m)) {
      ((x = p), (g = f));
      let I = m;
      ((m = d), (d = I), (_ = v));
    }
    _ || ((_ = oi), le(x, a, _));
    let b = qt(x * 2, c),
      T = e(_, b, m, o + 1, r + x / 8),
      A;
    if (T === 2) {
      let I = y(x),
        F = C(x) - I;
      A = n(I, F, !0, o + 1, r + x / 8, _);
    } else A = T && rl(x, t, e, n, s, r, o + 1);
    if (A) return !0;
    ((v = ys), le(g, a, v));
    let E = qt(g * 2, c),
      P = e(v, E, d, o + 1, r + g / 8),
      M;
    if (P === 2) {
      let I = y(g),
        F = C(g) - I;
      M = n(I, F, !0, o + 1, r + g / 8, v);
    } else M = P && rl(g, t, e, n, s, r, o + 1);
    return !!M;
  }
}
var ar = new kt.constructor(),
  xa = new kt.constructor(),
  ai = new ii(() => new pe()),
  vs = new pe(),
  bs = new pe(),
  ol = new pe(),
  al = new pe(),
  cl = !1;
function Vu(i, t, e, n) {
  if (cl) throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");
  cl = !0;
  let s = i._roots,
    r = t._roots,
    o,
    a = 0,
    c = 0,
    l = new Xt().copy(e).invert();
  for (let h = 0, u = s.length; h < u; h++) {
    (ar.setBuffer(s[h]), (c = 0));
    let f = ai.getPrimitive();
    (le(0, ar.float32Array, f), f.applyMatrix4(l));
    for (
      let p = 0, x = r.length;
      p < x &&
      (xa.setBuffer(r[p]),
      (o = gn(0, 0, e, l, n, a, c, 0, 0, f)),
      xa.clearBuffer(),
      (c += r[p].byteLength / 32),
      !o);
      p++
    );
    if ((ai.releasePrimitive(f), ar.clearBuffer(), (a += s[h].byteLength / 32), o)) break;
  }
  return ((cl = !1), o);
}
function gn(i, t, e, n, s, r = 0, o = 0, a = 0, c = 0, l = null, h = !1) {
  let u, f;
  h ? ((u = xa), (f = ar)) : ((u = ar), (f = xa));
  let p = u.float32Array,
    x = u.uint32Array,
    g = u.uint16Array,
    m = f.float32Array,
    d = f.uint32Array,
    _ = f.uint16Array,
    v = i * 2,
    b = t * 2,
    T = qt(v, g),
    A = qt(b, _),
    E = !1;
  if (A && T)
    h
      ? (E = s(te(t, d), re(t * 2, _), te(i, x), re(i * 2, g), c, o + t / 8, a, r + i / 8))
      : (E = s(te(i, x), re(i * 2, g), te(t, d), re(t * 2, _), a, r + i / 8, c, o + t / 8));
  else if (A) {
    let P = ai.getPrimitive();
    (le(t, m, P), P.applyMatrix4(e));
    let M = Qt(i),
      y = jt(i, x);
    (le(M, p, vs), le(y, p, bs));
    let C = P.intersectsBox(vs),
      I = P.intersectsBox(bs);
    ((E =
      (C && gn(t, M, n, e, s, o, r, c, a + 1, P, !h)) ||
      (I && gn(t, y, n, e, s, o, r, c, a + 1, P, !h))),
      ai.releasePrimitive(P));
  } else {
    let P = Qt(t),
      M = jt(t, d);
    (le(P, m, ol), le(M, m, al));
    let y = l.intersectsBox(ol),
      C = l.intersectsBox(al);
    if (y && C)
      E = gn(i, P, e, n, s, r, o, a, c + 1, l, h) || gn(i, M, e, n, s, r, o, a, c + 1, l, h);
    else if (y)
      if (T) E = gn(i, P, e, n, s, r, o, a, c + 1, l, h);
      else {
        let I = ai.getPrimitive();
        I.copy(ol).applyMatrix4(e);
        let U = Qt(i),
          F = jt(i, x);
        (le(U, p, vs), le(F, p, bs));
        let V = I.intersectsBox(vs),
          H = I.intersectsBox(bs);
        ((E =
          (V && gn(P, U, n, e, s, o, r, c, a + 1, I, !h)) ||
          (H && gn(P, F, n, e, s, o, r, c, a + 1, I, !h))),
          ai.releasePrimitive(I));
      }
    else if (C)
      if (T) E = gn(i, M, e, n, s, r, o, a, c + 1, l, h);
      else {
        let I = ai.getPrimitive();
        I.copy(al).applyMatrix4(e);
        let U = Qt(i),
          F = jt(i, x);
        (le(U, p, vs), le(F, p, bs));
        let V = I.intersectsBox(vs),
          H = I.intersectsBox(bs);
        ((E =
          (V && gn(M, U, n, e, s, o, r, c, a + 1, I, !h)) ||
          (H && gn(M, F, n, e, s, o, r, c, a + 1, I, !h))),
          ai.releasePrimitive(I));
      }
  }
  return E;
}
var ga = new (class {
  constructor() {
    let i = null,
      t = null,
      e = null,
      n = !1;
    ((this.root = null),
      (this.buffer = null),
      (this.uint32Array = null),
      (this.uint16Array = null),
      (this.setBVH = (r, o) => {
        if (n)
          throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");
        ((this.root = o),
          (this.buffer = i = r._roots[o]),
          (this.uint16Array = e = new Uint16Array(i)),
          (this.uint32Array = t = new Uint32Array(i)));
      }),
      (this.reset = () => {
        ((this.root = null),
          (this.buffer = i = null),
          (this.uint16Array = e = null),
          (this.uint32Array = t = null));
      }),
      (this.getRangeStart = (r) => {
        let o = r * 2;
        for (; !qt(o, e);) ((r = Qt(r)), (o = r * 2));
        return te(r, t);
      }),
      (this.getRangeEnd = (r) => {
        let o = r * 2;
        for (; !qt(o, e);) ((r = jt(r, t)), (o = r * 2));
        return te(r, t) + re(o, e);
      }));
    let s = (r, o, a) => {
      let c = o * 2,
        l = qt(c, e);
      if (!r(a, l, o) && !l) {
        let u = Qt(o),
          f = jt(o, t);
        (s(r, u, a + 1), s(r, f, a + 1));
      }
    };
    ((this.traverseBuffer = (r) => {
      if (n)
        throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");
      n = !0;
      try {
        s(r, 0, 0);
      } finally {
        n = !1;
      }
    }),
      (this.traverse = (r) => {
        this.traverseBuffer((o, a, c) => {
          if (a) {
            let l = c * 2,
              h = t[c + 6],
              u = e[l + 14];
            return r(o, a, new Float32Array(i, c * 4, 6), h, u);
          } else {
            let l = hs(c, t);
            return r(o, a, new Float32Array(i, c * 4, 6), l);
          }
        });
      }));
  }
})();
var ku = new pe(),
  Ms = new Float32Array(6),
  _a = class {
    constructor() {
      ((this._roots = null), (this.primitiveBuffer = null), (this.primitiveBufferStride = null));
    }
    init(t) {
      ((t = { ...ta, ...t }),
        "maxLeafSize" in t &&
          (console.warn(
            'BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.',
          ),
          (t = { ...t, targetLeafSize: t.maxLeafSize })),
        Ou(this, t));
    }
    getRootRanges() {
      throw new Error("BVH: getRootRanges() not implemented");
    }
    writePrimitiveBounds() {
      throw new Error("BVH: writePrimitiveBounds() not implemented");
    }
    writePrimitiveRangeBounds(t, e, n, s) {
      let r = 1 / 0,
        o = 1 / 0,
        a = 1 / 0,
        c = -1 / 0,
        l = -1 / 0,
        h = -1 / 0;
      for (let u = t, f = t + e; u < f; u++) {
        this.writePrimitiveBounds(u, Ms, 0);
        let [p, x, g, m, d, _] = Ms;
        (p < r && (r = p),
          m > c && (c = m),
          x < o && (o = x),
          d > l && (l = d),
          g < a && (a = g),
          _ > h && (h = _));
      }
      return (
        (n[s + 0] = r),
        (n[s + 1] = o),
        (n[s + 2] = a),
        (n[s + 3] = c),
        (n[s + 4] = l),
        (n[s + 5] = h),
        n
      );
    }
    computePrimitiveBounds(t, e, n) {
      let s = n.offset || 0;
      for (let r = t, o = t + e; r < o; r++) {
        this.writePrimitiveBounds(r, Ms, 0);
        let [a, c, l, h, u, f] = Ms,
          p = (a + h) / 2,
          x = (c + u) / 2,
          g = (l + f) / 2,
          m = (h - a) / 2,
          d = (u - c) / 2,
          _ = (f - l) / 2,
          v = (r - s) * 6;
        ((n[v + 0] = p),
          (n[v + 1] = m + (Math.abs(p) + m) * ls),
          (n[v + 2] = x),
          (n[v + 3] = d + (Math.abs(x) + d) * ls),
          (n[v + 4] = g),
          (n[v + 5] = _ + (Math.abs(g) + _) * ls));
      }
      return n;
    }
    shiftPrimitiveOffsets(t) {
      let e = this._indirectBuffer;
      if (e) for (let n = 0, s = e.length; n < s; n++) e[n] += t;
      else {
        let n = this._roots;
        for (let s = 0; s < n.length; s++) {
          let r = n[s],
            o = new Uint32Array(r),
            a = new Uint16Array(r),
            c = r.byteLength / 32;
          for (let l = 0; l < c; l++) {
            let h = 8 * l,
              u = 2 * h;
            qt(u, a) && (o[h + 6] += t);
          }
        }
      }
    }
    traverse(t, e = 0) {
      (ga.setBVH(this, e), ga.traverse(t), ga.reset());
    }
    refit() {
      let t = this._roots;
      for (let e = 0, n = t.length; e < n; e++) {
        let s = t[e],
          r = new Uint32Array(s),
          o = new Uint16Array(s),
          a = new Float32Array(s),
          c = s.byteLength / 32;
        for (let l = c - 1; l >= 0; l--) {
          let h = l * 8,
            u = h * 2;
          if (qt(u, o)) {
            let p = te(h, r),
              x = re(u, o);
            (this.writePrimitiveRangeBounds(p, x, Ms, 0), a.set(Ms, h));
          } else {
            let p = Qt(h),
              x = jt(h, r);
            for (let g = 0; g < 3; g++) {
              let m = a[p + g],
                d = a[p + g + 3],
                _ = a[x + g],
                v = a[x + g + 3];
              ((a[h + g] = m < _ ? m : _), (a[h + g + 3] = d > v ? d : v));
            }
          }
        }
      }
    }
    getBoundingBox(t) {
      return (
        t.makeEmpty(),
        this._roots.forEach((n) => {
          (le(0, new Float32Array(n), ku), t.union(ku));
        }),
        t
      );
    }
    shapecast(t) {
      let {
        boundsTraverseOrder: e,
        intersectsBounds: n,
        intersectsRange: s,
        intersectsPrimitive: r,
        scratchPrimitive: o,
        iterate: a,
      } = t;
      if (s && r) {
        let u = s;
        s = (f, p, x, g, m) => (u(f, p, x, g, m) ? !0 : a(f, p, this, r, x, g, o));
      } else s || (r ? (s = (u, f, p, x) => a(u, f, this, r, p, x, o)) : (s = (u, f, p) => p));
      let c = !1,
        l = 0,
        h = this._roots;
      for (let u = 0, f = h.length; u < f; u++) {
        let p = h[u];
        if (((c = zu(this, u, n, s, e, l)), c)) break;
        l += p.byteLength / 32;
      }
      return c;
    }
    bvhcast(t, e, n) {
      let { intersectsRanges: s } = n;
      return Vu(this, t, e, s);
    }
  };
function Ox(i, t) {
  let e = i[i.length - 1],
    n = e.offset + e.count > 2 ** 16,
    s = i.reduce((l, h) => l + h.count, 0),
    r = n ? 4 : 2,
    o = t ? new SharedArrayBuffer(s * r) : new ArrayBuffer(s * r),
    a = n ? new Uint32Array(o) : new Uint16Array(o),
    c = 0;
  for (let l = 0; l < i.length; l++) {
    let { offset: h, count: u } = i[l];
    for (let f = 0; f < u; f++) a[c + f] = h + f;
    c += u;
  }
  return a;
}
var ya = class extends _a {
  get indirect() {
    return !!this._indirectBuffer;
  }
  get primitiveStride() {
    return null;
  }
  get primitiveBufferStride() {
    return this.indirect ? 1 : this.primitiveStride;
  }
  set primitiveBufferStride(t) {}
  get primitiveBuffer() {
    return this.indirect ? this._indirectBuffer : this.geometry.index.array;
  }
  set primitiveBuffer(t) {}
  constructor(t, e = {}) {
    if (t.isBufferGeometry) {
      if (t.index && t.index.isInterleavedBufferAttribute)
        throw new Error(
          "BVH: InterleavedBufferAttribute is not supported for the index attribute.",
        );
    } else throw new Error("BVH: Only BufferGeometries are supported.");
    if (e.useSharedArrayBuffer && !Lu())
      throw new Error("BVH: SharedArrayBuffer is not available.");
    (super(),
      (this.geometry = t),
      (this.resolvePrimitiveIndex = e.indirect ? (n) => this._indirectBuffer[n] : (n) => n),
      (this.primitiveBuffer = null),
      (this.primitiveBufferStride = null),
      (this._indirectBuffer = null),
      (e = { ...ta, ...e }),
      e[Qs] || this.init(e));
  }
  init(t) {
    let { geometry: e, primitiveStride: n } = this;
    if (t.indirect) {
      let s = Zc(e, t.range, n),
        r = Ox(s, t.useSharedArrayBuffer);
      this._indirectBuffer = r;
    } else Mu(e, t);
    (super.init(t),
      !e.boundingBox && t.setBoundingBox && (e.boundingBox = this.getBoundingBox(new pe())));
  }
  getRootRanges(t) {
    return this.indirect
      ? [{ offset: 0, count: this._indirectBuffer.length }]
      : Zc(this.geometry, t, this.primitiveStride);
  }
  raycastObject3D() {
    throw new Error("BVH: raycastObject3D() not implemented");
  }
};
var va = new be(),
  ba = new yi(),
  Gu = new N(),
  Hu = new Xt(),
  Wu = new N(),
  ll = ["getX", "getY", "getZ"],
  Xu = class i extends ya {
    static serialize(t, e = {}) {
      e = { cloneBuffers: !0, ...e };
      let n = t.geometry,
        s = t._roots,
        r = t._indirectBuffer,
        o = n.getIndex(),
        a = { version: 1, roots: null, index: null, indirectBuffer: null };
      return (
        e.cloneBuffers
          ? ((a.roots = s.map((c) => c.slice())),
            (a.index = o ? o.array.slice() : null),
            (a.indirectBuffer = r ? r.slice() : null))
          : ((a.roots = s), (a.index = o ? o.array : null), (a.indirectBuffer = r)),
        a
      );
    }
    static deserialize(t, e, n = {}) {
      n = { setIndex: !0, indirect: !!t.indirectBuffer, ...n };
      let { index: s, roots: r, indirectBuffer: o } = t;
      t.version ||
        (console.warn(
          "MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.",
        ),
        c(r));
      let a = new i(e, { ...n, [Qs]: !0 });
      if (((a._roots = r), (a._indirectBuffer = o || null), n.setIndex)) {
        let l = e.getIndex();
        if (l === null) {
          let h = new Ce(t.index, 1, !1);
          e.setIndex(h);
        } else l.array !== s && (l.array.set(s), (l.needsUpdate = !0));
      }
      return a;
      function c(l) {
        for (let h = 0; h < l.length; h++) {
          let u = l[h],
            f = new Uint32Array(u),
            p = new Uint16Array(u);
          for (let x = 0, g = u.byteLength / 32; x < g; x++) {
            let m = 8 * x,
              d = 2 * m;
            qt(d, p) || (f[m + 6] = f[m + 6] / 8 - x);
          }
        }
      }
    }
    get primitiveStride() {
      return 3;
    }
    get resolveTriangleIndex() {
      return this.resolvePrimitiveIndex;
    }
    constructor(t, e = {}) {
      (e.maxLeafTris &&
        (console.warn(
          'MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.',
        ),
        (e = { ...e, targetLeafSize: e.maxLeafTris })),
        super(t, e));
    }
    shiftTriangleOffsets(t) {
      return super.shiftPrimitiveOffsets(t);
    }
    writePrimitiveBounds(t, e, n) {
      let s = this.geometry,
        r = this._indirectBuffer,
        o = s.attributes.position,
        a = s.index ? s.index.array : null,
        l = (r ? r[t] : t) * 3,
        h = l + 0,
        u = l + 1,
        f = l + 2;
      a && ((h = a[h]), (u = a[u]), (f = a[f]));
      for (let p = 0; p < 3; p++) {
        let x = o[ll[p]](h),
          g = o[ll[p]](u),
          m = o[ll[p]](f),
          d = x;
        (g < d && (d = g), m < d && (d = m));
        let _ = x;
        (g > _ && (_ = g), m > _ && (_ = m), (e[n + p] = d), (e[n + p + 3] = _));
      }
      return e;
    }
    computePrimitiveBounds(t, e, n) {
      let s = this.geometry,
        r = this._indirectBuffer,
        o = s.attributes.position,
        a = s.index ? s.index.array : null,
        c = o.normalized;
      if (t < 0 || e + t - n.offset > n.length / 6)
        throw new Error("MeshBVH: compute triangle bounds range is invalid.");
      let l = o.array,
        h = o.offset || 0,
        u = 3;
      o.isInterleavedBufferAttribute && (u = o.data.stride);
      let f = ["getX", "getY", "getZ"],
        p = n.offset;
      for (let x = t, g = t + e; x < g; x++) {
        let d = (r ? r[x] : x) * 3,
          _ = (x - p) * 6,
          v = d + 0,
          b = d + 1,
          T = d + 2;
        (a && ((v = a[v]), (b = a[b]), (T = a[T])),
          c || ((v = v * u + h), (b = b * u + h), (T = T * u + h)));
        for (let A = 0; A < 3; A++) {
          let E, P, M;
          c
            ? ((E = o[f[A]](v)), (P = o[f[A]](b)), (M = o[f[A]](T)))
            : ((E = l[v + A]), (P = l[b + A]), (M = l[T + A]));
          let y = E;
          (P < y && (y = P), M < y && (y = M));
          let C = E;
          (P > C && (C = P), M > C && (C = M));
          let I = (C - y) / 2,
            U = A * 2;
          ((n[_ + U + 0] = y + I), (n[_ + U + 1] = I + (Math.abs(y) + I) * ls));
        }
      }
      return n;
    }
    raycastObject3D(t, e, n = []) {
      let { material: s } = t;
      if (s === void 0) return;
      (Hu.copy(t.matrixWorld).invert(),
        ba.copy(e.ray).applyMatrix4(Hu),
        Wu.setFromMatrixScale(t.matrixWorld),
        Gu.copy(ba.direction).multiply(Wu));
      let r = Gu.length(),
        o = e.near / r,
        a = e.far / r;
      if (e.firstHitOnly === !0) {
        let c = this.raycastFirst(ba, s, o, a);
        ((c = nl(c, t, e)), c && n.push(c));
      } else {
        let c = this.raycast(ba, s, o, a);
        for (let l = 0, h = c.length; l < h; l++) {
          let u = nl(c[l], t, e);
          u && n.push(u);
        }
      }
      return n;
    }
    refit(t = null) {
      return (this.indirect ? wu : xu)(this, t);
    }
    raycast(t, e = rn, n = 0, s = 1 / 0) {
      let r = this._roots,
        o = [],
        a = this.indirect ? Eu : vu;
      for (let c = 0, l = r.length; c < l; c++) a(this, c, e, t, o, n, s);
      return o;
    }
    raycastFirst(t, e = rn, n = 0, s = 1 / 0) {
      let r = this._roots,
        o = null,
        a = this.indirect ? Cu : bu;
      for (let c = 0, l = r.length; c < l; c++) {
        let h = a(this, c, e, t, n, s);
        h != null && (o == null || h.distance < o.distance) && (o = h);
      }
      return o;
    }
    intersectsGeometry(t, e) {
      let n = !1,
        s = this._roots,
        r = this.indirect ? Iu : Tu;
      for (let o = 0, a = s.length; o < a && ((n = r(this, o, t, e)), !n); o++);
      return n;
    }
    shapecast(t) {
      let e = Ve.getPrimitive(),
        n = super.shapecast({
          ...t,
          intersectsPrimitive: t.intersectsTriangle,
          scratchPrimitive: e,
          iterate: this.indirect ? yu : mu,
        });
      return (Ve.releasePrimitive(e), n);
    }
    bvhcast(t, e, n) {
      let { intersectsRanges: s, intersectsTriangles: r } = n,
        o = Ve.getPrimitive(),
        a = this.geometry.index,
        c = this.geometry.attributes.position,
        l = this.indirect
          ? (x) => {
              let g = this.resolveTriangleIndex(x);
              ce(o, g * 3, a, c);
            }
          : (x) => {
              ce(o, x * 3, a, c);
            },
        h = Ve.getPrimitive(),
        u = t.geometry.index,
        f = t.geometry.attributes.position,
        p = t.indirect
          ? (x) => {
              let g = t.resolveTriangleIndex(x);
              ce(h, g * 3, u, f);
            }
          : (x) => {
              ce(h, x * 3, u, f);
            };
      if (r) {
        if (!(t instanceof i))
          throw new Error(
            'MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.',
          );
        let x = (g, m, d, _, v, b, T, A) => {
          for (let E = d, P = d + _; E < P; E++) {
            (p(E),
              h.a.applyMatrix4(e),
              h.b.applyMatrix4(e),
              h.c.applyMatrix4(e),
              (h.needsUpdate = !0));
            for (let M = g, y = g + m; M < y; M++)
              if ((l(M), (o.needsUpdate = !0), r(o, h, M, E, v, b, T, A))) return !0;
          }
          return !1;
        };
        if (s) {
          let g = s;
          s = function (m, d, _, v, b, T, A, E) {
            return g(m, d, _, v, b, T, A, E) ? !0 : x(m, d, _, v, b, T, A, E);
          };
        } else s = x;
      }
      return super.bvhcast(t, e, { intersectsRanges: s });
    }
    intersectsBox(t, e) {
      return (
        va.set(t.min, t.max, e),
        (va.needsUpdate = !0),
        this.shapecast({
          intersectsBounds: (n) => va.intersectsBox(n),
          intersectsTriangle: (n) => va.intersectsTriangle(n),
        })
      );
    }
    intersectsSphere(t) {
      return this.shapecast({
        intersectsBounds: (e) => t.intersectsBox(e),
        intersectsTriangle: (e) => e.intersectsSphere(t),
      });
    }
    closestPointToGeometry(t, e, n = {}, s = {}, r = 0, o = 1 / 0) {
      return (this.indirect ? Pu : Au)(this, t, e, n, s, r, o);
    }
    closestPointToPoint(t, e = {}, n = 0, s = 1 / 0) {
      return au(this, t, e, n, s);
    }
  };
var fS = {
    pull: () => import("./garments/pull.js"),
    tee: () => import("./garments/tee.js"),
    hoodie: () => import("./garments/hoodie.js"),
    shirt: () => import("./garments/shirt.js"),
    jacket: () => import("./garments/jacket.js"),
  },
  zx = {
    "<i2": Int16Array,
    "|i1": Int8Array,
    "|u1": Uint8Array,
    "<u2": Uint16Array,
    "<u4": Uint32Array,
  },
  Vx = (i) => {
    if (Uint8Array.fromBase64) return Uint8Array.fromBase64(i);
    let t = atob(i),
      e = t.length,
      n = new Uint8Array(e);
    for (let s = 0; s < e; s++) n[s] = t.charCodeAt(s);
    return n;
  };
function dS({ meta: i, data: t }) {
  let e = Vx(t).buffer,
    n = {};
  for (let d in i.parts) {
    let [_, v, b] = i.parts[d];
    n[d] = new zx[b](e, _, v);
  }
  let s = n.pos,
    r = s.length / 4,
    o = new Float32Array(r * 3),
    a = new Uint8Array(r),
    c = i.half / 32767;
  for (let d = 0; d < r; d++)
    ((o[d * 3] = s[d * 4] * c),
      (o[d * 3 + 1] = s[d * 4 + 1] * c),
      (o[d * 3 + 2] = s[d * 4 + 2] * c),
      (a[d] = s[d * 4 + 3]));
  let l = new Float32Array(r * 2);
  for (let d = 0; d < r * 2; d++) l[d] = n.uv[d] / 250;
  let h = new Float32Array(r * 3);
  for (let d = 0; d < r; d++) for (let _ = 0; _ < 3; _++) h[d * 3 + _] = n.nor[d * 4 + _] / 127;
  let u = 1e9,
    f = -1e9;
  for (let d = 1; d < o.length; d += 3) ((u = Math.min(u, o[d])), (f = Math.max(f, o[d])));
  let p = n.ix,
    x = [0, 0, 1e9, 1e9];
  for (let d = 0; d < r; d++)
    (a[d] === 2 || a[d] === 3) && (x[a[d]] = Math.min(x[a[d]], o[d * 3 + 1]));
  let g = new p.constructor(p.length),
    m = 0;
  for (let d = 0; d < p.length; d += 3) {
    let _ = p[d],
      v = o[_ * 3 + 1],
      b = a[_];
    (b > 3 || v > f - 17 || v < u + 14 || (b > 1 && v < x[b] + 11)) &&
      ((g[m++] = _), (g[m++] = p[d + 1]), (g[m++] = p[d + 2]));
  }
  return { m: i, a: n, P: o, L: a, U: l, N: h, lo: u, hi: f, J: g.slice(0, m), buf: e };
}
var Li = (i) => i - Math.floor(i),
  Ma = (i, t, e) => Math.max(t, Math.min(e, i)),
  kx = (i, t) => Li(Math.sin(i * 127.1 + t * 311.7) * 43758.5453),
  hl = (i, t, e) => {
    let n = Math.floor(i),
      s = Math.floor(t),
      r = i - n,
      o = t - s,
      a = r * r * (3 - 2 * r),
      c = o * o * (3 - 2 * o),
      l = (h, u) => kx(((h % e) + e) % e, ((u % e) + e) % e);
    return (
      (l(n, s) * (1 - a) + l(n + 1, s) * a) * (1 - c) +
      (l(n, s + 1) * (1 - a) + l(n + 1, s + 1) * a) * c
    );
  },
  qu = {
    jersey: {
      cm: 1.76,
      k: 1.5,
      f(i, t) {
        let e = Li(i * 16),
          n = Li(t * 16),
          s = 0;
        for (let r of [-1, 1])
          for (let o of [-1, 0, 1]) {
            let a = n + o,
              c = 0.5 + r * (0.3 - 0.2 * a),
              l = Math.abs(e - c) / 0.22;
            l < 1 &&
              a > -0.25 &&
              a < 1.25 &&
              (s = Math.max(
                s,
                Math.sqrt(1 - l * l) *
                  (0.55 + 0.45 * Math.sin(Math.PI * Ma((a + 0.25) / 1.5, 0, 1))),
              ));
          }
        return s;
      },
    },
    fleece: {
      cm: 2.2,
      k: 1.3,
      f(i, t) {
        return qu.jersey.f(i, t) * 0.75 + hl(i * 64, t * 64, 64) * 0.35;
      },
    },
    poplin: {
      cm: 1,
      k: 0.8,
      f(i, t) {
        let e = i * 20,
          n = t * 20,
          s = (Math.floor(e) + Math.floor(n)) % 2,
          r = Math.sin(Math.PI * Li(e)),
          o = Math.sin(Math.PI * Li(n));
        return s ? Math.sqrt(r) * (0.6 + 0.4 * o) : Math.sqrt(o) * (0.6 + 0.4 * r);
      },
    },
    nylon: {
      cm: 1.2,
      k: 0.5,
      f(i, t) {
        let e = Li(i * 12 + t * 24);
        return Math.sqrt(Math.sin(Math.PI * e)) * 0.8 + 0.2 * Math.sin(Math.PI * Li(i * 24));
      },
    },
  },
  mS = { tee: "jersey", hoodie: "fleece", shirt: "poplin", jacket: "nylon", pull: "fleece" };
function xS(i) {
  let t = qu[i],
    e = new Float32Array(256 * 256),
    n = new Uint8Array(256 * 256 * 4);
  for (let r = 0; r < 256; r++)
    for (let o = 0; o < 256; o++) e[r * 256 + o] = t.f((o + 0.5) / 256, (r + 0.5) / 256);
  let s = (r, o) => e[((o + 256) % 256) * 256 + ((r + 256) % 256)];
  for (let r = 0; r < 256; r++)
    for (let o = 0; o < 256; o++) {
      let a = (r * 256 + o) * 4,
        c = (s(o + 1, r) - s(o - 1, r)) * t.k,
        l = (s(o, r + 1) - s(o, r - 1)) * t.k;
      ((n[a] = Ma(c, -1, 1) * 127 + 128),
        (n[a + 1] = Ma(l, -1, 1) * 127 + 128),
        (n[a + 2] = Ma(s(o, r), 0, 1) * 255),
        (n[a + 3] = (hl(o / 32, r / 32, 8) * 0.6 + hl(o / 8, r / 8, 32) * 0.4) * 255));
    }
  return { o: n, S: 256, cm: t.cm };
}
export {
  rn as a,
  Re as b,
  an as c,
  An as d,
  kl as e,
  Yl as f,
  Pr as g,
  $l as h,
  Lr as i,
  Xe as j,
  Ke as k,
  ti as l,
  ei as m,
  _i as n,
  bc as o,
  tf as p,
  Mc as q,
  Nt as r,
  N as s,
  Dt as t,
  Oe as u,
  ve as v,
  Mn as w,
  ji as x,
  yi as y,
  Xt as z,
  Sn as A,
  De as B,
  Kt as C,
  Ce as D,
  zn as E,
  mn as F,
  Bs as G,
  He as H,
  mi as I,
  ja as J,
  tc as K,
  ec as L,
  Gr as M,
  nc as N,
  Vs as O,
  ic as P,
  to as Q,
  rc as R,
  jh as S,
  Xu as T,
  fS as U,
  dS as V,
  mS as W,
  xS as X,
};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
