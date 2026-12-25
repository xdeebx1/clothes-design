import { a as R5, b as B5 } from "./c/print-layout.js";
import { a as Qe, b as ki, c as wu } from "./c/image-codec.js";
import { a as Kl, b as kt } from "./c/cjs-interop.js";
var J5 = Kl((gt) => {
  "use strict";
  function Ii(t, l) {
    var e = t.length;
    t.push(l);
    t: for (; 0 < e;) {
      var a = (e - 1) >>> 1,
        n = t[a];
      if (0 < zu(n, l)) ((t[a] = l), (t[e] = n), (e = a));
      else break t;
    }
  }
  function Jl(t) {
    return t.length === 0 ? null : t[0];
  }
  function Nu(t) {
    if (t.length === 0) return null;
    var l = t[0],
      e = t.pop();
    if (e !== l) {
      t[0] = e;
      t: for (var a = 0, n = t.length, u = n >>> 1; a < u;) {
        var i = 2 * (a + 1) - 1,
          c = t[i],
          f = i + 1,
          o = t[f];
        if (0 > zu(c, e))
          f < n && 0 > zu(o, c)
            ? ((t[a] = o), (t[f] = e), (a = f))
            : ((t[a] = c), (t[i] = e), (a = i));
        else if (f < n && 0 > zu(o, e)) ((t[a] = o), (t[f] = e), (a = f));
        else break t;
      }
    }
    return l;
  }
  function zu(t, l) {
    var e = t.sortIndex - l.sortIndex;
    return e !== 0 ? e : t.id - l.id;
  }
  gt.unstable_now = void 0;
  typeof performance == "object" && typeof performance.now == "function"
    ? ((Z5 = performance),
      (gt.unstable_now = function () {
        return Z5.now();
      }))
    : (($i = Date),
      (Y5 = $i.now()),
      (gt.unstable_now = function () {
        return $i.now() - Y5;
      }));
  var Z5,
    $i,
    Y5,
    m1 = [],
    D1 = [],
    qo = 1,
    zl = null,
    $t = 3,
    Pi = !1,
    rn = !1,
    dn = !1,
    t0 = !1,
    V5 = typeof setTimeout == "function" ? setTimeout : null,
    X5 = typeof clearTimeout == "function" ? clearTimeout : null,
    q5 = typeof setImmediate < "u" ? setImmediate : null;
  function xu(t) {
    for (var l = Jl(D1); l !== null;) {
      if (l.callback === null) Nu(D1);
      else if (l.startTime <= t) (Nu(D1), (l.sortIndex = l.expirationTime), Ii(m1, l));
      else break;
      l = Jl(D1);
    }
  }
  function l0(t) {
    if (((dn = !1), xu(t), !rn))
      if (Jl(m1) !== null) ((rn = !0), Je || ((Je = !0), Ke()));
      else {
        var l = Jl(D1);
        l !== null && e0(l0, l.startTime - t);
      }
  }
  var Je = !1,
    hn = -1,
    j5 = 5,
    Q5 = -1;
  function K5() {
    return t0 ? !0 : !(gt.unstable_now() - Q5 < j5);
  }
  function Fi() {
    if (((t0 = !1), Je)) {
      var t = gt.unstable_now();
      Q5 = t;
      var l = !0;
      try {
        t: {
          ((rn = !1), dn && ((dn = !1), X5(hn), (hn = -1)), (Pi = !0));
          var e = $t;
          try {
            l: {
              for (xu(t), zl = Jl(m1); zl !== null && !(zl.expirationTime > t && K5());) {
                var a = zl.callback;
                if (typeof a == "function") {
                  ((zl.callback = null), ($t = zl.priorityLevel));
                  var n = a(zl.expirationTime <= t);
                  if (((t = gt.unstable_now()), typeof n == "function")) {
                    ((zl.callback = n), xu(t), (l = !0));
                    break l;
                  }
                  (zl === Jl(m1) && Nu(m1), xu(t));
                } else Nu(m1);
                zl = Jl(m1);
              }
              if (zl !== null) l = !0;
              else {
                var u = Jl(D1);
                (u !== null && e0(l0, u.startTime - t), (l = !1));
              }
            }
            break t;
          } finally {
            ((zl = null), ($t = e), (Pi = !1));
          }
          l = void 0;
        }
      } finally {
        l ? Ke() : (Je = !1);
      }
    }
  }
  var Ke;
  typeof q5 == "function"
    ? (Ke = function () {
        q5(Fi);
      })
    : typeof MessageChannel < "u"
      ? ((Wi = new MessageChannel()),
        (G5 = Wi.port2),
        (Wi.port1.onmessage = Fi),
        (Ke = function () {
          G5.postMessage(null);
        }))
      : (Ke = function () {
          V5(Fi, 0);
        });
  var Wi, G5;
  function e0(t, l) {
    hn = V5(function () {
      t(gt.unstable_now());
    }, l);
  }
  gt.unstable_IdlePriority = 5;
  gt.unstable_ImmediatePriority = 1;
  gt.unstable_LowPriority = 4;
  gt.unstable_NormalPriority = 3;
  gt.unstable_Profiling = null;
  gt.unstable_UserBlockingPriority = 2;
  gt.unstable_cancelCallback = function (t) {
    t.callback = null;
  };
  gt.unstable_forceFrameRate = function (t) {
    0 > t || 125 < t
      ? console.error(
          "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
        )
      : (j5 = 0 < t ? Math.floor(1e3 / t) : 5);
  };
  gt.unstable_getCurrentPriorityLevel = function () {
    return $t;
  };
  gt.unstable_next = function (t) {
    switch ($t) {
      case 1:
      case 2:
      case 3:
        var l = 3;
        break;
      default:
        l = $t;
    }
    var e = $t;
    $t = l;
    try {
      return t();
    } finally {
      $t = e;
    }
  };
  gt.unstable_requestPaint = function () {
    t0 = !0;
  };
  gt.unstable_runWithPriority = function (t, l) {
    switch (t) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        t = 3;
    }
    var e = $t;
    $t = t;
    try {
      return l();
    } finally {
      $t = e;
    }
  };
  gt.unstable_scheduleCallback = function (t, l, e) {
    var a = gt.unstable_now();
    switch (
      (typeof e == "object" && e !== null
        ? ((e = e.delay), (e = typeof e == "number" && 0 < e ? a + e : a))
        : (e = a),
      t)
    ) {
      case 1:
        var n = -1;
        break;
      case 2:
        n = 250;
        break;
      case 5:
        n = 1073741823;
        break;
      case 4:
        n = 1e4;
        break;
      default:
        n = 5e3;
    }
    return (
      (n = e + n),
      (t = {
        id: qo++,
        callback: l,
        priorityLevel: t,
        startTime: e,
        expirationTime: n,
        sortIndex: -1,
      }),
      e > a
        ? ((t.sortIndex = e),
          Ii(D1, t),
          Jl(m1) === null && t === Jl(D1) && (dn ? (X5(hn), (hn = -1)) : (dn = !0), e0(l0, e - a)))
        : ((t.sortIndex = n), Ii(m1, t), rn || Pi || ((rn = !0), Je || ((Je = !0), Ke()))),
      t
    );
  };
  gt.unstable_shouldYield = K5;
  gt.unstable_wrapCallback = function (t) {
    var l = $t;
    return function () {
      var e = $t;
      $t = l;
      try {
        return t.apply(this, arguments);
      } finally {
        $t = e;
      }
    };
  };
});
var $5 = Kl((mm, k5) => {
  "use strict";
  k5.exports = J5();
});
var f3 = Kl((V) => {
  "use strict";
  var u0 = Symbol.for("react.transitional.element"),
    Go = Symbol.for("react.portal"),
    Vo = Symbol.for("react.fragment"),
    Xo = Symbol.for("react.strict_mode"),
    jo = Symbol.for("react.profiler"),
    Qo = Symbol.for("react.consumer"),
    Ko = Symbol.for("react.context"),
    Jo = Symbol.for("react.forward_ref"),
    ko = Symbol.for("react.suspense"),
    $o = Symbol.for("react.memo"),
    t3 = Symbol.for("react.lazy"),
    Fo = Symbol.for("react.activity"),
    Wo = Symbol.for("react.view_transition"),
    F5 = Symbol.iterator;
  function Io(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (F5 && t[F5]) || t["@@iterator"]), typeof t == "function" ? t : null);
  }
  var l3 = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    e3 = Object.assign,
    a3 = {};
  function $e(t, l, e) {
    ((this.props = t), (this.context = l), (this.refs = a3), (this.updater = e || l3));
  }
  $e.prototype.isReactComponent = {};
  $e.prototype.setState = function (t, l) {
    if (typeof t != "object" && typeof t != "function" && t != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables.",
      );
    this.updater.enqueueSetState(this, t, l, "setState");
  };
  $e.prototype.forceUpdate = function (t) {
    this.updater.enqueueForceUpdate(this, t, "forceUpdate");
  };
  function n3() {}
  n3.prototype = $e.prototype;
  function i0(t, l, e) {
    ((this.props = t), (this.context = l), (this.refs = a3), (this.updater = e || l3));
  }
  var c0 = (i0.prototype = new n3());
  c0.constructor = i0;
  e3(c0, $e.prototype);
  c0.isPureReactComponent = !0;
  var W5 = Array.isArray;
  function n0() {}
  var rt = { H: null, A: null, T: null, S: null },
    u3 = Object.prototype.hasOwnProperty;
  function f0(t, l, e) {
    var a = e.ref;
    return { $$typeof: u0, type: t, key: l, ref: a !== void 0 ? a : null, props: e };
  }
  function Po(t, l) {
    return f0(t.type, l, t.props);
  }
  function o0(t) {
    return typeof t == "object" && t !== null && t.$$typeof === u0;
  }
  function ts(t) {
    var l = { "=": "=0", ":": "=2" };
    return (
      "$" +
      t.replace(/[=:]/g, function (e) {
        return l[e];
      })
    );
  }
  var I5 = /\/+/g;
  function a0(t, l) {
    return typeof t == "object" && t !== null && t.key != null ? ts("" + t.key) : l.toString(36);
  }
  function ls(t) {
    switch (t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw t.reason;
      default:
        switch (
          (typeof t.status == "string"
            ? t.then(n0, n0)
            : ((t.status = "pending"),
              t.then(
                function (l) {
                  t.status === "pending" && ((t.status = "fulfilled"), (t.value = l));
                },
                function (l) {
                  t.status === "pending" && ((t.status = "rejected"), (t.reason = l));
                },
              )),
          t.status)
        ) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw t.reason;
        }
    }
    throw t;
  }
  function ke(t, l, e, a, n) {
    var u = typeof t;
    (u === "undefined" || u === "boolean") && (t = null);
    var i = !1;
    if (t === null) i = !0;
    else
      switch (u) {
        case "bigint":
        case "string":
        case "number":
          i = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case u0:
            case Go:
              i = !0;
              break;
            case t3:
              return ((i = t._init), ke(i(t._payload), l, e, a, n));
          }
      }
    if (i)
      return (
        (n = n(t)),
        (i = a === "" ? "." + a0(t, 0) : a),
        W5(n)
          ? ((e = ""),
            i != null && (e = i.replace(I5, "$&/") + "/"),
            ke(n, l, e, "", function (o) {
              return o;
            }))
          : n != null &&
            (o0(n) &&
              (n = Po(
                n,
                e +
                  (n.key == null || (t && t.key === n.key)
                    ? ""
                    : ("" + n.key).replace(I5, "$&/") + "/") +
                  i,
              )),
            l.push(n)),
        1
      );
    i = 0;
    var c = a === "" ? "." : a + ":";
    if (W5(t))
      for (var f = 0; f < t.length; f++) ((a = t[f]), (u = c + a0(a, f)), (i += ke(a, l, e, u, n)));
    else if (((f = Io(t)), typeof f == "function"))
      for (t = f.call(t), f = 0; !(a = t.next()).done;)
        ((a = a.value), (u = c + a0(a, f++)), (i += ke(a, l, e, u, n)));
    else if (u === "object") {
      if (typeof t.then == "function") return ke(ls(t), l, e, a, n);
      throw (
        (l = String(t)),
        Error(
          "Objects are not valid as a React child (found: " +
            (l === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : l) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    }
    return i;
  }
  function Ou(t, l, e) {
    if (t == null) return t;
    var a = [],
      n = 0;
    return (
      ke(t, a, "", "", function (u) {
        return l.call(e, u, n++);
      }),
      a
    );
  }
  function es(t) {
    if (t._status === -1) {
      var l = t._result,
        e = l();
      (e.then(
        function (a) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 1),
            (t._result = a),
            e.status === void 0 && ((e.status = "fulfilled"), (e.value = a)));
        },
        function (a) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 2),
            (t._result = a),
            e.status === void 0 && ((e.status = "rejected"), (e.reason = a)));
        },
      ),
        t._status === -1 && ((t._status = 0), (t._result = e)));
    }
    if (t._status === 1) return t._result.default;
    throw t._result;
  }
  var P5 =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var l = new window.ErrorEvent("error", {
              bubbles: !0,
              cancelable: !0,
              message:
                typeof t == "object" && t !== null && typeof t.message == "string"
                  ? String(t.message)
                  : String(t),
              error: t,
            });
            if (!window.dispatchEvent(l)) return;
          } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return;
          }
          console.error(t);
        };
  function i3(t) {
    var l = rt.T,
      e = {};
    ((e.types = l !== null ? l.types : null), (rt.T = e));
    try {
      var a = t(),
        n = rt.S;
      (n !== null && n(e, a),
        typeof a == "object" && a !== null && typeof a.then == "function" && a.then(n0, P5));
    } catch (u) {
      P5(u);
    } finally {
      (l !== null && e.types !== null && (l.types = e.types), (rt.T = l));
    }
  }
  function c3(t) {
    var l = rt.T;
    if (l !== null) {
      var e = l.types;
      e === null ? (l.types = [t]) : e.indexOf(t) === -1 && e.push(t);
    } else i3(c3.bind(null, t));
  }
  var as = {
    map: Ou,
    forEach: function (t, l, e) {
      Ou(
        t,
        function () {
          l.apply(this, arguments);
        },
        e,
      );
    },
    count: function (t) {
      var l = 0;
      return (
        Ou(t, function () {
          l++;
        }),
        l
      );
    },
    toArray: function (t) {
      return (
        Ou(t, function (l) {
          return l;
        }) || []
      );
    },
    only: function (t) {
      if (!o0(t))
        throw Error("React.Children.only expected to receive a single React element child.");
      return t;
    },
  };
  V.Activity = Fo;
  V.Children = as;
  V.Component = $e;
  V.Fragment = Vo;
  V.Profiler = jo;
  V.PureComponent = i0;
  V.StrictMode = Xo;
  V.Suspense = ko;
  V.ViewTransition = Wo;
  V.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = rt;
  V.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (t) {
      return rt.H.useMemoCache(t);
    },
  };
  V.addTransitionType = c3;
  V.cache = function (t) {
    return function () {
      return t.apply(null, arguments);
    };
  };
  V.cacheSignal = function () {
    return null;
  };
  V.cloneElement = function (t, l, e) {
    if (t == null) throw Error("The argument must be a React element, but you passed " + t + ".");
    var a = e3({}, t.props),
      n = t.key;
    if (l != null)
      for (u in (l.key !== void 0 && (n = "" + l.key), l))
        !u3.call(l, u) ||
          u === "key" ||
          u === "__self" ||
          u === "__source" ||
          (u === "ref" && l.ref === void 0) ||
          (a[u] = l[u]);
    var u = arguments.length - 2;
    if (u === 1) a.children = e;
    else if (1 < u) {
      for (var i = Array(u), c = 0; c < u; c++) i[c] = arguments[c + 2];
      a.children = i;
    }
    return f0(t.type, n, a);
  };
  V.createContext = function (t) {
    return (
      (t = {
        $$typeof: Ko,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
      }),
      (t.Provider = t),
      (t.Consumer = { $$typeof: Qo, _context: t }),
      t
    );
  };
  V.createElement = function (t, l, e) {
    var a,
      n = {},
      u = null;
    if (l != null)
      for (a in (l.key !== void 0 && (u = "" + l.key), l))
        u3.call(l, a) && a !== "key" && a !== "__self" && a !== "__source" && (n[a] = l[a]);
    var i = arguments.length - 2;
    if (i === 1) n.children = e;
    else if (1 < i) {
      for (var c = Array(i), f = 0; f < i; f++) c[f] = arguments[f + 2];
      n.children = c;
    }
    if (t && t.defaultProps) for (a in ((i = t.defaultProps), i)) n[a] === void 0 && (n[a] = i[a]);
    return f0(t, u, n);
  };
  V.createRef = function () {
    return { current: null };
  };
  V.forwardRef = function (t) {
    return { $$typeof: Jo, render: t };
  };
  V.isValidElement = o0;
  V.lazy = function (t) {
    return { $$typeof: t3, _payload: { _status: -1, _result: t }, _init: es };
  };
  V.memo = function (t, l) {
    return { $$typeof: $o, type: t, compare: l === void 0 ? null : l };
  };
  V.startTransition = i3;
  V.unstable_useCacheRefresh = function () {
    return rt.H.useCacheRefresh();
  };
  V.use = function (t) {
    return rt.H.use(t);
  };
  V.useActionState = function (t, l, e) {
    return rt.H.useActionState(t, l, e);
  };
  V.useCallback = function (t, l) {
    return rt.H.useCallback(t, l);
  };
  V.useContext = function (t) {
    return rt.H.useContext(t);
  };
  V.useDebugValue = function () {};
  V.useDeferredValue = function (t, l) {
    return rt.H.useDeferredValue(t, l);
  };
  V.useEffect = function (t, l) {
    return rt.H.useEffect(t, l);
  };
  V.useEffectEvent = function (t) {
    return rt.H.useEffectEvent(t);
  };
  V.useId = function () {
    return rt.H.useId();
  };
  V.useImperativeHandle = function (t, l, e) {
    return rt.H.useImperativeHandle(t, l, e);
  };
  V.useInsertionEffect = function (t, l) {
    return rt.H.useInsertionEffect(t, l);
  };
  V.useLayoutEffect = function (t, l) {
    return rt.H.useLayoutEffect(t, l);
  };
  V.useMemo = function (t, l) {
    return rt.H.useMemo(t, l);
  };
  V.useOptimistic = function (t, l) {
    return rt.H.useOptimistic(t, l);
  };
  V.useReducer = function (t, l, e) {
    return rt.H.useReducer(t, l, e);
  };
  V.useRef = function (t) {
    return rt.H.useRef(t);
  };
  V.useState = function (t) {
    return rt.H.useState(t);
  };
  V.useSyncExternalStore = function (t, l, e) {
    return rt.H.useSyncExternalStore(t, l, e);
  };
  V.useTransition = function () {
    return rt.H.useTransition();
  };
  V.version = "19.3.1";
});
var Fe = Kl((ym, o3) => {
  "use strict";
  o3.exports = f3();
});
var d3 = Kl((Ft) => {
  "use strict";
  var ns = Fe();
  function r3(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++) l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      l +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function H1() {}
  var Pt = {
      d: {
        f: H1,
        r: function () {
          throw Error(r3(522));
        },
        D: H1,
        C: H1,
        L: H1,
        m: H1,
        X: H1,
        S: H1,
        M: H1,
      },
      p: 0,
      findDOMNode: null,
    },
    us = Symbol.for("react.portal"),
    is = Symbol.for("react.recoverable"),
    s3 = Symbol.for("react.optimistic_key");
  function cs(t, l, e) {
    var a = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: us,
      key: a == null ? null : a === s3 ? s3 : "" + a,
      children: t,
      containerInfo: l,
      implementation: e,
    };
  }
  var mn = ns.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function Au(t, l) {
    if (t === "font") return "";
    if (typeof l == "string") return l === "use-credentials" ? l : "";
  }
  Ft.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Pt;
  Ft.browser = function (t) {
    return { $$typeof: is, _reason: t };
  };
  Ft.createPortal = function (t, l) {
    var e = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!l || (l.nodeType !== 1 && l.nodeType !== 9 && l.nodeType !== 11)) throw Error(r3(299));
    return cs(t, l, null, e);
  };
  Ft.flushSync = function (t) {
    var l = mn.T,
      e = Pt.p;
    try {
      if (((mn.T = null), (Pt.p = 2), t)) return t();
    } finally {
      ((mn.T = l), (Pt.p = e), Pt.d.f());
    }
  };
  Ft.preconnect = function (t, l) {
    typeof t == "string" &&
      (l
        ? ((l = l.crossOrigin),
          (l = typeof l == "string" ? (l === "use-credentials" ? l : "") : void 0))
        : (l = null),
      Pt.d.C(t, l));
  };
  Ft.prefetchDNS = function (t) {
    typeof t == "string" && Pt.d.D(t);
  };
  Ft.preinit = function (t, l) {
    if (typeof t == "string" && l && typeof l.as == "string") {
      var e = l.as,
        a = Au(e, l.crossOrigin),
        n = typeof l.integrity == "string" ? l.integrity : void 0,
        u = typeof l.fetchPriority == "string" ? l.fetchPriority : void 0;
      e === "style"
        ? Pt.d.S(t, typeof l.precedence == "string" ? l.precedence : void 0, {
            crossOrigin: a,
            integrity: n,
            fetchPriority: u,
          })
        : e === "script" &&
          Pt.d.X(t, {
            crossOrigin: a,
            integrity: n,
            fetchPriority: u,
            nonce: typeof l.nonce == "string" ? l.nonce : void 0,
          });
    }
  };
  Ft.preinitModule = function (t, l) {
    if (typeof t == "string")
      if (typeof l == "object" && l !== null) {
        if (l.as == null || l.as === "script") {
          var e = Au(l.as, l.crossOrigin);
          Pt.d.M(t, {
            crossOrigin: e,
            integrity: typeof l.integrity == "string" ? l.integrity : void 0,
            nonce: typeof l.nonce == "string" ? l.nonce : void 0,
            fetchPriority: typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
          });
        }
      } else l == null && Pt.d.M(t);
  };
  Ft.preload = function (t, l) {
    if (typeof t == "string" && typeof l == "object" && l !== null && typeof l.as == "string") {
      var e = l.as,
        a = Au(e, l.crossOrigin);
      Pt.d.L(t, e, {
        crossOrigin: a,
        integrity: typeof l.integrity == "string" ? l.integrity : void 0,
        nonce: typeof l.nonce == "string" ? l.nonce : void 0,
        type: typeof l.type == "string" ? l.type : void 0,
        fetchPriority: typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
        referrerPolicy: typeof l.referrerPolicy == "string" ? l.referrerPolicy : void 0,
        imageSrcSet: typeof l.imageSrcSet == "string" ? l.imageSrcSet : void 0,
        imageSizes: typeof l.imageSizes == "string" ? l.imageSizes : void 0,
        media: typeof l.media == "string" ? l.media : void 0,
      });
    }
  };
  Ft.preloadModule = function (t, l) {
    if (typeof t == "string")
      if (l) {
        var e = Au(l.as, l.crossOrigin);
        Pt.d.m(t, {
          as: typeof l.as == "string" && l.as !== "script" ? l.as : void 0,
          crossOrigin: e,
          integrity: typeof l.integrity == "string" ? l.integrity : void 0,
          nonce: typeof l.nonce == "string" ? l.nonce : void 0,
          fetchPriority: typeof l.fetchPriority == "string" ? l.fetchPriority : void 0,
        });
      } else Pt.d.m(t);
  };
  Ft.requestFormReset = function (t) {
    Pt.d.r(t);
  };
  Ft.unstable_batchedUpdates = function (t, l) {
    return t(l);
  };
  Ft.useFormState = function (t, l, e) {
    return mn.H.useFormState(t, l, e);
  };
  Ft.useFormStatus = function () {
    return mn.H.useHostTransitionStatus();
  };
  Ft.version = "19.3.1";
});
var v3 = Kl((Lm, m3) => {
  "use strict";
  function h3() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h3);
      } catch (t) {
        console.error(t);
      }
  }
  (h3(), (m3.exports = d3()));
});
var l8 = Kl((di) => {
  "use strict";
  var Ot = $5(),
    t7 = Fe(),
    fs = v3();
  function z(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++) l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      l +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function l7(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function lu(t) {
    for (var l = t, e = l; e && !e.alternate;)
      ((l = e), (l.flags & 4098) !== 0 && (t = l.return), (e = l.return));
    for (; l.return;) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function e7(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if ((l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)), l !== null))
        return l.dehydrated;
    }
    return null;
  }
  function a7(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if ((l === null && ((t = t.alternate), t !== null && (l = t.memoizedState)), l !== null))
        return l.dehydrated;
    }
    return null;
  }
  function y3(t) {
    if (lu(t) !== t) throw Error(z(188));
  }
  function os(t) {
    var l = t.alternate;
    if (!l) {
      if (((l = lu(t)), l === null)) throw Error(z(188));
      return l !== t ? null : t;
    }
    for (var e = t, a = l; ;) {
      var n = e.return;
      if (n === null) break;
      var u = n.alternate;
      if (u === null) {
        if (((a = n.return), a !== null)) {
          e = a;
          continue;
        }
        break;
      }
      if (n.child === u.child) {
        for (u = n.child; u;) {
          if (u === e) return (y3(n), t);
          if (u === a) return (y3(n), l);
          u = u.sibling;
        }
        throw Error(z(188));
      }
      if (e.return !== a.return) ((e = n), (a = u));
      else {
        for (var i = !1, c = n.child; c;) {
          if (c === e) {
            ((i = !0), (e = n), (a = u));
            break;
          }
          if (c === a) {
            ((i = !0), (a = n), (e = u));
            break;
          }
          c = c.sibling;
        }
        if (!i) {
          for (c = u.child; c;) {
            if (c === e) {
              ((i = !0), (e = u), (a = n));
              break;
            }
            if (c === a) {
              ((i = !0), (a = u), (e = n));
              break;
            }
            c = c.sibling;
          }
          if (!i) throw Error(z(189));
        }
      }
      if (e.alternate !== a) throw Error(z(190));
    }
    if (e.tag !== 3) throw Error(z(188));
    return e.stateNode.current === e ? t : l;
  }
  function n7(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null;) {
      if (((l = n7(t)), l !== null)) return l;
      t = t.sibling;
    }
    return null;
  }
  function rl(t, l, e, a, n, u) {
    for (; t !== null;) {
      if (
        ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, a, n, u)) ||
        ((t.tag !== 22 || t.memoizedState === null) &&
          (l || (t.tag !== 5 && t.tag !== 27)) &&
          rl(t.child, l, e, a, n, u))
      )
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function He(t) {
    for (t = t.return; t !== null;) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function g3(t) {
    var l = !1;
    for (
      t = t.return;
      t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27));
    )
      t = t.return;
    return l;
  }
  function u7(t) {
    var l = [null, null],
      e = He(t);
    return (e === null || i7(l, t, e.child, { foundSelf: !1 }), l);
  }
  function i7(t, l, e, a) {
    for (; e !== null;) {
      if (e === l) a.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (a.foundSelf) return ((t[1] = e), !0);
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && i7(t, l, e.child, a)) return !0;
      e = e.sibling;
    }
    return !1;
  }
  function Nt(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(z(559));
    }
  }
  var aa = null,
    G0 = null;
  function ss(t, l, e) {
    return t === e ? !0 : t === l ? ((aa = t), !0) : !1;
  }
  function rs(t, l, e) {
    return t === e ? ((G0 = t), !1) : t === l ? (G0 !== null && (aa = t), !0) : !1;
  }
  function L3(t) {
    if (t === null) return null;
    do t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function V0(t, l, e) {
    for (var a = 0, n = t; n; n = e(n)) a++;
    n = 0;
    for (var u = l; u; u = e(u)) n++;
    for (; 0 < a - n;) ((t = e(t)), a--);
    for (; 0 < n - a;) ((l = e(l)), n--);
    for (; a--;) {
      if (t === l || (l !== null && t === l.alternate)) return t;
      ((t = e(t)), (l = e(l)));
    }
    return null;
  }
  var ot = Object.assign,
    ds = Symbol.for("react.element"),
    _u = Symbol.for("react.transitional.element"),
    bn = Symbol.for("react.portal"),
    na = Symbol.for("react.fragment"),
    c7 = Symbol.for("react.strict_mode"),
    X0 = Symbol.for("react.profiler"),
    f7 = Symbol.for("react.consumer"),
    Pl = Symbol.for("react.context"),
    Ic = Symbol.for("react.forward_ref"),
    j0 = Symbol.for("react.suspense"),
    Q0 = Symbol.for("react.suspense_list"),
    Pc = Symbol.for("react.memo"),
    Z1 = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  var K0 = Symbol.for("react.activity"),
    hs = Symbol.for("react.legacy_hidden");
  Symbol.for("react.tracing_marker");
  var ms = Symbol.for("react.memo_cache_sentinel"),
    J0 = Symbol.for("react.view_transition"),
    vs = Symbol.for("react.recoverable"),
    C3 = Symbol.iterator;
  function vn(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (C3 && t[C3]) || t["@@iterator"]), typeof t == "function" ? t : null);
  }
  var ys = Symbol.for("react.client.reference");
  function k0(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.$$typeof === ys ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case na:
        return "Fragment";
      case X0:
        return "Profiler";
      case c7:
        return "StrictMode";
      case j0:
        return "Suspense";
      case Q0:
        return "SuspenseList";
      case K0:
        return "Activity";
      case J0:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case bn:
          return "Portal";
        case Pl:
          return t.displayName || "Context";
        case f7:
          return (t._context.displayName || "Context") + ".Consumer";
        case Ic:
          var l = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = l.displayName || l.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case Pc:
          return ((l = t.displayName || null), l !== null ? l : k0(t.type) || "Memo");
        case Z1:
          ((l = t._payload), (t = t._init));
          try {
            return k0(t(l));
          } catch {}
      }
    return null;
  }
  var Sn = Array.isArray,
    Y = t7.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    et = fs.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    be = { pending: !1, data: null, method: null, action: null },
    $0 = [],
    ua = -1;
  function i1(t) {
    return { current: t };
  }
  function Xt(t) {
    0 > ua || ((t.current = $0[ua]), ($0[ua] = null), ua--);
  }
  function mt(t, l) {
    (ua++, ($0[ua] = t.current), (t.current = l));
  }
  var a1 = i1(null),
    Yn = i1(null),
    J1 = i1(null),
    L2 = i1(null);
  function C2(t, l) {
    switch ((mt(J1, l), mt(Yn, t), mt(a1, null), l.nodeType)) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? D4(t) : 0;
        break;
      default:
        if (((t = l.tagName), (l = l.namespaceURI))) ((l = D4(l)), (t = O9(l, t)));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    (Xt(a1), mt(a1, t));
  }
  function Ma() {
    (Xt(a1), Xt(Yn), Xt(J1));
  }
  function F0(t) {
    var l = t.memoizedState;
    (l !== null && ((Ua._currentValue = l.memoizedState), mt(L2, t)), (l = a1.current));
    var e = O9(l, t.type);
    l !== e && (mt(Yn, t), mt(a1, e));
  }
  function p2(t) {
    (Yn.current === t && (Xt(a1), Xt(Yn)), L2.current === t && (Xt(L2), (Ua._currentValue = be)));
  }
  var s0, p3;
  function R1(t) {
    if (s0 === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        ((s0 = (l && l[1]) || ""),
          (p3 =
            -1 <
            e.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < e.stack.indexOf("@")
                ? "@unknown:0:0"
                : ""));
      }
    return (
      `
` +
      s0 +
      t +
      p3
    );
  }
  var r0 = !1;
  function d0(t, l) {
    if (!t || r0) return "";
    r0 = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (l) {
              var y = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(y.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(y, []);
                } catch (C) {
                  var s = C;
                }
                Reflect.construct(t, [], y);
              } else {
                try {
                  y.call();
                } catch (C) {
                  s = C;
                }
                y = !1;
                try {
                  var r = Object.getOwnPropertyDescriptor(t.prototype, "props");
                  (Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function () {
                      throw Error();
                    },
                  }),
                    (y = !0),
                    new t());
                } finally {
                  y &&
                    (r !== void 0
                      ? Object.defineProperty(t.prototype, "props", r)
                      : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (C) {
                s = C;
              }
              (y = t()) && typeof y.catch == "function" && y.catch(function () {});
            }
          } catch (C) {
            if (C && s && typeof C.stack == "string") return [C.stack, s.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var n = Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot, "name");
      n &&
        n.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var u = a.DetermineComponentFrameRoot(),
        i = u[0],
        c = u[1];
      if (i && c) {
        var f = i.split(`
`),
          o = c.split(`
`);
        for (n = a = 0; a < f.length && !f[a].includes("DetermineComponentFrameRoot");) a++;
        for (; n < o.length && !o[n].includes("DetermineComponentFrameRoot");) n++;
        if (a === f.length || n === o.length)
          for (a = f.length - 1, n = o.length - 1; 1 <= a && 0 <= n && f[a] !== o[n];) n--;
        for (; 1 <= a && 0 <= n; a--, n--)
          if (f[a] !== o[n]) {
            if (a !== 1 || n !== 1)
              do
                if ((a--, n--, 0 > n || f[a] !== o[n])) {
                  var m =
                    `
` + f[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      m.includes("<anonymous>") &&
                      (m = m.replace("<anonymous>", t.displayName)),
                    m
                  );
                }
              while (1 <= a && 0 <= n);
            break;
          }
      }
    } finally {
      ((r0 = !1), (Error.prepareStackTrace = e));
    }
    return (e = t ? t.displayName || t.name : "") ? R1(e) : "";
  }
  function gs(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return R1(t.type);
      case 16:
        return R1("Lazy");
      case 13:
        return t.child !== l && l !== null ? R1("Suspense Fallback") : R1("Suspense");
      case 19:
        return R1("SuspenseList");
      case 0:
      case 15:
        return d0(t.type, !1);
      case 11:
        return d0(t.type.render, !1);
      case 1:
        return d0(t.type, !0);
      case 31:
        return R1("Activity");
      case 30:
        return R1("ViewTransition");
      default:
        return "";
    }
  }
  function b3(t) {
    try {
      var l = "",
        e = null;
      do ((l += gs(t, e)), (e = t), (t = t.return));
      while (t);
      return l;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var W0 = Object.prototype.hasOwnProperty,
    tf = Ot.unstable_scheduleCallback,
    h0 = Ot.unstable_cancelCallback,
    Ls = Ot.unstable_shouldYield,
    Cs = Ot.unstable_requestPaint,
    Ll = Ot.unstable_now,
    ps = Ot.unstable_getCurrentPriorityLevel,
    o7 = Ot.unstable_ImmediatePriority,
    s7 = Ot.unstable_UserBlockingPriority,
    b2 = Ot.unstable_NormalPriority,
    bs = Ot.unstable_LowPriority,
    r7 = Ot.unstable_IdlePriority,
    Ss = Ot.log,
    Ts = Ot.unstable_setDisableYieldValue,
    eu = null,
    Cl = null;
  function G1(t) {
    if ((typeof Ss == "function" && Ts(t), Cl && typeof Cl.setStrictMode == "function"))
      try {
        Cl.setStrictMode(eu, t);
      } catch {}
  }
  var pl = Math.clz32 ? Math.clz32 : ws,
    Es = Math.log,
    Ms = Math.LN2;
  function ws(t) {
    return ((t >>>= 0), t === 0 ? 32 : (31 - ((Es(t) / Ms) | 0)) | 0);
  }
  var Du = 256,
    Hu = 262144,
    Uu = 4194304;
  function ye(t) {
    var l = t & 42;
    if (l !== 0) return l;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function J2(t, l, e) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var n = 0,
      u = t.suspendedLanes,
      i = t.pingedLanes;
    t = t.warmLanes;
    var c = a & 134217727;
    return (
      c !== 0
        ? ((a = c & ~u),
          a !== 0
            ? (n = ye(a))
            : ((i &= c), i !== 0 ? (n = ye(i)) : e || ((e = c & ~t), e !== 0 && (n = ye(e)))))
        : ((c = a & ~u),
          c !== 0
            ? (n = ye(c))
            : i !== 0
              ? (n = ye(i))
              : e || ((e = a & ~t), e !== 0 && (n = ye(e)))),
      n === 0
        ? 0
        : l !== 0 &&
            l !== n &&
            (l & u) === 0 &&
            ((u = n & -n), (e = l & -l), u >= e || (u === 32 && (e & 4194048) !== 0))
          ? l
          : n
    );
  }
  function au(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function d7(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e;) {
        var a = 31 - pl(e),
          n = 1 << a;
        ((l |= t[a]), (e &= ~n));
      }
    return l;
  }
  function zs(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return l + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function h7() {
    var t = Uu;
    return ((Uu <<= 1), (Uu & 62914560) === 0 && (Uu = 4194304), t);
  }
  function m0(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function nu(t, l) {
    ((t.pendingLanes |= l),
      l !== 268435456 && ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0)));
  }
  function xs(t, l, e, a, n, u) {
    var i = t.pendingLanes;
    ((t.pendingLanes = e),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= e),
      (t.entangledLanes &= e),
      (t.errorRecoveryDisabledLanes &= e),
      (t.shellSuspendCounter = 0));
    var c = t.entanglements,
      f = t.expirationTimes,
      o = t.hiddenUpdates;
    for (e = i & ~e; 0 < e;) {
      var m = 31 - pl(e),
        y = 1 << m;
      ((c[m] = 0), (f[m] = -1));
      var s = o[m];
      if (s !== null)
        for (o[m] = null, m = 0; m < s.length; m++) {
          var r = s[m];
          r !== null && (r.lane &= -536870913);
        }
      e &= ~y;
    }
    (a !== 0 && m7(t, a, 0),
      u !== 0 && n === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(i & ~l)));
  }
  function m7(t, l, e) {
    ((t.pendingLanes |= l), (t.suspendedLanes &= ~l));
    var a = 31 - pl(l);
    ((t.entangledLanes |= l),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (e & 261930)));
  }
  function v7(t, l) {
    var e = (t.entangledLanes |= l);
    for (t = t.entanglements; e;) {
      var a = 31 - pl(e),
        n = 1 << a;
      ((n & l) | (t[a] & l) && (t[a] |= l), (e &= ~n));
    }
  }
  function y7(t, l) {
    var e = l & -l;
    return ((e = (e & 42) !== 0 ? 1 : lf(e)), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e);
  }
  function lf(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function ef(t) {
    return ((t &= -t), 2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2);
  }
  function g7() {
    var t = et.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : I9(t.type));
  }
  function S3(t, l) {
    var e = et.p;
    try {
      return ((et.p = t), l());
    } finally {
      et.p = e;
    }
  }
  var z1 = Math.random().toString(36).slice(2),
    Gt = "__reactFiber$" + z1,
    dl = "__reactProps$" + z1,
    Za = "__reactContainer$" + z1,
    T3 = "__reactEvents$" + z1,
    Ns = "__reactListeners$" + z1,
    Os = "__reactHandles$" + z1,
    E3 = "__reactResources$" + z1,
    uu = "__reactMarker$" + z1,
    S2 = "__reactLoad$" + z1;
  function k2(t) {
    (delete t[Gt], delete t[dl], delete t[Ns], delete t[Os]);
  }
  function Ce(t) {
    var l;
    if ((l = t[Gt])) return l;
    for (var e = t.parentNode; e;) {
      if ((l = e[Za] || e[Gt])) {
        if (((e = l.alternate), l.child !== null || (e !== null && e.child !== null)))
          for (t = G4(t); t !== null;) {
            if ((e = t[Gt])) return e;
            t = G4(t);
          }
        return l;
      }
      ((t = e), (e = t.parentNode));
    }
    return null;
  }
  function Ya(t) {
    if ((t = t[Gt] || t[Za])) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3) return t;
    }
    return null;
  }
  function Tn(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(z(33));
  }
  function va(t) {
    var l = t[E3];
    return (l || (l = t[E3] = { hoistableStyles: new Map(), hoistableScripts: new Map() }), l);
  }
  function Rt(t) {
    t[uu] = !0;
  }
  function L7(t) {
    t[S2] = void 0;
  }
  var C7 = new Set(),
    p7 = {};
  function Ue(t, l) {
    (wa(t, l), wa(t + "Capture", l));
  }
  function wa(t, l) {
    for (p7[t] = l, t = 0; t < l.length; t++) C7.add(l[t]);
  }
  var As = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
    ),
    M3 = {},
    w3 = {};
  function _s(t) {
    return W0.call(w3, t)
      ? !0
      : W0.call(M3, t)
        ? !1
        : As.test(t)
          ? (w3[t] = !0)
          : ((M3[t] = !0), !1);
  }
  var I = !1;
  function z3() {
    var t = I;
    return ((I = !1), t);
  }
  function Pu(t, l, e) {
    if (_s(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var a = l.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function Ru(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function v1(t, l, e, a) {
    if (a === null) t.removeAttribute(e);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttributeNS(l, e, a);
    }
  }
  function ml(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function b7(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Ds(t, l, e) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, l);
    if (
      !t.hasOwnProperty(l) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var n = a.get,
        u = a.set;
      return (
        Object.defineProperty(t, l, {
          configurable: !0,
          get: function () {
            return n.call(this);
          },
          set: function (i) {
            ((e = "" + i), u.call(this, i));
          },
        }),
        Object.defineProperty(t, l, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return e;
          },
          setValue: function (i) {
            e = "" + i;
          },
          stopTracking: function () {
            ((t._valueTracker = null), delete t[l]);
          },
        }
      );
    }
  }
  function I0(t) {
    if (!t._valueTracker) {
      var l = b7(t) ? "checked" : "value";
      t._valueTracker = Ds(t, l, "" + t[l]);
    }
  }
  function S7(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(),
      a = "";
    return (
      t && (a = b7(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== e ? (l.setValue(t), !0) : !1
    );
  }
  var Hs = /[\n"\\]/g;
  function _l(t) {
    return t.replace(Hs, function (l) {
      return "\\" + l.charCodeAt(0).toString(16) + " ";
    });
  }
  function P0(t, l, e, a, n, u, i, c) {
    ((t.name = ""),
      i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean"
        ? (t.type = i)
        : t.removeAttribute("type"),
      l != null
        ? i === "number"
          ? ((l === 0 && t.value === "") || t.value != l) && (t.value = "" + ml(l))
          : t.value !== "" + ml(l) && (t.value = "" + ml(l))
        : (i !== "submit" && i !== "reset") || t.removeAttribute("value"),
      l != null
        ? i === "number" && t.value == l
          ? v0(t, ml(t.value))
          : v0(t, ml(l))
        : e != null
          ? v0(t, ml(e))
          : a != null && t.removeAttribute("value"),
      n == null && u != null && (t.defaultChecked = !!u),
      n != null && (t.checked = n && typeof n != "function" && typeof n != "symbol"),
      c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean"
        ? (t.name = "" + ml(c))
        : t.removeAttribute("name"));
  }
  function T7(t, l, e, a, n, u, i, c) {
    if (
      (u != null &&
        typeof u != "function" &&
        typeof u != "symbol" &&
        typeof u != "boolean" &&
        (t.type = u),
      l != null || e != null)
    ) {
      if (!((u !== "submit" && u !== "reset") || l != null)) {
        I0(t);
        return;
      }
      ((e = e != null ? "" + ml(e) : ""),
        (l = l != null ? "" + ml(l) : e),
        c || l === t.value || (t.value = l),
        (t.defaultValue = l));
    }
    ((a = a ?? n),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = c ? t.checked : !!a),
      (t.defaultChecked = !!a),
      i != null &&
        typeof i != "function" &&
        typeof i != "symbol" &&
        typeof i != "boolean" &&
        (t.name = i),
      I0(t));
  }
  function v0(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function ya(t, l, e, a) {
    if (((t = t.options), l)) {
      l = {};
      for (var n = 0; n < e.length; n++) l["$" + e[n]] = !0;
      for (e = 0; e < t.length; e++)
        ((n = l.hasOwnProperty("$" + t[e].value)),
          t[e].selected !== n && (t[e].selected = n),
          n && a && (t[e].defaultSelected = !0));
    } else {
      for (e = "" + ml(e), l = null, n = 0; n < t.length; n++) {
        if (t[n].value === e) {
          ((t[n].selected = !0), a && (t[n].defaultSelected = !0));
          return;
        }
        l !== null || t[n].disabled || (l = t[n]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function E7(t, l, e) {
    if (l != null && ((l = "" + ml(l)), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + ml(e) : "";
  }
  function M7(t, l, e, a) {
    if (l == null) {
      if (a != null) {
        if (e != null) throw Error(z(92));
        if (Sn(a)) {
          if (1 < a.length) throw Error(z(93));
          a = a[0];
        }
        e = a;
      }
      (e == null && (e = ""), (l = e));
    }
    ((e = ml(l)),
      (t.defaultValue = e),
      (a = t.textContent),
      a === e && a !== "" && a !== null && (t.value = a),
      I0(t));
  }
  function za(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var Us = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " ",
    ),
  );
  function x3(t, l, e) {
    var a = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === ""
      ? a
        ? t.setProperty(l, "")
        : l === "float"
          ? (t.cssFloat = "")
          : (t[l] = "")
      : a
        ? t.setProperty(l, e)
        : typeof e != "number" || e === 0 || Us.has(l)
          ? l === "float"
            ? (t.cssFloat = e)
            : (t[l] = ("" + e).trim())
          : (t[l] = e + "px");
  }
  function w7(t, l, e) {
    if (l != null && typeof l != "object") throw Error(z(62));
    if (((t = t.style), e != null)) {
      for (var a in e)
        !e.hasOwnProperty(a) ||
          (l != null && l.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
              ? (t.cssFloat = "")
              : (t[a] = ""),
          (I = !0));
      for (var n in l) ((a = l[n]), l.hasOwnProperty(n) && e[n] !== a && (x3(t, n, a), (I = !0)));
    } else for (var u in l) l.hasOwnProperty(u) && x3(t, u, l[u]);
  }
  function af(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Rs = new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["maskType", "mask-type"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"],
    ]),
    Bs =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function t2(t) {
    return Bs.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function t1() {}
  var tc = null;
  function nf(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var ia = null,
    ga = null;
  function N3(t) {
    var l = Ya(t);
    if (l && (t = l.stateNode)) {
      var e = t[dl] || null;
      t: switch (((t = l.stateNode), l.type)) {
        case "input":
          if (
            (P0(
              t,
              e.value,
              e.defaultValue,
              e.defaultValue,
              e.checked,
              e.defaultChecked,
              e.type,
              e.name,
            ),
            (l = e.name),
            e.type === "radio" && l != null)
          ) {
            for (e = t; e.parentNode;) e = e.parentNode;
            for (
              e = e.querySelectorAll('input[name="' + _l("" + l) + '"][type="radio"]'), l = 0;
              l < e.length;
              l++
            ) {
              var a = e[l];
              if (a !== t && a.form === t.form) {
                var n = a[dl] || null;
                if (!n) throw Error(z(90));
                P0(
                  a,
                  n.value,
                  n.defaultValue,
                  n.defaultValue,
                  n.checked,
                  n.defaultChecked,
                  n.type,
                  n.name,
                );
              }
            }
            for (l = 0; l < e.length; l++) ((a = e[l]), a.form === t.form && S7(a));
          }
          break t;
        case "textarea":
          E7(t, e.value, e.defaultValue);
          break t;
        case "select":
          ((l = e.value), l != null && ya(t, !!e.multiple, l, !1));
      }
    }
  }
  var y0 = !1;
  function z7(t, l, e) {
    if (y0) return t(l, e);
    y0 = !0;
    try {
      var a = t(l);
      return a;
    } finally {
      if (
        ((y0 = !1),
        (ia !== null || ga !== null) &&
          (fi(), ia && ((l = ia), (t = ga), (ga = ia = null), N3(l), t)))
      )
        for (l = 0; l < t.length; l++) N3(t[l]);
    }
  }
  function qn(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var a = e[dl] || null;
    if (a === null) return null;
    e = a[l];
    t: switch (l) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        ((a = !a.disabled) ||
          ((t = t.type),
          (a = !(t === "button" || t === "input" || t === "select" || t === "textarea"))),
          (t = !a));
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function") throw Error(z(231, l, typeof e));
    return e;
  }
  var b1 = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    lc = !1;
  if (b1)
    try {
      ((We = {}),
        Object.defineProperty(We, "passive", {
          get: function () {
            lc = !0;
          },
        }),
        window.addEventListener("test", We, We),
        window.removeEventListener("test", We, We));
    } catch {
      lc = !1;
    }
  var We,
    V1 = null,
    uf = null,
    l2 = null;
  function x7() {
    if (l2) return l2;
    var t,
      l = uf,
      e = l.length,
      a,
      n = "value" in V1 ? V1.value : V1.textContent,
      u = n.length;
    for (t = 0; t < e && l[t] === n[t]; t++);
    var i = e - t;
    for (a = 1; a <= i && l[e - a] === n[u - a]; a++);
    return (l2 = n.slice(t, 1 < a ? 1 - a : void 0));
  }
  function e2(t) {
    var l = t.keyCode;
    return (
      "charCode" in t ? ((t = t.charCode), t === 0 && l === 13 && (t = 13)) : (t = l),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Bu() {
    return !0;
  }
  function O3() {
    return !1;
  }
  function al(t) {
    function l(e, a, n, u, i) {
      ((this._reactName = e),
        (this._targetInst = n),
        (this.type = a),
        (this.nativeEvent = u),
        (this.target = i),
        (this.currentTarget = null));
      for (var c in t) t.hasOwnProperty(c) && ((e = t[c]), (this[c] = e ? e(u) : u[c]));
      return (
        (this.isDefaultPrevented = (
          u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1
        )
          ? Bu
          : O3),
        (this.isPropagationStopped = O3),
        this
      );
    }
    return (
      ot(l.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var e = this.nativeEvent;
          e &&
            (e.preventDefault
              ? e.preventDefault()
              : typeof e.returnValue != "unknown" && (e.returnValue = !1),
            (this.isDefaultPrevented = Bu));
        },
        stopPropagation: function () {
          var e = this.nativeEvent;
          e &&
            (e.stopPropagation
              ? e.stopPropagation()
              : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0),
            (this.isPropagationStopped = Bu));
        },
        persist: function () {},
        isPersistent: Bu,
      }),
      l
    );
  }
  var fe = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    $2 = al(fe),
    iu = ot({}, fe, { view: 0, detail: 0 }),
    Zs = al(iu),
    g0,
    L0,
    yn,
    F2 = ot({}, iu, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: cf,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== yn &&
              (yn && t.type === "mousemove"
                ? ((g0 = t.screenX - yn.screenX), (L0 = t.screenY - yn.screenY))
                : (L0 = g0 = 0),
              (yn = t)),
            g0);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : L0;
      },
    }),
    A3 = al(F2),
    Ys = ot({}, F2, { dataTransfer: 0 }),
    qs = al(Ys),
    Gs = ot({}, iu, { relatedTarget: 0 }),
    C0 = al(Gs),
    Vs = ot({}, fe, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Xs = al(Vs),
    js = ot({}, fe, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Qs = al(js),
    Ks = ot({}, fe, { data: 0 }),
    _3 = al(Ks),
    Js = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified",
    },
    ks = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta",
    },
    $s = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Fs(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = $s[t]) ? !!l[t] : !1;
  }
  function cf() {
    return Fs;
  }
  var Ws = ot({}, iu, {
      key: function (t) {
        if (t.key) {
          var l = Js[t.key] || t.key;
          if (l !== "Unidentified") return l;
        }
        return t.type === "keypress"
          ? ((t = e2(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? ks[t.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: cf,
      charCode: function (t) {
        return t.type === "keypress" ? e2(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? e2(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    Is = al(Ws),
    Ps = ot({}, F2, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    D3 = al(Ps),
    tr = ot({}, fe, { submitter: 0 }),
    lr = al(tr),
    er = ot({}, iu, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: cf,
    }),
    ar = al(er),
    nr = ot({}, fe, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ur = al(nr),
    ir = ot({}, F2, {
      deltaX: function (t) {
        return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    cr = al(ir),
    fr = ot({}, fe, { newState: 0, oldState: 0, source: 0 }),
    or = al(fr),
    sr = [9, 13, 27, 32],
    ff = b1 && "CompositionEvent" in window,
    wn = null;
  b1 && "documentMode" in document && (wn = document.documentMode);
  var rr = b1 && "TextEvent" in window && !wn,
    N7 = b1 && (!ff || (wn && 8 < wn && 11 >= wn)),
    H3 = " ",
    U3 = !1;
  function O7(t, l) {
    switch (t) {
      case "keyup":
        return sr.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function A7(t) {
    return ((t = t.detail), typeof t == "object" && "data" in t ? t.data : null);
  }
  var ca = !1;
  function dr(t, l) {
    switch (t) {
      case "compositionend":
        return A7(l);
      case "keypress":
        return l.which !== 32 ? null : ((U3 = !0), H3);
      case "textInput":
        return ((t = l.data), t === H3 && U3 ? null : t);
      default:
        return null;
    }
  }
  function hr(t, l) {
    if (ca)
      return t === "compositionend" || (!ff && O7(t, l))
        ? ((t = x7()), (l2 = uf = V1 = null), (ca = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || (l.ctrlKey && l.altKey)) {
          if (l.char && 1 < l.char.length) return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return N7 && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var mr = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function R3(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!mr[t.type] : l === "textarea";
  }
  function _7(t, l, e, a) {
    (ia ? (ga ? ga.push(a) : (ga = [a])) : (ia = a),
      (l = j2(l, "onChange")),
      0 < l.length &&
        ((e = new $2("onChange", "change", null, e, a)), t.push({ event: e, listeners: l })));
  }
  var zn = null,
    Gn = null;
  function vr(t) {
    z9(t, 0);
  }
  function W2(t) {
    var l = Tn(t);
    if (S7(l)) return t;
  }
  function B3(t, l) {
    if (t === "change") return l;
  }
  var D7 = !1;
  b1 &&
    (b1
      ? ((Yu = "oninput" in document),
        Yu ||
          ((p0 = document.createElement("div")),
          p0.setAttribute("oninput", "return;"),
          (Yu = typeof p0.oninput == "function")),
        (Zu = Yu))
      : (Zu = !1),
    (D7 = Zu && (!document.documentMode || 9 < document.documentMode)));
  var Zu, Yu, p0;
  function Z3() {
    zn && (zn.detachEvent("onpropertychange", H7), (Gn = zn = null));
  }
  function H7(t) {
    if (t.propertyName === "value" && W2(Gn)) {
      var l = [];
      (_7(l, Gn, t, nf(t)), z7(vr, l));
    }
  }
  function yr(t, l, e) {
    t === "focusin"
      ? (Z3(), (zn = l), (Gn = e), zn.attachEvent("onpropertychange", H7))
      : t === "focusout" && Z3();
  }
  function gr(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown") return W2(Gn);
  }
  function Lr(t, l) {
    if (t === "click") return W2(l);
  }
  function Cr(t, l) {
    if (t === "input" || t === "change") return W2(l);
  }
  function pr(t, l) {
    return (t === l && (t !== 0 || 1 / t === 1 / l)) || (t !== t && l !== l);
  }
  var Sl = typeof Object.is == "function" ? Object.is : pr;
  function Vn(t, l) {
    if (Sl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null) return !1;
    var e = Object.keys(t),
      a = Object.keys(l);
    if (e.length !== a.length) return !1;
    for (a = 0; a < e.length; a++) {
      var n = e[a];
      if (!W0.call(l, n) || !Sl(t[n], l[n])) return !1;
    }
    return !0;
  }
  function ec(t) {
    if (((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")) return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Y3(t) {
    for (; t && t.firstChild;) t = t.firstChild;
    return t;
  }
  function q3(t, l) {
    var e = Y3(t);
    t = 0;
    for (var a; e;) {
      if (e.nodeType === 3) {
        if (((a = t + e.textContent.length), t <= l && a >= l)) return { node: e, offset: l - t };
        t = a;
      }
      t: {
        for (; e;) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Y3(e);
    }
  }
  function U7(t, l) {
    return t && l
      ? t === l
        ? !0
        : t && t.nodeType === 3
          ? !1
          : l && l.nodeType === 3
            ? U7(t, l.parentNode)
            : "contains" in t
              ? t.contains(l)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(l) & 16)
                : !1
      : !1;
  }
  function R7(t) {
    t =
      t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var l = ec(t.document); l instanceof t.HTMLIFrameElement;) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = ec(t.document);
    }
    return l;
  }
  function of(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      l &&
      ((l === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        l === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var br = b1 && "documentMode" in document && 11 >= document.documentMode,
    fa = null,
    ac = null,
    xn = null,
    nc = !1;
  function G3(t, l, e) {
    var a = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    nc ||
      fa == null ||
      fa !== ec(a) ||
      ((a = fa),
      "selectionStart" in a && of(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = ((a.ownerDocument && a.ownerDocument.defaultView) || window).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (xn && Vn(xn, a)) ||
        ((xn = a),
        (a = j2(ac, "onSelect")),
        0 < a.length &&
          ((l = new $2("onSelect", "select", null, l, e)),
          t.push({ event: l, listeners: a }),
          (l.target = fa))));
  }
  function me(t, l) {
    var e = {};
    return (
      (e[t.toLowerCase()] = l.toLowerCase()),
      (e["Webkit" + t] = "webkit" + l),
      (e["Moz" + t] = "moz" + l),
      e
    );
  }
  var oa = {
      animationend: me("Animation", "AnimationEnd"),
      animationiteration: me("Animation", "AnimationIteration"),
      animationstart: me("Animation", "AnimationStart"),
      transitionrun: me("Transition", "TransitionRun"),
      transitionstart: me("Transition", "TransitionStart"),
      transitioncancel: me("Transition", "TransitionCancel"),
      transitionend: me("Transition", "TransitionEnd"),
    },
    b0 = {},
    B7 = {};
  b1 &&
    ((B7 = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete oa.animationend.animation,
      delete oa.animationiteration.animation,
      delete oa.animationstart.animation),
    "TransitionEvent" in window || delete oa.transitionend.transition);
  function Re(t) {
    if (b0[t]) return b0[t];
    if (!oa[t]) return t;
    var l = oa[t],
      e;
    for (e in l) if (l.hasOwnProperty(e) && e in B7) return (b0[t] = l[e]);
    return t;
  }
  var Z7 = Re("animationend"),
    Y7 = Re("animationiteration"),
    q7 = Re("animationstart"),
    Sr = Re("transitionrun"),
    Tr = Re("transitionstart"),
    Er = Re("transitioncancel"),
    G7 = Re("transitionend"),
    V7 = new Map(),
    uc =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  uc.push("scrollEnd");
  function Vl(t, l) {
    (V7.set(t, l), Ue(l, [t]));
  }
  var Mr = 0;
  function S1(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Gl.identifierPrefix;
    var e = Mr++;
    return ((t = "_" + t + "t_" + e.toString(32) + "_"), (l.autoName = t));
  }
  function V3(t) {
    if (t == null || typeof t == "string") return t;
    var l = null,
      e = Ea;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = t[e[a]];
        if (n != null) {
          if (n === "none") return "none";
          l = l == null ? n : l + (" " + n);
        }
      }
    return l ?? t.default;
  }
  function x1(t, l) {
    return (
      (t = V3(t)),
      (l = V3(l)),
      l == null ? (t === "auto" ? null : t) : l === "auto" ? null : l
    );
  }
  var T2 =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
              var l = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" && t !== null && typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(l)) return;
            } else if (typeof process == "object" && typeof process.emit == "function") {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Nl = [],
    sa = 0,
    sf = 0;
  function I2() {
    for (var t = sa, l = (sf = sa = 0); l < t;) {
      var e = Nl[l];
      Nl[l++] = null;
      var a = Nl[l];
      Nl[l++] = null;
      var n = Nl[l];
      Nl[l++] = null;
      var u = Nl[l];
      if (((Nl[l++] = null), a !== null && n !== null)) {
        var i = a.pending;
        (i === null ? (n.next = n) : ((n.next = i.next), (i.next = n)), (a.pending = n));
      }
      u !== 0 && X7(e, n, u);
    }
  }
  function P2(t, l, e, a) {
    ((Nl[sa++] = t),
      (Nl[sa++] = l),
      (Nl[sa++] = e),
      (Nl[sa++] = a),
      (sf |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a));
  }
  function rf(t, l, e, a) {
    return (P2(t, l, e, a), E2(t));
  }
  function Be(t, l) {
    return (P2(t, null, null, l), E2(t));
  }
  function X7(t, l, e) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e);
    for (var n = !1, u = t.return; u !== null;)
      ((u.childLanes |= e),
        (a = u.alternate),
        a !== null && (a.childLanes |= e),
        u.tag === 22 && ((t = u.stateNode), t === null || t._visibility & 1 || (n = !0)),
        (t = u),
        (u = u.return));
    return t.tag === 3
      ? ((u = t.stateNode),
        n &&
          l !== null &&
          ((n = 31 - pl(e)),
          (t = u.hiddenUpdates),
          (a = t[n]),
          a === null ? (t[n] = [l]) : a.push(l),
          (l.lane = e | 536870912)),
        u)
      : null;
  }
  function E2(t) {
    if (50 < Zn) throw ((Zn = 0), (d2 = null), Error(z(185)));
    for (var l = t.return; l !== null;) ((t = l), (l = t.return));
    return t.tag === 3 ? t.stateNode : null;
  }
  var ra = {};
  function wr(t, l, e, a) {
    ((this.tag = t),
      (this.key = e),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = l),
      (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function ol(t, l, e, a) {
    return new wr(t, l, e, a);
  }
  function df(t) {
    return ((t = t.prototype), !(!t || !t.isReactComponent));
  }
  function C1(t, l) {
    var e = t.alternate;
    return (
      e === null
        ? ((e = ol(t.tag, l, t.key, t.mode)),
          (e.elementType = t.elementType),
          (e.type = t.type),
          (e.stateNode = t.stateNode),
          (e.alternate = t),
          (t.alternate = e))
        : ((e.pendingProps = l),
          (e.type = t.type),
          (e.flags = 0),
          (e.subtreeFlags = 0),
          (e.deletions = null)),
      (e.flags = t.flags & 1206910976),
      (e.childLanes = t.childLanes),
      (e.lanes = t.lanes),
      (e.child = t.child),
      (e.memoizedProps = t.memoizedProps),
      (e.memoizedState = t.memoizedState),
      (e.updateQueue = t.updateQueue),
      (l = t.dependencies),
      (e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }),
      (e.sibling = t.sibling),
      (e.index = t.index),
      (e.ref = t.ref),
      (e.refCleanup = t.refCleanup),
      e
    );
  }
  function j7(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return (
      e === null
        ? ((t.childLanes = 0),
          (t.lanes = l),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = e.childLanes),
          (t.lanes = e.lanes),
          (t.child = e.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = e.memoizedProps),
          (t.memoizedState = e.memoizedState),
          (t.updateQueue = e.updateQueue),
          (t.type = e.type),
          (l = e.dependencies),
          (t.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext })),
      t
    );
  }
  function a2(t, l, e, a, n, u) {
    var i = 0;
    if (((a = t), typeof a == "function")) df(a) && (i = 1);
    else if (typeof a == "string")
      i = Id(t, e, a1.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case K0:
          return ((t = ol(31, e, l, n)), (t.elementType = K0), (t.lanes = u), t);
        case na:
          return Se(e.children, n, u, l);
        case c7:
          ((i = 8), (n |= 24));
          break;
        case X0:
          return ((t = ol(12, e, l, n | 2)), (t.elementType = X0), (t.lanes = u), t);
        case j0:
          return ((t = ol(13, e, l, n)), (t.elementType = j0), (t.lanes = u), t);
        case Q0:
          return ((t = ol(19, e, l, n)), (t.elementType = Q0), (t.lanes = u), t);
        case hs:
        case J0:
          return (
            (t = n | 32),
            (t = ol(30, e, l, t)),
            (t.elementType = J0),
            (t.lanes = u),
            (t.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
            t
          );
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Pl:
                i = 10;
                break t;
              case f7:
                i = 9;
                break t;
              case Ic:
                i = 11;
                break t;
              case Pc:
                i = 14;
                break t;
              case Z1:
                ((i = 16), (a = null));
                break t;
            }
          ((i = 29), (e = Error(z(130, t === null ? "null" : typeof t, ""))), (a = null));
      }
    return ((l = ol(i, e, l, n)), (l.elementType = t), (l.type = a), (l.lanes = u), l);
  }
  function Se(t, l, e, a) {
    return ((t = ol(7, t, a, l)), (t.lanes = e), t);
  }
  function S0(t, l, e) {
    return ((t = ol(6, t, null, l)), (t.lanes = e), t);
  }
  function Q7(t) {
    var l = ol(18, null, null, 0);
    return ((l.stateNode = t), l);
  }
  function T0(t, l, e) {
    return (
      (l = ol(4, t.children !== null ? t.children : [], t.key, l)),
      (l.lanes = e),
      (l.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      l
    );
  }
  var X3 = new WeakMap();
  function Dl(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = X3.get(t);
      return e !== void 0 ? e : ((l = { value: t, source: l, stack: b3(l) }), X3.set(t, l), l);
    }
    return { value: t, source: l, stack: b3(l) };
  }
  var da = [],
    ha = 0,
    M2 = null,
    Xn = 0,
    Ol = [],
    Al = 0,
    ae = null,
    l1 = 1,
    e1 = "";
  function g1(t, l) {
    ((da[ha++] = Xn), (da[ha++] = M2), (M2 = t), (Xn = l));
  }
  function K7(t, l, e) {
    ((Ol[Al++] = l1), (Ol[Al++] = e1), (Ol[Al++] = ae), (ae = t));
    var a = l1;
    t = e1;
    var n = 32 - pl(a) - 1;
    ((a &= ~(1 << n)), (e += 1));
    var u = 32 - pl(l) + n;
    if (30 < u) {
      var i = n - (n % 5);
      ((u = (a & ((1 << i) - 1)).toString(32)),
        (a >>= i),
        (n -= i),
        (l1 = (1 << (32 - pl(l) + n)) | (e << n) | a),
        (e1 = u + t));
    } else ((l1 = (1 << u) | (e << n) | a), (e1 = t));
  }
  function ti(t) {
    t.return !== null && (g1(t, 1), K7(t, 1, 0));
  }
  function hf(t) {
    for (; t === M2;) ((M2 = da[--ha]), (da[ha] = null), (Xn = da[--ha]), (da[ha] = null));
    for (; t === ae;)
      ((ae = Ol[--Al]),
        (Ol[Al] = null),
        (e1 = Ol[--Al]),
        (Ol[Al] = null),
        (l1 = Ol[--Al]),
        (Ol[Al] = null));
  }
  function J7(t, l) {
    ((Ol[Al++] = l1), (Ol[Al++] = e1), (Ol[Al++] = ae), (l1 = l.id), (e1 = l.overflow), (ae = t));
  }
  var Bt = null,
    ht = null,
    K = !1,
    k1 = null,
    Hl = !1,
    ic = Error(z(519));
  function ne(t) {
    var l = Error(
      z(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""),
    );
    throw (jn(Dl(l, t)), ic);
  }
  function j3(t) {
    var l = t.stateNode,
      e = t.type,
      a = t.memoizedProps;
    switch (((l[Gt] = t), (l[dl] = a), e)) {
      case "dialog":
        (k("cancel", l), k("close", l));
        break;
      case "iframe":
      case "object":
      case "embed":
        k("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < kn.length; e++) k(kn[e], l);
        break;
      case "source":
        k("error", l);
        break;
      case "img":
      case "image":
      case "link":
        (k("error", l), k("load", l));
        break;
      case "details":
        k("toggle", l);
        break;
      case "input":
        (k("invalid", l),
          T7(l, a.value, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name, !0));
        break;
      case "select":
        k("invalid", l);
        break;
      case "textarea":
        (k("invalid", l), M7(l, a.value, a.defaultValue, a.children));
    }
    ((e = a.children),
      (typeof e != "string" && typeof e != "number" && typeof e != "bigint") ||
      l.textContent === "" + e ||
      a.suppressHydrationWarning === !0 ||
      N9(l.textContent, e)
        ? (a.popover != null && (k("beforetoggle", l), k("toggle", l)),
          a.onScroll != null && k("scroll", l),
          a.onScrollEnd != null && k("scrollend", l),
          a.onClick != null && (l.onclick = t1),
          (l = !0))
        : (l = !1),
      l || ne(t, !0));
  }
  function w2(t) {
    for (Bt = t.return; Bt;)
      switch (Bt.tag) {
        case 5:
        case 31:
        case 13:
          Hl = !1;
          return;
        case 27:
        case 3:
          Hl = !0;
          return;
        default:
          Bt = Bt.return;
      }
  }
  function Ie(t) {
    if (t !== Bt) return !1;
    if (!K) return (w2(t), (K = !0), !1);
    var l = t.tag,
      e;
    if (
      ((e = l !== 3 && l !== 27) &&
        ((e = l === 5) &&
          ((e = t.type), (e = !(e !== "form" && e !== "button") || jc(t.type, t.memoizedProps))),
        (e = !e)),
      e && ht && ne(t),
      w2(t),
      l === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(z(317));
      ht = q4(t);
    } else if (l === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t)) throw Error(z(317));
      ht = q4(t);
    } else
      l === 27
        ? ((l = ht), oe(t.type) ? ((t = kc), (kc = null), (ht = t)) : (ht = l))
        : (ht = Bt ? Ul(t.stateNode.nextSibling) : null);
    return !0;
  }
  function we() {
    ((ht = Bt = null), (K = !1));
  }
  function E0() {
    var t = k1;
    return (t !== null && (cl === null ? (cl = t) : cl.push.apply(cl, t), (k1 = null)), t);
  }
  function jn(t) {
    k1 === null ? (k1 = [t]) : k1.push(t);
  }
  var cc = i1(null),
    Ze = null,
    L1 = null;
  function X1(t, l, e) {
    (mt(cc, l._currentValue), (l._currentValue = e));
  }
  function p1(t) {
    ((t._currentValue = cc.current), Xt(cc));
  }
  function n2(t, l, e) {
    for (; t !== null;) {
      var a = t.alternate;
      if (
        ((t.childLanes & l) !== l
          ? ((t.childLanes |= l), a !== null && (a.childLanes |= l))
          : a !== null && (a.childLanes & l) !== l && (a.childLanes |= l),
        t === e)
      )
        break;
      t = t.return;
    }
  }
  function fc(t, l, e, a) {
    var n = t.child;
    for (n !== null && (n.return = t); n !== null;) {
      var u = n.dependencies;
      if (u !== null) {
        var i = n.child;
        u = u.firstContext;
        t: for (; u !== null;) {
          var c = u;
          u = n;
          for (var f = 0; f < l.length; f++)
            if (c.context === l[f]) {
              ((u.lanes |= e),
                (c = u.alternate),
                c !== null && (c.lanes |= e),
                n2(u.return, e, t),
                a || (i = null));
              break t;
            }
          u = c.next;
        }
      } else if (n.tag === 18) {
        if (((i = n.return), i === null)) throw Error(z(341));
        ((i.lanes |= e), (u = i.alternate), u !== null && (u.lanes |= e), n2(i, e, t), (i = null));
      } else
        n.tag === 13 && n.memoizedState !== null && n.memoizedState.dehydrated === null
          ? ((n.lanes |= e),
            (i = n.alternate),
            i !== null && (i.lanes |= e),
            n2(n.return, e, t),
            (i = n.child),
            (i = i !== null ? i.sibling : null))
          : (i = n.child);
      if (i !== null) i.return = n;
      else
        for (i = n; i !== null;) {
          if (i === t) {
            i = null;
            break;
          }
          if (((n = i.sibling), n !== null)) {
            ((n.return = i.return), (i = n));
            break;
          }
          i = i.return;
        }
      n = i;
    }
  }
  function ze(t, l, e, a) {
    t = null;
    for (var n = l, u = !1; n !== null;) {
      if (!u) {
        if ((n.flags & 524288) !== 0) u = !0;
        else if ((n.flags & 262144) !== 0) break;
      }
      if (n.tag === 10) {
        var i = n.alternate;
        if (i === null) throw Error(z(387));
        if (((i = i.memoizedProps), i !== null)) {
          var c = n.type;
          Sl(n.pendingProps.value, i.value) || (t !== null ? t.push(c) : (t = [c]));
        }
      } else if (n === L2.current) {
        if (((i = n.alternate), i === null)) throw Error(z(387));
        i.memoizedState.memoizedState !== n.memoizedState.memoizedState &&
          (t !== null ? t.push(Ua) : (t = [Ua]));
      }
      n = n.return;
    }
    return (t !== null && fc(l, t, e, a), (l.flags |= 262144), t !== null);
  }
  function z2(t) {
    for (t = t.firstContext; t !== null;) {
      if (!Sl(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function xe(t) {
    ((Ze = t), (L1 = null), (t = t.dependencies), t !== null && (t.firstContext = null));
  }
  function Vt(t) {
    return k7(Ze, t);
  }
  function qu(t, l) {
    return (Ze === null && xe(t), k7(t, l));
  }
  function k7(t, l) {
    var e = l._currentValue;
    if (((l = { context: l, memoizedValue: e, next: null }), L1 === null)) {
      if (t === null) throw Error(z(308));
      ((L1 = l), (t.dependencies = { lanes: 0, firstContext: l }), (t.flags |= 524288));
    } else L1 = L1.next = l;
    return e;
  }
  var zr =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              l = (this.signal = {
                aborted: !1,
                addEventListener: function (e, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              ((l.aborted = !0),
                t.forEach(function (e) {
                  return e();
                }));
            };
          },
    xr = Ot.unstable_scheduleCallback,
    Nr = Ot.unstable_NormalPriority,
    wt = {
      $$typeof: Pl,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function mf() {
    return { controller: new zr(), data: new Map(), refCount: 0 };
  }
  function cu(t) {
    (t.refCount--,
      t.refCount === 0 &&
        xr(Nr, function () {
          t.controller.abort();
        }));
  }
  function Q3(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var a = l[t];
        e.indexOf(a) === -1 && e.push(a);
      }
    }
  }
  var En = null;
  function Or(t) {
    var l = t.transitionTypes;
    return ((t.transitionTypes = null), l);
  }
  var Nn = null,
    oc = 0,
    Ne = 0,
    La = null;
  function Ar(t, l) {
    if (Nn === null) {
      var e = (Nn = []);
      ((oc = 0),
        (Ne = Vf()),
        (La = {
          status: "pending",
          value: void 0,
          then: function (a) {
            e.push(a);
          },
        }));
    }
    return (oc++, l.then(K3, K3), l);
  }
  function K3() {
    if (--oc === 0 && ((En = null), Nn !== null)) {
      La !== null && (La.status = "fulfilled");
      var t = Nn;
      ((Nn = null), (Ne = 0), (La = null));
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function _r(t, l) {
    var e = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (n) {
          e.push(n);
        },
      };
    return (
      t.then(
        function () {
          ((a.status = "fulfilled"), (a.value = l));
          for (var n = 0; n < e.length; n++) (0, e[n])(l);
        },
        function (n) {
          for (a.status = "rejected", a.reason = n, n = 0; n < e.length; n++) (0, e[n])(void 0);
        },
      ),
      a
    );
  }
  var J3 = Y.S;
  Y.S = function (t, l) {
    if (
      ((d9 = Ll()),
      typeof l == "object" && l !== null && typeof l.then == "function" && Ar(t, l),
      En !== null)
    )
      for (var e = _a; e !== null;) (Q3(e, En), (e = e.next));
    if (((e = t.types), e !== null)) {
      for (var a = _a; a !== null;) (Q3(a, e), (a = a.next));
      if (Ne !== 0) {
        ((a = En), a === null && (a = En = []));
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    J3 !== null && J3(t, l);
  };
  var Te = i1(null);
  function vf() {
    var t = Te.current;
    return t !== null ? t : ft.pooledCache;
  }
  function u2(t, l) {
    l === null ? mt(Te, Te.current) : mt(Te, l.pool);
  }
  function $7() {
    var t = vf();
    return t === null ? null : { parent: wt._currentValue, pool: t };
  }
  var qa = Error(z(460)),
    yf = Error(z(474)),
    li = Error(z(542)),
    x2 = { then: function () {} };
  function k3(t) {
    return ((t = t.status), t === "fulfilled" || t === "rejected");
  }
  function F7(t, l, e) {
    switch (
      ((e = t[e]), e === void 0 ? t.push(l) : e !== l && (l.then(t1, t1), (l = e)), l.status)
    ) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw ((t = l.reason), F3(t), t === void 0 && !("reason" in l) ? Error(z(600)) : t);
      default:
        if (typeof l.status == "string") l.then(t1, t1);
        else {
          if (((t = ft), t !== null && 100 < t.shellSuspendCounter)) throw Error(z(482));
          ((t = l),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (l.status === "pending") {
                  var n = l;
                  ((n.status = "fulfilled"), (n.value = a));
                }
              },
              function (a) {
                if (l.status === "pending") {
                  var n = l;
                  ((n.status = "rejected"), (n.reason = a));
                }
              },
            ));
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw ((t = l.reason), F3(t), t);
        }
        throw ((Ee = l), qa);
    }
  }
  function ge(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? ((Ee = e), qa) : e;
    }
  }
  var Ee = null;
  function $3() {
    if (Ee === null) throw Error(z(459));
    var t = Ee;
    return ((Ee = null), t);
  }
  function F3(t) {
    if (t === qa || t === li) throw Error(z(483));
  }
  var Ca = null,
    Qn = 0;
  function Gu(t) {
    var l = Qn;
    return ((Qn += 1), Ca === null && (Ca = []), F7(Ca, t, l));
  }
  function U1(t, l) {
    ((l = l.props.ref), (t.ref = l !== void 0 ? l : null));
  }
  function Vu(t, l) {
    throw l.$$typeof === ds
      ? Error(z(525))
      : ((t = Object.prototype.toString.call(l)),
        Error(
          z(
            31,
            t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t,
          ),
        ));
  }
  function W7(t) {
    function l(h, d) {
      if (t) {
        var v = h.deletions;
        v === null ? ((h.deletions = [d]), (h.flags |= 16)) : v.push(d);
      }
    }
    function e(h, d) {
      if (!t) return null;
      for (; d !== null;) (l(h, d), (d = d.sibling));
      return null;
    }
    function a(h) {
      for (var d = new Map(); h !== null;)
        (h.key === null ? d.set(h.index, h) : d.set(h.key, h), (h = h.sibling));
      return d;
    }
    function n(h, d) {
      return ((h = C1(h, d)), (h.index = 0), (h.sibling = null), h);
    }
    function u(h, d, v) {
      return (
        (h.index = v),
        t
          ? ((v = h.alternate),
            v !== null
              ? ((v = v.index), v < d ? ((h.flags |= 2), d) : v)
              : ((h.flags |= 134217730), d))
          : ((h.flags |= 1048576), d)
      );
    }
    function i(h) {
      return (t && h.alternate === null && (h.flags |= 134217730), h);
    }
    function c(h, d, v, L) {
      return d === null || d.tag !== 6
        ? ((d = S0(v, h.mode, L)), (d.return = h), d)
        : ((d = n(d, v)), (d.return = h), d);
    }
    function f(h, d, v, L) {
      var w = v.type;
      return w === na
        ? ((h = m(h, d, v.props.children, L, v.key)), U1(h, v), h)
        : d !== null &&
            (d.elementType === w ||
              (typeof w == "object" && w !== null && w.$$typeof === Z1 && ge(w) === d.type))
          ? ((d = n(d, v.props)), U1(d, v), (d.return = h), d)
          : ((d = a2(v.type, v.key, v.props, null, h.mode, L)), U1(d, v), (d.return = h), d);
    }
    function o(h, d, v, L) {
      return d === null ||
        d.tag !== 4 ||
        d.stateNode.containerInfo !== v.containerInfo ||
        d.stateNode.implementation !== v.implementation
        ? ((d = T0(v, h.mode, L)), (d.return = h), d)
        : ((d = n(d, v.children || [])), (d.return = h), d);
    }
    function m(h, d, v, L, w) {
      return d === null || d.tag !== 7
        ? ((d = Se(v, h.mode, L, w)), (d.return = h), d)
        : ((d = n(d, v)), (d.return = h), d);
    }
    function y(h, d, v) {
      if ((typeof d == "string" && d !== "") || typeof d == "number" || typeof d == "bigint")
        return ((d = S0("" + d, h.mode, v)), (d.return = h), d);
      if (typeof d == "object" && d !== null) {
        switch (d.$$typeof) {
          case _u:
            return ((v = a2(d.type, d.key, d.props, null, h.mode, v)), U1(v, d), (v.return = h), v);
          case bn:
            return ((d = T0(d, h.mode, v)), (d.return = h), d);
          case Z1:
            return ((d = ge(d)), y(h, d, v));
        }
        if (Sn(d) || vn(d)) return ((d = Se(d, h.mode, v, null)), (d.return = h), d);
        if (typeof d.then == "function") return y(h, Gu(d), v);
        if (d.$$typeof === Pl) return y(h, qu(h, d), v);
        Vu(h, d);
      }
      return null;
    }
    function s(h, d, v, L) {
      var w = d !== null ? d.key : null;
      if ((typeof v == "string" && v !== "") || typeof v == "number" || typeof v == "bigint")
        return w !== null ? null : c(h, d, "" + v, L);
      if (typeof v == "object" && v !== null) {
        switch (v.$$typeof) {
          case _u:
            return v.key === w ? f(h, d, v, L) : null;
          case bn:
            return v.key === w ? o(h, d, v, L) : null;
          case Z1:
            return ((v = ge(v)), s(h, d, v, L));
        }
        if (Sn(v) || vn(v)) return w !== null ? null : m(h, d, v, L, null);
        if (typeof v.then == "function") return s(h, d, Gu(v), L);
        if (v.$$typeof === Pl) return s(h, d, qu(h, v), L);
        Vu(h, v);
      }
      return null;
    }
    function r(h, d, v, L, w) {
      if ((typeof L == "string" && L !== "") || typeof L == "number" || typeof L == "bigint")
        return ((h = h.get(v) || null), c(d, h, "" + L, w));
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case _u:
            return ((h = h.get(L.key === null ? v : L.key) || null), f(d, h, L, w));
          case bn:
            return ((h = h.get(L.key === null ? v : L.key) || null), o(d, h, L, w));
          case Z1:
            return ((L = ge(L)), r(h, d, v, L, w));
        }
        if (Sn(L) || vn(L)) return ((h = h.get(v) || null), m(d, h, L, w, null));
        if (typeof L.then == "function") return r(h, d, v, Gu(L), w);
        if (L.$$typeof === Pl) return r(h, d, v, qu(d, L), w);
        Vu(d, L);
      }
      return null;
    }
    function C(h, d, v, L) {
      for (var w = null, _ = null, N = d, p = (d = 0), E = null; N !== null && p < v.length; p++) {
        N.index > p ? ((E = N), (N = null)) : (E = N.sibling);
        var S = s(h, N, v[p], L);
        if (S === null) {
          N === null && (N = E);
          break;
        }
        (t && N && S.alternate === null && l(h, N),
          (d = u(S, d, p)),
          _ === null ? (w = S) : (_.sibling = S),
          (_ = S),
          (N = E));
      }
      if (p === v.length) return (e(h, N), K && g1(h, p), w);
      if (N === null) {
        for (; p < v.length; p++)
          ((N = y(h, v[p], L)),
            N !== null && ((d = u(N, d, p)), _ === null ? (w = N) : (_.sibling = N), (_ = N)));
        return (K && g1(h, p), w);
      }
      for (N = a(N); p < v.length; p++)
        ((E = r(N, h, p, v[p], L)),
          E !== null &&
            (t && ((S = E.alternate), S !== null && N.delete(S.key === null ? p : S.key)),
            (d = u(E, d, p)),
            _ === null ? (w = E) : (_.sibling = E),
            (_ = E)));
      return (
        t &&
          N.forEach(function (D) {
            return l(h, D);
          }),
        K && g1(h, p),
        w
      );
    }
    function x(h, d, v, L) {
      if (v == null) throw Error(z(151));
      for (
        var w = null, _ = null, N = d, p = (d = 0), E = null, S = v.next();
        N !== null && !S.done;
        p++, S = v.next()
      ) {
        N.index > p ? ((E = N), (N = null)) : (E = N.sibling);
        var D = s(h, N, S.value, L);
        if (D === null) {
          N === null && (N = E);
          break;
        }
        (t && N && D.alternate === null && l(h, N),
          (d = u(D, d, p)),
          _ === null ? (w = D) : (_.sibling = D),
          (_ = D),
          (N = E));
      }
      if (S.done) return (e(h, N), K && g1(h, p), w);
      if (N === null) {
        for (; !S.done; p++, S = v.next())
          ((S = y(h, S.value, L)),
            S !== null && ((d = u(S, d, p)), _ === null ? (w = S) : (_.sibling = S), (_ = S)));
        return (K && g1(h, p), w);
      }
      for (N = a(N); !S.done; p++, S = v.next())
        ((S = r(N, h, p, S.value, L)),
          S !== null &&
            (t && ((E = S.alternate), E !== null && N.delete(E.key === null ? p : E.key)),
            (d = u(S, d, p)),
            _ === null ? (w = S) : (_.sibling = S),
            (_ = S)));
      return (
        t &&
          N.forEach(function (j) {
            return l(h, j);
          }),
        K && g1(h, p),
        w
      );
    }
    function b(h, d, v, L) {
      if (
        (typeof v == "object" &&
          v !== null &&
          v.type === na &&
          v.key === null &&
          v.props.ref === void 0 &&
          (v = v.props.children),
        typeof v == "object" && v !== null)
      ) {
        switch (v.$$typeof) {
          case _u:
            t: {
              for (var w = v.key; d !== null;) {
                if (d.key === w) {
                  if (((w = v.type), w === na)) {
                    if (d.tag === 7) {
                      (e(h, d.sibling),
                        (L = n(d, v.props.children)),
                        U1(L, v),
                        (L.return = h),
                        (h = L));
                      break t;
                    }
                  } else if (
                    d.elementType === w ||
                    (typeof w == "object" && w !== null && w.$$typeof === Z1 && ge(w) === d.type)
                  ) {
                    (e(h, d.sibling), (L = n(d, v.props)), U1(L, v), (L.return = h), (h = L));
                    break t;
                  }
                  e(h, d);
                  break;
                } else l(h, d);
                d = d.sibling;
              }
              v.type === na
                ? ((L = Se(v.props.children, h.mode, L, v.key)), U1(L, v), (L.return = h), (h = L))
                : ((L = a2(v.type, v.key, v.props, null, h.mode, L)),
                  U1(L, v),
                  (L.return = h),
                  (h = L));
            }
            return i(h);
          case bn:
            t: {
              for (w = v.key; d !== null;) {
                if (d.key === w)
                  if (
                    d.tag === 4 &&
                    d.stateNode.containerInfo === v.containerInfo &&
                    d.stateNode.implementation === v.implementation
                  ) {
                    (e(h, d.sibling), (L = n(d, v.children || [])), (L.return = h), (h = L));
                    break t;
                  } else {
                    e(h, d);
                    break;
                  }
                else l(h, d);
                d = d.sibling;
              }
              ((L = T0(v, h.mode, L)), (L.return = h), (h = L));
            }
            return i(h);
          case Z1:
            return ((v = ge(v)), b(h, d, v, L));
        }
        if (Sn(v)) return C(h, d, v, L);
        if (vn(v)) {
          if (((w = vn(v)), typeof w != "function")) throw Error(z(150));
          return ((v = w.call(v)), x(h, d, v, L));
        }
        if (typeof v.then == "function") return b(h, d, Gu(v), L);
        if (v.$$typeof === Pl) return b(h, d, qu(h, v), L);
        Vu(h, v);
      }
      return (typeof v == "string" && v !== "") || typeof v == "number" || typeof v == "bigint"
        ? ((v = "" + v),
          d !== null && d.tag === 6
            ? (e(h, d.sibling), (L = n(d, v)), (L.return = h), (h = L))
            : (e(h, d), (L = S0(v, h.mode, L)), (L.return = h), (h = L)),
          i(h))
        : e(h, d);
    }
    return function (h, d, v, L) {
      try {
        Qn = 0;
        var w = b(h, d, v, L);
        return ((Ca = null), w);
      } catch (N) {
        if (N === qa || N === li) throw N;
        var _ = ol(29, N, null, h.mode);
        return ((_.lanes = L), (_.return = h), _);
      } finally {
      }
    };
  }
  var Oe = W7(!0),
    I7 = W7(!1),
    Y1 = !1;
  function gf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function sc(t, l) {
    ((t = t.updateQueue),
      l.updateQueue === t &&
        (l.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        }));
  }
  function $1(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function F1(t, l, e) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (lt & 2) !== 0)) {
      var n = a.pending;
      return (
        n === null ? (l.next = l) : ((l.next = n.next), (n.next = l)),
        (a.pending = l),
        (l = E2(t)),
        X7(t, null, e),
        l
      );
    }
    return (P2(t, a, l, e), E2(t));
  }
  function On(t, l, e) {
    if (((l = l.updateQueue), l !== null && ((l = l.shared), (e & 4194048) !== 0))) {
      var a = l.lanes;
      ((a &= t.pendingLanes), (e |= a), (l.lanes = e), v7(t, e));
    }
  }
  function M0(t, l) {
    var e = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), e === a)) {
      var n = null,
        u = null;
      if (((e = e.firstBaseUpdate), e !== null)) {
        do {
          var i = { lane: e.lane, tag: e.tag, payload: e.payload, callback: null, next: null };
          (u === null ? (n = u = i) : (u = u.next = i), (e = e.next));
        } while (e !== null);
        u === null ? (n = u = l) : (u = u.next = l);
      } else n = u = l;
      ((e = {
        baseState: a.baseState,
        firstBaseUpdate: n,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = e));
      return;
    }
    ((t = e.lastBaseUpdate),
      t === null ? (e.firstBaseUpdate = l) : (t.next = l),
      (e.lastBaseUpdate = l));
  }
  var rc = !1;
  function An() {
    if (rc) {
      var t = La;
      if (t !== null) throw t;
    }
  }
  function _n(t, l, e, a) {
    rc = !1;
    var n = t.updateQueue;
    Y1 = !1;
    var u = n.firstBaseUpdate,
      i = n.lastBaseUpdate,
      c = n.shared.pending;
    if (c !== null) {
      n.shared.pending = null;
      var f = c,
        o = f.next;
      ((f.next = null), i === null ? (u = o) : (i.next = o), (i = f));
      var m = t.alternate;
      m !== null &&
        ((m = m.updateQueue),
        (c = m.lastBaseUpdate),
        c !== i && (c === null ? (m.firstBaseUpdate = o) : (c.next = o), (m.lastBaseUpdate = f)));
    }
    if (u !== null) {
      var y = n.baseState;
      ((i = 0), (m = o = f = null), (c = u));
      do {
        var s = c.lane & -536870913,
          r = s !== c.lane;
        if (r ? (W & s) === s : (a & s) === s) {
          (s !== 0 && s === Ne && (rc = !0),
            m !== null &&
              (m = m.next =
                { lane: 0, tag: c.tag, payload: c.payload, callback: null, next: null }));
          t: {
            var C = t,
              x = c;
            s = l;
            var b = e;
            switch (x.tag) {
              case 1:
                if (((C = x.payload), typeof C == "function")) {
                  y = C.call(b, y, s);
                  break t;
                }
                y = C;
                break t;
              case 3:
                C.flags = (C.flags & -65537) | 128;
              case 0:
                if (
                  ((C = x.payload), (s = typeof C == "function" ? C.call(b, y, s) : C), s == null)
                )
                  break t;
                y = ot({}, y, s);
                break t;
              case 2:
                Y1 = !0;
            }
          }
          ((s = c.callback),
            s !== null &&
              ((t.flags |= 64),
              r && (t.flags |= 8192),
              (r = n.callbacks),
              r === null ? (n.callbacks = [s]) : r.push(s)));
        } else
          ((r = { lane: s, tag: c.tag, payload: c.payload, callback: c.callback, next: null }),
            m === null ? ((o = m = r), (f = y)) : (m = m.next = r),
            (i |= s));
        if (((c = c.next), c === null)) {
          if (((c = n.shared.pending), c === null)) break;
          ((r = c),
            (c = r.next),
            (r.next = null),
            (n.lastBaseUpdate = r),
            (n.shared.pending = null));
        }
      } while (!0);
      (m === null && (f = y),
        (n.baseState = f),
        (n.firstBaseUpdate = o),
        (n.lastBaseUpdate = m),
        u === null && (n.shared.lanes = 0),
        (ce |= i),
        (t.lanes = i),
        (t.memoizedState = y));
    }
  }
  function P7(t, l) {
    if (typeof t != "function") throw Error(z(191, t));
    t.call(l);
  }
  function t6(t, l) {
    var e = t.callbacks;
    if (e !== null) for (t.callbacks = null, t = 0; t < e.length; t++) P7(e[t], l);
  }
  var ue = i1(null),
    N2 = i1(0);
  function W3(t, l) {
    ((t = w1), mt(N2, t), mt(ue, l), (w1 = t | l.baseLanes));
  }
  function dc() {
    (mt(N2, w1), mt(ue, ue.current));
  }
  function Lf() {
    ((w1 = N2.current), Xt(ue), Xt(N2));
  }
  var Kt = i1(null),
    Wt = null;
  function W1(t) {
    var l = t.alternate;
    (mt(jt, jt.current & 1),
      mt(Kt, t),
      Wt === null && (l === null || ue.current !== null || l.memoizedState !== null) && (Wt = t));
  }
  function hc(t) {
    (mt(jt, jt.current), mt(Kt, t), Wt === null && (Wt = t));
  }
  function l6(t) {
    t.tag === 22 ? (mt(jt, jt.current), mt(Kt, t), Wt === null && (Wt = t)) : I1();
  }
  function I1() {
    (mt(jt, jt.current), mt(Kt, Kt.current));
  }
  function vl(t) {
    (Xt(Kt), Wt === t && (Wt = null), Xt(jt));
  }
  var jt = i1(0);
  function Kn(t, l) {
    (mt(Kt, Kt.current), mt(jt, l));
  }
  function Cf(t) {
    (Xt(jt), Xt(Kt), Wt === t && (Wt = null));
  }
  function O2(t) {
    for (var l = t; l !== null;) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && ((e = e.dehydrated), e === null || Jc(e) || Kf(e))) return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        ((l.child.return = l), (l = l.child));
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null;) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      ((l.sibling.return = l.return), (l = l.sibling));
    }
    return null;
  }
  var T1 = 0,
    X = null,
    ct = null,
    Mt = null,
    A2 = !1,
    pa = !1,
    Ae = !1,
    _2 = 0,
    Jn = 0,
    ba = null,
    Dr = 0;
  function pt() {
    throw Error(z(321));
  }
  function pf(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++) if (!Sl(t[e], l[e])) return !1;
    return !0;
  }
  function bf(t, l, e, a, n, u) {
    return (
      (T1 = u),
      (X = l),
      (l.memoizedState = null),
      (l.updateQueue = null),
      (l.lanes = 0),
      (Y.H = t === null || t.memoizedState === null ? _6 : D6),
      (Ae = !1),
      (u = e(a, n)),
      (Ae = !1),
      pa && (u = a6(l, e, a, n)),
      e6(t),
      u
    );
  }
  function e6(t) {
    Y.H = D2;
    var l = ct !== null && ct.next !== null;
    if (((T1 = 0), (Mt = ct = X = null), (A2 = !1), (Jn = 0), (ba = null), l)) throw Error(z(300));
    t === null || zt || ((t = t.dependencies), t !== null && z2(t) && (zt = !0));
  }
  function a6(t, l, e, a) {
    X = t;
    var n = 0;
    do {
      if ((pa && (ba = null), (Jn = 0), (pa = !1), 25 <= n)) throw Error(z(301));
      if (((n += 1), (Mt = ct = null), t.updateQueue != null)) {
        var u = t.updateQueue;
        ((u.lastEffect = null),
          (u.events = null),
          (u.stores = null),
          u.memoCache != null && (u.memoCache.index = 0));
      }
      ((Y.H = Gr), (u = l(e, a)));
    } while (pa);
    return u;
  }
  function Hr() {
    var t = Y.H,
      l = t.useState()[0];
    return (
      (l = typeof l.then == "function" ? fu(l) : l),
      (t = t.useState()[0]),
      (ct !== null ? ct.memoizedState : null) !== t && (X.flags |= 1024),
      l
    );
  }
  function Sf() {
    var t = _2 !== 0;
    return ((_2 = 0), t);
  }
  function Tf(t, l, e) {
    ((l.updateQueue = t.updateQueue), (l.flags &= -2053), (t.lanes &= ~e));
  }
  function Ef(t) {
    if (A2) {
      for (t = t.memoizedState; t !== null;) {
        var l = t.queue;
        (l !== null && (l.pending = null), (t = t.next));
      }
      A2 = !1;
    }
    ((T1 = 0), (Mt = ct = X = null), (pa = !1), (Jn = _2 = 0), (ba = null));
  }
  function el() {
    var t = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return (Mt === null ? (X.memoizedState = Mt = t) : (Mt = Mt.next = t), Mt);
  }
  function St() {
    if (ct === null) {
      var t = X.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = ct.next;
    var l = Mt === null ? X.memoizedState : Mt.next;
    if (l !== null) ((Mt = l), (ct = t));
    else {
      if (t === null) throw X.alternate === null ? Error(z(467)) : Error(z(310));
      ((ct = t),
        (t = {
          memoizedState: ct.memoizedState,
          baseState: ct.baseState,
          baseQueue: ct.baseQueue,
          queue: ct.queue,
          next: null,
        }),
        Mt === null ? (X.memoizedState = Mt = t) : (Mt = Mt.next = t));
    }
    return Mt;
  }
  function ei() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function fu(t) {
    var l = Jn;
    return (
      (Jn += 1),
      ba === null && (ba = []),
      (t = F7(ba, t, l)),
      (l = X),
      (Mt === null ? l.memoizedState : Mt.next) === null &&
        ((l = l.alternate), (Y.H = l === null || l.memoizedState === null ? _6 : D6)),
      t
    );
  }
  function ai(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return fu(t);
      if (t.$$typeof === vs) return;
      if (t.$$typeof === Pl) return Vt(t);
    }
    throw Error(z(438, String(t)));
  }
  function Mf(t) {
    var l = null,
      e = X.updateQueue;
    if ((e !== null && (l = e.memoCache), l == null)) {
      var a = X.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (l = {
              data: a.data.map(function (n) {
                return n.slice();
              }),
              index: 0,
            })));
    }
    if (
      (l == null && (l = { data: [], index: 0 }),
      e === null && ((e = ei()), (X.updateQueue = e)),
      (e.memoCache = l),
      (e = l.data[l.index]),
      e === void 0)
    )
      for (e = l.data[l.index] = Array(t), a = 0; a < t; a++) e[a] = ms;
    return (l.index++, e);
  }
  function E1(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function i2(t) {
    var l = St();
    return wf(l, ct, t);
  }
  function wf(t, l, e) {
    var a = t.queue;
    if (a === null) throw Error(z(311));
    a.lastRenderedReducer = e;
    var n = t.baseQueue,
      u = a.pending;
    if (u !== null) {
      if (n !== null) {
        var i = n.next;
        ((n.next = u.next), (u.next = i));
      }
      ((l.baseQueue = n = u), (a.pending = null));
    }
    if (((u = t.baseState), n === null)) t.memoizedState = u;
    else {
      l = n.next;
      var c = (i = null),
        f = null,
        o = l,
        m = !1;
      do {
        var y = o.lane & -536870913;
        if (y !== o.lane ? (W & y) === y : (T1 & y) === y) {
          var s = o.revertLane;
          if (s === 0)
            (f !== null &&
              (f = f.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: o.action,
                  hasEagerState: o.hasEagerState,
                  eagerState: o.eagerState,
                  next: null,
                }),
              y === Ne && (m = !0));
          else if ((T1 & s) === s) {
            ((o = o.next), s === Ne && (m = !0));
            continue;
          } else
            ((y = {
              lane: 0,
              revertLane: o.revertLane,
              gesture: null,
              action: o.action,
              hasEagerState: o.hasEagerState,
              eagerState: o.eagerState,
              next: null,
            }),
              f === null ? ((c = f = y), (i = u)) : (f = f.next = y),
              (X.lanes |= s),
              (ce |= s));
          ((y = o.action), Ae && e(u, y), (u = o.hasEagerState ? o.eagerState : e(u, y)));
        } else
          ((s = {
            lane: y,
            revertLane: o.revertLane,
            gesture: o.gesture,
            action: o.action,
            hasEagerState: o.hasEagerState,
            eagerState: o.eagerState,
            next: null,
          }),
            f === null ? ((c = f = s), (i = u)) : (f = f.next = s),
            (X.lanes |= y),
            (ce |= y));
        o = o.next;
      } while (o !== null && o !== l);
      if (
        (f === null ? (i = u) : (f.next = c),
        !Sl(u, t.memoizedState) && ((zt = !0), m && ((e = La), e !== null)))
      )
        throw e;
      ((t.memoizedState = u), (t.baseState = i), (t.baseQueue = f), (a.lastRenderedState = u));
    }
    return (n === null && (a.lanes = 0), [t.memoizedState, a.dispatch]);
  }
  function w0(t) {
    var l = St(),
      e = l.queue;
    if (e === null) throw Error(z(311));
    e.lastRenderedReducer = t;
    var a = e.dispatch,
      n = e.pending,
      u = l.memoizedState;
    if (n !== null) {
      e.pending = null;
      var i = (n = n.next);
      do ((u = t(u, i.action)), (i = i.next));
      while (i !== n);
      (Sl(u, l.memoizedState) || (zt = !0),
        (l.memoizedState = u),
        l.baseQueue === null && (l.baseState = u),
        (e.lastRenderedState = u));
    }
    return [u, a];
  }
  function n6(t, l, e) {
    var a = X,
      n = St(),
      u = K;
    if (u) {
      if (e === void 0) throw Error(z(407));
      e = e();
    } else e = l();
    var i = !Sl((ct || n).memoizedState, e);
    if (
      (i && ((n.memoizedState = e), (zt = !0)),
      (n = n.queue),
      zf(c6.bind(null, a, n, t), [t]),
      (t = n.getSnapshot !== l || i || (Mt !== null && (Mt.memoizedState.tag & 1) !== 0)),
      xa(t ? 9 : 8, { destroy: void 0 }, i6.bind(null, a, n, e, l), null),
      t)
    ) {
      if (((a.flags |= 2048), ft === null)) throw Error(z(349));
      u || (T1 & 127) !== 0 || u6(a, l, e);
    }
    return e;
  }
  function u6(t, l, e) {
    ((t.flags |= 16384),
      (t = { getSnapshot: l, value: e }),
      (l = X.updateQueue),
      l === null
        ? ((l = ei()), (X.updateQueue = l), (l.stores = [t]))
        : ((e = l.stores), e === null ? (l.stores = [t]) : e.push(t)));
  }
  function i6(t, l, e, a) {
    ((l.value = e), (l.getSnapshot = a), f6(l) && o6(t));
  }
  function c6(t, l, e) {
    return e(function () {
      f6(l) && o6(t);
    });
  }
  function f6(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !Sl(t, e);
    } catch {
      return !0;
    }
  }
  function o6(t) {
    var l = Be(t, 2);
    l !== null && sl(l, t, 2);
  }
  function mc(t) {
    var l = el();
    if (typeof t == "function") {
      var e = t;
      if (((t = e()), Ae)) {
        G1(!0);
        try {
          e();
        } finally {
          G1(!1);
        }
      }
    }
    return (
      (l.memoizedState = l.baseState = t),
      (l.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: E1,
        lastRenderedState: t,
      }),
      l
    );
  }
  function s6(t, l, e, a) {
    return ((t.baseState = e), wf(t, ct, typeof a == "function" ? a : E1));
  }
  function Ur(t, l, e, a, n) {
    if (ui(t)) throw Error(z(485));
    if (((t = l.action), t !== null)) {
      var u = {
        payload: n,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (i) {
          u.listeners.push(i);
        },
      };
      (Y.T !== null ? e(!0) : (u.isTransition = !1),
        a(u),
        (e = l.pending),
        e === null
          ? ((u.next = l.pending = u), r6(l, u))
          : ((u.next = e.next), (l.pending = e.next = u)));
    }
  }
  function r6(t, l) {
    var e = l.action,
      a = l.payload,
      n = t.state;
    if (l.isTransition) {
      var u = Y.T,
        i = {};
      ((i.types = u !== null ? u.types : null), (Y.T = i));
      try {
        var c = e(n, a),
          f = Y.S;
        (f !== null && f(i, c), I3(t, l, c));
      } catch (o) {
        vc(t, l, o);
      } finally {
        (u !== null && i.types !== null && (u.types = i.types), (Y.T = u));
      }
    } else
      try {
        ((u = e(n, a)), I3(t, l, u));
      } catch (o) {
        vc(t, l, o);
      }
  }
  function I3(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function"
      ? e.then(
          function (a) {
            P3(t, l, a);
          },
          function (a) {
            return vc(t, l, a);
          },
        )
      : P3(t, l, e);
  }
  function P3(t, l, e) {
    ((l.status = "fulfilled"),
      (l.value = e),
      d6(l),
      (t.state = e),
      (l = t.pending),
      l !== null &&
        ((e = l.next), e === l ? (t.pending = null) : ((e = e.next), (l.next = e), r6(t, e))));
  }
  function vc(t, l, e) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do ((l.status = "rejected"), (l.reason = e), d6(l), (l = l.next));
      while (l !== a);
    }
    t.action = null;
  }
  function d6(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function h6(t, l) {
    return l;
  }
  function t4(t, l) {
    if (K) {
      var e = ft.formState;
      if (e !== null) {
        t: {
          var a = X;
          if (K) {
            if (ht) {
              l: {
                for (var n = ht, u = Hl; n.nodeType !== 8;) {
                  if (!u) {
                    n = null;
                    break l;
                  }
                  if (((n = Ul(n.nextSibling)), n === null)) {
                    n = null;
                    break l;
                  }
                }
                ((u = n.data), (n = u === "F!" || u === "F" ? n : null));
              }
              if (n) {
                ((ht = Ul(n.nextSibling)), (a = n.data === "F!"));
                break t;
              }
            }
            ne(a);
          }
          a = !1;
        }
        a && (l = e[0]);
      }
    }
    return (
      (e = el()),
      (e.memoizedState = e.baseState = l),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: h6,
        lastRenderedState: l,
      }),
      (e.queue = a),
      (e = N6.bind(null, X, a)),
      (a.dispatch = e),
      (a = mc(!1)),
      (u = Af.bind(null, X, !1, a.queue)),
      (a = el()),
      (n = { state: l, dispatch: null, action: t, pending: null }),
      (a.queue = n),
      (e = Ur.bind(null, X, n, u, e)),
      (n.dispatch = e),
      (a.memoizedState = t),
      [l, e, !1]
    );
  }
  function l4(t) {
    var l = St();
    return m6(l, ct, t);
  }
  function m6(t, l, e) {
    if (
      ((l = wf(t, l, h6)[0]),
      (t = i2(E1)[0]),
      typeof l == "object" && l !== null && typeof l.then == "function")
    )
      try {
        var a = fu(l);
      } catch (i) {
        throw i === qa ? li : i;
      }
    else a = l;
    l = St();
    var n = l.queue,
      u = n.dispatch;
    return (
      e !== l.memoizedState &&
        ((X.flags |= 2048), xa(9, { destroy: void 0 }, Rr.bind(null, n, e), null)),
      [a, u, t]
    );
  }
  function Rr(t, l) {
    t.action = l;
  }
  function e4(t) {
    var l = St(),
      e = ct;
    if (e !== null) return m6(l, e, t);
    (St(), (l = l.memoizedState), (e = St()));
    var a = e.queue.dispatch;
    return ((e.memoizedState = t), [l, a, !1]);
  }
  function xa(t, l, e, a) {
    return (
      (t = { tag: t, create: e, deps: a, inst: l, next: null }),
      (l = X.updateQueue),
      l === null && ((l = ei()), (X.updateQueue = l)),
      (e = l.lastEffect),
      e === null
        ? (l.lastEffect = t.next = t)
        : ((a = e.next), (e.next = t), (t.next = a), (l.lastEffect = t)),
      t
    );
  }
  function v6() {
    return St().memoizedState;
  }
  function c2(t, l, e, a) {
    var n = el();
    ((X.flags |= t),
      (n.memoizedState = xa(1 | l, { destroy: void 0 }, e, a === void 0 ? null : a)));
  }
  function ni(t, l, e, a) {
    var n = St();
    a = a === void 0 ? null : a;
    var u = n.memoizedState.inst;
    ct !== null && a !== null && pf(a, ct.memoizedState.deps)
      ? (n.memoizedState = xa(l, u, e, a))
      : ((X.flags |= t), (n.memoizedState = xa(1 | l, u, e, a)));
  }
  function a4(t, l) {
    c2(8390656, 8, t, l);
  }
  function zf(t, l) {
    ni(2048, 8, t, l);
  }
  function Br(t) {
    X.flags |= 4;
    var l = X.updateQueue;
    if (l === null) ((l = ei()), (X.updateQueue = l), (l.events = [t]));
    else {
      var e = l.events;
      e === null ? (l.events = [t]) : e.push(t);
    }
  }
  function y6(t) {
    var l = St().memoizedState;
    return (
      Br({ ref: l, nextImpl: t }),
      function () {
        if ((lt & 2) !== 0) throw Error(z(440));
        return l.impl.apply(void 0, arguments);
      }
    );
  }
  function g6(t, l) {
    return ni(4, 2, t, l);
  }
  function L6(t, l) {
    return ni(4, 4, t, l);
  }
  function C6(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function () {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return (
        (t = t()),
        (l.current = t),
        function () {
          l.current = null;
        }
      );
  }
  function p6(t, l, e) {
    ((e = e != null ? e.concat([t]) : null), ni(4, 4, C6.bind(null, l, t), e));
  }
  function xf() {}
  function b6(t, l) {
    var e = St();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    return l !== null && pf(l, a[1]) ? a[0] : ((e.memoizedState = [t, l]), t);
  }
  function S6(t, l) {
    var e = St();
    l = l === void 0 ? null : l;
    var a = e.memoizedState;
    if (l !== null && pf(l, a[1])) return a[0];
    if (((a = t()), Ae)) {
      G1(!0);
      try {
        t();
      } finally {
        G1(!1);
      }
    }
    return ((e.memoizedState = [a, l]), a);
  }
  function Nf(t, l, e) {
    return e === void 0 || ((T1 & 1073741824) !== 0 && (W & 261930) === 0)
      ? (t.memoizedState = l)
      : ((t.memoizedState = e), (t = m9()), (X.lanes |= t), (ce |= t), e);
  }
  function T6(t, l, e, a) {
    return Sl(e, l)
      ? e
      : ue.current !== null
        ? ((t = Nf(t, e, a)), Sl(t, l) || (zt = !0), t)
        : (T1 & 106) === 0 || ((T1 & 1073741824) !== 0 && (W & 261930) === 0)
          ? ((zt = !0), (t.memoizedState = e))
          : ((t = m9()), (X.lanes |= t), (ce |= t), l);
  }
  function E6(t, l, e, a, n) {
    var u = et.p;
    et.p = u !== 0 && 8 > u ? u : 8;
    var i = Y.T,
      c = {};
    ((c.types = i !== null ? i.types : null), (Y.T = c), Af(t, !1, l, e));
    try {
      var f = n(),
        o = Y.S;
      if (
        (o !== null && o(c, f), f !== null && typeof f == "object" && typeof f.then == "function")
      ) {
        var m = _r(f, a);
        Dn(t, l, m, bl(t));
      } else Dn(t, l, a, bl(t));
    } catch (y) {
      Dn(t, l, { then: function () {}, status: "rejected", reason: y }, bl());
    } finally {
      ((et.p = u), i !== null && c.types !== null && (i.types = c.types), (Y.T = i));
    }
  }
  function Zr() {}
  function yc(t, l, e, a) {
    if (t.tag !== 5) throw Error(z(476));
    var n = M6(t).queue;
    E6(
      t,
      n,
      l,
      be,
      e === null
        ? Zr
        : function () {
            return (w6(t), e(a));
          },
    );
  }
  function M6(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: be,
      baseState: be,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: E1,
        lastRenderedState: be,
      },
      next: null,
    };
    var e = {};
    return (
      (l.next = {
        memoizedState: e,
        baseState: e,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: E1,
          lastRenderedState: e,
        },
        next: null,
      }),
      (t.memoizedState = l),
      (t = t.alternate),
      t !== null && (t.memoizedState = l),
      l
    );
  }
  function w6(t) {
    var l = M6(t);
    (l.next === null && (l = t.alternate.memoizedState), Dn(t, l.next.queue, {}, bl()));
  }
  function Of() {
    return Vt(Ua);
  }
  function z6() {
    return St().memoizedState;
  }
  function x6() {
    return St().memoizedState;
  }
  function Yr(t) {
    for (var l = t.return; l !== null;) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = bl();
          t = $1(e);
          var a = F1(l, t, e);
          (a !== null && (sl(a, l, e), On(a, l, e)), (l = { cache: mf() }), (t.payload = l));
          return;
      }
      l = l.return;
    }
  }
  function qr(t, l, e) {
    var a = bl();
    ((e = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      ui(t) ? O6(l, e) : ((e = rf(t, l, e, a)), e !== null && (sl(e, t, a), A6(e, l, a))));
  }
  function N6(t, l, e) {
    var a = bl();
    Dn(t, l, e, a);
  }
  function Dn(t, l, e, a) {
    var n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (ui(t)) O6(l, n);
    else {
      var u = t.alternate;
      if (
        t.lanes === 0 &&
        (u === null || u.lanes === 0) &&
        ((u = l.lastRenderedReducer), u !== null)
      )
        try {
          var i = l.lastRenderedState,
            c = u(i, e);
          if (((n.hasEagerState = !0), (n.eagerState = c), Sl(c, i)))
            return (P2(t, l, n, 0), ft === null && I2(), !1);
        } catch {
        } finally {
        }
      if (((e = rf(t, l, n, a)), e !== null)) return (sl(e, t, a), A6(e, l, a), !0);
    }
    return !1;
  }
  function Af(t, l, e, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: Vf(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      ui(t))
    ) {
      if (l) throw Error(z(479));
    } else ((l = rf(t, e, a, 2)), l !== null && sl(l, t, 2));
  }
  function ui(t) {
    var l = t.alternate;
    return t === X || (l !== null && l === X);
  }
  function O6(t, l) {
    pa = A2 = !0;
    var e = t.pending;
    (e === null ? (l.next = l) : ((l.next = e.next), (e.next = l)), (t.pending = l));
  }
  function A6(t, l, e) {
    if ((e & 4194048) !== 0) {
      var a = l.lanes;
      ((a &= t.pendingLanes), (e |= a), (l.lanes = e), v7(t, e));
    }
  }
  var D2 = {
      readContext: Vt,
      use: ai,
      useCallback: pt,
      useContext: pt,
      useEffect: pt,
      useImperativeHandle: pt,
      useLayoutEffect: pt,
      useInsertionEffect: pt,
      useMemo: pt,
      useReducer: pt,
      useRef: pt,
      useState: pt,
      useDebugValue: pt,
      useDeferredValue: pt,
      useTransition: pt,
      useSyncExternalStore: pt,
      useId: pt,
      useHostTransitionStatus: pt,
      useFormState: pt,
      useActionState: pt,
      useOptimistic: pt,
      useMemoCache: pt,
      useCacheRefresh: pt,
      useEffectEvent: pt,
    },
    _6 = {
      readContext: Vt,
      use: ai,
      useCallback: function (t, l) {
        return ((el().memoizedState = [t, l === void 0 ? null : l]), t);
      },
      useContext: Vt,
      useEffect: a4,
      useImperativeHandle: function (t, l, e) {
        ((e = e != null ? e.concat([t]) : null), c2(4194308, 4, C6.bind(null, l, t), e));
      },
      useLayoutEffect: function (t, l) {
        return c2(4194308, 4, t, l);
      },
      useInsertionEffect: function (t, l) {
        c2(4, 2, t, l);
      },
      useMemo: function (t, l) {
        var e = el();
        l = l === void 0 ? null : l;
        var a = t();
        if (Ae) {
          G1(!0);
          try {
            t();
          } finally {
            G1(!1);
          }
        }
        return ((e.memoizedState = [a, l]), a);
      },
      useReducer: function (t, l, e) {
        var a = el();
        if (e !== void 0) {
          var n = e(l);
          if (Ae) {
            G1(!0);
            try {
              e(l);
            } finally {
              G1(!1);
            }
          }
        } else n = l;
        return (
          (a.memoizedState = a.baseState = n),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: n,
          }),
          (a.queue = t),
          (t = t.dispatch = qr.bind(null, X, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var l = el();
        return ((t = { current: t }), (l.memoizedState = t));
      },
      useState: function (t) {
        t = mc(t);
        var l = t.queue,
          e = N6.bind(null, X, l);
        return ((l.dispatch = e), [t.memoizedState, e]);
      },
      useDebugValue: xf,
      useDeferredValue: function (t, l) {
        var e = el();
        return Nf(e, t, l);
      },
      useTransition: function () {
        var t = mc(!1);
        return ((t = E6.bind(null, X, t.queue, !0, !1)), (el().memoizedState = t), [!1, t]);
      },
      useSyncExternalStore: function (t, l, e) {
        var a = X,
          n = el();
        if (K) {
          if (e === void 0) throw Error(z(407));
          e = e();
        } else {
          if (((e = l()), ft === null)) throw Error(z(349));
          (W & 127) !== 0 || u6(a, l, e);
        }
        n.memoizedState = e;
        var u = { value: e, getSnapshot: l };
        return (
          (n.queue = u),
          a4(c6.bind(null, a, u, t), [t]),
          (a.flags |= 2048),
          xa(9, { destroy: void 0 }, i6.bind(null, a, u, e, l), null),
          e
        );
      },
      useId: function () {
        var t = el(),
          l = ft.identifierPrefix;
        if (K) {
          var e = e1,
            a = l1;
          ((e = (a & ~(1 << (32 - pl(a) - 1))).toString(32) + e),
            (l = "_" + l + "R_" + e),
            (e = _2++),
            0 < e && (l += "H" + e.toString(32)),
            (l += "_"));
        } else ((e = Dr++), (l = "_" + l + "r_" + e.toString(32) + "_"));
        return (t.memoizedState = l);
      },
      useHostTransitionStatus: Of,
      useFormState: t4,
      useActionState: t4,
      useOptimistic: function (t) {
        var l = el();
        l.memoizedState = l.baseState = t;
        var e = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return ((l.queue = e), (l = Af.bind(null, X, !0, e)), (e.dispatch = l), [t, l]);
      },
      useMemoCache: Mf,
      useCacheRefresh: function () {
        return (el().memoizedState = Yr.bind(null, X));
      },
      useEffectEvent: function (t) {
        var l = el(),
          e = { impl: t };
        return (
          (l.memoizedState = e),
          function () {
            if ((lt & 2) !== 0) throw Error(z(440));
            return e.impl.apply(void 0, arguments);
          }
        );
      },
    },
    D6 = {
      readContext: Vt,
      use: ai,
      useCallback: b6,
      useContext: Vt,
      useEffect: zf,
      useImperativeHandle: p6,
      useInsertionEffect: g6,
      useLayoutEffect: L6,
      useMemo: S6,
      useReducer: i2,
      useRef: v6,
      useState: function () {
        return i2(E1);
      },
      useDebugValue: xf,
      useDeferredValue: function (t, l) {
        var e = St();
        return T6(e, ct.memoizedState, t, l);
      },
      useTransition: function () {
        var t = i2(E1)[0],
          l = St().memoizedState;
        return [typeof t == "boolean" ? t : fu(t), l];
      },
      useSyncExternalStore: n6,
      useId: z6,
      useHostTransitionStatus: Of,
      useFormState: l4,
      useActionState: l4,
      useOptimistic: function (t, l) {
        var e = St();
        return s6(e, ct, t, l);
      },
      useMemoCache: Mf,
      useCacheRefresh: x6,
      useEffectEvent: y6,
    },
    Gr = {
      readContext: Vt,
      use: ai,
      useCallback: b6,
      useContext: Vt,
      useEffect: zf,
      useImperativeHandle: p6,
      useInsertionEffect: g6,
      useLayoutEffect: L6,
      useMemo: S6,
      useReducer: w0,
      useRef: v6,
      useState: function () {
        return w0(E1);
      },
      useDebugValue: xf,
      useDeferredValue: function (t, l) {
        var e = St();
        return ct === null ? Nf(e, t, l) : T6(e, ct.memoizedState, t, l);
      },
      useTransition: function () {
        var t = w0(E1)[0],
          l = St().memoizedState;
        return [typeof t == "boolean" ? t : fu(t), l];
      },
      useSyncExternalStore: n6,
      useId: z6,
      useHostTransitionStatus: Of,
      useFormState: e4,
      useActionState: e4,
      useOptimistic: function (t, l) {
        var e = St();
        return ct !== null ? s6(e, ct, t, l) : ((e.baseState = t), [t, e.queue.dispatch]);
      },
      useMemoCache: Mf,
      useCacheRefresh: x6,
      useEffectEvent: y6,
    };
  function z0(t, l, e, a) {
    ((l = t.memoizedState),
      (e = e(a, l)),
      (e = e == null ? l : ot({}, l, e)),
      (t.memoizedState = e),
      t.lanes === 0 && (t.updateQueue.baseState = e));
  }
  var gc = {
    enqueueSetState: function (t, l, e) {
      t = t._reactInternals;
      var a = bl(),
        n = $1(a);
      ((n.payload = l),
        e != null && (n.callback = e),
        (l = F1(t, n, a)),
        l !== null && (sl(l, t, a), On(l, t, a)));
    },
    enqueueReplaceState: function (t, l, e) {
      t = t._reactInternals;
      var a = bl(),
        n = $1(a);
      ((n.tag = 1),
        (n.payload = l),
        e != null && (n.callback = e),
        (l = F1(t, n, a)),
        l !== null && (sl(l, t, a), On(l, t, a)));
    },
    enqueueForceUpdate: function (t, l) {
      t = t._reactInternals;
      var e = bl(),
        a = $1(e);
      ((a.tag = 2),
        l != null && (a.callback = l),
        (l = F1(t, a, e)),
        l !== null && (sl(l, t, e), On(l, t, e)));
    },
  };
  function n4(t, l, e, a, n, u, i) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, u, i)
        : l.prototype && l.prototype.isPureReactComponent
          ? !Vn(e, a) || !Vn(n, u)
          : !0
    );
  }
  function u4(t, l, e, a) {
    ((t = l.state),
      typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, a),
      typeof l.UNSAFE_componentWillReceiveProps == "function" &&
        l.UNSAFE_componentWillReceiveProps(e, a),
      l.state !== t && gc.enqueueReplaceState(l, l.state, null));
  }
  function _e(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var a in l) a !== "ref" && (e[a] = l[a]);
    }
    if ((t = t.defaultProps)) {
      e === l && (e = ot({}, e));
      for (var n in t) e[n] === void 0 && (e[n] = t[n]);
    }
    return e;
  }
  function H6(t) {
    T2(t);
  }
  function U6(t) {
    console.error(t);
  }
  function R6(t) {
    T2(t);
  }
  function H2(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function i4(t, l, e) {
    try {
      var a = t.onCaughtError;
      a(e.value, { componentStack: e.stack, errorBoundary: l.tag === 1 ? l.stateNode : null });
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  function Lc(t, l, e) {
    return (
      (e = $1(e)),
      (e.tag = 3),
      (e.payload = { element: null }),
      (e.callback = function () {
        H2(t, l);
      }),
      e
    );
  }
  function B6(t) {
    return ((t = $1(t)), (t.tag = 3), t);
  }
  function Z6(t, l, e, a) {
    var n = e.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var u = a.value;
      ((t.payload = function () {
        return n(u);
      }),
        (t.callback = function () {
          i4(l, e, a);
        }));
    }
    var i = e.stateNode;
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (t.callback = function () {
        (i4(l, e, a),
          typeof n != "function" && (P1 === null ? (P1 = new Set([this])) : P1.add(this)));
        var c = a.stack;
        this.componentDidCatch(a.value, { componentStack: c !== null ? c : "" });
      });
  }
  function Vr(t, l, e, a, n) {
    if (((e.flags |= 32768), a !== null && typeof a == "object" && typeof a.then == "function")) {
      if (((l = e.alternate), l !== null && ze(l, e, n, !0), (e = Kt.current), e !== null)) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return (
              Wt === null ? V2() : e.alternate === null && bt === 0 && (bt = 3),
              (e.flags &= -257),
              (e.flags |= 65536),
              (e.lanes = n),
              a === x2
                ? (e.flags |= 16384)
                : ((l = e.updateQueue),
                  l === null ? (e.updateQueue = new Set([a])) : l.add(a),
                  H0(t, a, n)),
              !1
            );
          case 22:
            return (
              (e.flags |= 65536),
              a === x2
                ? (e.flags |= 16384)
                : ((l = e.updateQueue),
                  l === null
                    ? ((l = { transitions: null, markerInstances: null, retryQueue: new Set([a]) }),
                      (e.updateQueue = l))
                    : ((e = l.retryQueue), e === null ? (l.retryQueue = new Set([a])) : e.add(a)),
                  H0(t, a, n)),
              !1
            );
        }
        throw Error(z(435, e.tag));
      }
      return (H0(t, a, n), V2(), !1);
    }
    if (K)
      return (
        (l = Kt.current),
        l !== null
          ? ((l.flags & 65536) === 0 && (l.flags |= 256),
            (l.flags |= 65536),
            (l.lanes = n),
            a !== ic && ((t = Error(z(422), { cause: a })), jn(Dl(t, e))))
          : (a !== ic && ((l = Error(z(423), { cause: a })), jn(Dl(l, e))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (n &= -n),
            (t.lanes |= n),
            (a = Dl(a, e)),
            (n = Lc(t.stateNode, a, n)),
            M0(t, n),
            bt !== 4 && (bt = 2)),
        !1
      );
    var u = Error(z(520), { cause: a });
    if (((u = Dl(u, e)), Bn === null ? (Bn = [u]) : Bn.push(u), bt !== 4 && (bt = 2), l === null))
      return !0;
    ((a = Dl(a, e)), (e = l));
    do {
      switch (e.tag) {
        case 3:
          return (
            (e.flags |= 65536),
            (t = n & -n),
            (e.lanes |= t),
            (t = Lc(e.stateNode, a, t)),
            M0(e, t),
            !1
          );
        case 1:
          if (
            ((l = e.type),
            (u = e.stateNode),
            (e.flags & 128) === 0 &&
              (typeof l.getDerivedStateFromError == "function" ||
                (u !== null &&
                  typeof u.componentDidCatch == "function" &&
                  (P1 === null || !P1.has(u)))))
          )
            return (
              (e.flags |= 65536),
              (n &= -n),
              (e.lanes |= n),
              (n = B6(n)),
              Z6(n, t, e, a),
              M0(e, n),
              !1
            );
          break;
        case 22:
          if (e.memoizedState !== null) return ((e.flags |= 65536), !1);
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var _f = Error(z(461)),
    zt = !1;
  function xt(t, l, e, a) {
    l.child = t === null ? I7(l, null, e, a) : Oe(l, t.child, e, a);
  }
  function c4(t, l, e, a, n) {
    e = e.render;
    var u = l.ref;
    if ("ref" in a) {
      var i = {};
      for (var c in a) c !== "ref" && (i[c] = a[c]);
    } else i = a;
    return (
      xe(l),
      (a = bf(t, l, e, i, u, n)),
      (c = Sf()),
      t !== null && !zt
        ? (Tf(t, l, n), M1(t, l, n))
        : (K && c && ti(l), (l.flags |= 1), xt(t, l, a, n), l.child)
    );
  }
  function f4(t, l, e, a, n) {
    if (t === null) {
      var u = e.type;
      return typeof u == "function" && !df(u) && u.defaultProps === void 0 && e.compare === null
        ? ((l.tag = 15), (l.type = u), Y6(t, l, u, a, n))
        : ((t = a2(e.type, null, a, l, l.mode, n)), (t.ref = l.ref), (t.return = l), (l.child = t));
    }
    if (((u = t.child), !Hf(t, n))) {
      var i = u.memoizedProps;
      if (((e = e.compare), (e = e !== null ? e : Vn), e(i, a) && t.ref === l.ref))
        return M1(t, l, n);
    }
    return ((l.flags |= 1), (t = C1(u, a)), (t.ref = l.ref), (t.return = l), (l.child = t));
  }
  function Y6(t, l, e, a, n) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Vn(u, a) && t.ref === l.ref)
        if (((zt = !1), (l.pendingProps = a = u), Hf(t, n))) (t.flags & 131072) !== 0 && (zt = !0);
        else return ((l.lanes = t.lanes), M1(t, l, n));
    }
    return Cc(t, l, e, a, n);
  }
  function q6(t, l, e, a) {
    var n = a.children,
      u = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        l.stateNode === null &&
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((l.flags & 128) !== 0) {
        if (((u = u !== null ? u.baseLanes | e : e), t !== null)) {
          for (a = l.child = t.child, n = 0; a !== null;)
            ((n = n | a.lanes | a.childLanes), (a = a.sibling));
          a = n & ~u;
        } else ((a = 0), (l.child = null));
        return o4(t, l, u, e, a);
      }
      if ((e & 536870912) !== 0)
        ((l.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && u2(l, u !== null ? u.cachePool : null),
          u !== null ? W3(l, u) : dc(),
          l6(l));
      else return ((a = l.lanes = 536870912), o4(t, l, u !== null ? u.baseLanes | e : e, e, a));
    } else
      u !== null
        ? (u2(l, u.cachePool), W3(l, u), I1(), (l.memoizedState = null))
        : (t !== null && u2(l, null), dc(), I1());
    return (xt(t, l, n, e), l.child);
  }
  function Hn(t, l) {
    return (
      (t !== null && t.tag === 22) ||
        l.stateNode !== null ||
        (l.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      l.sibling
    );
  }
  function o4(t, l, e, a, n) {
    var u = vf();
    return (
      (u = u === null ? null : { parent: wt._currentValue, pool: u }),
      (l.memoizedState = { baseLanes: e, cachePool: u }),
      t !== null && u2(l, null),
      dc(),
      l6(l),
      t !== null && ze(t, l, a, !0),
      (l.childLanes = n),
      null
    );
  }
  function f2(t, l) {
    return (
      (l = ii({ mode: l.mode, children: l.children }, t.mode)),
      (l.ref = t.ref),
      (t.child = l),
      (l.return = t),
      l
    );
  }
  function s4(t, l, e) {
    return (
      Oe(l, t.child, null, e),
      (t = f2(l, l.pendingProps)),
      (t.flags |= 2),
      vl(l),
      (l.memoizedState = null),
      t
    );
  }
  function Xr(t, l, e) {
    var a = l.pendingProps,
      n = (l.flags & 128) !== 0;
    if (((l.flags &= -129), t === null)) {
      if (K) {
        if (a.mode === "hidden")
          return (
            (t = f2(l, a)),
            (l.lanes = 536870912),
            (t.memoizedState = { baseLanes: 0, cachePool: null }),
            Hn(null, t)
          );
        if (
          (hc(l),
          (t = ht)
            ? ((t = q9(t, Hl)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: ae !== null ? { id: l1, overflow: e1 } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = Q7(t)),
                (e.return = l),
                (l.child = e),
                (Bt = l),
                (ht = null)))
            : (t = null),
          t === null)
        )
          throw ne(l);
        return ((l.lanes = 536870912), null);
      }
      return f2(l, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var i = u.dehydrated;
      if ((hc(l), n))
        if (l.flags & 256) ((l.flags &= -257), (l = s4(t, l, e)));
        else if (l.memoizedState !== null) ((l.child = t.child), (l.flags |= 128), (l = null));
        else throw Error(z(558));
      else if ((zt || ze(t, l, e, !1), (n = (e & t.childLanes) !== 0), zt || n)) {
        if (ue.current === null) {
          if (((a = ft), a !== null && ((i = y7(a, e)), i !== 0 && i !== u.retryLane)))
            throw ((u.retryLane = i), Be(t, i), sl(a, t, i), _f);
          V2();
        }
        l = s4(t, l, e);
      } else
        ((t = u.treeContext),
          (ht = Ul(i.nextSibling)),
          (Bt = l),
          (K = !0),
          (k1 = null),
          (Hl = !1),
          t !== null && J7(l, t),
          (l = f2(l, a)),
          (l.flags |= 134221824));
      return l;
    }
    return (
      (t = C1(t.child, { mode: a.mode, children: a.children })),
      (t.ref = l.ref),
      (l.child = t),
      (t.return = l),
      t
    );
  }
  function ta(t, l) {
    var e = l.ref;
    if (e === null) t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object") throw Error(z(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function Cc(t, l, e, a, n) {
    return (
      xe(l),
      (e = bf(t, l, e, a, void 0, n)),
      (a = Sf()),
      t !== null && !zt
        ? (Tf(t, l, n), M1(t, l, n))
        : (K && a && ti(l), (l.flags |= 1), xt(t, l, e, n), l.child)
    );
  }
  function r4(t, l, e, a, n, u) {
    return (
      xe(l),
      (l.updateQueue = null),
      (e = a6(l, a, e, n)),
      e6(t),
      (a = Sf()),
      t !== null && !zt
        ? (Tf(t, l, u), M1(t, l, u))
        : (K && a && ti(l), (l.flags |= 1), xt(t, l, e, u), l.child)
    );
  }
  function d4(t, l, e, a, n) {
    if ((xe(l), l.stateNode === null)) {
      var u = ra,
        i = e.contextType;
      (typeof i == "object" && i !== null && (u = Vt(i)),
        (u = new e(a, u)),
        (l.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null),
        (u.updater = gc),
        (l.stateNode = u),
        (u._reactInternals = l),
        (u = l.stateNode),
        (u.props = a),
        (u.state = l.memoizedState),
        (u.refs = {}),
        gf(l),
        (i = e.contextType),
        (u.context = typeof i == "object" && i !== null ? Vt(i) : ra),
        (u.state = l.memoizedState),
        (i = e.getDerivedStateFromProps),
        typeof i == "function" && (z0(l, e, i, a), (u.state = l.memoizedState)),
        typeof e.getDerivedStateFromProps == "function" ||
          typeof u.getSnapshotBeforeUpdate == "function" ||
          (typeof u.UNSAFE_componentWillMount != "function" &&
            typeof u.componentWillMount != "function") ||
          ((i = u.state),
          typeof u.componentWillMount == "function" && u.componentWillMount(),
          typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(),
          i !== u.state && gc.enqueueReplaceState(u, u.state, null),
          _n(l, a, u, n),
          An(),
          (u.state = l.memoizedState)),
        typeof u.componentDidMount == "function" && (l.flags |= 4194308),
        (a = !0));
    } else if (t === null) {
      u = l.stateNode;
      var c = l.memoizedProps,
        f = _e(e, c);
      u.props = f;
      var o = u.context,
        m = e.contextType;
      ((i = ra), typeof m == "object" && m !== null && (i = Vt(m)));
      var y = e.getDerivedStateFromProps;
      ((m = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function"),
        (c = l.pendingProps !== c),
        m ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((c || o !== i) && u4(l, u, a, i)),
        (Y1 = !1));
      var s = l.memoizedState;
      ((u.state = s),
        _n(l, a, u, n),
        An(),
        (o = l.memoizedState),
        c || s !== o || Y1
          ? (typeof y == "function" && (z0(l, e, y, a), (o = l.memoizedState)),
            (f = Y1 || n4(l, e, f, a, s, o, i))
              ? (m ||
                  (typeof u.UNSAFE_componentWillMount != "function" &&
                    typeof u.componentWillMount != "function") ||
                  (typeof u.componentWillMount == "function" && u.componentWillMount(),
                  typeof u.UNSAFE_componentWillMount == "function" &&
                    u.UNSAFE_componentWillMount()),
                typeof u.componentDidMount == "function" && (l.flags |= 4194308))
              : (typeof u.componentDidMount == "function" && (l.flags |= 4194308),
                (l.memoizedProps = a),
                (l.memoizedState = o)),
            (u.props = a),
            (u.state = o),
            (u.context = i),
            (a = f))
          : (typeof u.componentDidMount == "function" && (l.flags |= 4194308), (a = !1)));
    } else {
      ((u = l.stateNode),
        sc(t, l),
        (i = l.memoizedProps),
        (m = _e(e, i)),
        (u.props = m),
        (y = l.pendingProps),
        (s = u.context),
        (o = e.contextType),
        (f = ra),
        typeof o == "object" && o !== null && (f = Vt(o)),
        (c = e.getDerivedStateFromProps),
        (o = typeof c == "function" || typeof u.getSnapshotBeforeUpdate == "function") ||
          (typeof u.UNSAFE_componentWillReceiveProps != "function" &&
            typeof u.componentWillReceiveProps != "function") ||
          ((i !== y || s !== f) && u4(l, u, a, f)),
        (Y1 = !1),
        (s = l.memoizedState),
        (u.state = s),
        _n(l, a, u, n),
        An());
      var r = l.memoizedState;
      i !== y || s !== r || Y1 || (t !== null && t.dependencies !== null && z2(t.dependencies))
        ? (typeof c == "function" && (z0(l, e, c, a), (r = l.memoizedState)),
          (m =
            Y1 ||
            n4(l, e, m, a, s, r, f) ||
            (t !== null && t.dependencies !== null && z2(t.dependencies)))
            ? (o ||
                (typeof u.UNSAFE_componentWillUpdate != "function" &&
                  typeof u.componentWillUpdate != "function") ||
                (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, r, f),
                typeof u.UNSAFE_componentWillUpdate == "function" &&
                  u.UNSAFE_componentWillUpdate(a, r, f)),
              typeof u.componentDidUpdate == "function" && (l.flags |= 4),
              typeof u.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024))
            : (typeof u.componentDidUpdate != "function" ||
                (i === t.memoizedProps && s === t.memoizedState) ||
                (l.flags |= 4),
              typeof u.getSnapshotBeforeUpdate != "function" ||
                (i === t.memoizedProps && s === t.memoizedState) ||
                (l.flags |= 1024),
              (l.memoizedProps = a),
              (l.memoizedState = r)),
          (u.props = a),
          (u.state = r),
          (u.context = f),
          (a = m))
        : (typeof u.componentDidUpdate != "function" ||
            (i === t.memoizedProps && s === t.memoizedState) ||
            (l.flags |= 4),
          typeof u.getSnapshotBeforeUpdate != "function" ||
            (i === t.memoizedProps && s === t.memoizedState) ||
            (l.flags |= 1024),
          (a = !1));
    }
    return (
      (u = a),
      ta(t, l),
      (a = (l.flags & 128) !== 0),
      u || a
        ? ((u = l.stateNode),
          (e = a && typeof e.getDerivedStateFromError != "function" ? null : u.render()),
          (l.flags |= 1),
          t !== null && a
            ? ((l.child = Oe(l, t.child, null, n)), (l.child = Oe(l, null, e, n)))
            : xt(t, l, e, n),
          (l.memoizedState = u.state),
          (t = l.child))
        : (t = M1(t, l, n)),
      t
    );
  }
  function h4(t, l, e, a) {
    return (we(), (l.flags |= 256), xt(t, l, e, a), l.child);
  }
  var pc = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function bc(t) {
    return { baseLanes: t, cachePool: $7() };
  }
  function Sc(t, l, e) {
    return ((t = t !== null ? t.childLanes & ~e : 0), l && (t |= gl), t);
  }
  function G6(t, l, e) {
    var a = l.pendingProps,
      n = !1,
      u = (l.flags & 128) !== 0,
      i;
    if (
      ((i = u) || (i = t !== null && t.memoizedState === null ? !1 : (jt.current & 2) !== 0),
      i && ((n = !0), (l.flags &= -129)),
      (i = (l.flags & 32) !== 0),
      (l.flags &= -33),
      t === null)
    ) {
      if (K) {
        if (
          (n ? W1(l) : I1(),
          (t = ht)
            ? ((t = q9(t, Hl)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((l.memoizedState = {
                  dehydrated: t,
                  treeContext: ae !== null ? { id: l1, overflow: e1 } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (e = Q7(t)),
                (e.return = l),
                (l.child = e),
                (Bt = l),
                (ht = null)))
            : (t = null),
          t === null)
        )
          throw ne(l);
        return (Kf(t) ? (l.lanes = 32) : (l.lanes = 536870912), null);
      }
      return (
        (u = a.children),
        (a = a.fallback),
        n
          ? (I1(),
            (n = l.mode),
            (u = ii({ mode: "hidden", children: u }, n)),
            (a = Se(a, n, e, null)),
            (u.return = l),
            (a.return = l),
            (u.sibling = a),
            (l.child = u),
            (a = l.child),
            (a.memoizedState = bc(e)),
            (a.childLanes = Sc(t, i, e)),
            (l.memoizedState = pc),
            Hn(null, a))
          : (W1(l), Df(l, u))
      );
    }
    var c = t.memoizedState;
    if (c !== null) {
      var f = c.dehydrated;
      if (f !== null) return jr(t, l, u, i, a, f, c, e);
    }
    return n
      ? (I1(),
        (n = a.fallback),
        (u = l.mode),
        (c = t.child),
        (f = c.sibling),
        (a = C1(c, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = c.subtreeFlags & 1206910976),
        f !== null ? (n = C1(f, n)) : ((n = Se(n, u, e, null)), (n.flags |= 2)),
        (n.return = l),
        (a.return = l),
        (a.sibling = n),
        (l.child = a),
        Hn(null, a),
        (a = l.child),
        (n = t.child.memoizedState),
        n === null
          ? (n = bc(e))
          : ((u = n.cachePool),
            u !== null
              ? ((c = wt._currentValue), (u = u.parent !== c ? { parent: c, pool: c } : u))
              : (u = $7()),
            (n = { baseLanes: n.baseLanes | e, cachePool: u })),
        (a.memoizedState = n),
        (a.childLanes = Sc(t, i, e)),
        (l.memoizedState = pc),
        Hn(t.child, a))
      : (W1(l),
        (e = t.child),
        (t = e.sibling),
        (e = C1(e, { mode: "visible", children: a.children })),
        (e.return = l),
        (e.sibling = null),
        t !== null &&
          ((i = l.deletions), i === null ? ((l.deletions = [t]), (l.flags |= 16)) : i.push(t)),
        (l.child = e),
        (l.memoizedState = null),
        e);
  }
  function Df(t, l) {
    return ((l = ii({ mode: "visible", children: l }, t.mode)), (l.return = t), (t.child = l));
  }
  function ii(t, l) {
    return ((t = ol(22, t, null, l)), (t.lanes = 0), t);
  }
  function Xu(t, l, e) {
    return (
      Oe(l, t.child, null, e),
      (t = Df(l, l.pendingProps.children)),
      (t.flags |= 2),
      (l.memoizedState = null),
      t
    );
  }
  function jr(t, l, e, a, n, u, i, c) {
    if (e)
      return l.flags & 256
        ? (W1(l), (l.flags &= -257), Xu(t, l, c))
        : l.memoizedState !== null
          ? (I1(), (l.child = t.child), (l.flags |= 128), null)
          : (I1(),
            (u = n.fallback),
            (i = l.mode),
            (n = ii({ mode: "visible", children: n.children }, i)),
            (u = Se(u, i, c, null)),
            (u.flags |= 2),
            (n.return = l),
            (u.return = l),
            (n.sibling = u),
            (l.child = n),
            Oe(l, t.child, null, c),
            (n = l.child),
            (n.memoizedState = bc(c)),
            (n.childLanes = Sc(t, a, c)),
            (l.memoizedState = pc),
            Hn(null, n));
    if ((W1(l), Kf(u))) {
      if (((a = u.nextSibling && u.nextSibling.dataset), a)) var f = a.dgst;
      return (
        (a = f),
        a !== "" &&
          ((n = Error(z(419))),
          (n.stack = ""),
          (n.digest = a),
          jn({ value: n, source: null, stack: null })),
        Xu(t, l, c)
      );
    }
    if ((zt || ze(t, l, c, !1), (a = (c & t.childLanes) !== 0), zt || a)) {
      if (ue.current !== null) return Xu(t, l, c);
      if (((a = ft), a !== null && ((n = y7(a, c)), n !== 0 && n !== i.retryLane)))
        throw ((i.retryLane = n), Be(t, n), sl(a, t, n), _f);
      return (Jc(u) || V2(), Xu(t, l, c));
    }
    return Jc(u)
      ? ((l.flags |= 192), (l.child = t.child), null)
      : ((t = i.treeContext),
        (ht = Ul(u.nextSibling)),
        (Bt = l),
        (K = !0),
        (k1 = null),
        (Hl = !1),
        t !== null && J7(l, t),
        (l = Df(l, n.children)),
        (l.flags |= 134221824),
        l);
  }
  function m4(t, l, e) {
    t.lanes |= l;
    var a = t.alternate;
    (a !== null && (a.lanes |= l), n2(t.return, l, e));
  }
  function v4(t) {
    for (var l = null; t !== null;) {
      var e = t.alternate;
      (e !== null && O2(e) === null && (l = t), (t = t.sibling));
    }
    return l;
  }
  function ju(t, l, e, a, n, u) {
    var i = t.memoizedState;
    i === null
      ? (t.memoizedState = {
          isBackwards: l,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: e,
          tailMode: n,
          treeForkCount: u,
        })
      : ((i.isBackwards = l),
        (i.rendering = null),
        (i.renderingStartTime = 0),
        (i.last = a),
        (i.tail = e),
        (i.tailMode = n),
        (i.treeForkCount = u));
  }
  function x0(t) {
    var l = t.child;
    for (t.child = null; l !== null;) {
      var e = l.sibling;
      ((l.sibling = t.child), (t.child = l), (l = e));
    }
  }
  function Tc(t, l, e) {
    var a = l.pendingProps,
      n = a.revealOrder,
      u = a.tail;
    a = a.children;
    var i = jt.current;
    if (l.flags & 128) return (Kn(l, i), null);
    var c = (i & 2) !== 0;
    if (
      (c ? ((i = (i & 1) | 2), (l.flags |= 128)) : (i &= 1),
      Kn(l, i),
      n === "backwards" && t !== null ? (x0(t), xt(t, l, a, e), x0(t)) : xt(t, l, a, e),
      (a = K ? Xn : 0),
      !c && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = l.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && m4(t, e, l);
        else if (t.tag === 19) m4(t, e, l);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === l) break t;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    switch (n) {
      case "backwards":
        ((e = v4(l.child)),
          e === null
            ? ((n = l.child), (l.child = null))
            : ((n = e.sibling), (e.sibling = null), x0(l)),
          ju(l, !0, n, null, u, a));
        break;
      case "unstable_legacy-backwards":
        for (e = null, n = l.child, l.child = null; n !== null;) {
          if (((t = n.alternate), t !== null && O2(t) === null)) {
            l.child = n;
            break;
          }
          ((t = n.sibling), (n.sibling = e), (e = n), (n = t));
        }
        ju(l, !0, e, null, u, a);
        break;
      case "together":
        ju(l, !1, null, null, void 0, a);
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        ((e = v4(l.child)),
          e === null ? ((n = l.child), (l.child = null)) : ((n = e.sibling), (e.sibling = null)),
          ju(l, !1, n, e, u, a));
    }
    return l.child;
  }
  function y4(t, l, e) {
    var a = l.pendingProps;
    return (X1(l, l.type, a.value), xt(t, l, a.children, e), l.child);
  }
  function M1(t, l, e) {
    if (
      (t !== null && (l.dependencies = t.dependencies), (ce |= l.lanes), (e & l.childLanes) === 0)
    )
      if (t !== null) {
        if ((ze(t, l, e, !1), (e & l.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && l.child !== t.child) throw Error(z(153));
    if (l.child !== null) {
      for (t = l.child, e = C1(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null;)
        ((t = t.sibling), (e = e.sibling = C1(t, t.pendingProps)), (e.return = l));
      e.sibling = null;
    }
    return l.child;
  }
  function Hf(t, l) {
    return (t.lanes & l) !== 0 ? !0 : ((t = t.dependencies), !!(t !== null && z2(t)));
  }
  function Qr(t, l, e) {
    switch (l.tag) {
      case 3:
        (C2(l, l.stateNode.containerInfo), X1(l, wt, t.memoizedState.cache), we());
        break;
      case 27:
      case 5:
        F0(l);
        break;
      case 4:
        C2(l, l.stateNode.containerInfo);
        break;
      case 10:
        X1(l, l.type, l.memoizedProps.value);
        break;
      case 31:
        if (l.memoizedState !== null) return ((l.flags |= 128), hc(l), null);
        break;
      case 13:
        var a = l.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null) return (W1(l), (l.flags |= 128), null);
          a = ze(t, l, e, !1);
          var n = l.child.childLanes;
          return a || (e & n) !== 0
            ? G6(t, l, e)
            : (W1(l), (t = M1(t, l, e)), t !== null ? t.sibling : null);
        }
        W1(l);
        break;
      case 19:
        if (l.flags & 128) return Tc(t, l, e);
        if (
          ((n = (t.flags & 128) !== 0),
          (a = (e & l.childLanes) !== 0),
          a || (ze(t, l, e, !1), (a = (e & l.childLanes) !== 0)),
          n)
        ) {
          if (a) return Tc(t, l, e);
          l.flags |= 128;
        }
        if (
          ((n = l.memoizedState),
          n !== null && ((n.rendering = null), (n.tail = null), (n.lastEffect = null)),
          Kn(l, jt.current),
          a)
        )
          break;
        return null;
      case 22:
        return ((l.lanes = 0), q6(t, l, e, l.pendingProps));
      case 24:
        X1(l, wt, t.memoizedState.cache);
    }
    return M1(t, l, e);
  }
  function V6(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps) zt = !0;
      else {
        if (!Hf(t, e) && (l.flags & 128) === 0) return ((zt = !1), Qr(t, l, e));
        zt = (t.flags & 131072) !== 0;
      }
    else ((zt = !1), K && (l.flags & 1048576) !== 0 && K7(l, Xn, l.index));
    switch (((l.lanes = 0), l.tag)) {
      case 16:
        t: {
          var a = l.pendingProps;
          if (((t = ge(l.elementType)), (l.type = t), typeof t == "function"))
            df(t)
              ? ((a = _e(t, a)), (l.tag = 1), (l = d4(null, l, t, a, e)))
              : ((l.tag = 0), (l = Cc(null, l, t, a, e)));
          else {
            if (t != null) {
              var n = t.$$typeof;
              if (n === Ic) {
                ((l.tag = 11), (l = c4(null, l, t, a, e)));
                break t;
              } else if (n === Pc) {
                ((l.tag = 14), (l = f4(null, l, t, a, e)));
                break t;
              } else if (n === Pl) {
                ((l.tag = 10), (l.type = t), (l = y4(null, l, e)));
                break t;
              }
            }
            throw ((l = k0(t) || t), Error(z(306, l, "")));
          }
        }
        return l;
      case 0:
        return Cc(t, l, l.type, l.pendingProps, e);
      case 1:
        return ((a = l.type), (n = _e(a, l.pendingProps)), d4(t, l, a, n, e));
      case 3:
        t: {
          if ((C2(l, l.stateNode.containerInfo), t === null)) throw Error(z(387));
          a = l.pendingProps;
          var u = l.memoizedState;
          ((n = u.element), sc(t, l), _n(l, a, null, e));
          var i = l.memoizedState;
          if (
            ((a = i.cache),
            X1(l, wt, a),
            a !== u.cache && fc(l, [wt], e, !0),
            An(),
            (a = i.element),
            u.isDehydrated)
          )
            if (
              ((u = { element: a, isDehydrated: !1, cache: i.cache }),
              (l.updateQueue.baseState = u),
              (l.memoizedState = u),
              l.flags & 256)
            ) {
              l = h4(t, l, a, e);
              break t;
            } else if (a !== n) {
              ((n = Dl(Error(z(424)), l)), jn(n), (l = h4(t, l, a, e)));
              break t;
            } else {
              switch (((t = l.stateNode.containerInfo), t.nodeType)) {
                case 9:
                  t = t.body;
                  break;
                default:
                  t = t.nodeName === "HTML" ? t.ownerDocument.body : t;
              }
              for (
                ht = Ul(t.firstChild),
                  Bt = l,
                  K = !0,
                  k1 = null,
                  Hl = !0,
                  e = I7(l, null, a, e),
                  l.child = e;
                e;
              )
                ((e.flags = (e.flags & -3) | 134221824), (e = e.sibling));
            }
          else {
            if ((we(), a === n)) {
              l = M1(t, l, e);
              break t;
            }
            xt(t, l, a, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return (
          ta(t, l),
          t === null
            ? (e = X4(l.type, null, l.pendingProps, null))
              ? (l.memoizedState = e)
              : K || (l.stateNode = A9(l.type, l.pendingProps, J1.current, l))
            : (l.memoizedState = X4(l.type, t.memoizedProps, l.pendingProps, t.memoizedState)),
          null
        );
      case 27:
        return (
          F0(l),
          t === null &&
            K &&
            ((a = l.stateNode = G9(l.type, l.pendingProps, J1.current)),
            (Bt = l),
            (Hl = !0),
            (n = ht),
            oe(l.type) ? ((kc = n), (ht = Ul(a.firstChild))) : (ht = n)),
          xt(t, l, l.pendingProps.children, e),
          ta(t, l),
          t === null && (l.flags |= 4194304),
          l.child
        );
      case 5:
        return (
          t === null &&
            K &&
            ((n = a = ht) &&
              ((a = Bd(a, l.type, l.pendingProps, Hl)),
              a !== null
                ? ((l.stateNode = a), (Bt = l), (ht = Ul(a.firstChild)), (Hl = !1), (n = !0))
                : (n = !1)),
            n || ne(l)),
          F0(l),
          (n = l.type),
          (u = l.pendingProps),
          (i = t !== null ? t.memoizedProps : null),
          (a = u.children),
          jc(n, u) ? (a = null) : i !== null && jc(n, i) && (l.flags |= 32),
          l.memoizedState !== null && ((n = bf(t, l, Hr, null, null, e)), (Ua._currentValue = n)),
          ta(t, l),
          xt(t, l, a, e),
          l.child
        );
      case 6:
        return (
          t === null &&
            K &&
            ((t = e = ht) &&
              ((e = Zd(e, l.pendingProps, Hl)),
              e !== null ? ((l.stateNode = e), (Bt = l), (ht = null), (t = !0)) : (t = !1)),
            t || ne(l)),
          null
        );
      case 13:
        return G6(t, l, e);
      case 4:
        return (
          C2(l, l.stateNode.containerInfo),
          (a = l.pendingProps),
          t === null ? (l.child = Oe(l, null, a, e)) : xt(t, l, a, e),
          l.child
        );
      case 11:
        return c4(t, l, l.type, l.pendingProps, e);
      case 7:
        return ((a = l.pendingProps), ta(t, l), xt(t, l, a, e), l.child);
      case 8:
        return (xt(t, l, l.pendingProps.children, e), l.child);
      case 12:
        return (xt(t, l, l.pendingProps.children, e), l.child);
      case 10:
        return y4(t, l, e);
      case 9:
        return (
          (n = l.type._context),
          (a = l.pendingProps.children),
          xe(l),
          (n = Vt(n)),
          (a = a(n)),
          (l.flags |= 1),
          xt(t, l, a, e),
          l.child
        );
      case 14:
        return f4(t, l, l.type, l.pendingProps, e);
      case 15:
        return Y6(t, l, l.type, l.pendingProps, e);
      case 19:
        return Tc(t, l, e);
      case 31:
        return Xr(t, l, e);
      case 22:
        return q6(t, l, e, l.pendingProps);
      case 24:
        return (
          xe(l),
          (a = Vt(wt)),
          t === null
            ? ((n = vf()),
              n === null &&
                ((n = ft),
                (u = mf()),
                (n.pooledCache = u),
                u.refCount++,
                u !== null && (n.pooledCacheLanes |= e),
                (n = u)),
              (l.memoizedState = { parent: a, cache: n }),
              gf(l),
              X1(l, wt, n))
            : ((t.lanes & e) !== 0 && (sc(t, l), _n(l, null, null, e), An()),
              (n = t.memoizedState),
              (u = l.memoizedState),
              n.parent !== a
                ? ((n = { parent: a, cache: a }),
                  (l.memoizedState = n),
                  l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = n),
                  X1(l, wt, a))
                : ((a = u.cache), X1(l, wt, a), a !== n.cache && fc(l, [wt], e, !0))),
          xt(t, l, l.pendingProps.children, e),
          l.child
        );
      case 30:
        return (
          l.stateNode === null &&
            (l.stateNode = { autoName: null, paired: null, clones: null, ref: null }),
          (a = l.pendingProps),
          a.name != null && a.name !== "auto"
            ? (l.flags |= t === null ? 18882560 : 18874368)
            : K && ti(l),
          t !== null && t.memoizedProps.name !== a.name ? (l.flags |= 4194816) : ta(t, l),
          xt(t, l, a.children, e),
          l.child
        );
      case 29:
        throw l.pendingProps;
    }
    throw Error(z(156, l.tag));
  }
  function y1(t) {
    t.flags |= 4;
  }
  function N0(t, l, e, a, n) {
    var u;
    if (
      ((u = (t.mode & 32) !== 0) &&
        (u = e === null ? K4(l, a) : K4(l, a) && (a.src !== e.src || a.srcSet !== e.srcSet)),
      u)
    ) {
      if (((t.flags |= 16777216), (n & 335544128) === n))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (g9()) t.flags |= 8192;
        else throw ((Ee = x2), yf);
    } else t.flags &= -16777217;
  }
  function g4(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0) t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Q9(l)))
      if (g9()) t.flags |= 8192;
      else throw ((Ee = x2), yf);
  }
  function Qu(t, l) {
    (l !== null && (t.flags |= 4),
      t.flags & 16384 && ((l = t.tag !== 22 ? h7() : 536870912), (t.lanes |= l), (Na |= l)));
  }
  function gn(t, l) {
    if (!K)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, a = null; e !== null;)
            (e.alternate !== null && (a = e), (e = e.sibling));
          a === null
            ? l || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
          break;
        default:
          for (l = t.tail, e = null; l !== null;)
            (l.alternate !== null && (e = l), (l = l.sibling));
          e === null ? (t.tail = null) : (e.sibling = null);
      }
  }
  function dt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child,
      e = 0,
      a = 0;
    if (l)
      for (var n = t.child; n !== null;)
        ((e |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags & 1206910976),
          (a |= n.flags & 1206910976),
          (n.return = t),
          (n = n.sibling));
    else
      for (n = t.child; n !== null;)
        ((e |= n.lanes | n.childLanes),
          (a |= n.subtreeFlags),
          (a |= n.flags),
          (n.return = t),
          (n = n.sibling));
    return ((t.subtreeFlags |= a), (t.childLanes = e), l);
  }
  function Kr(t, l, e) {
    var a = l.pendingProps;
    switch ((hf(l), l.tag)) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return (dt(l), null);
      case 1:
        return (dt(l), null);
      case 3:
        return (
          (e = l.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          l.memoizedState.cache !== a && (l.flags |= 2048),
          p1(wt),
          Ma(),
          e.pendingContext && ((e.context = e.pendingContext), (e.pendingContext = null)),
          (t === null || t.child === null) &&
            (Ie(l)
              ? y1(l)
              : t === null ||
                (t.memoizedState.isDehydrated && (l.flags & 256) === 0) ||
                ((l.flags |= 1024), E0())),
          dt(l),
          null
        );
      case 26:
        var n = l.type,
          u = l.memoizedState;
        return (
          t === null
            ? (y1(l), u !== null ? (dt(l), g4(l, u)) : (dt(l), N0(l, n, null, a, e)))
            : u
              ? u !== t.memoizedState
                ? (y1(l), dt(l), g4(l, u))
                : (dt(l), (l.flags &= -16777217))
              : ((t = t.memoizedProps), t !== a && y1(l), dt(l), N0(l, n, t, a, e)),
          null
        );
      case 27:
        if ((p2(l), (e = J1.current), (n = l.type), t !== null && l.stateNode != null))
          t.memoizedProps !== a && y1(l);
        else {
          if (!a) {
            if (l.stateNode === null) throw Error(z(166));
            return (dt(l), (l.subtreeFlags &= -33554433), null);
          }
          ((t = a1.current), Ie(l) ? j3(l, t) : ((t = G9(n, a, e)), (l.stateNode = t), y1(l)));
        }
        return (dt(l), (l.subtreeFlags &= -33554433), null);
      case 5:
        if ((p2(l), (n = l.type), t !== null && l.stateNode != null))
          t.memoizedProps !== a && y1(l);
        else {
          if (!a) {
            if (l.stateNode === null) throw Error(z(166));
            return (dt(l), (l.subtreeFlags &= -33554433), null);
          }
          if (((u = a1.current), Ie(l))) j3(l, u);
          else {
            var i = Fn(J1.current);
            switch (u) {
              case 1:
                u = i.createElementNS("http://www.w3.org/2000/svg", n);
                break;
              case 2:
                u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                break;
              default:
                switch (n) {
                  case "svg":
                    u = i.createElementNS("http://www.w3.org/2000/svg", n);
                    break;
                  case "math":
                    u = i.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                    break;
                  case "script":
                    ((u = i.createElement("div")),
                      (u.innerHTML = "<script><\/script>"),
                      (u = u.removeChild(u.firstChild)));
                    break;
                  case "select":
                    ((u =
                      typeof a.is == "string"
                        ? i.createElement("select", { is: a.is })
                        : i.createElement("select")),
                      a.multiple ? (u.multiple = !0) : a.size && (u.size = a.size));
                    break;
                  default:
                    u =
                      typeof a.is == "string"
                        ? i.createElement(n, { is: a.is })
                        : i.createElement(n);
                }
            }
            ((u[Gt] = l), (u[dl] = a));
            t: for (i = l.child; i !== null;) {
              if (i.tag === 5 || i.tag === 6) u.appendChild(i.stateNode);
              else if (i.tag !== 4 && i.tag !== 27 && i.child !== null) {
                ((i.child.return = i), (i = i.child));
                continue;
              }
              if (i === l) break t;
              for (; i.sibling === null;) {
                if (i.return === null || i.return === l) break t;
                i = i.return;
              }
              ((i.sibling.return = i.return), (i = i.sibling));
            }
            l.stateNode = u;
            t: switch ((Qt(u, n, a), n)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && y1(l);
          }
        }
        return (
          dt(l),
          (l.subtreeFlags &= -33554433),
          N0(l, l.type, t === null ? null : t.memoizedProps, l.pendingProps, e),
          null
        );
      case 6:
        if (t && l.stateNode != null) t.memoizedProps !== a && y1(l);
        else {
          if (typeof a != "string" && l.stateNode === null) throw Error(z(166));
          if (((t = J1.current), Ie(l))) {
            if (((t = l.stateNode), (e = l.memoizedProps), (a = null), (n = Bt), n !== null))
              switch (n.tag) {
                case 27:
                case 5:
                  a = n.memoizedProps;
              }
            ((t[Gt] = l),
              (t = !!(
                t.nodeValue === e ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                N9(t.nodeValue, e)
              )),
              t || ne(l, !0));
          } else ((t = Fn(t).createTextNode(a)), (t[Gt] = l), (l.stateNode = t));
        }
        return (dt(l), null);
      case 31:
        if (((e = l.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = Ie(l)), e !== null)) {
            if (t === null) {
              if (!a) throw Error(z(318));
              if (((t = l.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
                throw Error(z(557));
              t[Gt] = l;
            } else (we(), (l.flags & 128) === 0 && (l.memoizedState = null), (l.flags |= 4));
            (dt(l), (t = !1));
          } else
            ((e = E0()),
              t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e),
              (t = !0));
          if (!t) return l.flags & 256 ? (vl(l), l) : (vl(l), null);
          if ((l.flags & 128) !== 0) throw Error(z(558));
        }
        return (dt(l), null);
      case 13:
        if (
          ((a = l.memoizedState),
          t === null || (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((n = Ie(l)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!n) throw Error(z(318));
              if (((n = l.memoizedState), (n = n !== null ? n.dehydrated : null), !n))
                throw Error(z(317));
              n[Gt] = l;
            } else (we(), (l.flags & 128) === 0 && (l.memoizedState = null), (l.flags |= 4));
            (dt(l), (n = !1));
          } else
            ((n = E0()),
              t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n),
              (n = !0));
          if (!n) return l.flags & 256 ? (vl(l), l) : (vl(l), null);
        }
        return (
          vl(l),
          (l.flags & 128) !== 0
            ? ((l.lanes = e), l)
            : ((e = a !== null),
              (t = t !== null && t.memoizedState !== null),
              e &&
                ((a = l.child),
                (n = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (n = a.alternate.memoizedState.cachePool.pool),
                (u = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (u = a.memoizedState.cachePool.pool),
                u !== n && (a.flags |= 2048)),
              e !== t && e && (l.child.flags |= 8192),
              Qu(l, l.updateQueue),
              dt(l),
              null)
        );
      case 4:
        return (
          Ma(),
          t === null && Xf(l.stateNode.containerInfo),
          (l.flags |= 67108864),
          dt(l),
          null
        );
      case 10:
        return (p1(l.type), dt(l), null);
      case 19:
        if ((Cf(l), (a = l.memoizedState), a === null)) return (dt(l), null);
        if (((n = (l.flags & 128) !== 0), (u = a.rendering), u === null))
          if (n) gn(a, !1);
          else {
            if (bt !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = l.child; t !== null;) {
                if (((u = O2(t)), u !== null)) {
                  for (
                    l.flags |= 128,
                      gn(a, !1),
                      t = u.updateQueue,
                      l.updateQueue = t,
                      Qu(l, t),
                      l.subtreeFlags = 0,
                      t = e,
                      e = l.child;
                    e !== null;
                  )
                    (j7(e, t), (e = e.sibling));
                  return (Kn(l, (jt.current & 1) | 2), K && g1(l, a.treeForkCount), l.child);
                }
                t = t.sibling;
              }
            a.tail !== null &&
              Ll() > q2 &&
              ((l.flags |= 128), (n = !0), gn(a, !1), (l.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = O2(u)), t !== null)) {
              if (
                ((l.flags |= 128),
                (n = !0),
                (t = t.updateQueue),
                (l.updateQueue = t),
                Qu(l, t),
                gn(a, !0),
                a.tail === null &&
                  a.tailMode !== "collapsed" &&
                  a.tailMode !== "visible" &&
                  !u.alternate &&
                  !K)
              )
                return (dt(l), null);
            } else
              2 * Ll() - a.renderingStartTime > q2 &&
                e !== 536870912 &&
                ((l.flags |= 128), (n = !0), gn(a, !1), (l.lanes = 4194304));
          a.isBackwards
            ? ((u.sibling = l.child), (l.child = u))
            : ((t = a.last), t !== null ? (t.sibling = u) : (l.child = u), (a.last = u));
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (e = t; e !== null;) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return (
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = Ll()),
            (t.sibling = null),
            (u = jt.current),
            (u = n ? (u & 1) | 2 : u & 1),
            a.tailMode === "visible" || a.tailMode === "collapsed" || !e || K
              ? Kn(l, u)
              : ((e = u), mt(Kt, l), mt(jt, e), Wt === null && (Wt = l)),
            K && g1(l, a.treeForkCount),
            t
          );
        }
        return (dt(l), null);
      case 22:
      case 23:
        return (
          vl(l),
          Lf(),
          (a = l.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (l.flags |= 8192)
            : a && (l.flags |= 8192),
          a
            ? (e & 536870912) !== 0 &&
              (l.flags & 128) === 0 &&
              (dt(l), l.subtreeFlags & 6 && (l.flags |= 8192))
            : dt(l),
          (e = l.updateQueue),
          e !== null && Qu(l, e.retryQueue),
          (e = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (e = t.memoizedState.cachePool.pool),
          (a = null),
          l.memoizedState !== null &&
            l.memoizedState.cachePool !== null &&
            (a = l.memoizedState.cachePool.pool),
          a !== e && (l.flags |= 2048),
          t !== null && Xt(Te),
          null
        );
      case 24:
        return (
          (e = null),
          t !== null && (e = t.memoizedState.cache),
          l.memoizedState.cache !== e && (l.flags |= 2048),
          p1(wt),
          dt(l),
          null
        );
      case 25:
        return null;
      case 30:
        return ((l.flags |= 33554432), dt(l), null);
    }
    throw Error(z(156, l.tag));
  }
  function Jr(t, l) {
    switch ((hf(l), l.tag)) {
      case 1:
        return ((t = l.flags), t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null);
      case 3:
        return (
          p1(wt),
          Ma(),
          (t = l.flags),
          (t & 65536) !== 0 && (t & 128) === 0 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 26:
      case 27:
      case 5:
        return (p2(l), null);
      case 31:
        if (l.memoizedState !== null) {
          if ((vl(l), l.alternate === null)) throw Error(z(340));
          we();
        }
        return ((t = l.flags), t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null);
      case 13:
        if ((vl(l), (t = l.memoizedState), t !== null && t.dehydrated !== null)) {
          if (l.alternate === null) throw Error(z(340));
          we();
        }
        return ((t = l.flags), t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null);
      case 19:
        return (
          Cf(l),
          (t = l.flags),
          t & 65536
            ? ((l.flags = (t & -65537) | 128),
              (t = l.memoizedState),
              t !== null && ((t.rendering = null), (t.tail = null)),
              (l.flags |= 4),
              l)
            : null
        );
      case 4:
        return (Ma(), null);
      case 10:
        return (p1(l.type), null);
      case 22:
      case 23:
        return (
          vl(l),
          Lf(),
          t !== null && Xt(Te),
          (t = l.flags),
          t & 65536 ? ((l.flags = (t & -65537) | 128), l) : null
        );
      case 24:
        return (p1(wt), null);
      case 25:
        return null;
      default:
        return null;
    }
  }
  function X6(t, l) {
    switch ((hf(l), l.tag)) {
      case 3:
        (p1(wt), Ma());
        break;
      case 26:
      case 27:
      case 5:
        p2(l);
        break;
      case 4:
        Ma();
        break;
      case 31:
        l.memoizedState !== null && vl(l);
        break;
      case 13:
        vl(l);
        break;
      case 19:
        Cf(l);
        break;
      case 10:
        p1(l.type);
        break;
      case 22:
      case 23:
        (vl(l), Lf(), t !== null && Xt(Te));
        break;
      case 24:
        p1(wt);
    }
  }
  function ou(t, l) {
    try {
      var e = l.updateQueue,
        a = e !== null ? e.lastEffect : null;
      if (a !== null) {
        var n = a.next;
        e = n;
        do {
          if ((e.tag & t) === t) {
            a = void 0;
            var u = e.create,
              i = e.inst;
            ((a = u()), (i.destroy = a));
          }
          e = e.next;
        } while (e !== n);
      }
    } catch (c) {
      it(l, l.return, c);
    }
  }
  function ie(t, l, e) {
    try {
      var a = l.updateQueue,
        n = a !== null ? a.lastEffect : null;
      if (n !== null) {
        var u = n.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var i = a.inst,
              c = i.destroy;
            if (c !== void 0) {
              ((i.destroy = void 0), (n = l));
              var f = e,
                o = c;
              try {
                o();
              } catch (m) {
                it(n, f, m);
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (m) {
      it(l, l.return, m);
    }
  }
  function j6(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        t6(l, e);
      } catch (a) {
        it(t, t.return, a);
      }
    }
  }
  function Q6(t, l, e) {
    ((e.props = _e(t.type, t.memoizedProps)), (e.state = t.memoizedState));
    try {
      e.componentWillUnmount();
    } catch (a) {
      it(t, l, a);
    }
  }
  function Wl(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var n = t.stateNode,
              u = S1(t.memoizedProps, n);
            ((n.ref === null || n.ref.name !== u) && (n.ref = U9(u)), (a = n.ref));
            break;
          case 7:
            if (t.stateNode === null) {
              var i = new Tl(t);
              (rl(t.child, !1, Ud, i, void 0, void 0), (t.stateNode = i));
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof e == "function" ? (t.refCleanup = e(a)) : (e.current = a);
      }
    } catch (c) {
      it(t, l, c);
    }
  }
  function qt(t, l) {
    var e = t.ref,
      a = t.refCleanup;
    if (e !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (n) {
          it(t, l, n);
        } finally {
          ((t.refCleanup = null), (t = t.alternate), t != null && (t.refCleanup = null));
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (n) {
          it(t, l, n);
        }
      else e.current = null;
  }
  function U2(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++) Y9(t.stateNode, l[e]);
  }
  function L4(t) {
    for (var l = t.return; l !== null && (Rf(l) && Y9(t.stateNode, l.stateNode), !Uf(l));)
      l = l.return;
  }
  function Un(t) {
    for (var l = t.return; l !== null && (Rf(l) && Rd(t.stateNode, l.stateNode), !Uf(l));)
      l = l.return;
  }
  function Uf(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Rf(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Ec(t) {
    var l = t.type,
      e = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && a.focus();
          break t;
        case "img":
          e.src ? (a.src = e.src) : e.srcSet && (a.srcset = e.srcSet);
      }
    } catch (n) {
      it(t, t.return, n);
    }
  }
  function O0(t, l, e) {
    try {
      var a = t.stateNode;
      (gd(a, t.type, e, l), (a[dl] = l));
    } catch (n) {
      it(t, t.return, n);
    }
  }
  function K6(t) {
    return (
      t.tag === 5 || t.tag === 3 || t.tag === 26 || (t.tag === 27 && oe(t.type)) || t.tag === 4
    );
  }
  function A0(t) {
    t: for (;;) {
      for (; t.sibling === null;) {
        if (t.return === null || K6(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
      ) {
        if ((t.tag === 27 && oe(t.type)) || t.flags & 2 || t.child === null || t.tag === 4)
          continue t;
        ((t.child.return = t), (t = t.child));
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Mc(t, l, e, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode),
        l
          ? (e.nodeType === 9
              ? e.body
              : e.nodeName === "HTML"
                ? e.ownerDocument.body
                : e
            ).insertBefore(n, l)
          : ((l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e),
            l.appendChild(n),
            (e = e._reactRootContainer),
            e != null || l.onclick !== null || (l.onclick = t1)),
        U2(t, a),
        (I = !0));
    else if (
      n !== 4 &&
      (n === 27 && (U2(t, a), (a = null), oe(t.type) && ((e = t.stateNode), (l = null))),
      (t = t.child),
      t !== null)
    )
      for (Mc(t, l, e, a), t = t.sibling; t !== null;) (Mc(t, l, e, a), (t = t.sibling));
  }
  function R2(t, l, e, a) {
    var n = t.tag;
    if (n === 5 || n === 6)
      ((n = t.stateNode), l ? e.insertBefore(n, l) : e.appendChild(n), U2(t, a), (I = !0));
    else if (
      n !== 4 &&
      (n === 27 && (U2(t, a), (a = null), oe(t.type) && (e = t.stateNode)),
      (t = t.child),
      t !== null)
    )
      for (R2(t, l, e, a), t = t.sibling; t !== null;) (R2(t, l, e, a), (t = t.sibling));
  }
  function J6(t) {
    var l = t.stateNode,
      e = t.memoizedProps;
    try {
      for (var a = t.type, n = l.attributes; n.length;) l.removeAttributeNode(n[0]);
      (Qt(l, a, e), (l[Gt] = t), (l[dl] = e));
    } catch (u) {
      it(t, t.return, u);
    }
  }
  var B2 = !1,
    yl = null;
  function C4(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (B2 = !0);
  }
  var Il = null;
  function p4() {
    var t = Il;
    return ((Il = null), t);
  }
  var fl = 0;
  function Ga(t, l, e, a, n) {
    return ((fl = 0), k6(t.child, l, e, a, n));
  }
  function k6(t, l, e, a, n) {
    for (var u = !1; t !== null;) {
      if (t.tag === 5) {
        var i = t.stateNode;
        if (a !== null) {
          var c = Qc(i);
          (a.push(c), c.view && (u = !0));
        } else u || (Qc(i).view && (u = !0));
        ((B2 = !0), _9(i, fl === 0 ? l : l + "_" + fl, e), fl++);
      } else
        (t.tag !== 22 || t.memoizedState === null) &&
          ((t.tag === 30 && n) || (k6(t.child, l, e, a, n) && (u = !0)));
      t = t.sibling;
    }
    return u;
  }
  function u1(t, l) {
    for (; t !== null;)
      (t.tag === 5
        ? D9(t.stateNode, t.memoizedProps)
        : (t.tag !== 22 || t.memoizedState === null) && ((t.tag === 30 && l) || u1(t.child, l)),
        (t = t.sibling));
  }
  function o2(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (
          (t.tag !== 22 || t.memoizedState === null) &&
          (o2(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)
        ) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto") throw Error(z(544));
          var e = l.name;
          ((l = x1(l.default, l.share)),
            l !== "none" && (Ga(t, e, l, null, !1) || u1(t.child, !1)));
        }
        t = t.sibling;
      }
  }
  function wc(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode,
        a = t.memoizedProps,
        n = S1(a, e),
        u = x1(a.default, e.paired ? a.share : a.enter);
      u !== "none"
        ? Ga(t, n, u, null, !1)
          ? (o2(t), e.paired || l || Oa(t, a.onEnter))
          : u1(t.child, !1)
        : o2(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (wc(t, l), (t = t.sibling));
    else o2(t);
  }
  function zc(t) {
    if (yl !== null && yl.size !== 0) {
      var l = yl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null;) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps,
                a = e.name;
              if (a != null && a !== "auto") {
                var n = l.get(a);
                if (n !== void 0) {
                  var u = x1(e.default, e.share);
                  if (
                    (u !== "none" &&
                      (Ga(t, a, u, null, !1)
                        ? ((u = t.stateNode), (n.paired = u), (u.paired = n), Oa(t, e.onShare))
                        : u1(t.child, !1)),
                    l.delete(a),
                    l.size === 0)
                  )
                    break;
                }
              }
            }
            zc(t);
          }
          t = t.sibling;
        }
    }
  }
  function xc(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps,
        e = S1(l, t.stateNode),
        a = yl !== null ? yl.get(e) : void 0,
        n = x1(l.default, a !== void 0 ? l.share : l.exit);
      (n !== "none" &&
        (Ga(t, e, n, null, !1)
          ? a !== void 0
            ? ((n = t.stateNode), (a.paired = n), (n.paired = a), yl.delete(e), Oa(t, l.onShare))
            : Oa(t, l.onExit)
          : u1(t.child, !1)),
        yl !== null && zc(t));
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (xc(t), (t = t.sibling));
    else yl !== null && zc(t);
  }
  function $6(t) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var l = t.memoizedProps,
          e = S1(l, t.stateNode);
        ((l = x1(l.default, l.update)),
          (t.flags &= -5),
          l !== "none" && Ga(t, e, l, (t.memoizedState = []), !1));
      } else (t.subtreeFlags & 33554432) !== 0 && $6(t);
      t = t.sibling;
    }
  }
  function Nc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null;) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && ((l.paired = null), u1(t.child, !1));
          }
          Nc(t);
        }
        t = t.sibling;
      }
  }
  function s2(t) {
    if (t.tag === 30) ((t.stateNode.paired = null), u1(t.child, !1), Nc(t));
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null;) (s2(t), (t = t.sibling));
    else Nc(t);
  }
  function F6(t) {
    for (t = t.child; t !== null;)
      (t.tag === 30 ? u1(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && F6(t),
        (t = t.sibling));
  }
  function Bf(t, l, e, a, n, u, i) {
    for (var c = !1; l !== null;) {
      if (l.tag === 5) {
        var f = l.stateNode;
        if (u !== null && fl < u.length) {
          var o = u[fl],
            m = Qc(f);
          (o.view || m.view) && (c = !0);
          var y;
          if ((y = (t.flags & 4) === 0))
            if (m.clip) y = !0;
            else {
              y = o.rect;
              var s = m.rect;
              y = y.y !== s.y || y.x !== s.x || y.height !== s.height || y.width !== s.width;
            }
          (y && (t.flags |= 4),
            m.abs
              ? (m = !o.abs)
              : ((o = o.rect), (m = m.rect), (m = o.height !== m.height || o.width !== m.width)),
            m && (t.flags |= 32));
        } else t.flags |= 32;
        ((t.flags & 4) !== 0 && _9(f, fl === 0 ? e : e + "_" + fl, n),
          (c && (t.flags & 4) !== 0) ||
            (Il === null && (Il = []), Il.push(f, fl === 0 ? a : a + "_" + fl, l.memoizedProps)),
          fl++);
      } else
        (l.tag !== 22 || l.memoizedState === null) &&
          (l.tag === 30 && i
            ? (t.flags |= l.flags & 32)
            : Bf(t, l.child, e, a, n, u, i) && (c = !0));
      l = l.sibling;
    }
    return c;
  }
  function W6(t, l) {
    for (t = t.child; t !== null;) {
      if (t.tag === 30) {
        var e = t.memoizedProps,
          a = t.stateNode,
          n = S1(e, a),
          u = x1(e.default, e.update);
        if (l) {
          a = a.clones;
          var i = a === null ? null : a.map(Td);
        } else ((i = t.memoizedState), (t.memoizedState = null));
        a = t;
        var c = t.child;
        ((fl = 0),
          (n = Bf(a, c, n, n, u, i, !1)),
          (t.flags & 4) !== 0 && n && (l || Oa(t, e.onUpdate)));
      } else (t.subtreeFlags & 33554432) !== 0 && W6(t, l);
      t = t.sibling;
    }
  }
  var Ht = !1,
    at = !1,
    kl = !1,
    _0 = !1,
    b4 = typeof WeakSet == "function" ? WeakSet : Set,
    Ut = null,
    $l = !1,
    Mn = !1,
    Z2 = !1,
    Oc = !1;
  function kr(t, l, e) {
    if (((t = t.containerInfo), (Vc = Ra), (t = R7(t)), of(t))) {
      if ("selectionStart" in t) var a = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          a = ((a = t.ownerDocument) && a.defaultView) || window;
          var n = a.getSelection && a.getSelection();
          if (n && n.rangeCount !== 0) {
            a = n.anchorNode;
            var u = n.anchorOffset,
              i = n.focusNode;
            n = n.focusOffset;
            try {
              (a.nodeType, i.nodeType);
            } catch {
              a = null;
              break t;
            }
            var c = 0,
              f = -1,
              o = -1,
              m = 0,
              y = 0,
              s = t,
              r = null;
            l: for (;;) {
              for (
                var C;
                s !== a || (u !== 0 && s.nodeType !== 3) || (f = c + u),
                  s !== i || (n !== 0 && s.nodeType !== 3) || (o = c + n),
                  s.nodeType === 3 && (c += s.nodeValue.length),
                  (C = s.firstChild) !== null;
              )
                ((r = s), (s = C));
              for (;;) {
                if (s === t) break l;
                if (
                  (r === a && ++m === u && (f = c),
                  r === i && ++y === n && (o = c),
                  (C = s.nextSibling) !== null)
                )
                  break;
                ((s = r), (r = s.parentNode));
              }
              s = C;
            }
            a = f === -1 || o === -1 ? null : { start: f, end: o };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (
      Xc = { focusedElem: t, selectionRange: a },
        Ra = !1,
        e = (e & 335544064) === e,
        Ut = l,
        l = e ? 9270 : 1024;
      Ut !== null;
    ) {
      if (((t = Ut), e && ((a = t.deletions), a !== null)))
        for (u = 0; u < a.length; u++) e && xc(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0) (e && C4(t), Ku(e));
      else {
        if (t.tag === 22) {
          if (((a = t.alternate), t.memoizedState !== null)) {
            (a !== null && a.memoizedState === null && e && xc(a), Ku(e));
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            (e && C4(t), Ku(e));
            continue;
          }
        }
        ((a = t.child),
          (t.subtreeFlags & l) !== 0 && a !== null
            ? ((a.return = t), (Ut = a))
            : (e && $6(t), Ku(e)));
      }
    }
    yl = null;
  }
  function Ku(t) {
    for (; Ut !== null;) {
      var l = Ut,
        e = t,
        a = l.alternate,
        n = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((n & 1024) !== 0 && a !== null) {
            ((e = void 0), (n = a.memoizedProps), (a = a.memoizedState));
            var u = l.stateNode;
            try {
              var i = _e(l.type, n);
              ((e = u.getSnapshotBeforeUpdate(i, a)), (u.__reactInternalSnapshotBeforeUpdate = e));
            } catch (c) {
              it(l, l.return, c);
            }
          }
          break;
        case 3:
          if ((n & 1024) !== 0) {
            if (((a = l.stateNode.containerInfo), (e = a.nodeType), e === 9)) Kc(a);
            else if (e === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Kc(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          e &&
            a !== null &&
            ((e = S1(a.memoizedProps, a.stateNode)),
            (n = l.memoizedProps),
            (n = x1(n.default, n.update)),
            n !== "none" && Ga(a, e, n, (a.memoizedState = []), !0));
          break;
        default:
          if ((n & 1024) !== 0) throw Error(z(163));
      }
      if (((a = l.sibling), a !== null)) {
        ((a.return = l.return), (Ut = a));
        break;
      }
      Ut = l.return;
    }
  }
  function I6(t, l, e) {
    var a = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        (Fl(t, e), a & 4 && ou(5, e));
        break;
      case 1:
        if ((Fl(t, e), a & 4))
          if (((t = e.stateNode), l === null))
            try {
              t.componentDidMount();
            } catch (i) {
              it(e, e.return, i);
            }
          else {
            var n = _e(e.type, l.memoizedProps);
            l = l.memoizedState;
            try {
              t.componentDidUpdate(n, l, t.__reactInternalSnapshotBeforeUpdate);
            } catch (i) {
              it(e, e.return, i);
            }
          }
        (a & 64 && j6(e), a & 512 && Wl(e, e.return));
        break;
      case 3:
        if ((Fl(t, e), a & 64 && ((t = e.updateQueue), t !== null))) {
          if (((l = null), e.child !== null))
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            t6(t, l);
          } catch (i) {
            it(e, e.return, i);
          }
        }
        break;
      case 27:
        l === null && a & 4 && J6(e);
      case 26:
      case 5:
        (Fl(t, e), l === null && a & 4 && Ec(e), a & 512 && Wl(e, e.return));
        break;
      case 12:
        Fl(t, e);
        break;
      case 31:
        (Fl(t, e), a & 4 && e9(t, e));
        break;
      case 13:
        (Fl(t, e),
          a & 4 && a9(t, e),
          a & 64 &&
            ((t = e.memoizedState),
            t !== null && ((t = t.dehydrated), t !== null && ((e = id.bind(null, e)), Yd(t, e)))));
        break;
      case 22:
        if (((a = e.memoizedState !== null || Ht), !a)) {
          var u = (l !== null && l.memoizedState !== null) || at;
          ((l = Ht),
            (n = at),
            (Ht = a),
            (at = u) && !n
              ? ((a = 2), (e.subtreeFlags & 8772) !== 0 && (a |= 1), Zl(t, e, a))
              : Fl(t, e),
            (Ht = l),
            (at = n));
        }
        break;
      case 30:
        (Fl(t, e), a & 512 && Wl(e, e.return));
        break;
      case 7:
        a & 512 && Wl(e, e.return);
      default:
        Fl(t, e);
    }
  }
  function Ac(t, l) {
    for (t = t.child; t !== null;) (P6(t, l), (t = t.sibling));
  }
  function P6(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var a = e.style;
            typeof a.setProperty == "function"
              ? a.setProperty("display", "none", "important")
              : (a.display = "none");
          } else {
            var n = t.stateNode,
              u = t.memoizedProps.style,
              i = u != null && u.hasOwnProperty("display") ? u.display : null;
            n.style.display = i == null || typeof i == "boolean" ? "" : ("" + i).trim();
          }
        } catch (f) {
          it(t, t.return, f);
        }
        _c(t, l);
        break;
      case 6:
        try {
          ((t.stateNode.nodeValue = l ? "" : t.memoizedProps), (I = !0));
        } catch (f) {
          it(t, t.return, f);
        }
        break;
      case 18:
        try {
          var c = t.stateNode;
          l ? B4(c, !0) : B4(t.stateNode, !1);
        } catch (f) {
          it(t, t.return, f);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Ac(t, l);
        break;
      default:
        Ac(t, l);
    }
  }
  function _c(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null;) {
        t: {
          var e = t,
            a = l;
          switch (e.tag) {
            case 4:
              P6(e, a);
              break t;
            case 22:
              e.memoizedState === null && _c(e, a);
              break t;
            default:
              _c(e, a);
          }
        }
        t = t.sibling;
      }
  }
  function t9(t) {
    var l = t.alternate;
    (l !== null && ((t.alternate = null), t9(l)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((l = t.stateNode), l !== null && k2(l)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null));
  }
  var Lt = null,
    il = !1;
  function Bl(t, l, e) {
    for (e = e.child; e !== null;) (l9(t, l, e), (e = e.sibling));
  }
  function l9(t, l, e) {
    if (Cl && typeof Cl.onCommitFiberUnmount == "function")
      try {
        Cl.onCommitFiberUnmount(eu, e);
      } catch {}
    switch (e.tag) {
      case 26:
        (at || qt(e, l),
          Bl(t, l, e),
          e.memoizedState
            ? e.memoizedState.count--
            : e.stateNode && !at && ((e = e.stateNode), e.parentNode.removeChild(e)));
        break;
      case 27:
        (at || qt(e, l), Un(e));
        var a = Lt,
          n = il;
        (oe(e.type) && ((Lt = e.stateNode), (il = !1)),
          Bl(t, l, e),
          V9(e.stateNode, e.type, e.memoizedProps),
          (Lt = a),
          (il = n));
        break;
      case 5:
        (at || qt(e, l), Un(e));
      case 6:
        if (
          (e.tag === 6 && Un(e),
          (a = Lt),
          (n = il),
          (Lt = null),
          Bl(t, l, e),
          (Lt = a),
          (il = n),
          Lt !== null)
        )
          if (il)
            try {
              ((Lt.nodeType === 9
                ? Lt.body
                : Lt.nodeName === "HTML"
                  ? Lt.ownerDocument.body
                  : Lt
              ).removeChild(e.stateNode),
                (I = !0));
            } catch (u) {
              it(e, l, u);
            }
          else
            try {
              (Lt.removeChild(e.stateNode), (I = !0));
            } catch (u) {
              it(e, l, u);
            }
        break;
      case 18:
        Lt !== null &&
          (il
            ? ((t = Lt),
              R4(
                t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
                e.stateNode,
              ),
              Ba(t))
            : R4(Lt, e.stateNode));
        break;
      case 4:
        ((a = Lt),
          (n = il),
          (Lt = e.stateNode.containerInfo),
          (il = !0),
          Bl(t, l, e),
          (Lt = a),
          (il = n));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        (ie(2, e, l), at || ie(4, e, l), Bl(t, l, e));
        break;
      case 1:
        (at ||
          (qt(e, l), (a = e.stateNode), typeof a.componentWillUnmount == "function" && Q6(e, l, a)),
          Bl(t, l, e));
        break;
      case 21:
        Bl(t, l, e);
        break;
      case 22:
        ((at = (a = at) || e.memoizedState !== null), Bl(t, l, e), (at = a));
        break;
      case 30:
        (qt(e, l), Bl(t, l, e));
        break;
      case 7:
        (at || qt(e, l), Bl(t, l, e));
        break;
      default:
        Bl(t, l, e);
    }
  }
  function e9(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        Ba(t);
      } catch (e) {
        it(l, l.return, e);
      }
    }
  }
  function a9(t, l) {
    if (
      l.memoizedState === null &&
      ((t = l.alternate),
      t !== null && ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        Ba(t);
      } catch (e) {
        it(l, l.return, e);
      }
  }
  function $r(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return (l === null && (l = t.stateNode = new b4()), l);
      case 22:
        return (
          (t = t.stateNode),
          (l = t._retryCache),
          l === null && (l = t._retryCache = new b4()),
          l
        );
      default:
        throw Error(z(435, t.tag));
    }
  }
  function Ju(t, l) {
    var e = $r(t);
    l.forEach(function (a) {
      if (!e.has(a)) {
        e.add(a);
        var n = cd.bind(null, t, a);
        a.then(n, n);
      }
    });
  }
  function tl(t, l, e) {
    var a = l.deletions;
    if (a !== null)
      for (var n = 0; n < a.length; n++) {
        var u = a[n],
          i = t,
          c = l,
          f = c;
        t: for (; f !== null;) {
          switch (f.tag) {
            case 27:
              if (oe(f.type)) {
                ((Lt = f.stateNode), (il = !1));
                break t;
              }
              break;
            case 5:
              ((Lt = f.stateNode), (il = !1));
              break t;
            case 3:
            case 4:
              ((Lt = f.stateNode.containerInfo), (il = !0));
              break t;
          }
          f = f.return;
        }
        if (Lt === null) throw Error(z(160));
        (l9(i, c, u),
          (Lt = null),
          (il = !1),
          (i = u.alternate),
          i !== null && (i.return = null),
          (u.return = null));
      }
    if (l.subtreeFlags & 13886) for (l = l.child; l !== null;) (n9(l, t, e), (l = l.sibling));
  }
  var Yl = null;
  function n9(t, l, e) {
    var a = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (n & 4 && ((a = t.updateQueue), (a = a !== null ? a.events : null), a !== null))
          for (var u = 0; u < a.length; u++) {
            var i = a[u];
            i.ref.impl = i.nextImpl;
          }
        (tl(l, t, e), ll(t), n & 4 && (ie(3, t, t.return), ou(3, t), ie(5, t, t.return)));
        break;
      case 1:
        (tl(l, t, e),
          ll(t),
          n & 512 && (at || a === null || qt(a, a.return)),
          n & 64 &&
            Ht &&
            ((t = t.updateQueue),
            t !== null &&
              ((l = t.callbacks),
              l !== null &&
                ((e = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = e === null ? l : e.concat(l))))));
        break;
      case 26:
        if (((u = Yl), tl(l, t, e), ll(t), n & 512 && (at || a === null || qt(a, a.return)), n & 4))
          if (((n = a !== null ? a.memoizedState : null), (e = t.memoizedState), a === null))
            if (e === null)
              if (t.stateNode === null)
                if (Ht) t.stateNode = A9(t.type, t.memoizedProps, l.containerInfo, t);
                else {
                  t: {
                    ((l = t.type), (e = t.memoizedProps), (n = u.ownerDocument || u));
                    l: switch (l) {
                      case "title":
                        ((a = n.getElementsByTagName("title")[0]),
                          (!a ||
                            a[uu] ||
                            a[Gt] ||
                            a.namespaceURI === "http://www.w3.org/2000/svg" ||
                            a.hasAttribute("itemprop")) &&
                            ((a = n.createElement(l)),
                            n.head.insertBefore(a, n.querySelector("head > title"))),
                          Qt(a, l, e),
                          (a[Gt] = t),
                          Rt(a),
                          (l = a));
                        break t;
                      case "link":
                        if ((u = Q4("link", "href", n).get(l + (e.href || "")))) {
                          for (i = 0; i < u.length; i++)
                            if (
                              ((a = u[i]),
                              a.getAttribute("href") ===
                                (e.href == null || e.href === "" ? null : e.href) &&
                                a.getAttribute("rel") === (e.rel == null ? null : e.rel) &&
                                a.getAttribute("title") === (e.title == null ? null : e.title) &&
                                a.getAttribute("crossorigin") ===
                                  (e.crossOrigin == null ? null : e.crossOrigin))
                            ) {
                              u.splice(i, 1);
                              break l;
                            }
                        }
                        ((a = n.createElement(l)), Qt(a, l, e), n.head.appendChild(a));
                        break;
                      case "meta":
                        if ((u = Q4("meta", "content", n).get(l + (e.content || "")))) {
                          for (i = 0; i < u.length; i++)
                            if (
                              ((a = u[i]),
                              a.getAttribute("content") ===
                                (e.content == null ? null : "" + e.content) &&
                                a.getAttribute("name") === (e.name == null ? null : e.name) &&
                                a.getAttribute("property") ===
                                  (e.property == null ? null : e.property) &&
                                a.getAttribute("http-equiv") ===
                                  (e.httpEquiv == null ? null : e.httpEquiv) &&
                                a.getAttribute("charset") ===
                                  (e.charSet == null ? null : e.charSet))
                            ) {
                              u.splice(i, 1);
                              break l;
                            }
                        }
                        ((a = n.createElement(l)), Qt(a, l, e), n.head.appendChild(a));
                        break;
                      default:
                        throw Error(z(468, l));
                    }
                    ((a[Gt] = t), Rt(a), (l = a));
                  }
                  t.stateNode = l;
                }
              else Ht || $c(u, t.type, t.stateNode);
            else t.stateNode = j4(u, e, t.memoizedProps);
          else
            n !== e
              ? (n === null
                  ? ((l = a.stateNode), l === null || at || l.parentNode.removeChild(l))
                  : n.count--,
                e === null ? Ht || $c(u, t.type, t.stateNode) : j4(u, e, t.memoizedProps))
              : e === null && t.stateNode !== null && O0(t, t.memoizedProps, a.memoizedProps);
        break;
      case 27:
        (tl(l, t, e),
          ll(t),
          n & 512 && (at || a === null || qt(a, a.return)),
          a !== null && n & 4 && O0(t, t.memoizedProps, a.memoizedProps));
        break;
      case 5:
        if (
          ((u = kl),
          (kl = !1),
          tl(l, t, e),
          (kl = u),
          ll(t),
          n & 512 && (at || a === null || qt(a, a.return)),
          t.flags & 32)
        ) {
          l = t.stateNode;
          try {
            (za(l, ""), (I = !0));
          } catch (m) {
            it(t, t.return, m);
          }
        }
        (n & 4 &&
          t.stateNode != null &&
          ((l = t.memoizedProps), O0(t, l, a !== null ? a.memoizedProps : l)),
          n & 1024 && (_0 = !0));
        break;
      case 6:
        if ((tl(l, t, e), ll(t), n & 4)) {
          if (t.stateNode === null) throw Error(z(162));
          ((l = t.memoizedProps), (e = t.stateNode));
          try {
            ((e.nodeValue = l), (I = !0));
          } catch (m) {
            it(t, t.return, m);
          }
        }
        break;
      case 3:
        if (
          ((I = !1),
          (m2 = null),
          (u = Yl),
          (Yl = Wn(l.containerInfo)),
          tl(l, t, e),
          (Yl = u),
          ll(t),
          n & 4 && a !== null && a.memoizedState.isDehydrated)
        )
          try {
            Ba(l.containerInfo);
          } catch (m) {
            it(t, t.return, m);
          }
        (_0 && ((_0 = !1), u9(t)), (I = !1));
        break;
      case 4:
        ((n = kl),
          (kl = Ht),
          (a = z3()),
          (u = Yl),
          (Yl = Wn(t.stateNode.containerInfo)),
          tl(l, t, e),
          ll(t),
          (Yl = u),
          I && Mn && (Z2 = !0),
          (I = a),
          (kl = n));
        break;
      case 12:
        (tl(l, t, e), ll(t));
        break;
      case 31:
        (tl(l, t, e),
          ll(t),
          n & 4 && ((l = t.updateQueue), l !== null && ((t.updateQueue = null), Ju(t, l))));
        break;
      case 13:
        (tl(l, t, e),
          ll(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) != (a !== null && a.memoizedState !== null) &&
            (ci = Ll()),
          n & 4 && ((l = t.updateQueue), l !== null && ((t.updateQueue = null), Ju(t, l))));
        break;
      case 22:
        ((u = t.memoizedState !== null), (i = a !== null && a.memoizedState !== null));
        var c = Ht,
          f = at,
          o = kl;
        ((Ht = c || u),
          (kl = o || u),
          (at = f || i),
          tl(l, t, e),
          (at = f),
          (kl = o),
          (Ht = c),
          ll(t),
          n & 8192 &&
            ((l = t.stateNode),
            (l._visibility = u ? l._visibility & -2 : l._visibility | 1),
            !u ||
              a === null ||
              i ||
              Ht ||
              at ||
              ((l = i || at),
              (e = Ht),
              (a = at),
              (Ht = u || Ht),
              (at = l),
              B1(t, 2),
              (Ht = e),
              (at = a)),
            (!u && kl) || Ac(t, u)),
          n & 4 &&
            ((l = t.updateQueue),
            l !== null && ((e = l.retryQueue), e !== null && ((l.retryQueue = null), Ju(t, e)))));
        break;
      case 19:
        (tl(l, t, e),
          ll(t),
          n & 4 && ((l = t.updateQueue), l !== null && ((t.updateQueue = null), Ju(t, l))));
        break;
      case 30:
        (n & 512 && (at || a === null || qt(a, a.return)),
          (n = z3()),
          (u = Mn),
          (i = (e & 335544064) === e),
          (c = t.memoizedProps),
          (Mn = i && x1(c.default, c.update) !== "none"),
          tl(l, t, e),
          ll(t),
          i && a !== null && I && (t.flags |= 4),
          (Mn = u),
          (I = n));
        break;
      case 21:
        break;
      case 7:
        (n & 512 && (at || a === null || qt(a, a.return)),
          a && a.stateNode !== null && (a.stateNode._fragmentFiber = t));
      default:
        (tl(l, t, e), ll(t));
    }
  }
  function ll(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, a = t.return; a !== null;) {
          if (K6(a)) {
            e = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var n = t.return; n !== null;) {
          if (Rf(n)) {
            var u = n.stateNode;
            a === null ? (a = [u]) : a.push(u);
          }
          if (Uf(n)) break;
          n = n.return;
        }
        var i = a;
        if (e == null) throw Error(z(160));
        switch (e.tag) {
          case 27:
            var c = e.stateNode,
              f = A0(t);
            R2(t, f, c, i);
            break;
          case 5:
            var o = e.stateNode;
            e.flags & 32 && (za(o, ""), (e.flags &= -33));
            var m = A0(t);
            R2(t, m, o, i);
            break;
          case 3:
          case 4:
            var y = e.stateNode.containerInfo,
              s = A0(t);
            Mc(t, s, y, i);
            break;
          default:
            throw Error(z(161));
        }
      } catch (r) {
        it(t, t.return, r);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function u9(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null;) {
        var l = t;
        (u9(l),
          l.tag === 5 && l.flags & 1024 && ((l = l.stateNode), (Ra = !0), l.reset(), (Ra = !1)),
          (t = t.sibling));
      }
  }
  function Pe(t, l) {
    if (l.subtreeFlags & 9270) for (l = l.child; l !== null;) (i9(l, t), (l = l.sibling));
    else W6(l, !1);
  }
  function i9(t, l) {
    var e = t.alternate;
    if (e === null) wc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (((Oc = $l = !1), p4(), Pe(l, t), !$l && !Z2)) {
            if (((t = Il), t !== null))
              for (var a = 0; a < t.length; a += 3) {
                e = t[a];
                var n = t[a + 1];
                (D9(e, t[a + 2]),
                  (e = e.ownerDocument.documentElement),
                  e !== null &&
                    e.animate(
                      { opacity: [0, 0], pointerEvents: ["none", "none"] },
                      {
                        duration: 0,
                        fill: "forwards",
                        pseudoElement: "::view-transition-group(" + n + ")",
                      },
                    ));
              }
            ((t = l.containerInfo),
              (t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement),
              t !== null &&
                t.style.viewTransitionName === "" &&
                ((t.style.viewTransitionName = "none"),
                t.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  { duration: 0, fill: "forwards", pseudoElement: "::view-transition-group(root)" },
                ),
                t.animate(
                  { width: [0, 0], height: [0, 0] },
                  { duration: 0, fill: "forwards", pseudoElement: "::view-transition" },
                )),
              (Oc = !0));
          }
          Il = null;
          break;
        case 5:
          Pe(l, t);
          break;
        case 4:
          ((a = $l), ($l = !1), Pe(l, t), $l && (Z2 = !0), ($l = a));
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? wc(t, !1) : Pe(l, t));
          break;
        case 30:
          ((a = $l), (n = p4()), ($l = !1), Pe(l, t), $l && (t.flags |= 4));
          var u = t.memoizedProps,
            i = t.stateNode;
          ((l = S1(u, i)), (i = S1(e.memoizedProps, i)));
          var c = x1(u.default, u.update);
          (c === "none"
            ? (l = !1)
            : ((u = e.memoizedState),
              (e.memoizedState = null),
              (e = t.child),
              (fl = 0),
              (l = Bf(t, e, l, i, c, u, !0)),
              fl !== (u === null ? 0 : u.length) && (t.flags |= 32)),
            (t.flags & 4) !== 0 && l
              ? (Oa(t, t.memoizedProps.onUpdate), (Il = n))
              : n !== null && (n.push.apply(n, Il), (Il = n)),
            ($l = (t.flags & 32) !== 0 ? !0 : a));
          break;
        default:
          Pe(l, t);
      }
  }
  function Fl(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null;) (I6(t, l.alternate, l), (l = l.sibling));
  }
  function B1(t, l) {
    for (t = t.child; t !== null;) {
      var e = t,
        a = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          (ie(4, e, e.return), B1(e, a));
          break;
        case 1:
          qt(e, e.return);
          var n = e.stateNode;
          (typeof n.componentWillUnmount == "function" && Q6(e, e.return, n), B1(e, a));
          break;
        case 27:
          (a & 2) !== 0 && V9(e.stateNode, e.type, e.memoizedProps);
        case 5:
          (qt(e, e.return), (e.tag !== 5 && e.tag !== 27) || Un(e), B1(e, a));
          break;
        case 6:
          Un(e);
          break;
        case 26:
          (qt(e, e.return),
            (n = e.stateNode),
            e.memoizedState !== null || n === null || at || n.parentNode.removeChild(n),
            B1(e, a));
          break;
        case 22:
          e.memoizedState === null && B1(e, a);
          break;
        case 30:
          (qt(e, e.return), B1(e, a));
          break;
        case 7:
          qt(e, e.return);
        default:
          B1(e, a);
      }
      t = t.sibling;
    }
  }
  function Zl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null;) {
      var a = l.alternate,
        n = t,
        u = l,
        i = u.flags,
        c = (e & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          (Zl(n, u, e), ou(4, u));
          break;
        case 1:
          if ((Zl(n, u, e), (a = u), (n = a.stateNode), typeof n.componentDidMount == "function"))
            try {
              n.componentDidMount();
            } catch (m) {
              it(a, a.return, m);
            }
          if (((a = u), (n = a.updateQueue), n !== null)) {
            var f = a.stateNode;
            try {
              var o = n.shared.hiddenCallbacks;
              if (o !== null)
                for (n.shared.hiddenCallbacks = null, n = 0; n < o.length; n++) P7(o[n], f);
            } catch (m) {
              it(a, a.return, m);
            }
          }
          (c && i & 64 && j6(u), Wl(u, u.return));
          break;
        case 27:
          (e & 2) !== 0 && J6(u);
        case 5:
          ((u.tag !== 5 && u.tag !== 27) || L4(u),
            Zl(n, u, e),
            c && a === null && i & 4 && Ec(u),
            Wl(u, u.return));
          break;
        case 6:
          L4(u);
          break;
        case 26:
          ((f = u.stateNode),
            u.memoizedState !== null || f === null || Ht || $c(Wn(f.ownerDocument), u.type, f),
            Zl(n, u, e),
            c && a === null && i & 4 && Ec(u),
            Wl(u, u.return));
          break;
        case 12:
          Zl(n, u, e);
          break;
        case 31:
          (Zl(n, u, e), c && i & 4 && e9(n, u));
          break;
        case 13:
          (Zl(n, u, e), c && i & 4 && a9(n, u));
          break;
        case 22:
          (u.memoizedState === null && Zl(n, u, e), Wl(u, u.return));
          break;
        case 30:
          (Zl(n, u, e), Wl(u, u.return));
          break;
        case 7:
          Wl(u, u.return);
        default:
          Zl(n, u, e);
      }
      l = l.sibling;
    }
  }
  function Zf(t, l) {
    var e = null;
    (t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (e = t.memoizedState.cachePool.pool),
      (t = null),
      l.memoizedState !== null &&
        l.memoizedState.cachePool !== null &&
        (t = l.memoizedState.cachePool.pool),
      t !== e && (t != null && t.refCount++, e != null && cu(e)));
  }
  function Yf(t, l) {
    ((t = null),
      l.alternate !== null && (t = l.alternate.memoizedState.cache),
      (l = l.memoizedState.cache),
      l !== t && (l.refCount++, t != null && cu(t)));
  }
  function xl(t, l, e, a) {
    var n = (e & 335544064) === e;
    if (l.subtreeFlags & (n ? 10262 : 10256))
      for (l = l.child; l !== null;) (c9(t, l, e, a), (l = l.sibling));
    else n && F6(l);
  }
  function c9(t, l, e, a) {
    var n = (e & 335544064) === e;
    n && l.alternate === null && l.return !== null && l.return.alternate !== null && s2(l);
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        (xl(t, l, e, a), u & 2048 && ou(9, l));
        break;
      case 1:
        xl(t, l, e, a);
        break;
      case 3:
        (xl(t, l, e, a),
          n &&
            Oc &&
            ((t = t.containerInfo),
            (t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t),
            t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""),
            (t = t.ownerDocument.documentElement),
            t !== null &&
              t.style.viewTransitionName === "none" &&
              (t.style.viewTransitionName = "")),
          u & 2048 &&
            ((u = null),
            l.alternate !== null && (u = l.alternate.memoizedState.cache),
            (l = l.memoizedState.cache),
            l !== u && (l.refCount++, u != null && cu(u))));
        break;
      case 12:
        if (u & 2048) {
          (xl(t, l, e, a), (u = l.stateNode));
          try {
            var i = l.memoizedProps,
              c = i.id,
              f = i.onPostCommit;
            typeof f == "function" &&
              f(c, l.alternate === null ? "mount" : "update", u.passiveEffectDuration, -0);
          } catch (o) {
            it(l, l.return, o);
          }
        } else xl(t, l, e, a);
        break;
      case 31:
        xl(t, l, e, a);
        break;
      case 13:
        xl(t, l, e, a);
        break;
      case 23:
        break;
      case 22:
        ((i = l.stateNode),
          (c = l.alternate),
          l.memoizedState !== null
            ? (n && c !== null && c.memoizedState === null && s2(c),
              i._visibility & 2 ? xl(t, l, e, a) : Rn(t, l))
            : (n && c !== null && c.memoizedState !== null && s2(l),
              i._visibility & 2
                ? xl(t, l, e, a)
                : ((i._visibility |= 2), la(t, l, e, a, (l.subtreeFlags & 10256) !== 0 || !1))),
          u & 2048 && Zf(c, l));
        break;
      case 24:
        (xl(t, l, e, a), u & 2048 && Yf(l.alternate, l));
        break;
      case 30:
        (n && ((u = l.alternate), u !== null && (u1(u.child, !0), u1(l.child, !0))),
          xl(t, l, e, a));
        break;
      default:
        xl(t, l, e, a);
    }
  }
  function la(t, l, e, a, n) {
    for (n = n && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null;) {
      var u = t,
        i = l,
        c = e,
        f = a,
        o = i.flags;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          (la(u, i, c, f, n), ou(8, i));
          break;
        case 23:
          break;
        case 22:
          var m = i.stateNode;
          (i.memoizedState !== null
            ? m._visibility & 2
              ? la(u, i, c, f, n)
              : Rn(u, i)
            : ((m._visibility |= 2), la(u, i, c, f, n)),
            n && o & 2048 && Zf(i.alternate, i));
          break;
        case 24:
          (la(u, i, c, f, n), n && o & 2048 && Yf(i.alternate, i));
          break;
        default:
          la(u, i, c, f, n);
      }
      l = l.sibling;
    }
  }
  function Rn(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null;) {
        var e = t,
          a = l,
          n = a.flags;
        switch (a.tag) {
          case 22:
            (Rn(e, a), n & 2048 && Zf(a.alternate, a));
            break;
          case 24:
            (Rn(e, a), n & 2048 && Yf(a.alternate, a));
            break;
          default:
            Rn(e, a);
        }
        l = l.sibling;
      }
  }
  var Le = 8192;
  function ve(t, l, e) {
    if (t.subtreeFlags & Le) for (t = t.child; t !== null;) (f9(t, l, e), (t = t.sibling));
  }
  function f9(t, l, e) {
    switch (t.tag) {
      case 26:
        (ve(t, l, e),
          t.flags & Le &&
            (t.memoizedState !== null
              ? Pd(e, Yl, t.memoizedState, t.memoizedProps)
              : ((t = t.stateNode), (l & 335544128) === l && J4(e, t))));
        break;
      case 5:
        (ve(t, l, e), t.flags & Le && ((t = t.stateNode), (l & 335544128) === l && J4(e, t)));
        break;
      case 3:
      case 4:
        var a = Yl;
        ((Yl = Wn(t.stateNode.containerInfo)), ve(t, l, e), (Yl = a));
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Le), (Le = 16777216), ve(t, l, e), (Le = a))
            : ve(t, l, e));
        break;
      case 30:
        if ((t.flags & Le) !== 0 && ((a = t.memoizedProps.name), a != null && a !== "auto")) {
          var n = t.stateNode;
          ((n.paired = null), yl === null && (yl = new Map()), yl.set(a, n));
        }
        ve(t, l, e);
        break;
      default:
        ve(t, l, e);
    }
  }
  function o9(t) {
    var l = t.alternate;
    if (l !== null && ((t = l.child), t !== null)) {
      l.child = null;
      do ((l = t.sibling), (t.sibling = null), (t = l));
      while (t !== null);
    }
  }
  function Ln(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          ((Ut = a), r9(a, t));
        }
      o9(t);
    }
    if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) (s9(t), (t = t.sibling));
  }
  function s9(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        (Ln(t), t.flags & 2048 && ie(9, t, t.return));
        break;
      case 3:
        Ln(t);
        break;
      case 12:
        Ln(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13)
          ? ((l._visibility &= -3), r2(t))
          : Ln(t);
        break;
      default:
        Ln(t);
    }
  }
  function r2(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var a = l[e];
          ((Ut = a), r9(a, t));
        }
      o9(t);
    }
    for (t = t.child; t !== null;) {
      switch (((l = t), l.tag)) {
        case 0:
        case 11:
        case 15:
          (ie(8, l, l.return), r2(l));
          break;
        case 22:
          ((e = l.stateNode), e._visibility & 2 && ((e._visibility &= -3), r2(l)));
          break;
        default:
          r2(l);
      }
      t = t.sibling;
    }
  }
  function r9(t, l) {
    for (; Ut !== null;) {
      var e = Ut;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          ie(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var a = e.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          cu(e.memoizedState.cache);
      }
      if (((a = e.child), a !== null)) ((a.return = e), (Ut = a));
      else
        t: for (e = t; Ut !== null;) {
          a = Ut;
          var n = a.sibling,
            u = a.return;
          if ((t9(a), a === e)) {
            Ut = null;
            break t;
          }
          if (n !== null) {
            ((n.return = u), (Ut = n));
            break t;
          }
          Ut = u;
        }
    }
  }
  var Fr = {
      getCacheForType: function (t) {
        var l = Vt(wt),
          e = l.data.get(t);
        return (e === void 0 && ((e = t()), l.data.set(t, e)), e);
      },
      cacheSignal: function () {
        return Vt(wt).controller.signal;
      },
    },
    Wr = typeof WeakMap == "function" ? WeakMap : Map,
    lt = 0,
    ft = null,
    $ = null,
    W = 0,
    nt = 0,
    hl = null,
    j1 = !1,
    Va = !1,
    qf = !1,
    w1 = 0,
    bt = 0,
    ce = 0,
    Me = 0,
    Y2 = 0,
    gl = 0,
    Na = 0,
    Bn = null,
    cl = null,
    Dc = !1,
    ci = 0,
    d9 = 0,
    q2 = 1 / 0,
    G2 = null,
    P1 = null,
    Ct = 0,
    Gl = null,
    De = null,
    n1 = 0,
    Hc = 0,
    Uc = null,
    h9 = null,
    Sa = null,
    Ta = null,
    Ea = null,
    Zn = 0,
    d2 = null;
  function bl() {
    return (lt & 2) !== 0 && W !== 0 ? W & -W : Y.T !== null ? Vf() : g7();
  }
  function m9() {
    if (gl === 0)
      if ((W & 536870912) === 0 || K) {
        var t = Hu;
        ((Hu <<= 1), (Hu & 3932160) === 0 && (Hu = 262144), (gl = t));
      } else gl = 536870912;
    return ((t = Kt.current), t !== null && (t.flags |= 32), gl);
  }
  function Oa(t, l) {
    if (l != null) {
      var e = t.stateNode,
        a = e.ref;
      (a === null && (a = e.ref = U9(S1(t.memoizedProps, e))),
        Ta === null && (Ta = []),
        Ta.push(l.bind(null, a)));
    }
  }
  function sl(t, l, e) {
    (((t === ft && (nt === 2 || nt === 9)) || t.cancelPendingCommit !== null) &&
      (Aa(t, 0), Q1(t, W, gl, !1)),
      nu(t, e),
      ((lt & 2) === 0 || t !== ft) &&
        (t === ft && ((lt & 2) === 0 && (Me |= e), bt === 4 && Q1(t, W, gl, !1)), c1(t)));
  }
  function v9(t, l, e) {
    if ((lt & 6) !== 0) throw Error(z(327));
    var a = (!e && (l & 127) === 0 && (l & t.expiredLanes) === 0) || au(t, l),
      n = a ? td(t, l) : D0(t, l, !0),
      u = a;
    do {
      if (n === 0) {
        Va && !a && Q1(t, l, 0, !1);
        break;
      } else {
        if (((e = t.current.alternate), u && !Ir(e))) {
          ((n = D0(t, l, !1)), (u = !1));
          continue;
        }
        if (n === 2) {
          if (((u = l), t.errorRecoveryDisabledLanes & u)) var i = 0;
          else
            ((i = t.pendingLanes & -536870913), (i = i !== 0 ? i : i & 536870912 ? 536870912 : 0));
          if (i !== 0) {
            l = i;
            t: {
              var c = t;
              n = Bn;
              var f = c.current.memoizedState.isDehydrated;
              if ((f && (Aa(c, i).flags |= 256), (i = D0(c, i, !1)), i !== 2 && i !== 6)) {
                if (qf && !f) {
                  ((c.errorRecoveryDisabledLanes |= u), (Me |= u), (n = 4));
                  break t;
                }
                ((u = cl), (cl = n), u !== null && (cl === null ? (cl = u) : cl.push.apply(cl, u)));
              }
              n = i;
            }
            if (((u = !1), n !== 2)) continue;
          }
        }
        if (n === 1) {
          (Aa(t, 0), Q1(t, l, 0, !0));
          break;
        }
        t: {
          switch (((a = t), (u = n), u)) {
            case 0:
            case 1:
              throw Error(z(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l) break;
            case 6:
              Q1(a, l, gl, !j1);
              break t;
            case 2:
              cl = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(z(329));
          }
          if ((l & 62914560) === l && ((n = ci + 300 - Ll()), 10 < n)) {
            if ((Q1(a, l, gl, !j1), J2(a, 0, !0) !== 0)) break t;
            ((n1 = l),
              (a.timeoutHandle = jf(
                S4.bind(null, a, e, cl, G2, Dc, l, gl, Me, Na, j1, u, "Throttled", -0, 0),
                n,
              )));
            break t;
          }
          S4(a, e, cl, G2, Dc, l, gl, Me, Na, j1, u, null, -0, 0);
        }
      }
      break;
    } while (!0);
    c1(t);
  }
  function S4(t, l, e, a, n, u, i, c, f, o, m, y, s, r) {
    t.timeoutHandle = -1;
    var C = l.subtreeFlags,
      x = (u & 335544064) === u;
    if (
      ((y = null),
      (x || C & 8192 || (C & 16785408) === 16785408) &&
        ((y = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: t1,
        }),
        (yl = null),
        f9(l, u, y),
        x &&
          ((C = y),
          (x = t.containerInfo),
          (x = (x.nodeType === 9 ? x : x.ownerDocument).__reactViewTransition),
          x != null &&
            (C.count++,
            (C.waitingForViewTransition = !0),
            (C = In.bind(C)),
            x.finished.then(C, C))),
        (C = (u & 62914560) === u ? ci - Ll() : (u & 4194048) === u ? d9 - Ll() : 0),
        (C = th(y, C)),
        C !== null))
    ) {
      ((n1 = u),
        (t.cancelPendingCommit = C(E4.bind(null, t, l, u, e, a, n, i, c, f, o, m, y, null, s, r))),
        Q1(t, u, i, !o));
      return;
    }
    E4(t, l, u, e, a, n, i, c, f, o, m, y);
  }
  function Ir(t) {
    for (var l = t; ;) {
      var e = l.tag;
      if (
        (e === 0 || e === 11 || e === 15) &&
        l.flags & 16384 &&
        ((e = l.updateQueue), e !== null && ((e = e.stores), e !== null))
      )
        for (var a = 0; a < e.length; a++) {
          var n = e[a],
            u = n.getSnapshot;
          n = n.value;
          try {
            if (!Sl(u(), n)) return !1;
          } catch {
            return !1;
          }
        }
      if (((e = l.child), l.subtreeFlags & 16384 && e !== null)) ((e.return = l), (l = e));
      else {
        if (l === t) break;
        for (; l.sibling === null;) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        ((l.sibling.return = l.return), (l = l.sibling));
      }
    }
    return !0;
  }
  function Q1(t, l, e, a) {
    ((l = d7(t, l)),
      (l &= ~Y2),
      (l &= ~Me),
      (t.suspendedLanes |= l),
      (t.pingedLanes &= ~l),
      a && (t.warmLanes |= l),
      (a = t.expirationTimes));
    for (var n = l; 0 < n;) {
      var u = 31 - pl(n),
        i = 1 << u;
      ((a[u] = -1), (n &= ~i));
    }
    e !== 0 && m7(t, e, l);
  }
  function fi() {
    return (lt & 6) === 0 ? (su(0, !1), !1) : !0;
  }
  function Gf() {
    if ($ !== null) {
      if (nt === 0) var t = $.return;
      else ((t = $), (L1 = Ze = null), Ef(t), (Ca = null), (Qn = 0), (t = $));
      for (; t !== null;) (X6(t.alternate, t), (t = t.return));
      $ = null;
    }
  }
  function Aa(t, l) {
    var e = t.timeoutHandle;
    return (
      e !== -1 && ((t.timeoutHandle = -1), pd(e)),
      (e = t.cancelPendingCommit),
      e !== null && ((t.cancelPendingCommit = null), e()),
      (n1 = 0),
      Gf(),
      (ft = t),
      ($ = e = C1(t.current, null)),
      (W = l),
      (nt = 0),
      (hl = null),
      (j1 = !1),
      (Va = au(t, l)),
      (qf = !1),
      (Na = gl = Y2 = Me = ce = bt = 0),
      (cl = Bn = null),
      (Dc = !1),
      (w1 = d7(t, l)),
      I2(),
      e
    );
  }
  function y9(t, l) {
    ((X = null),
      (Y.H = D2),
      l === qa || l === li
        ? ((l = $3()), (nt = 3))
        : l === yf
          ? ((l = $3()), (nt = 4))
          : (nt =
              l === _f
                ? 8
                : l !== null && typeof l == "object" && typeof l.then == "function"
                  ? 6
                  : 1),
      (hl = l),
      $ === null && ((bt = 1), H2(t, Dl(l, t.current))));
  }
  function g9() {
    var t = Kt.current;
    return t === null
      ? !0
      : (W & 4194048) === W
        ? Wt === null
        : (W & 62914560) === W || (W & 536870912) !== 0
          ? t === Wt
          : !1;
  }
  function L9() {
    var t = Y.H;
    return ((Y.H = D2), t === null ? D2 : t);
  }
  function C9() {
    var t = Y.A;
    return ((Y.A = Fr), t);
  }
  function V2() {
    ((bt = 4),
      j1 || ((W & 4194048) !== W && Kt.current !== null) || (Va = !0),
      ((ce & 134217727) === 0 && (Me & 134217727) === 0) || ft === null || Q1(ft, W, gl, !1));
  }
  function D0(t, l, e) {
    var a = lt;
    lt |= 2;
    var n = L9(),
      u = C9();
    ((ft !== t || W !== l) && ((G2 = null), Aa(t, l)), (l = !1));
    var i = bt;
    t: do
      try {
        if (nt !== 0 && $ !== null) {
          var c = $,
            f = hl;
          switch (nt) {
            case 8:
              (Gf(), (i = 6));
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Kt.current === null && (l = !0);
              var o = nt;
              if (((nt = 0), (hl = null), ma(t, c, f, o), e && Va)) {
                i = 0;
                break t;
              }
              break;
            default:
              ((o = nt), (nt = 0), (hl = null), ma(t, c, f, o));
          }
        }
        (Pr(), (i = bt));
        break;
      } catch (m) {
        y9(t, m);
      }
    while (!0);
    return (
      l && t.shellSuspendCounter++,
      (L1 = Ze = null),
      (lt = a),
      (Y.H = n),
      (Y.A = u),
      $ === null && ((ft = null), (W = 0), I2()),
      i
    );
  }
  function Pr() {
    for (; $ !== null;) p9($);
  }
  function td(t, l) {
    var e = lt;
    lt |= 2;
    var a = L9(),
      n = C9();
    ft !== t || W !== l ? ((G2 = null), (q2 = Ll() + 500), Aa(t, l)) : (Va = au(t, l));
    t: do
      try {
        if (nt !== 0 && $ !== null) {
          l = $;
          var u = hl;
          l: switch (nt) {
            case 1:
              ((nt = 0), (hl = null), ma(t, l, u, 1));
              break;
            case 2:
            case 9:
              if (k3(u)) {
                ((nt = 0), (hl = null), T4(l));
                break;
              }
              ((l = function () {
                ((nt !== 2 && nt !== 9) || ft !== t || (nt = 7), c1(t));
              }),
                u.then(l, l));
              break t;
            case 3:
              nt = 7;
              break t;
            case 4:
              nt = 5;
              break t;
            case 7:
              k3(u) ? ((nt = 0), (hl = null), T4(l)) : ((nt = 0), (hl = null), ma(t, l, u, 7));
              break;
            case 5:
              var i = null;
              switch ($.tag) {
                case 26:
                  i = $.memoizedState;
                case 5:
                case 27:
                  var c = $;
                  if (i ? Q9(i) : c.stateNode.complete) {
                    ((nt = 0), (hl = null));
                    var f = c.sibling;
                    if (f !== null) $ = f;
                    else {
                      var o = c.return;
                      o !== null ? (($ = o), oi(o)) : ($ = null);
                    }
                    break l;
                  }
              }
              ((nt = 0), (hl = null), ma(t, l, u, 5));
              break;
            case 6:
              ((nt = 0), (hl = null), ma(t, l, u, 6));
              break;
            case 8:
              (Gf(), (bt = 6));
              break t;
            default:
              throw Error(z(462));
          }
        }
        ld();
        break;
      } catch (m) {
        y9(t, m);
      }
    while (!0);
    return (
      (L1 = Ze = null),
      (Y.H = a),
      (Y.A = n),
      (lt = e),
      $ !== null ? 0 : ((ft = null), (W = 0), I2(), bt)
    );
  }
  function ld() {
    for (; $ !== null && !Ls();) p9($);
  }
  function p9(t) {
    var l = V6(t.alternate, t, w1);
    ((t.memoizedProps = t.pendingProps), l === null ? oi(t) : ($ = l));
  }
  function T4(t) {
    var l = t,
      e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = r4(e, l, l.pendingProps, l.type, void 0, W);
        break;
      case 11:
        l = r4(e, l, l.pendingProps, l.type.render, l.ref, W);
        break;
      case 5:
        Ef(l);
        var a = l;
        a === Bt &&
          (K
            ? (w2(a), a.tag === 5 && a.stateNode != null && (ht = a.stateNode))
            : (w2(a), (K = !0)));
      default:
        (X6(e, l), (l = $ = j7(l, w1)), (l = V6(e, l, w1)));
    }
    ((t.memoizedProps = t.pendingProps), l === null ? oi(t) : ($ = l));
  }
  function ma(t, l, e, a) {
    ((L1 = Ze = null), Ef(l), (Ca = null), (Qn = 0));
    var n = l.return;
    try {
      if (Vr(t, n, l, e, W)) {
        ((bt = 1), H2(t, Dl(e, t.current)), ($ = null));
        return;
      }
    } catch (u) {
      if (n !== null) throw (($ = n), u);
      ((bt = 1), H2(t, Dl(e, t.current)), ($ = null));
      return;
    }
    l.flags & 32768
      ? (K || a === 1
          ? (t = !0)
          : Va || (W & 536870912) !== 0
            ? (t = !1)
            : ((j1 = t = !0),
              (a === 2 || a === 9 || a === 3 || a === 6) &&
                ((a = Kt.current), a !== null && a.tag === 13 && (a.flags |= 16384))),
        b9(l, t))
      : oi(l);
  }
  function oi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        b9(l, j1);
        return;
      }
      t = l.return;
      var e = Kr(l.alternate, l, w1);
      if (e !== null) {
        $ = e;
        return;
      }
      if (((l = l.sibling), l !== null)) {
        $ = l;
        return;
      }
      $ = l = t;
    } while (l !== null);
    bt === 0 && (bt = 5);
  }
  function b9(t, l) {
    do {
      var e = Jr(t.alternate, t);
      if (e !== null) {
        ((e.flags &= 32767), ($ = e));
        return;
      }
      if (
        ((e = t.return),
        e !== null && ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null)),
        !l && ((t = t.sibling), t !== null))
      ) {
        $ = t;
        return;
      }
      $ = t = e;
    } while (t !== null);
    ((bt = 6), ($ = null));
  }
  function E4(t, l, e, a, n, u, i, c, f, o, m, y) {
    t.cancelPendingCommit = null;
    do si();
    while (Ct !== 0);
    if ((lt & 6) !== 0) throw Error(z(327));
    if (l !== null) {
      if (l === t.current) throw Error(z(177));
      (t === ft && (($ = ft = null), (W = 0)),
        (De = l),
        (Gl = t),
        (n1 = e),
        (Uc = n),
        (h9 = a),
        ed(t, l, e, i, c, f, y));
    }
  }
  function ed(t, l, e, a, n, u, i) {
    var c = l.lanes | l.childLanes;
    if (
      ((Hc = c),
      (c |= sf),
      xs(t, e, c, a, n, u),
      (Ta = null),
      (e & 335544064) === e ? ((Ea = Or(t)), (a = 10262)) : ((Ea = null), (a = 10256)),
      (l.subtreeFlags & a) !== 0 || (l.flags & a) !== 0
        ? ((t.callbackNode = null),
          (t.callbackPriority = 0),
          fd(b2, function () {
            return (Yc(), null);
          }))
        : ((t.callbackNode = null), (t.callbackPriority = 0)),
      (B2 = !1),
      (a = (l.flags & 13878) !== 0),
      (l.subtreeFlags & 13878) !== 0 || a)
    ) {
      ((a = Y.T), (Y.T = null), (n = et.p), (et.p = 2), (u = lt), (lt |= 4));
      try {
        kr(t, l, e);
      } finally {
        ((lt = u), (et.p = n), (Y.T = a));
      }
    }
    ((Ct = 1),
      B2
        ? (Sa = wd(i, t.containerInfo, Ea, Rc, Bc, nd, Zc, Yc, ad, null, null))
        : (Rc(), Bc(), Zc()));
  }
  function ad(t) {
    if (Ct !== 0) {
      var l = Gl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function nd() {
    Ct === 3 && ((Ct = 0), i9(De, Gl), (Ct = 4));
  }
  function Rc() {
    if (Ct === 1) {
      Ct = 0;
      var t = Gl,
        l = De,
        e = n1,
        a = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || a) {
        ((a = Y.T), (Y.T = null));
        var n = et.p;
        et.p = 2;
        var u = lt;
        lt |= 4;
        try {
          ((Mn = Z2 = !1), n9(l, t, e), (e = Xc));
          var i = R7(t.containerInfo),
            c = e.focusedElem,
            f = e.selectionRange;
          if (i !== c && c && c.ownerDocument && U7(c.ownerDocument.documentElement, c)) {
            if (f !== null && of(c)) {
              var o = f.start,
                m = f.end;
              if ((m === void 0 && (m = o), "selectionStart" in c))
                ((c.selectionStart = o), (c.selectionEnd = Math.min(m, c.value.length)));
              else {
                var y = c.ownerDocument || document,
                  s = (y && y.defaultView) || window;
                if (s.getSelection) {
                  var r = s.getSelection(),
                    C = c.textContent.length,
                    x = Math.min(f.start, C),
                    b = f.end === void 0 ? x : Math.min(f.end, C);
                  !r.extend && x > b && ((i = b), (b = x), (x = i));
                  var h = q3(c, x),
                    d = q3(c, b);
                  if (
                    h &&
                    d &&
                    (r.rangeCount !== 1 ||
                      r.anchorNode !== h.node ||
                      r.anchorOffset !== h.offset ||
                      r.focusNode !== d.node ||
                      r.focusOffset !== d.offset)
                  ) {
                    var v = y.createRange();
                    (v.setStart(h.node, h.offset),
                      r.removeAllRanges(),
                      x > b
                        ? (r.addRange(v), r.extend(d.node, d.offset))
                        : (v.setEnd(d.node, d.offset), r.addRange(v)));
                  }
                }
              }
            }
            for (y = [], r = c; (r = r.parentNode);)
              r.nodeType === 1 && y.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
            for (typeof c.focus == "function" && c.focus(), c = 0; c < y.length; c++) {
              var L = y[c];
              ((L.element.scrollLeft = L.left), (L.element.scrollTop = L.top));
            }
          }
          ((Ra = !!Vc), (Xc = Vc = null));
        } finally {
          ((lt = u), (et.p = n), (Y.T = a));
        }
      }
      ((t.current = l), (Ct = 2));
    }
  }
  function Bc() {
    if (Ct === 2) {
      Ct = 0;
      var t = Gl,
        l = De,
        e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        ((e = Y.T), (Y.T = null));
        var a = et.p;
        et.p = 2;
        var n = lt;
        lt |= 4;
        try {
          I6(t, l.alternate, l);
        } finally {
          ((lt = n), (et.p = a), (Y.T = e));
        }
      }
      Ct = 3;
    }
  }
  function Zc() {
    if (Ct === 4 || Ct === 3) {
      Ct = 0;
      var t = Sa;
      ((Sa = null), Cs());
      var l = Gl,
        e = De,
        a = n1,
        n = h9,
        u = (a & 335544064) === a ? 10262 : 10256;
      if (
        ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0
          ? (Ct = 5)
          : ((Ct = 0), (De = Gl = null), S9(l, l.pendingLanes)),
        (u = l.pendingLanes),
        u === 0 && (P1 = null),
        ef(a),
        (e = e.stateNode),
        Cl && typeof Cl.onCommitFiberRoot == "function")
      )
        try {
          Cl.onCommitFiberRoot(eu, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (n !== null) {
        ((e = Y.T), (u = et.p), (et.p = 2), (Y.T = null));
        try {
          for (var i = l.onRecoverableError, c = 0; c < n.length; c++) {
            var f = n[c];
            i(f.value, { componentStack: f.stack });
          }
        } finally {
          ((Y.T = e), (et.p = u));
        }
      }
      if (
        ((n = Ta),
        (i = Ea),
        (Ea = null),
        n !== null && ((Ta = null), i === null && (i = []), t !== null))
      )
        for (f = 0; f < n.length; f++) ((e = (0, n[f])(i)), e !== void 0 && t.finished.finally(e));
      ((n1 & 3) !== 0 && si(),
        c1(l),
        (u = l.pendingLanes),
        (a & 261930) !== 0 && (u & 42) !== 0
          ? l === d2
            ? Zn++
            : ((Zn = 0), (d2 = l))
          : ((Zn = 0), (d2 = null)),
        su(0, !1));
    }
  }
  function S9(t, l) {
    (t.pooledCacheLanes &= l) === 0 &&
      ((l = t.pooledCache), l != null && ((t.pooledCache = null), cu(l)));
  }
  function si() {
    return (Sa !== null && (Sa.skipTransition(), (Sa = null)), Rc(), Bc(), Zc(), Yc());
  }
  function Yc() {
    if (Ct !== 5) return !1;
    var t = Gl,
      l = Hc;
    Hc = 0;
    var e = ef(n1),
      a = Y.T,
      n = et.p;
    try {
      ((et.p = 32 > e ? 32 : e), (Y.T = null), (e = Uc), (Uc = null));
      var u = Gl,
        i = n1;
      if (((Ct = 0), (De = Gl = null), (n1 = 0), (lt & 6) !== 0)) throw Error(z(331));
      var c = lt;
      if (
        ((lt |= 4),
        s9(u.current),
        c9(u, u.current, i, e),
        (lt = c),
        su(0, !1),
        Cl && typeof Cl.onPostCommitFiberRoot == "function")
      )
        try {
          Cl.onPostCommitFiberRoot(eu, u);
        } catch {}
      return !0;
    } finally {
      ((et.p = n), (Y.T = a), S9(t, l));
    }
  }
  function M4(t, l, e) {
    ((l = Dl(e, l)),
      (l = Lc(t.stateNode, l, 2)),
      (t = F1(t, l, 2)),
      t !== null && (nu(t, 2), c1(t)));
  }
  function it(t, l, e) {
    if (t.tag === 3) M4(t, t, e);
    else
      for (; l !== null;) {
        if (l.tag === 3) {
          M4(l, t, e);
          break;
        } else if (l.tag === 1) {
          var a = l.stateNode;
          if (
            typeof l.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" && (P1 === null || !P1.has(a)))
          ) {
            ((t = Dl(e, t)),
              (e = B6(2)),
              (a = F1(l, e, 2)),
              a !== null && (Z6(e, a, l, t), nu(a, 2), c1(a)));
            break;
          }
        }
        l = l.return;
      }
  }
  function H0(t, l, e) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Wr();
      var n = new Set();
      a.set(l, n);
    } else ((n = a.get(l)), n === void 0 && ((n = new Set()), a.set(l, n)));
    n.has(e) || ((qf = !0), n.add(e), (t = ud.bind(null, t, l, e)), l.then(t, t));
  }
  function ud(t, l, e) {
    var a = t.pingCache;
    (a !== null && a.delete(l),
      (t.pingedLanes |= t.suspendedLanes & e),
      (t.warmLanes &= ~e),
      ft === t &&
        (W & e) === e &&
        ((bt === 4 || (bt === 3 && (W & 62914560) === W && 300 > Ll() - ci)) && (lt & 2) === 0
          ? Aa(t, 0)
          : (Y2 |= e),
        Na === W && (Na = 0)),
      c1(t));
  }
  function T9(t, l) {
    (l === 0 && (l = h7()), (t = Be(t, l)), t !== null && (nu(t, l), c1(t)));
  }
  function id(t) {
    var l = t.memoizedState,
      e = 0;
    (l !== null && (e = l.retryLane), T9(t, e));
  }
  function cd(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          n = t.memoizedState;
        n !== null && (e = n.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(z(314));
    }
    (a !== null && a.delete(l), T9(t, e));
  }
  function fd(t, l) {
    return tf(t, l);
  }
  var _a = null,
    ea = null,
    qc = !1,
    X2 = !1,
    U0 = !1,
    K1 = 0;
  function c1(t) {
    (t !== ea && t.next === null && (ea === null ? (_a = ea = t) : (ea = ea.next = t)),
      (X2 = !0),
      qc || ((qc = !0), sd()));
  }
  function su(t, l) {
    if (!U0 && X2) {
      U0 = !0;
      do
        for (var e = !1, a = _a; a !== null;) {
          if (!l)
            if (t !== 0) {
              var n = a.pendingLanes;
              if (n === 0) var u = 0;
              else {
                var i = a.suspendedLanes,
                  c = a.pingedLanes;
                ((u = (1 << (31 - pl(42 | t) + 1)) - 1),
                  (u &= n & ~(i & ~c)),
                  (u = u & 201326741 ? (u & 201326741) | 1 : u ? u | 2 : 0));
              }
              u !== 0 && ((e = !0), w4(a, u));
            } else
              ((u = W),
                (u = J2(
                  a,
                  a === ft ? u : 0,
                  a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
                )),
                (u & 3) === 0 || au(a, u) || ((e = !0), w4(a, u)));
          a = a.next;
        }
      while (e);
      U0 = !1;
    }
  }
  function od() {
    E9();
  }
  function E9() {
    X2 = qc = !1;
    var t = 0;
    K1 !== 0 && Cd() && (t = K1);
    for (var l = Ll(), e = null, a = _a; a !== null;) {
      var n = a.next,
        u = M9(a, l);
      (u === 0
        ? ((a.next = null), e === null ? (_a = n) : (e.next = n), n === null && (ea = e))
        : ((e = a), (t !== 0 || (u & 3) !== 0) && (X2 = !0)),
        (a = n));
    }
    ((Ct !== 0 && Ct !== 5) || su(t, !1), K1 !== 0 && (K1 = 0));
  }
  function M9(t, l) {
    for (
      var e = t.suspendedLanes,
        a = t.pingedLanes,
        n = t.expirationTimes,
        u = t.pendingLanes & -62914561;
      0 < u;
    ) {
      var i = 31 - pl(u),
        c = 1 << i,
        f = n[i];
      (f === -1
        ? ((c & e) === 0 || (c & a) !== 0) && (n[i] = zs(c, l))
        : f <= l && (t.expiredLanes |= c),
        (u &= ~c));
    }
    if (
      ((l = ft),
      (e = W),
      (e = J2(t, t === l ? e : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
      (a = t.callbackNode),
      e === 0 || (t === l && (nt === 2 || nt === 9)) || t.cancelPendingCommit !== null)
    )
      return (a !== null && a !== null && h0(a), (t.callbackNode = null), (t.callbackPriority = 0));
    if ((e & 3) === 0 || au(t, e)) {
      if (((l = e & -e), l === t.callbackPriority)) return l;
      switch ((a !== null && h0(a), ef(e))) {
        case 2:
        case 8:
          e = s7;
          break;
        case 32:
          e = b2;
          break;
        case 268435456:
          e = r7;
          break;
        default:
          e = b2;
      }
      return (
        (a = w9.bind(null, t)),
        (e = tf(e, a)),
        (t.callbackPriority = l),
        (t.callbackNode = e),
        l
      );
    }
    return (
      a !== null && a !== null && h0(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function w9(t, l) {
    if (Ct !== 0 && Ct !== 5) return ((t.callbackNode = null), (t.callbackPriority = 0), null);
    var e = t.callbackNode;
    if (si() && t.callbackNode !== e) return null;
    var a = W;
    return (
      (a = J2(t, t === ft ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1)),
      a === 0
        ? null
        : (v9(t, a, l),
          M9(t, Ll()),
          t.callbackNode != null && t.callbackNode === e ? w9.bind(null, t) : null)
    );
  }
  function w4(t, l) {
    if (si()) return null;
    v9(t, l, !0);
  }
  function sd() {
    bd(function () {
      (lt & 6) !== 0 ? tf(o7, od) : E9();
    });
  }
  function Vf() {
    if (K1 === 0) {
      var t = Ne;
      (t === 0 && ((t = Du), (Du <<= 1), (Du & 261888) === 0 && (Du = 256)), (K1 = t));
    }
    return K1;
  }
  function z4(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
        ? t
        : t2(t);
  }
  function rd(t, l, e, a, n) {
    if (l === "submit" && e && e.stateNode === n) {
      var u = z4((n[dl] || null).action),
        i = a.submitter;
      i &&
        ((l = (l = i[dl] || null) ? z4(l.formAction) : i.getAttribute("formAction")),
        l !== null && ((u = l), (i = null)));
      var c = new $2("action", "action", null, a, n);
      t.push({
        event: c,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (K1 !== 0) {
                  var f = new FormData(n, i);
                  yc(e, { pending: !0, data: f, method: n.method, action: u }, null, f);
                }
              } else
                typeof u == "function" &&
                  (c.preventDefault(),
                  (f = new FormData(n, i)),
                  yc(e, { pending: !0, data: f, method: n.method, action: u }, u, f));
            },
            currentTarget: n,
          },
        ],
      });
    }
  }
  for (ku = 0; ku < uc.length; ku++)
    (($u = uc[ku]),
      (x4 = $u.toLowerCase()),
      (N4 = $u[0].toUpperCase() + $u.slice(1)),
      Vl(x4, "on" + N4));
  var $u, x4, N4, ku;
  Vl(Z7, "onAnimationEnd");
  Vl(Y7, "onAnimationIteration");
  Vl(q7, "onAnimationStart");
  Vl("dblclick", "onDoubleClick");
  Vl("focusin", "onFocus");
  Vl("focusout", "onBlur");
  Vl(Sr, "onTransitionRun");
  Vl(Tr, "onTransitionStart");
  Vl(Er, "onTransitionCancel");
  Vl(G7, "onTransitionEnd");
  wa("onMouseEnter", ["mouseout", "mouseover"]);
  wa("onMouseLeave", ["mouseout", "mouseover"]);
  wa("onPointerEnter", ["pointerout", "pointerover"]);
  wa("onPointerLeave", ["pointerout", "pointerover"]);
  Ue("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  Ue(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  Ue("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Ue("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  Ue("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  Ue(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  var kn =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    dd = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(kn),
    );
  function z9(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var a = t[e],
        n = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (l)
          for (var i = a.length - 1; 0 <= i; i--) {
            var c = a[i],
              f = c.instance,
              o = c.currentTarget;
            if (((c = c.listener), f !== u && n.isPropagationStopped())) break t;
            ((u = c), (n.currentTarget = o));
            try {
              u(n);
            } catch (m) {
              T2(m);
            }
            ((n.currentTarget = null), (u = f));
          }
        else
          for (i = 0; i < a.length; i++) {
            if (
              ((c = a[i]),
              (f = c.instance),
              (o = c.currentTarget),
              (c = c.listener),
              f !== u && n.isPropagationStopped())
            )
              break t;
            ((u = c), (n.currentTarget = o));
            try {
              u(n);
            } catch (m) {
              T2(m);
            }
            ((n.currentTarget = null), (u = f));
          }
      }
    }
  }
  function k(t, l) {
    var e = l[T3];
    e === void 0 && (e = l[T3] = new Set());
    var a = t + "__bubble";
    e.has(a) || (x9(l, t, 2, !1), e.add(a));
  }
  function R0(t, l, e) {
    var a = 0;
    (l && (a |= 4), x9(e, t, a, l));
  }
  var Fu = "_reactListening" + Math.random().toString(36).slice(2);
  function Xf(t) {
    if (!t[Fu]) {
      ((t[Fu] = !0),
        C7.forEach(function (e) {
          e !== "selectionchange" && (dd.has(e) || R0(e, !1, t), R0(e, !0, t));
        }));
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[Fu] || ((l[Fu] = !0), R0("selectionchange", !1, l));
    }
  }
  function x9(t, l, e, a) {
    switch (I9(l)) {
      case 2:
        var n = nh;
        break;
      case 8:
        n = uh;
        break;
      default:
        n = Ff;
    }
    ((e = n.bind(null, l, e, t)),
      (n = void 0),
      !lc || (l !== "touchstart" && l !== "touchmove" && l !== "wheel") || (n = !0),
      a
        ? n !== void 0
          ? t.addEventListener(l, e, { capture: !0, passive: n })
          : t.addEventListener(l, e, !0)
        : n !== void 0
          ? t.addEventListener(l, e, { passive: n })
          : t.addEventListener(l, e, !1));
  }
  function B0(t, l, e, a, n) {
    var u = a;
    if ((l & 1) === 0 && (l & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var i = a.tag;
        if (i === 3 || i === 4) {
          var c = a.stateNode.containerInfo;
          if (c === n) break;
          if (i === 4)
            for (i = a.return; i !== null;) {
              var f = i.tag;
              if ((f === 3 || f === 4) && i.stateNode.containerInfo === n) return;
              i = i.return;
            }
          for (; c !== null;) {
            if (((i = Ce(c)), i === null)) return;
            if (((f = i.tag), f === 5 || f === 6 || f === 26 || f === 27)) {
              a = u = i;
              continue t;
            }
            c = c.parentNode;
          }
        }
        a = a.return;
      }
    z7(function () {
      var o = u,
        m = nf(e),
        y = [];
      t: {
        var s = V7.get(t);
        if (s !== void 0) {
          var r = $2,
            C = t;
          switch (t) {
            case "keypress":
              if (e2(e) === 0) break t;
            case "keydown":
            case "keyup":
              r = Is;
              break;
            case "focusin":
              ((C = "focus"), (r = C0));
              break;
            case "focusout":
              ((C = "blur"), (r = C0));
              break;
            case "beforeblur":
            case "afterblur":
              r = C0;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              r = A3;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              r = qs;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              r = ar;
              break;
            case Z7:
            case Y7:
            case q7:
              r = Xs;
              break;
            case G7:
              r = ur;
              break;
            case "scroll":
            case "scrollend":
              r = Zs;
              break;
            case "wheel":
              r = cr;
              break;
            case "copy":
            case "cut":
            case "paste":
              r = Qs;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              r = D3;
              break;
            case "submit":
              r = lr;
              break;
            case "toggle":
            case "beforetoggle":
              r = or;
          }
          var x = (l & 4) !== 0,
            b = !x && (t === "scroll" || t === "scrollend"),
            h = x ? (s !== null ? s + "Capture" : null) : s;
          x = [];
          for (var d = o, v; d !== null;) {
            var L = d;
            if (
              ((v = L.stateNode),
              (L = L.tag),
              (L !== 5 && L !== 26 && L !== 27) ||
                v === null ||
                h === null ||
                ((L = qn(d, h)), L != null && x.push($n(d, L, v))),
              b)
            )
              break;
            d = d.return;
          }
          0 < x.length && ((s = new r(s, C, null, e, m)), y.push({ event: s, listeners: x }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (
            ((r = t === "mouseover" || t === "pointerover"),
            (s = t === "mouseout" || t === "pointerout"),
            r && e !== tc && (C = e.relatedTarget || e.fromElement) && (Ce(C) || C[Za]))
          )
            break t;
          (s || r) &&
            ((C =
              m.window === m
                ? m
                : (r = m.ownerDocument)
                  ? r.defaultView || r.parentWindow
                  : window),
            s
              ? ((r = e.relatedTarget || e.toElement),
                (s = o),
                (r = r ? Ce(r) : null),
                r !== null &&
                  ((b = lu(r)), (x = r.tag), r !== b || (x !== 5 && x !== 27 && x !== 6)) &&
                  (r = null))
              : ((s = null), (r = o)),
            s !== r &&
              ((x = A3),
              (L = "onMouseLeave"),
              (h = "onMouseEnter"),
              (d = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((x = D3), (L = "onPointerLeave"), (h = "onPointerEnter"), (d = "pointer")),
              (b = s == null ? C : Tn(s)),
              (v = r == null ? C : Tn(r)),
              (C = new x(L, d + "leave", s, e, m)),
              (C.target = b),
              (C.relatedTarget = v),
              (L = null),
              Ce(m) === o &&
                ((x = new x(h, d + "enter", r, e, m)),
                (x.target = v),
                (x.relatedTarget = b),
                (L = x)),
              (b = L),
              (x = s && r ? V0(s, r, hd) : null),
              s !== null && O4(y, C, s, x, !1),
              r !== null && b !== null && O4(y, b, r, x, !0)));
        }
        t: {
          if (
            ((s = o ? Tn(o) : window),
            (r = s.nodeName && s.nodeName.toLowerCase()),
            r === "select" || (r === "input" && s.type === "file"))
          )
            var w = B3;
          else if (R3(s))
            if (D7) w = Cr;
            else {
              w = gr;
              var _ = yr;
            }
          else
            ((r = s.nodeName),
              !r || r.toLowerCase() !== "input" || (s.type !== "checkbox" && s.type !== "radio")
                ? o && af(o.elementType) && (w = B3)
                : (w = Lr));
          if (w && (w = w(t, o))) {
            _7(y, w, e, m);
            break t;
          }
          _ && _(t, s, o);
        }
        switch (((_ = o ? Tn(o) : window), t)) {
          case "focusin":
            (R3(_) || _.contentEditable === "true") && ((fa = _), (ac = o), (xn = null));
            break;
          case "focusout":
            xn = ac = fa = null;
            break;
          case "mousedown":
            nc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((nc = !1), G3(y, e, m));
            break;
          case "selectionchange":
            if (br) break;
          case "keydown":
          case "keyup":
            G3(y, e, m);
        }
        var N;
        if (ff)
          t: {
            switch (t) {
              case "compositionstart":
                var p = "onCompositionStart";
                break t;
              case "compositionend":
                p = "onCompositionEnd";
                break t;
              case "compositionupdate":
                p = "onCompositionUpdate";
                break t;
            }
            p = void 0;
          }
        else
          ca
            ? O7(t, e) && (p = "onCompositionEnd")
            : t === "keydown" && e.keyCode === 229 && (p = "onCompositionStart");
        (p &&
          (N7 &&
            e.locale !== "ko" &&
            (ca || p !== "onCompositionStart"
              ? p === "onCompositionEnd" && ca && (N = x7())
              : ((V1 = m), (uf = "value" in V1 ? V1.value : V1.textContent), (ca = !0))),
          (_ = j2(o, p)),
          0 < _.length &&
            ((p = new _3(p, t, null, e, m)),
            y.push({ event: p, listeners: _ }),
            N ? (p.data = N) : ((N = A7(e)), N !== null && (p.data = N)))),
          (N = rr ? dr(t, e) : hr(t, e)) &&
            ((p = j2(o, "onBeforeInput")),
            0 < p.length &&
              ((_ = new _3("onBeforeInput", "beforeinput", null, e, m)),
              y.push({ event: _, listeners: p }),
              (_.data = N))),
          rd(y, t, o, e, m));
      }
      z9(y, l);
    });
  }
  function $n(t, l, e) {
    return { instance: t, listener: l, currentTarget: e };
  }
  function j2(t, l) {
    for (var e = l + "Capture", a = []; t !== null;) {
      var n = t,
        u = n.stateNode;
      if (
        ((n = n.tag),
        (n !== 5 && n !== 26 && n !== 27) ||
          u === null ||
          ((n = qn(t, e)),
          n != null && a.unshift($n(t, n, u)),
          (n = qn(t, l)),
          n != null && a.push($n(t, n, u))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function hd(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function O4(t, l, e, a, n) {
    for (var u = l._reactName, i = []; e !== null && e !== a;) {
      var c = e,
        f = c.alternate,
        o = c.stateNode;
      if (((c = c.tag), f !== null && f === a)) break;
      ((c !== 5 && c !== 26 && c !== 27) ||
        o === null ||
        ((f = o),
        n
          ? ((o = qn(e, u)), o != null && i.unshift($n(e, o, f)))
          : n || ((o = qn(e, u)), o != null && i.push($n(e, o, f)))),
        (e = e.return));
    }
    i.length !== 0 && t.push({ event: l, listeners: i });
  }
  var md = /\r\n?/g,
    vd = /\u0000|\uFFFD/g;
  function A4(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        md,
        `
`,
      )
      .replace(vd, "");
  }
  function N9(t, l) {
    return ((l = A4(l)), A4(t) === l);
  }
  function ut(t, l, e, a, n, u) {
    switch (e) {
      case "children":
        if (typeof a == "string") l === "body" || (l === "textarea" && a === "") || za(t, a);
        else if (typeof a == "number" || typeof a == "bigint") l !== "body" && za(t, "" + a);
        else return;
        break;
      case "className":
        Ru(t, "class", a);
        break;
      case "tabIndex":
        Ru(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ru(t, e, a);
        break;
      case "style":
        w7(t, a, u);
        return;
      case "data":
        if (l !== "object") {
          Ru(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        ((a = t2(a)), t.setAttribute(e, a));
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
          );
          break;
        } else
          typeof u == "function" &&
            (e === "formAction"
              ? (l !== "input" && ut(t, l, "name", n.name, n, null),
                ut(t, l, "formEncType", n.formEncType, n, null),
                ut(t, l, "formMethod", n.formMethod, n, null),
                ut(t, l, "formTarget", n.formTarget, n, null))
              : (ut(t, l, "encType", n.encType, n, null),
                ut(t, l, "method", n.method, n, null),
                ut(t, l, "target", n.target, n, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(e);
          break;
        }
        ((a = t2(a)), t.setAttribute(e, a));
        break;
      case "onClick":
        a != null && (t.onclick = t1);
        return;
      case "onScroll":
        a != null && k("scroll", t);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(z(61));
          if (((e = a.__html), e != null)) {
            if (n.children != null) throw Error(z(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        ((e = t2(a)), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", e));
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(e, a)
          : t.removeAttribute(e);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(e, "")
          : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(e, "")
          : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol"
            ? t.setAttribute(e, a)
            : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a
          ? t.setAttribute(e, a)
          : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(e)
          : t.setAttribute(e, a);
        break;
      case "popover":
        (k("beforetoggle", t), k("toggle", t), Pu(t, "popover", a));
        break;
      case "xlinkActuate":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        v1(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        v1(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        v1(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        v1(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Pu(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || (e[0] !== "o" && e[0] !== "O") || (e[1] !== "n" && e[1] !== "N"))
          ((e = Rs.get(e) || e), Pu(t, e, a));
        else return;
    }
    I = !0;
  }
  function Gc(t, l, e, a, n, u) {
    switch (e) {
      case "style":
        w7(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(z(61));
          if (((e = a.__html), e != null)) {
            if (n.children != null) throw Error(z(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof a == "string") za(t, a);
        else if (typeof a == "number" || typeof a == "bigint") za(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && k("scroll", t);
        return;
      case "onScrollEnd":
        a != null && k("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = t1);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!p7.hasOwnProperty(e))
          t: {
            if (
              e[0] === "o" &&
              e[1] === "n" &&
              ((n = e.endsWith("Capture")),
              (u = e.slice(2, n ? e.length - 7 : void 0)),
              (l = t[dl] || null),
              (l = l != null ? l[e] : null),
              typeof l == "function" && t.removeEventListener(u, l, n),
              typeof a == "function")
            ) {
              (typeof l != "function" &&
                l !== null &&
                (e in t ? (t[e] = null) : t.hasAttribute(e) && t.removeAttribute(e)),
                t.addEventListener(u, a, n));
              break t;
            }
            ((I = !0), e in t ? (t[e] = a) : a === !0 ? t.setAttribute(e, "") : Pu(t, e, a));
          }
        return;
    }
    I = !0;
  }
  function Qt(t, l, e) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        (k("error", t), k("load", t));
        var a = !1,
          n = !1,
          u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var i = e[u];
            if (i != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  n = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(z(137, l));
                default:
                  ut(t, l, u, i, e, null);
              }
          }
        (n && ut(t, l, "srcSet", e.srcSet, e, null), a && ut(t, l, "src", e.src, e, null));
        return;
      case "input":
        k("invalid", t);
        var c = (u = i = n = null),
          f = null,
          o = null;
        for (a in e)
          if (e.hasOwnProperty(a)) {
            var m = e[a];
            if (m != null)
              switch (a) {
                case "name":
                  n = m;
                  break;
                case "type":
                  i = m;
                  break;
                case "checked":
                  f = m;
                  break;
                case "defaultChecked":
                  o = m;
                  break;
                case "value":
                  u = m;
                  break;
                case "defaultValue":
                  c = m;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (m != null) throw Error(z(137, l));
                  break;
                default:
                  ut(t, l, a, m, e, null);
              }
          }
        T7(t, u, c, f, o, i, n, !1);
        return;
      case "select":
        (k("invalid", t), (a = i = u = null));
        for (n in e)
          if (e.hasOwnProperty(n) && ((c = e[n]), c != null))
            switch (n) {
              case "value":
                u = c;
                break;
              case "defaultValue":
                i = c;
                break;
              case "multiple":
                a = c;
              default:
                ut(t, l, n, c, e, null);
            }
        ((l = u),
          (e = i),
          (t.multiple = !!a),
          l != null ? ya(t, !!a, l, !1) : e != null && ya(t, !!a, e, !0));
        return;
      case "textarea":
        (k("invalid", t), (u = n = a = null));
        for (i in e)
          if (e.hasOwnProperty(i) && ((c = e[i]), c != null))
            switch (i) {
              case "value":
                a = c;
                break;
              case "defaultValue":
                n = c;
                break;
              case "children":
                u = c;
                break;
              case "dangerouslySetInnerHTML":
                if (c != null) throw Error(z(91));
                break;
              default:
                ut(t, l, i, c, e, null);
            }
        M7(t, a, n, u);
        return;
      case "option":
        for (f in e)
          if (e.hasOwnProperty(f) && ((a = e[f]), a != null))
            switch (f) {
              case "selected":
                t.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                ut(t, l, f, a, e, null);
            }
        return;
      case "dialog":
        (k("beforetoggle", t), k("toggle", t), k("cancel", t), k("close", t));
        break;
      case "iframe":
      case "object":
        k("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < kn.length; a++) k(kn[a], t);
        break;
      case "image":
        (k("error", t), k("load", t));
        break;
      case "details":
        k("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        (k("error", t), k("load", t));
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (o in e)
          if (e.hasOwnProperty(o) && ((a = e[o]), a != null))
            switch (o) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(z(137, l));
              default:
                ut(t, l, o, a, e, null);
            }
        return;
      default:
        if (af(l)) {
          for (m in e)
            e.hasOwnProperty(m) && ((a = e[m]), a !== void 0 && Gc(t, l, m, a, e, void 0));
          return;
        }
    }
    for (c in e) e.hasOwnProperty(c) && ((a = e[c]), a != null && ut(t, l, c, a, e, null));
  }
  var yd = {};
  function gd(t, l, e, a) {
    switch (l) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var n = null,
          u = null,
          i = null,
          c = null,
          f = null,
          o = null,
          m = null;
        for (r in e) {
          var y = e[r];
          if (e.hasOwnProperty(r) && y != null)
            switch (r) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                f = y;
              default:
                a.hasOwnProperty(r) || ut(t, l, r, null, a, y);
            }
        }
        for (var s in a) {
          var r = a[s];
          if (((y = e[s]), a.hasOwnProperty(s) && (r != null || y != null)))
            switch (s) {
              case "type":
                (r !== y && (I = !0), (u = r));
                break;
              case "name":
                (r !== y && (I = !0), (n = r));
                break;
              case "checked":
                (r !== y && (I = !0), (o = r));
                break;
              case "defaultChecked":
                (r !== y && (I = !0), (m = r));
                break;
              case "value":
                (r !== y && (I = !0), (i = r));
                break;
              case "defaultValue":
                (r !== y && (I = !0), (c = r));
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(z(137, l));
                break;
              default:
                r !== y && ut(t, l, s, r, a, y);
            }
        }
        P0(t, i, c, f, o, m, u, n);
        return;
      case "select":
        r = i = c = s = null;
        for (u in e)
          if (((f = e[u]), e.hasOwnProperty(u) && f != null))
            switch (u) {
              case "value":
                break;
              case "multiple":
                r = f;
              default:
                a.hasOwnProperty(u) || ut(t, l, u, null, a, f);
            }
        for (n in a)
          if (((u = a[n]), (f = e[n]), a.hasOwnProperty(n) && (u != null || f != null)))
            switch (n) {
              case "value":
                (u !== f && (I = !0), (s = u));
                break;
              case "defaultValue":
                (u !== f && (I = !0), (c = u));
                break;
              case "multiple":
                (u !== f && (I = !0), (i = u));
              default:
                u !== f && ut(t, l, n, u, a, f);
            }
        ((l = c),
          (e = i),
          (a = r),
          s != null
            ? ya(t, !!e, s, !1)
            : !!a != !!e && (l != null ? ya(t, !!e, l, !0) : ya(t, !!e, e ? [] : "", !1)));
        return;
      case "textarea":
        r = s = null;
        for (c in e)
          if (((n = e[c]), e.hasOwnProperty(c) && n != null && !a.hasOwnProperty(c)))
            switch (c) {
              case "value":
                break;
              case "children":
                break;
              default:
                ut(t, l, c, null, a, n);
            }
        for (i in a)
          if (((n = a[i]), (u = e[i]), a.hasOwnProperty(i) && (n != null || u != null)))
            switch (i) {
              case "value":
                (n !== u && (I = !0), (s = n));
                break;
              case "defaultValue":
                (n !== u && (I = !0), (r = n));
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (n != null) throw Error(z(91));
                break;
              default:
                n !== u && ut(t, l, i, n, a, u);
            }
        E7(t, s, r);
        return;
      case "option":
        for (var C in e)
          if (((s = e[C]), e.hasOwnProperty(C) && s != null && !a.hasOwnProperty(C)))
            switch (C) {
              case "selected":
                t.selected = !1;
                break;
              default:
                ut(t, l, C, null, a, s);
            }
        for (f in a)
          if (((s = a[f]), (r = e[f]), a.hasOwnProperty(f) && s !== r && (s != null || r != null)))
            switch (f) {
              case "selected":
                (s !== r && (I = !0),
                  (t.selected = s && typeof s != "function" && typeof s != "symbol"));
                break;
              default:
                ut(t, l, f, s, a, r);
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var x in e)
          ((s = e[x]),
            e.hasOwnProperty(x) && s != null && !a.hasOwnProperty(x) && ut(t, l, x, null, a, s));
        for (o in a)
          if (((s = a[o]), (r = e[o]), a.hasOwnProperty(o) && s !== r && (s != null || r != null)))
            switch (o) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(z(137, l));
                break;
              default:
                ut(t, l, o, s, a, r);
            }
        return;
      default:
        if (af(l)) {
          for (var b in e)
            ((s = e[b]),
              e.hasOwnProperty(b) &&
                s !== void 0 &&
                !a.hasOwnProperty(b) &&
                Gc(t, l, b, void 0, a, s));
          for (m in a)
            ((s = a[m]),
              (r = e[m]),
              !a.hasOwnProperty(m) ||
                s === r ||
                (s === void 0 && r === void 0) ||
                Gc(t, l, m, s, a, r));
          return;
        }
    }
    for (var h in e)
      ((s = e[h]),
        e.hasOwnProperty(h) && s != null && !a.hasOwnProperty(h) && ut(t, l, h, null, a, s));
    for (y in a)
      ((s = a[y]),
        (r = e[y]),
        !a.hasOwnProperty(y) || s === r || (s == null && r == null) || ut(t, l, y, s, a, r));
  }
  function _4(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function Ld() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, l = 0, e = performance.getEntriesByType("resource"), a = 0;
        a < e.length;
        a++
      ) {
        var n = e[a],
          u = n.transferSize,
          i = n.initiatorType,
          c = n.duration;
        if (u && c && _4(i)) {
          for (i = 0, c = n.responseEnd, a += 1; a < e.length; a++) {
            var f = e[a],
              o = f.startTime;
            if (o > c) break;
            var m = f.transferSize,
              y = f.initiatorType;
            m && _4(y) && ((f = f.responseEnd), (i += m * (f < c ? 1 : (c - o) / (f - o))));
          }
          if ((--a, (l += (8 * (u + i)) / (n.duration / 1e3)), t++, 10 < t)) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var Vc = null,
    Xc = null;
  function Fn(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function D4(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function O9(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function A9(t, l, e, a) {
    return ((e = Fn(e).createElement(t)), (e[Gt] = a), (e[dl] = l), Qt(e, t, l), Rt(e), e);
  }
  function jc(t, l) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof l.children == "string" ||
      typeof l.children == "number" ||
      typeof l.children == "bigint" ||
      (typeof l.dangerouslySetInnerHTML == "object" &&
        l.dangerouslySetInnerHTML !== null &&
        l.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Z0 = null;
  function Cd() {
    var t = window.event;
    return t && t.type === "popstate" ? (t === Z0 ? !1 : ((Z0 = t), !0)) : ((Z0 = null), !1);
  }
  var jf = typeof setTimeout == "function" ? setTimeout : void 0,
    pd = typeof clearTimeout == "function" ? clearTimeout : void 0,
    H4 = typeof Promise == "function" ? Promise : void 0,
    U4 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jf,
    bd =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof H4 < "u"
          ? function (t) {
              return H4.resolve(null).then(t).catch(Sd);
            }
          : jf;
  function Sd(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function oe(t) {
    return t === "head";
  }
  function R4(t, l) {
    var e = l,
      a = 0;
    do {
      var n = e.nextSibling;
      if ((t.removeChild(e), n && n.nodeType === 8))
        if (((e = n.data), e === "/$" || e === "/&")) {
          if (a === 0) {
            (t.removeChild(n), Ba(l));
            return;
          }
          a--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&") a++;
        else if (e === "html") q0(t.ownerDocument.documentElement);
        else if (e === "head") {
          ((e = t.ownerDocument.head), q0(e));
          for (var u = e.firstChild; u;) {
            var i = u.nextSibling,
              c = u.nodeName;
            (u[uu] ||
              c === "SCRIPT" ||
              c === "STYLE" ||
              (c === "LINK" && u.rel.toLowerCase() === "stylesheet") ||
              e.removeChild(u),
              (u = i));
          }
        } else e === "body" && q0(t.ownerDocument.body);
      e = n;
    } while (e);
    Ba(l);
  }
  function B4(t, l) {
    var e = t;
    t = 0;
    do {
      var a = e.nextSibling;
      if (
        (e.nodeType === 1
          ? l
            ? ((e._stashedDisplay = e.style.display), (e.style.display = "none"))
            : ((e.style.display = e._stashedDisplay || ""),
              e.getAttribute("style") === "" && e.removeAttribute("style"))
          : e.nodeType === 3 &&
            (l
              ? ((e._stashedText = e.nodeValue), (e.nodeValue = ""))
              : (e.nodeValue = e._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((e = a.data), e === "/$")) {
          if (t === 0) break;
          t--;
        } else (e !== "$" && e !== "$?" && e !== "$~" && e !== "$!") || t++;
      e = a;
    } while (e);
  }
  function _9(t, l, e) {
    if (
      ((l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l),
      (t.style.viewTransitionName = l),
      e != null && (t.style.viewTransitionClass = e),
      (e = getComputedStyle(t)),
      e.display === "inline")
    ) {
      if (((l = t.getClientRects()), l.length === 1)) var a = 1;
      else
        for (var n = (a = 0); n < l.length; n++) {
          var u = l[n];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 &&
        ((t = t.style),
        (t.display = l.length === 1 ? "inline-block" : "block"),
        (t.marginTop = "-" + e.paddingTop),
        (t.marginBottom = "-" + e.paddingBottom));
    }
  }
  function D9(t, l) {
    ((t = t.style), (l = l.style));
    var e =
      l != null
        ? l.hasOwnProperty("viewTransitionName")
          ? l.viewTransitionName
          : l.hasOwnProperty("view-transition-name")
            ? l["view-transition-name"]
            : null
        : null;
    ((t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
      (e =
        l != null
          ? l.hasOwnProperty("viewTransitionClass")
            ? l.viewTransitionClass
            : l.hasOwnProperty("view-transition-class")
              ? l["view-transition-class"]
              : null
          : null),
      (t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim()),
      t.display === "inline-block" &&
        (l == null
          ? (t.display = t.margin = "")
          : ((e = l.display),
            (t.display = e == null || typeof e == "boolean" ? "" : e),
            (e = l.margin),
            e != null
              ? (t.margin = e)
              : ((e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"]),
                (t.marginTop = e == null || typeof e == "boolean" ? "" : e),
                (l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"]),
                (t.marginBottom = l == null || typeof l == "boolean" ? "" : l)))));
  }
  function H9(t, l, e) {
    return (
      (e = e.ownerDocument.defaultView),
      {
        rect: t,
        abs: l.position === "absolute" || l.position === "fixed",
        clip:
          l.clipPath !== "none" ||
          l.overflow !== "visible" ||
          l.filter !== "none" ||
          l.mask !== "none" ||
          l.mask !== "none" ||
          l.borderRadius !== "0px",
        view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth,
      }
    );
  }
  function Qc(t) {
    var l = t.getBoundingClientRect(),
      e = getComputedStyle(t);
    return H9(l, e, t);
  }
  function Td(t) {
    var l = t.getBoundingClientRect();
    l = new DOMRect(l.x + 2e4, l.y + 2e4, l.width, l.height);
    var e = getComputedStyle(t);
    return H9(l, e, t);
  }
  function Ed(t) {
    return t.documentElement.clientHeight;
  }
  function Md(t) {
    (this.addEventListener("load", t), this.addEventListener("error", t));
  }
  function wd(t, l, e, a, n, u, i, c, f) {
    var o = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var m = o.startViewTransition({
        update: function () {
          var s = o.defaultView,
            r = s.navigation && s.navigation.transition,
            C = o.fonts.status;
          a();
          var x = [];
          if (
            (C === "loaded" && (Ed(o), o.fonts.status === "loading" && x.push(o.fonts.ready)),
            (C = x.length),
            t !== null)
          )
            for (var b = t.suspenseyImages, h = 0, d = 0; d < b.length; d++) {
              var v = b[d];
              if (!v.complete) {
                var L = v.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < s.innerHeight && L.left < s.innerWidth) {
                  if (((h += K9(v)), h > v2)) {
                    x.length = C;
                    break;
                  }
                  ((v = new Promise(Md.bind(v))), x.push(v));
                }
              }
            }
          if (0 < x.length)
            return (
              (s = Promise.race([
                Promise.all(x),
                new Promise(function (w) {
                  return setTimeout(w, 500);
                }),
              ]).then(n, n)),
              (r ? Promise.allSettled([r.finished, s]) : s).then(u, u)
            );
          if ((n(), r)) return r.finished.then(u, u);
          u();
        },
        types: e,
      });
      o.__reactViewTransition = m;
      var y = [];
      return (
        m.ready.then(
          function () {
            for (
              var s = o.documentElement.getAnimations({ subtree: !0 }), r = 0;
              r < s.length;
              r++
            ) {
              var C = s[r],
                x = C.effect,
                b = x.pseudoElement;
              if (b != null && b.startsWith("::view-transition")) {
                (y.push(C), (C = x.getKeyframes()));
                for (var h = (b = void 0), d = !0, v = 0; v < C.length; v++) {
                  var L = C[v],
                    w = L.width;
                  if (b === void 0) b = w;
                  else if (b !== w) {
                    d = !1;
                    break;
                  }
                  if (((w = L.height), h === void 0)) h = w;
                  else if (h !== w) {
                    d = !1;
                    break;
                  }
                  (delete L.width, delete L.height, L.transform === "none" && delete L.transform);
                }
                d &&
                  b !== void 0 &&
                  h !== void 0 &&
                  (x.setKeyframes(C),
                  (d = getComputedStyle(x.target, x.pseudoElement)),
                  d.width !== b || d.height !== h) &&
                  ((d = C[0]),
                  (d.width = b),
                  (d.height = h),
                  (d = C[C.length - 1]),
                  (d.width = b),
                  (d.height = h),
                  x.setKeyframes(C));
              }
            }
            i();
          },
          function (s) {
            o.__reactViewTransition === m && (o.__reactViewTransition = null);
            try {
              if (typeof s == "object" && s !== null)
                switch (s.name) {
                  case "InvalidStateError":
                    (s.message ===
                      "View transition was skipped because document visibility state is hidden." ||
                      s.message ===
                        "Skipping view transition because document visibility state has become hidden." ||
                      s.message === "Skipping view transition because viewport size changed." ||
                      s.message === "Transition was aborted because of invalid state") &&
                      (s = null);
                }
              s !== null && f(s);
            } finally {
              (a(), n(), i());
            }
          },
        ),
        m.finished.finally(function () {
          for (var s = 0; s < y.length; s++) y[s].cancel();
          (o.__reactViewTransition === m && (o.__reactViewTransition = null), c());
        }),
        m
      );
    } catch {
      return (a(), n(), i(), null);
    }
  }
  function pe(t, l) {
    ((this._scope = document.documentElement),
      (this._selector = "::view-transition-" + t + "(" + l + ")"));
  }
  pe.prototype.animate = function (t, l) {
    return (
      (l = typeof l == "number" ? { duration: l } : ot({}, l)),
      (l.pseudoElement = this._selector),
      this._scope.animate(t, l)
    );
  };
  pe.prototype.getAnimations = function () {
    for (
      var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), a = [], n = 0;
      n < e.length;
      n++
    ) {
      var u = e[n].effect;
      u !== null && u.target === t && u.pseudoElement === l && a.push(e[n]);
    }
    return a;
  };
  pe.prototype.getComputedStyle = function () {
    return getComputedStyle(this._scope, this._selector);
  };
  function U9(t) {
    return {
      name: t,
      group: new pe("group", t),
      imagePair: new pe("image-pair", t),
      old: new pe("old", t),
      new: new pe("new", t),
    };
  }
  function Tl(t) {
    ((this._fragmentFiber = t), (this._observers = this._eventListeners = null));
  }
  Tl.prototype.addEventListener = function (t, l, e) {
    var a = null,
      n = null;
    if (!(
      e != null &&
      typeof e != "boolean" &&
      ((a = e.signal || null), a !== null && a.aborted)
    )) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (R9(u, t, l, e) === -1) {
        var i = this,
          c = l;
        (e != null &&
          typeof e != "boolean" &&
          e.once === !0 &&
          (c = function (f) {
            (i.removeEventListener(t, l, e),
              typeof l == "function" ? l.call(this, f) : l.handleEvent(f));
          }),
          a !== null &&
            ((n = i.removeEventListener.bind(i, t, l, e)),
            a.addEventListener("abort", n, { once: !0 }),
            (n = a.removeEventListener.bind(a, "abort", n))),
          (a = Da(e)),
          u.push({ type: t, listener: l, optionsOrUseCapture: e, attachedListener: c, cleanup: n }),
          rl(this._fragmentFiber.child, !1, zd, t, c, a));
      }
      this._eventListeners = u;
    }
  };
  function zd(t, l, e, a) {
    return (Nt(t).addEventListener(l, e, a), !1);
  }
  Tl.prototype.removeEventListener = function (t, l, e) {
    var a = this._eventListeners;
    if (a !== null && ((l = R9(a, t, l, e)), l !== -1)) {
      var n = a[l];
      e = n.attachedListener;
      var u = n.cleanup;
      ((n = Da(n.optionsOrUseCapture)),
        rl(this._fragmentFiber.child, !1, xd, t, e, n),
        a.splice(l, 1),
        u !== null && u());
    }
  };
  function xd(t, l, e, a) {
    return (Nt(t).removeEventListener(l, e, a), !1);
  }
  function Da(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal)
      ? { capture: t.capture, passive: t.passive }
      : t;
  }
  function Z4(t) {
    return t == null
      ? "c=0"
      : typeof t == "boolean"
        ? "c=" + (t ? "1" : "0")
        : "c=" + (t.capture ? "1" : "0");
  }
  function R9(t, l, e, a) {
    if (t.length === 0) return -1;
    a = Z4(a);
    for (var n = 0; n < t.length; n++) {
      var u = t[n];
      if (u.type === l && u.listener === e && Z4(u.optionsOrUseCapture) === a) return n;
    }
    return -1;
  }
  Tl.prototype.dispatchEvent = function (t) {
    var l = He(this._fragmentFiber);
    if (l === null) return !0;
    l = Nt(l);
    var e = this._eventListeners;
    if ((e !== null && 0 < e.length) || !t.bubbles) {
      var a = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var n = 0; n < e.length; n++) {
          var u = e[n];
          a.addEventListener(u.type, u.attachedListener, Da(u.optionsOrUseCapture));
        }
      if ((l.appendChild(a), (t = a.dispatchEvent(t)), e))
        for (n = 0; n < e.length; n++)
          ((u = e[n]),
            a.removeEventListener(u.type, u.attachedListener, Da(u.optionsOrUseCapture)));
      return (l.removeChild(a), t);
    }
    return l.dispatchEvent(t);
  };
  Tl.prototype.focus = function (t) {
    rl(this._fragmentFiber.child, !0, B9, t, void 0, void 0);
  };
  function B9(t, l) {
    return t.tag === 6 ? !1 : ((t = Nt(t)), qd(t, l));
  }
  Tl.prototype.focusLast = function (t) {
    var l = [];
    rl(this._fragmentFiber.child, !0, Qf, l, void 0, void 0);
    for (var e = l.length - 1; 0 <= e && !B9(l[e], t); e--);
  };
  function Qf(t, l) {
    return (l.push(t), !1);
  }
  Tl.prototype.blur = function () {
    var t = He(this._fragmentFiber);
    t !== null &&
      ((t = Nt(t)),
      (t = Fn(t).activeElement),
      t !== null && rl(this._fragmentFiber.child, !1, Nd, t, void 0, void 0));
  };
  function Nd(t, l) {
    return t.tag === 6 ? !1 : ((t = Nt(t)), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  Tl.prototype.observeUsing = function (t) {
    (this._observers === null && (this._observers = new Set()),
      this._observers.add(t),
      rl(this._fragmentFiber.child, !1, Od, t, void 0, void 0));
  };
  function Od(t, l) {
    return (t.tag === 6 || ((t = Nt(t)), l.observe(t)), !1);
  }
  Tl.prototype.unobserveUsing = function (t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      (l.delete(t), rl(this._fragmentFiber.child, !1, Ad, t, void 0, void 0));
      for (var e = (l = 0); e < ql.length; e++) {
        var a = ql[e];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : (ql[l++] = a);
      }
      ql.length = l;
    }
  };
  function Ad(t, l) {
    return (t.tag === 6 || ((t = Nt(t)), l.unobserve(t)), !1);
  }
  var ql = [],
    Y0 = !1;
  function _d(t, l, e) {
    (ql.push({ fragmentInstance: t, observer: l, instance: e }),
      Y0 ||
        ((Y0 = !0),
        Gd(function () {
          Y0 = !1;
          var a = ql;
          ql = [];
          for (var n = 0; n < a.length; n++) {
            var u = a[n];
            u.observer.unobserve(u.instance);
          }
        })));
  }
  Tl.prototype.getClientRects = function () {
    var t = [];
    return (rl(this._fragmentFiber.child, !1, Dd, t, void 0, void 0), t);
  };
  function Dd(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      (e.selectNodeContents(t), l.push.apply(l, e.getClientRects()));
    } else ((t = Nt(t)), l.push.apply(l, t.getClientRects()));
    return !1;
  }
  Tl.prototype.getRootNode = function (t) {
    var l = He(this._fragmentFiber);
    return l === null ? this : Nt(l).getRootNode(t);
  };
  Tl.prototype.compareDocumentPosition = function (t) {
    var l = He(this._fragmentFiber);
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    rl(this._fragmentFiber.child, !1, Qf, e, void 0, void 0);
    var a = Nt(l);
    if (e.length === 0) {
      if (((e = a), g3(this._fragmentFiber))) {
        t: {
          for (l = this._fragmentFiber.return; l !== null;) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27) break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var n = (a = e.compareDocumentPosition(t));
      return (
        e === t
          ? (n = Node.DOCUMENT_POSITION_CONTAINS)
          : a & Node.DOCUMENT_POSITION_CONTAINED_BY &&
            ((e = u7(l)[1]),
            e === null
              ? (n = Node.DOCUMENT_POSITION_PRECEDING)
              : ((t = Nt(e).compareDocumentPosition(t)),
                (n =
                  t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING
                    ? Node.DOCUMENT_POSITION_FOLLOWING
                    : Node.DOCUMENT_POSITION_PRECEDING))),
        (n |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
      );
    }
    ((l = Nt(e[0])), (n = Nt(e[e.length - 1])));
    var u = g3(this._fragmentFiber) ? l.parentElement : a;
    if (u == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    ((a = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY),
      (u = u.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_CONTAINED_BY));
    var i = l.compareDocumentPosition(t),
      c = n.compareDocumentPosition(t),
      f = i & Node.DOCUMENT_POSITION_CONTAINED_BY || c & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return (
      (c = a && u && i & Node.DOCUMENT_POSITION_FOLLOWING && c & Node.DOCUMENT_POSITION_PRECEDING),
      (l =
        (a && l === t) || (u && n === t) || f || c
          ? Node.DOCUMENT_POSITION_CONTAINED_BY
          : (!a && l === t) || (!u && n === t)
            ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
            : i),
      l & Node.DOCUMENT_POSITION_DISCONNECTED ||
      l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
      Hd(l, this._fragmentFiber, e[0], e[e.length - 1], t)
        ? l
        : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
    );
  };
  function Hd(t, l, e, a, n) {
    var u = Ce(n);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if ((e = !!u))
        t: {
          for (; u !== null;) {
            if (u.tag === 7 && (u === l || u.alternate === l)) {
              e = !0;
              break t;
            }
            u = u.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return ((u = n.ownerDocument), n === u || n === u.documentElement || n === u.body);
      t: {
        for (u = l, l = He(l); u !== null;) {
          if (!((u.tag !== 5 && u.tag !== 3 && u.tag !== 27) || (u !== l && u.alternate !== l))) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING
      ? ((l = !!u) &&
          !(l = u === e) &&
          ((l = V0(e, u, L3)),
          l === null ? (l = !1) : (rl(l, !0, ss, u, e), (u = aa), (aa = null), (l = u !== null))),
        l)
      : t & Node.DOCUMENT_POSITION_FOLLOWING
        ? ((l = !!u) &&
            !(l = u === a) &&
            ((l = V0(a, u, L3)),
            l === null
              ? (l = !1)
              : (rl(l, !0, rs, u, a), (u = aa), (G0 = aa = null), (l = u !== null))),
          l)
        : !1;
  }
  function Y4(t, l) {
    var e = t.ownerDocument.createRange();
    (e.selectNodeContents(t),
      (t = e.getBoundingClientRect()),
      window.scrollTo(
        window.scrollX + t.left,
        l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight,
      ));
  }
  Tl.prototype.scrollIntoView = function (t) {
    if (typeof t == "object") throw Error(z(566));
    var l = [];
    rl(this._fragmentFiber.child, !1, Qf, l, void 0, void 0);
    var e = t !== !1;
    if (l.length === 0) {
      var a = u7(this._fragmentFiber);
      if (((a = e ? a[1] || a[0] || He(this._fragmentFiber) : a[0] || a[1]), a === null)) return;
      if (a.tag === 6) {
        ((t = Nt(a)), Y4(t, e));
        return;
      }
      if (((a = Nt(a)), a.nodeType !== 9)) {
        if (a.nodeType === 11) {
          ((e = "host" in a ? a.host : null), e !== null && e.scrollIntoView(t));
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = e ? l.length - 1 : 0; a !== (e ? -1 : l.length);) {
      var n = l[a];
      (n.tag === 6 ? ((n = Nt(n)), Y4(n, e)) : Nt(n).scrollIntoView(t), (a += e ? -1 : 1));
    }
  };
  function Ud(t, l) {
    return ((t = Nt(t)), Z9(t, l), !1);
  }
  function Z9(t, l) {
    (t.reactFragments == null && (t.reactFragments = new Set()), t.reactFragments.add(l));
  }
  function Y9(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        t.addEventListener(n.type, n.attachedListener, Da(n.optionsOrUseCapture));
      }
    t.nodeType !== 3 &&
      ((e = l._observers),
      e !== null &&
        e.forEach(function (u) {
          for (var i = 0, c = 0; c < ql.length; c++) {
            var f = ql[c];
            (f.fragmentInstance !== l || f.observer !== u || f.instance !== t) && (ql[i++] = f);
          }
          ((ql.length = i), u.observe(t));
        }),
      Z9(t, l));
  }
  function Rd(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var a = 0; a < e.length; a++) {
        var n = e[a];
        t.removeEventListener(n.type, n.attachedListener, Da(n.optionsOrUseCapture));
      }
    t.nodeType !== 3 &&
      ((e = l._observers),
      e !== null &&
        e.forEach(function (u) {
          typeof u.rootMargin == "string" ? _d(l, u, t) : u.unobserve(t);
        }),
      t.reactFragments != null && t.reactFragments.delete(l));
  }
  function Kc(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l;) {
      var e = l;
      switch (((l = l.nextSibling), e.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          (Kc(e), k2(e));
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function Bd(t, l, e, a) {
    for (; t.nodeType === 1;) {
      var n = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[uu])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((u = t.getAttribute("rel")),
                u === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                u !== n.rel ||
                t.getAttribute("href") !== (n.href == null || n.href === "" ? null : n.href) ||
                t.getAttribute("crossorigin") !== (n.crossOrigin == null ? null : n.crossOrigin) ||
                t.getAttribute("title") !== (n.title == null ? null : n.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((u = t.getAttribute("src")),
                (u !== (n.src == null ? null : n.src) ||
                  t.getAttribute("type") !== (n.type == null ? null : n.type) ||
                  t.getAttribute("crossorigin") !==
                    (n.crossOrigin == null ? null : n.crossOrigin)) &&
                  u &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var u = n.name == null ? null : "" + n.name;
        if (n.type === "hidden" && t.getAttribute("name") === u) return t;
      } else return t;
      if (((t = Ul(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function Zd(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e) ||
        ((t = Ul(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function q9(t, l) {
    for (; t.nodeType !== 8;)
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l) ||
        ((t = Ul(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Jc(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Kf(t) {
    return t.data === "$!" || (t.data === "$?" && t.ownerDocument.readyState !== "loading");
  }
  function Yd(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading") l();
    else {
      var a = function () {
        (l(), e.removeEventListener("DOMContentLoaded", a));
      };
      (e.addEventListener("DOMContentLoaded", a), (t._reactRetry = a));
    }
  }
  function Ul(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (
          ((l = t.data),
          l === "$" ||
            l === "$!" ||
            l === "$?" ||
            l === "$~" ||
            l === "&" ||
            l === "F!" ||
            l === "F")
        )
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var kc = null;
  function q4(t) {
    t = t.nextSibling;
    for (var l = 0; t;) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0) return Ul(t.nextSibling);
          l--;
        } else (e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&") || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function G4(t) {
    t = t.previousSibling;
    for (var l = 0; t;) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else (e !== "/$" && e !== "/&") || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function qd(t, l) {
    function e() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      (t.ownerDocument.addEventListener("focus", e, !0),
        (t.focus || HTMLElement.prototype.focus).call(t, l));
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return a;
  }
  function Gd(t) {
    U4(function () {
      U4(function (l) {
        return t(l);
      });
    });
  }
  function G9(t, l, e) {
    switch (((l = Fn(e)), t)) {
      case "html":
        if (((t = l.documentElement), !t)) throw Error(z(452));
        return t;
      case "head":
        if (((t = l.head), !t)) throw Error(z(453));
        return t;
      case "body":
        if (((t = l.body), !t)) throw Error(z(454));
        return t;
      default:
        throw Error(z(451));
    }
  }
  function V9(t, l, e) {
    for (var a in e) {
      var n = e[a];
      e.hasOwnProperty(a) && n != null && ut(t, l, a, null, yd, n);
    }
    (e.dangerouslySetInnerHTML != null && (t.textContent = ""),
      t.onclick === t1 && (t.onclick = null),
      k2(t));
  }
  function q0(t) {
    for (var l = t.attributes; l.length;) t.removeAttributeNode(l[0]);
    k2(t);
  }
  var Rl = new Map(),
    V4 = new Set();
  function Wn(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var N1 = et.d;
  et.d = { f: Vd, r: Xd, D: jd, C: Qd, L: Kd, m: Jd, X: $d, S: kd, M: Fd };
  function Vd() {
    var t = N1.f(),
      l = fi();
    return t || l;
  }
  function Xd(t) {
    var l = Ya(t);
    l !== null && l.tag === 5 && l.type === "form" ? w6(l) : N1.r(t);
  }
  var Xa = typeof document > "u" ? null : document;
  function X9(t, l, e) {
    var a = Xa;
    if (a && typeof l == "string" && l) {
      var n = _l(l);
      ((n = 'link[rel="' + t + '"][href="' + n + '"]'),
        typeof e == "string" && (n += '[crossorigin="' + e + '"]'),
        V4.has(n) ||
          (V4.add(n),
          (t = { rel: t, crossOrigin: e, href: l }),
          a.querySelector(n) === null &&
            ((l = a.createElement("link")), Qt(l, "link", t), Rt(l), a.head.appendChild(l))));
    }
  }
  function jd(t) {
    (N1.D(t), X9("dns-prefetch", t, null));
  }
  function Qd(t, l) {
    (N1.C(t, l), X9("preconnect", t, l));
  }
  function Kd(t, l, e) {
    N1.L(t, l, e);
    var a = Xa;
    if (a && t && l) {
      var n = 'link[rel="preload"][as="' + _l(l) + '"]';
      l === "image" && e && e.imageSrcSet
        ? ((n += '[imagesrcset="' + _l(e.imageSrcSet) + '"]'),
          typeof e.imageSizes == "string" && (n += '[imagesizes="' + _l(e.imageSizes) + '"]'))
        : (n += '[href="' + _l(t) + '"]');
      var u = n;
      switch (l) {
        case "style":
          u = Ha(t);
          break;
        case "script":
          u = ja(t);
      }
      if (!(
        Rl.has(u) ||
        ((t = ot(
          { rel: "preload", href: l === "image" && e && e.imageSrcSet ? void 0 : t, as: l },
          e,
        )),
        Rl.set(u, t),
        a.querySelector(n) !== null ||
          (l === "style" && a.querySelector(ru(u))) ||
          (l === "script" && a.querySelector(du(u))))
      )) {
        var i = a.createElement("link");
        (Qt(i, "link", t),
          l === "style" &&
            ((i[S2] = !0),
            (i.onload = i.onerror =
              function () {
                L7(i);
              })),
          Rt(i),
          a.head.appendChild(i));
      }
    }
  }
  function Jd(t, l) {
    N1.m(t, l);
    var e = Xa;
    if (e && t) {
      var a = l && typeof l.as == "string" ? l.as : "script",
        n = 'link[rel="modulepreload"][as="' + _l(a) + '"][href="' + _l(t) + '"]',
        u = n;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = ja(t);
      }
      if (
        !Rl.has(u) &&
        ((t = ot({ rel: "modulepreload", href: t }, l)), Rl.set(u, t), e.querySelector(n) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(du(u))) return;
        }
        ((a = e.createElement("link")), Qt(a, "link", t), Rt(a), e.head.appendChild(a));
      }
    }
  }
  function kd(t, l, e) {
    N1.S(t, l, e);
    var a = Xa;
    if (a && t) {
      var n = va(a).hoistableStyles,
        u = Ha(t);
      l = l || "default";
      var i = n.get(u);
      if (!i) {
        var c = { loading: 0, preload: null };
        if ((i = a.querySelector(ru(u)))) c.loading = 5;
        else {
          ((t = ot({ rel: "stylesheet", href: t, "data-precedence": l }, e)),
            (e = Rl.get(u)) && Jf(t, e));
          var f = (i = a.createElement("link"));
          (Rt(f),
            Qt(f, "link", t),
            (f._p = new Promise(function (o, m) {
              ((f.onload = o), (f.onerror = m));
            })),
            f.addEventListener("load", function () {
              c.loading |= 1;
            }),
            f.addEventListener("error", function () {
              c.loading |= 2;
            }),
            (c.loading |= 4),
            h2(i, l, a));
        }
        ((i = { type: "stylesheet", instance: i, count: 1, state: c }), n.set(u, i));
      }
    }
  }
  function $d(t, l) {
    N1.X(t, l);
    var e = Xa;
    if (e && t) {
      var a = va(e).hoistableScripts,
        n = ja(t),
        u = a.get(n);
      u ||
        ((u = e.querySelector(du(n))),
        u ||
          ((t = ot({ src: t, async: !0 }, l)),
          (l = Rl.get(n)) && kf(t, l),
          (u = e.createElement("script")),
          Rt(u),
          Qt(u, "link", t),
          e.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function Fd(t, l) {
    N1.M(t, l);
    var e = Xa;
    if (e && t) {
      var a = va(e).hoistableScripts,
        n = ja(t),
        u = a.get(n);
      u ||
        ((u = e.querySelector(du(n))),
        u ||
          ((t = ot({ src: t, async: !0, type: "module" }, l)),
          (l = Rl.get(n)) && kf(t, l),
          (u = e.createElement("script")),
          Rt(u),
          Qt(u, "link", t),
          e.head.appendChild(u)),
        (u = { type: "script", instance: u, count: 1, state: null }),
        a.set(n, u));
    }
  }
  function X4(t, l, e, a) {
    var n = (n = J1.current) ? Wn(n) : null;
    if (!n) throw Error(z(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string"
          ? ((e = Ha(e.href)),
            (l = va(n).hoistableStyles),
            (a = l.get(e)),
            a || ((a = { type: "style", instance: null, count: 0, state: null }), l.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          e.rel === "stylesheet" &&
          typeof e.href == "string" &&
          typeof e.precedence == "string"
        ) {
          t = Ha(e.href);
          var u = va(n).hoistableStyles,
            i = u.get(t);
          if (
            (i ||
              ((n = n.ownerDocument || n),
              (i = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              u.set(t, i),
              (u = n.querySelector(ru(t)))
                ? u._p || ((i.instance = u), (i.state.loading = 5))
                : ((u = Rl.get(t)),
                  u ||
                    ((u = {
                      rel: "preload",
                      as: "style",
                      href: e.href,
                      crossOrigin: e.crossOrigin,
                      integrity: e.integrity,
                      media: e.media,
                      hrefLang: e.hrefLang,
                      referrerPolicy: e.referrerPolicy,
                    }),
                    Rl.set(t, u)),
                  Wd(n, t, u, i.state))),
            l && a === null)
          )
            throw Error(z(528, ""));
          return i;
        }
        if (l && a !== null) throw Error(z(529, ""));
        return null;
      case "script":
        return (
          (l = e.async),
          (e = e.src),
          typeof e == "string" && l && typeof l != "function" && typeof l != "symbol"
            ? ((e = ja(e)),
              (l = va(n).hoistableScripts),
              (a = l.get(e)),
              a || ((a = { type: "script", instance: null, count: 0, state: null }), l.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(z(444, t));
    }
  }
  function Ha(t) {
    return 'href="' + _l(t) + '"';
  }
  function ru(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function j9(t) {
    return ot({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function Wd(t, l, e, a) {
    if ((l = t.querySelector('link[rel="preload"][as="style"][' + l + "]"))) {
      if (l[S2] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      ((l = t.createElement("link")),
        (l[S2] = !0),
        (l.onload = l.onerror = L7.bind(null, l)),
        Qt(l, "link", e),
        Rt(l),
        t.head.appendChild(l));
    ((a.preload = l),
      l.addEventListener("load", function () {
        return (a.loading |= 1);
      }),
      l.addEventListener("error", function () {
        return (a.loading |= 2);
      }));
  }
  function ja(t) {
    return '[src="' + _l(t) + '"]';
  }
  function du(t) {
    return "script[async]" + t;
  }
  function j4(t, l, e) {
    if ((l.count++, l.instance === null))
      switch (l.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + _l(e.href) + '"]');
          if (a) return ((l.instance = a), Rt(a), a);
          var n = ot({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            Rt(a),
            Qt(a, "style", n),
            h2(a, e.precedence, t),
            (l.instance = a)
          );
        case "stylesheet":
          n = Ha(e.href);
          var u = t.querySelector(ru(n));
          if (u) return ((l.state.loading |= 4), (l.instance = u), Rt(u), u);
          ((a = j9(e)),
            (n = Rl.get(n)) && Jf(a, n),
            (u = (t.ownerDocument || t).createElement("link")),
            Rt(u));
          var i = u;
          return (
            (i._p = new Promise(function (c, f) {
              ((i.onload = c), (i.onerror = f));
            })),
            Qt(u, "link", a),
            (l.state.loading |= 4),
            h2(u, e.precedence, t),
            (l.instance = u)
          );
        case "script":
          return (
            (u = ja(e.src)),
            (n = t.querySelector(du(u)))
              ? ((l.instance = n), Rt(n), n)
              : ((a = e),
                (n = Rl.get(u)) && ((a = ot({}, e)), kf(a, n)),
                (t = t.ownerDocument || t),
                (n = t.createElement("script")),
                Rt(n),
                Qt(n, "link", a),
                t.head.appendChild(n),
                (l.instance = n))
          );
        case "void":
          return null;
        default:
          throw Error(z(443, l.type));
      }
    else
      l.type === "stylesheet" &&
        (l.state.loading & 4) === 0 &&
        ((a = l.instance), (l.state.loading |= 4), h2(a, e.precedence, t));
    return l.instance;
  }
  function h2(t, l, e) {
    for (
      var a = e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),
        n = a.length ? a[a.length - 1] : null,
        u = n,
        i = 0;
      i < a.length;
      i++
    ) {
      var c = a[i];
      if (c.dataset.precedence === l) u = c;
      else if (u !== n) break;
    }
    u
      ? u.parentNode.insertBefore(t, u.nextSibling)
      : ((l = e.nodeType === 9 ? e.head : e), l.insertBefore(t, l.firstChild));
  }
  function Jf(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.title == null && (t.title = l.title));
  }
  function kf(t, l) {
    (t.crossOrigin == null && (t.crossOrigin = l.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy),
      t.integrity == null && (t.integrity = l.integrity));
  }
  var m2 = null;
  function Q4(t, l, e) {
    if (m2 === null) {
      var a = new Map(),
        n = (m2 = new Map());
      n.set(e, a);
    } else ((n = m2), (a = n.get(e)), a || ((a = new Map()), n.set(e, a)));
    if (a.has(t)) return a;
    for (a.set(t, null), e = e.getElementsByTagName(t), n = 0; n < e.length; n++) {
      var u = e[n];
      if (
        !(u[uu] || u[Gt] || (t === "link" && u.getAttribute("rel") === "stylesheet")) &&
        u.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var i = u.getAttribute(l) || "";
        i = t + i;
        var c = a.get(i);
        c ? c.push(u) : a.set(i, [u]);
      }
    }
    return a;
  }
  function $c(t, l, e) {
    ((t = t.ownerDocument || t),
      t.head.insertBefore(e, l === "title" ? t.querySelector("head > title") : null));
  }
  function Id(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "") break;
        return !0;
      case "link":
        if (
          typeof l.rel != "string" ||
          typeof l.href != "string" ||
          l.href === "" ||
          l.onLoad ||
          l.onError
        )
          break;
        switch (l.rel) {
          case "stylesheet":
            return ((t = l.disabled), typeof l.precedence == "string" && t == null);
          default:
            return !0;
        }
      case "script":
        if (
          l.async &&
          typeof l.async != "function" &&
          typeof l.async != "symbol" &&
          !l.onLoad &&
          !l.onError &&
          l.src &&
          typeof l.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function K4(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function Q9(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function K9(t) {
    return (
      (t.width || 100) *
      (t.height || 100) *
      (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
      0.25
    );
  }
  function J4(t, l) {
    typeof l.decode == "function" &&
      (t.imgCount++,
      l.complete || ((t.imgBytes += K9(l)), t.suspenseyImages.push(l)),
      (t = lh.bind(t)),
      l.decode().then(t, t));
  }
  function Pd(t, l, e, a) {
    if (
      e.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (e.state.loading & 4) === 0
    ) {
      if (e.instance === null) {
        var n = Ha(a.href),
          u = l.querySelector(ru(n));
        if (u) {
          ((l = u._p),
            l !== null &&
              typeof l == "object" &&
              typeof l.then == "function" &&
              (t.count++, (t = In.bind(t)), l.then(t, t)),
            (e.state.loading |= 4),
            (e.instance = u),
            Rt(u));
          return;
        }
        ((u = l.ownerDocument || l),
          (a = j9(a)),
          (n = Rl.get(n)) && Jf(a, n),
          (u = u.createElement("link")),
          Rt(u));
        var i = u;
        ((i._p = new Promise(function (c, f) {
          ((i.onload = c), (i.onerror = f));
        })),
          Qt(u, "link", a),
          (e.instance = u));
      }
      (t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(e, l),
        (l = e.state.preload) &&
          (e.state.loading & 3) === 0 &&
          (t.count++,
          (e = In.bind(t)),
          l.addEventListener("load", e),
          l.addEventListener("error", e)));
    }
  }
  var v2 = 0;
  function th(t, l) {
    return (
      t.stylesheets && t.count === 0 && y2(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (e) {
            var a = setTimeout(function () {
              if ((t.stylesheets && y2(t, t.stylesheets), t.unsuspend)) {
                var u = t.unsuspend;
                ((t.unsuspend = null), u());
              }
            }, 6e4 + l);
            0 < t.imgBytes && v2 === 0 && (v2 = 62500 * Ld());
            var n = setTimeout(
              function () {
                if (
                  ((t.waitingForImages = !1),
                  t.count === 0 && (t.stylesheets && y2(t, t.stylesheets), t.unsuspend))
                ) {
                  var u = t.unsuspend;
                  ((t.unsuspend = null), u());
                }
              },
              (t.imgBytes > v2 ? 50 : 800) + l,
            );
            return (
              (t.unsuspend = e),
              function () {
                ((t.unsuspend = null), clearTimeout(a), clearTimeout(n));
              }
            );
          }
        : null
    );
  }
  function J9(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) y2(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        ((t.unsuspend = null), l());
      }
    }
  }
  function In() {
    (this.count--, J9(this));
  }
  function lh() {
    (this.imgCount--, J9(this));
  }
  var Q2 = null;
  function y2(t, l) {
    ((t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++, (Q2 = new Map()), l.forEach(eh, t), (Q2 = null), In.call(t)));
  }
  function eh(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Q2.get(t);
      if (e) var a = e.get(null);
      else {
        ((e = new Map()), Q2.set(t, e));
        for (
          var n = t.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0;
          u < n.length;
          u++
        ) {
          var i = n[u];
          (i.nodeName === "LINK" || i.getAttribute("media") !== "not all") &&
            (e.set(i.dataset.precedence, i), (a = i));
        }
        a && e.set(null, a);
      }
      ((n = l.instance),
        (i = n.getAttribute("data-precedence")),
        (u = e.get(i) || a),
        u === a && e.set(null, n),
        e.set(i, n),
        this.count++,
        (a = In.bind(this)),
        n.addEventListener("load", a),
        n.addEventListener("error", a),
        u
          ? u.parentNode.insertBefore(n, u.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t), t.insertBefore(n, t.firstChild)),
        (l.state.loading |= 4));
    }
  }
  var Ua = {
    $$typeof: Pl,
    Provider: null,
    Consumer: null,
    _currentValue: be,
    _currentValue2: be,
    _threadCount: 0,
  };
  function ah(t, l, e, a, n, u, i, c, f) {
    ((this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = m0(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = m0(0)),
      (this.hiddenUpdates = m0(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = n),
      (this.onCaughtError = u),
      (this.onRecoverableError = i),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = f),
      (this.transitionTypes = null),
      (this.incompleteTransitions = new Map()));
  }
  function k9(t, l, e, a, n, u, i, c, f, o, m, y) {
    return (
      (t = new ah(t, l, e, i, f, o, m, y, c)),
      (l = 1),
      u === !0 && (l |= 24),
      (u = ol(3, null, null, l)),
      (t.current = u),
      (u.stateNode = t),
      (l = mf()),
      l.refCount++,
      (t.pooledCache = l),
      l.refCount++,
      (u.memoizedState = { element: a, isDehydrated: e, cache: l }),
      gf(u),
      t
    );
  }
  function $9(t) {
    return t ? ((t = ra), t) : ra;
  }
  function F9(t, l, e, a, n, u) {
    ((n = $9(n)),
      a.context === null ? (a.context = n) : (a.pendingContext = n),
      (a = $1(l)),
      (a.payload = { element: e }),
      (u = u === void 0 ? null : u),
      u !== null && (a.callback = u),
      (e = F1(t, a, l)),
      e !== null && (sl(e, t, l), On(e, t, l)));
  }
  function k4(t, l) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function $f(t, l) {
    (k4(t, l), (t = t.alternate) && k4(t, l));
  }
  function W9(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = Be(t, 67108864);
      (l !== null && sl(l, t, 67108864), $f(t, 67108864));
    }
  }
  function $4(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = bl();
      l = lf(l);
      var e = Be(t, l);
      (e !== null && sl(e, t, l), $f(t, l));
    }
  }
  var Ra = !0;
  function nh(t, l, e, a) {
    var n = Y.T;
    Y.T = null;
    var u = et.p;
    try {
      ((et.p = 2), Ff(t, l, e, a));
    } finally {
      ((et.p = u), (Y.T = n));
    }
  }
  function uh(t, l, e, a) {
    var n = Y.T;
    Y.T = null;
    var u = et.p;
    try {
      ((et.p = 8), Ff(t, l, e, a));
    } finally {
      ((et.p = u), (Y.T = n));
    }
  }
  function Ff(t, l, e, a) {
    if (Ra) {
      var n = Fc(a);
      if (n === null) (B0(t, l, a, K2, e), F4(t, a));
      else if (ch(n, t, l, e, a)) a.stopPropagation();
      else if ((F4(t, a), l & 4 && -1 < ih.indexOf(t))) {
        for (; n !== null;) {
          var u = Ya(n);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (((u = u.stateNode), u.current.memoizedState.isDehydrated)) {
                  var i = ye(u.pendingLanes);
                  if (i !== 0) {
                    var c = u;
                    for (c.pendingLanes |= 2, c.entangledLanes |= 2; i;) {
                      var f = 1 << (31 - pl(i));
                      ((c.entanglements[1] |= f), (i &= ~f));
                    }
                    (c1(u), (lt & 6) === 0 && ((q2 = Ll() + 500), su(0, !1)));
                  }
                }
                break;
              case 31:
              case 13:
                ((c = Be(u, 2)), c !== null && sl(c, u, 2), fi(), $f(u, 2));
            }
          if (((u = Fc(a)), u === null && B0(t, l, a, K2, e), u === n)) break;
          n = u;
        }
        n !== null && a.stopPropagation();
      } else B0(t, l, a, null, e);
    }
  }
  function Fc(t) {
    return ((t = nf(t)), Wf(t));
  }
  var K2 = null;
  function Wf(t) {
    if (((K2 = null), (t = Ce(t)), t !== null)) {
      var l = lu(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (((t = e7(l)), t !== null)) return t;
          t = null;
        } else if (e === 31) {
          if (((t = a7(l)), t !== null)) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return ((K2 = t), null);
  }
  function I9(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (ps()) {
          case o7:
            return 2;
          case s7:
            return 8;
          case b2:
          case bs:
            return 32;
          case r7:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Wc = !1,
    te = null,
    le = null,
    ee = null,
    Pn = new Map(),
    tu = new Map(),
    q1 = [],
    ih =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " ",
      );
  function F4(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        te = null;
        break;
      case "dragenter":
      case "dragleave":
        le = null;
        break;
      case "mouseover":
      case "mouseout":
        ee = null;
        break;
      case "pointerover":
      case "pointerout":
        Pn.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tu.delete(l.pointerId);
    }
  }
  function Cn(t, l, e, a, n, u) {
    return t === null || t.nativeEvent !== u
      ? ((t = {
          blockedOn: l,
          domEventName: e,
          eventSystemFlags: a,
          nativeEvent: u,
          targetContainers: [n],
        }),
        l !== null && ((l = Ya(l)), l !== null && W9(l)),
        t)
      : ((t.eventSystemFlags |= a),
        (l = t.targetContainers),
        n !== null && l.indexOf(n) === -1 && l.push(n),
        t);
  }
  function ch(t, l, e, a, n) {
    switch (l) {
      case "focusin":
        return ((te = Cn(te, t, l, e, a, n)), !0);
      case "dragenter":
        return ((le = Cn(le, t, l, e, a, n)), !0);
      case "mouseover":
        return ((ee = Cn(ee, t, l, e, a, n)), !0);
      case "pointerover":
        var u = n.pointerId;
        return (Pn.set(u, Cn(Pn.get(u) || null, t, l, e, a, n)), !0);
      case "gotpointercapture":
        return ((u = n.pointerId), tu.set(u, Cn(tu.get(u) || null, t, l, e, a, n)), !0);
    }
    return !1;
  }
  function P9(t) {
    var l = Ce(t.target);
    if (l !== null) {
      var e = lu(l);
      if (e !== null) {
        if (((l = e.tag), l === 13)) {
          if (((l = e7(e)), l !== null)) {
            ((t.blockedOn = l),
              S3(t.priority, function () {
                $4(e);
              }));
            return;
          }
        } else if (l === 31) {
          if (((l = a7(e)), l !== null)) {
            ((t.blockedOn = l),
              S3(t.priority, function () {
                $4(e);
              }));
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function g2(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length;) {
      var e = Fc(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var a = new e.constructor(e.type, e);
        ((tc = a), e.target.dispatchEvent(a), (tc = null));
      } else return ((l = Ya(e)), l !== null && W9(l), (t.blockedOn = e), !1);
      l.shift();
    }
    return !0;
  }
  function W4(t, l, e) {
    g2(t) && e.delete(l);
  }
  function fh() {
    ((Wc = !1),
      te !== null && g2(te) && (te = null),
      le !== null && g2(le) && (le = null),
      ee !== null && g2(ee) && (ee = null),
      Pn.forEach(W4),
      tu.forEach(W4));
  }
  function Wu(t, l) {
    t.blockedOn === l &&
      ((t.blockedOn = null),
      Wc || ((Wc = !0), Ot.unstable_scheduleCallback(Ot.unstable_NormalPriority, fh)));
  }
  var Iu = null;
  function I4(t) {
    Iu !== t &&
      ((Iu = t),
      Ot.unstable_scheduleCallback(Ot.unstable_NormalPriority, function () {
        Iu === t && (Iu = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l],
            a = t[l + 1],
            n = t[l + 2];
          if (typeof a != "function") {
            if (Wf(a || e) === null) continue;
            break;
          }
          var u = Ya(e);
          u !== null &&
            (t.splice(l, 3),
            (l -= 3),
            yc(u, { pending: !0, data: n, method: e.method, action: a }, a, n));
        }
      }));
  }
  function Ba(t) {
    function l(f) {
      return Wu(f, t);
    }
    (te !== null && Wu(te, t),
      le !== null && Wu(le, t),
      ee !== null && Wu(ee, t),
      Pn.forEach(l),
      tu.forEach(l));
    for (var e = 0; e < q1.length; e++) {
      var a = q1[e];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < q1.length && ((e = q1[0]), e.blockedOn === null);)
      (P9(e), e.blockedOn === null && q1.shift());
    if (((e = (t.ownerDocument || t).$$reactFormReplay), e != null))
      for (a = 0; a < e.length; a += 3) {
        var n = e[a],
          u = e[a + 1],
          i = n[dl] || null;
        if (typeof u == "function") i || I4(e);
        else if (i) {
          var c = null;
          if (u && u.hasAttribute("formAction")) {
            if (((n = u), (i = u[dl] || null))) c = i.formAction;
            else if (Wf(n) !== null) continue;
          } else c = i.action;
          (typeof c == "function" ? (e[a + 1] = c) : (e.splice(a, 3), (a -= 3)), I4(e));
        }
      }
  }
  function t8() {
    function t(u) {
      u.canIntercept &&
        u.info === "react-transition" &&
        u.intercept({
          handler: function () {
            return new Promise(function (i) {
              return (n = i);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function l() {
      (n !== null && (n(), (n = null)), a || setTimeout(e, 20));
    }
    function e() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u &&
          u.url != null &&
          navigation.navigate(u.url, {
            state: u.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        n = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", l),
        navigation.addEventListener("navigateerror", l),
        setTimeout(e, 100),
        function () {
          ((a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", l),
            navigation.removeEventListener("navigateerror", l),
            n !== null && (n(), (n = null)));
        }
      );
    }
  }
  function If(t) {
    this._internalRoot = t;
  }
  ri.prototype.render = If.prototype.render = function (t) {
    var l = this._internalRoot;
    if (l === null) throw Error(z(409));
    var e = l.current,
      a = bl();
    F9(e, a, t, l, null, null);
  };
  ri.prototype.unmount = If.prototype.unmount = function () {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      (F9(t.current, 2, null, t, null, null), fi(), (l[Za] = null));
    }
  };
  function ri(t) {
    this._internalRoot = t;
  }
  ri.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var l = g7();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < q1.length && l !== 0 && l < q1[e].priority; e++);
      (q1.splice(e, 0, t), e === 0 && P9(t));
    }
  };
  var P4 = t7.version;
  if (P4 !== "19.3.1") throw Error(z(527, P4, "19.3.1"));
  et.findDOMNode = function (t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function"
        ? Error(z(188))
        : ((t = Object.keys(t).join(",")), Error(z(268, t)));
    return ((t = os(l)), (t = t !== null ? n7(t) : null), (t = t === null ? null : t.stateNode), t);
  };
  var oh = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Y,
    reconcilerVersion: "19.3.1",
  };
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
    ((pn = __REACT_DEVTOOLS_GLOBAL_HOOK__), !pn.isDisabled && pn.supportsFiber)
  )
    try {
      ((eu = pn.inject(oh)), (Cl = pn));
    } catch {}
  var pn;
  di.createRoot = function (t, l) {
    if (!l7(t)) throw Error(z(299));
    var e = !1,
      a = "",
      n = H6,
      u = U6,
      i = R6;
    return (
      l != null &&
        (l.unstable_strictMode === !0 && (e = !0),
        l.identifierPrefix !== void 0 && (a = l.identifierPrefix),
        l.onUncaughtError !== void 0 && (n = l.onUncaughtError),
        l.onCaughtError !== void 0 && (u = l.onCaughtError),
        l.onRecoverableError !== void 0 && (i = l.onRecoverableError)),
      (l = k9(t, 1, !1, null, null, e, a, null, n, u, i, t8)),
      (t[Za] = l.current),
      Xf(t),
      new If(l)
    );
  };
  di.hydrateRoot = function (t, l, e) {
    if (!l7(t)) throw Error(z(299));
    var a = !1,
      n = "",
      u = H6,
      i = U6,
      c = R6,
      f = null;
    return (
      e != null &&
        (e.unstable_strictMode === !0 && (a = !0),
        e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (u = e.onUncaughtError),
        e.onCaughtError !== void 0 && (i = e.onCaughtError),
        e.onRecoverableError !== void 0 && (c = e.onRecoverableError),
        e.formState !== void 0 && (f = e.formState)),
      (l = k9(t, 1, !0, l, e ?? null, a, n, f, u, i, c, t8)),
      (l.context = $9(null)),
      (e = l.current),
      (a = bl()),
      (a = lf(a)),
      (n = $1(a)),
      (n.callback = null),
      F1(e, n, a),
      (e = a),
      (l.current.lanes = e),
      nu(l, e),
      c1(l),
      (t[Za] = l.current),
      Xf(t),
      new ri(l)
    );
  };
  di.version = "19.3.1";
});
var n8 = Kl((pm, a8) => {
  "use strict";
  function e8() {
    if (!(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    ))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e8);
      } catch (t) {
        console.error(t);
      }
  }
  (e8(), (a8.exports = l8()));
});
var f8 = Kl((yi) => {
  "use strict";
  var dh = Symbol.for("react.transitional.element"),
    hh = Symbol.for("react.fragment");
  function c8(t, l, e) {
    var a = null;
    if ((e !== void 0 && (a = "" + e), l.key !== void 0 && (a = "" + l.key), "key" in l)) {
      e = {};
      for (var n in l) n !== "key" && (e[n] = l[n]);
    } else e = l;
    return ((l = e.ref), { $$typeof: dh, type: t, key: a, ref: l !== void 0 ? l : null, props: e });
  }
  yi.Fragment = hh;
  yi.jsx = c8;
  yi.jsxs = c8;
});
var El = Kl((Tm, o8) => {
  "use strict";
  o8.exports = f8();
});
var ro = kt(n8(), 1);
function hi(t = 0.42, l = 0.86) {
  let e = (Math.PI * 2) / t,
    a = l,
    n = e * Math.sqrt(Math.max(1e-6, 1 - a * a)),
    u = (o) => 1 - Math.exp(-a * e * o) * (Math.cos(n * o) + ((a * e) / n) * Math.sin(n * o)),
    i = t;
  for (; Math.exp(-a * e * i) > 0.0015 && i < 3;) i += 0.01;
  let c = 40,
    f = [];
  for (let o = 0; o <= c; o++) f.push(+u((i * o) / c).toFixed(4));
  return ((f[c] = 1), { ease: `linear(${f.join(",")})`, ms: Math.round(i * 1e3) });
}
var sh = hi(0.46, 0.92),
  rh = hi(0.34, 0.8),
  mi = hi(0.4, 0.66),
  vi = hi(0.52, 0.88),
  u8 = document.documentElement.style;
for (let [t, l] of [
  ["soft", sh],
  ["snap", rh],
  ["pop", mi],
  ["sheet", vi],
])
  (u8.setProperty("--" + t, l.ease), u8.setProperty("--" + t + "-t", l.ms + "ms"));
function i8(t, l, e, a = 0.6) {
  e = Math.min(e, t / 2, l / 2);
  let n = Math.min((1 + a) * e, t / 2, l / 2),
    u = Math.PI / 180,
    i = 90 * (1 - a),
    c = Math.sin((i / 2) * u) * e * Math.SQRT2,
    f = (90 - i) / 2,
    o = e * Math.tan((f / 2) * u) * Math.cos(45 * a * u),
    m = e * Math.tan((f / 2) * u) * Math.sin(45 * a * u),
    y = (n - c - o - m) / 3,
    s = 2 * y,
    r = (C) => C.toFixed(3);
  return `M${r(t - n)} 0c${r(s)} 0 ${r(s + y)} 0 ${r(s + y + o)} ${r(m)}a${r(e)} ${r(e)} 0 0 1 ${r(c)} ${r(c)}c${r(m)} ${r(o)} ${r(m)} ${r(y + o)} ${r(m)} ${r(s + y + o)}V${r(l - n)}c0 ${r(s)} 0 ${r(s + y)} ${r(-m)} ${r(s + y + o)}a${r(e)} ${r(e)} 0 0 1 ${r(-c)} ${r(c)}c${r(-o)} ${r(m)} ${r(-(y + o))} ${r(m)} ${r(-(s + y + o))} ${r(m)}H${r(n)}c${r(-s)} 0 ${r(-(s + y))} 0 ${r(-(s + y + o))} ${r(-m)}a${r(e)} ${r(e)} 0 0 1 ${r(-c)} ${r(-c)}c${r(-m)} ${r(-o)} ${r(-m)} ${r(-(y + o))} ${r(-m)} ${r(-(s + y + o))}V${r(n)}c0 ${r(-s)} 0 ${r(-(s + y))} ${r(m)} ${r(-(s + y + o))}a${r(e)} ${r(e)} 0 0 1 ${r(c)} ${r(-c)}c${r(o)} ${r(-m)} ${r(y + o)} ${r(-m)} ${r(s + y + o)} ${r(-m)}Z`;
}
var A = kt(Fe(), 1);
var P = kt(Fe(), 1),
  nl = kt(El(), 1),
  At = (t = 8) => navigator.vibrate?.(t),
  f1 = (t, l, e) => Math.max(l, Math.min(e, t)),
  Ci = (t, l) => l * (1 - Math.exp(-Math.abs(t) / l)) * Math.sign(t),
  hu = new Set(),
  r8 = 0,
  gi = 0,
  d8 = (t) => {
    let l = gi ? Math.min(0.034, (t - gi) / 1e3) : 0.011111111111111112;
    gi = t;
    for (let e of hu) e(l) || hu.delete(e);
    r8 = hu.size ? requestAnimationFrame(d8) : (gi = 0);
  },
  Jt = (t) => {
    (hu.add(t), (r8 ||= requestAnimationFrame(d8)));
  },
  bi = (t) => hu.delete(t),
  Zt = class {
    constructor(l, e = 0.34, a = 0.62) {
      ((this.x = this.to = l), (this.v = 0), this.set(e, a));
    }
    set(l, e) {
      let a = (Math.PI * 2) / l;
      return ((this.k = a * a), (this.c = 2 * e * a), this);
    }
    jump(l) {
      ((this.x = this.to = l), (this.v = 0));
    }
    step(l, e = 0.001) {
      for (let a = 0; a < 4; a++)
        ((this.v += ((-this.k * (this.x - this.to) - this.c * this.v) * l) / 4),
          (this.x += (this.v * l) / 4));
      return Math.abs(this.v) < e * 20 && Math.abs(this.x - this.to) < e
        ? ((this.x = this.to), (this.v = 0), !1)
        : !0;
    }
  },
  Tt = ({
    as: t = "button",
    dark: l,
    still: e,
    wrap: a = "",
    className: n = "",
    children: u,
    ...i
  }) => {
    let c = (0, P.useRef)();
    return (
      (0, P.useEffect)(() => {
        if (e) return;
        let f = c.current,
          o = { x: new Zt(0), y: new Zt(0), k: new Zt(0, 0.3, 0.55) },
          m = null,
          y = 1,
          s = (b) => {
            let h = [o.x.step(b, 0.05), o.y.step(b, 0.05), o.k.step(b)].some(Boolean),
              { x: d, y: v, k: L } = o,
              w = Math.hypot(d.x, v.x),
              _ = Math.min(0.16, w / y),
              N = Math.atan2(v.x, d.x);
            return (
              (f.style.transform =
                h || m
                  ? `translate(${d.x.toFixed(2)}px,${v.x.toFixed(2)}px) scale(${(1 + L.x).toFixed(4)}) rotate(${N.toFixed(3)}rad) scale(${(1 + _).toFixed(4)},${(1 - _ * 0.7).toFixed(4)}) rotate(${(-N).toFixed(3)}rad)`
                  : ""),
              h
            );
          },
          r = (b) => {
            if (b.button || f.disabled) return;
            let h = f.getBoundingClientRect();
            ((m = [b.clientX, b.clientY]),
              (y = Math.max(150, h.width * 1.1)),
              f.style.setProperty("--gx", b.clientX - h.left + "px"),
              f.style.setProperty("--gy", b.clientY - h.top + "px"),
              (f.dataset.on = ""),
              (o.k.to = Math.min(0.12, (7 / h.height) * 0.62, 14 / h.width)),
              Jt(s),
              addEventListener("pointermove", C, { passive: !0 }),
              addEventListener("pointerup", x),
              addEventListener("pointercancel", x));
          },
          C = (b) => {
            ((o.x.to = Ci(b.clientX - m[0], 16)), (o.y.to = Ci(b.clientY - m[1], 16)), Jt(s));
          },
          x = () => {
            ((m = null),
              delete f.dataset.on,
              (o.x.to = o.y.to = o.k.to = 0),
              (o.k.v -= 0.5),
              Jt(s),
              removeEventListener("pointermove", C),
              removeEventListener("pointerup", x),
              removeEventListener("pointercancel", x));
          };
        return (
          f.addEventListener("pointerdown", r),
          () => {
            (bi(s),
              f.removeEventListener("pointerdown", r),
              removeEventListener("pointermove", C),
              removeEventListener("pointerup", x),
              removeEventListener("pointercancel", x));
          }
        );
      }, [e]),
      (0, nl.jsx)("div", {
        className: "gw " + a,
        children: (0, nl.jsx)(t, {
          ref: c,
          className: "g " + (l ? "dark " : "") + n,
          ...i,
          children: u,
        }),
      })
    );
  };
function Qa({ items: t, value: l, onChange: e, label: a, className: n = "" }) {
  let u = (0, P.useRef)(),
    i = (0, P.useRef)(),
    c = (0, P.useRef)(),
    f = (0, P.useRef)(null),
    o = (0, P.useRef)();
  ((o.current = { items: t, value: l, onChange: e }),
    (f.current ||= {
      x: new Zt(0, 0.4, 0.74),
      w: new Zt(0, 0.36, 0.8),
      k: new Zt(0, 0.32, 0.58),
      q: 0,
      hold: !1,
      last: 0,
    }));
  let m = (b) => {
      let h = u.current.children[b + 1];
      return h ? [h.offsetLeft, h.offsetWidth] : [0, 0];
    },
    y = () => {
      let b = f.current,
        h = f1(b.q, -0.34, 0.34),
        d = (1 + b.k.x * 0.16) * (1 + Math.abs(h)),
        v = (1 + b.k.x * 0.2) * (1 - Math.abs(h) * 0.62),
        L = i.current;
      if (!L) return;
      ((L.style.width = b.w.x.toFixed(2) + "px"),
        (L.style.transform = `translateX(${b.x.x.toFixed(2)}px) scale(${d.toFixed(4)},${v.toFixed(4)})`));
      let w = 1.12 + b.k.x * 0.1;
      ((c.current.style.transform = `scale(${(w / d).toFixed(4)},${(w / v).toFixed(4)}) translateX(${(-b.x.x).toFixed(2)}px)`),
        (c.current.style.transformOrigin = `${(b.w.x / 2).toFixed(2)}px 50%`),
        L.style.setProperty("--k", f1(b.k.x, 0, 1).toFixed(3)));
    },
    s = (0, P.useRef)((b) => {
      let h = f.current,
        d = h.x.step(b, 0.04),
        v = h.w.step(b, 0.04);
      h.hold || (h.k.to = Math.abs(h.x.x - h.x.to) > 7 ? 0.8 : 0);
      let L = h.k.step(b),
        w = h.x.v / 2600;
      h.q += (w - h.q) * Math.min(1, b * 16);
      let _ = d || v || L || Math.abs(h.q) > 0.002;
      return (_ || (h.q = 0), y(), _ || h.hold);
    }),
    r = () =>
      Math.max(
        0,
        t.findIndex((b) => b[0] === l),
      ),
    C = t.map((b) => b[0]).join();
  ((0, P.useLayoutEffect)(() => {
    let b = f.current,
      h = () => {
        if (b.hold) return;
        let [v, L] = m(
          Math.max(
            0,
            o.current.items.findIndex((w) => w[0] === o.current.value),
          ),
        );
        ((c.current.style.width = u.current.clientWidth + "px"), b.x.jump(v), b.w.jump(L), y());
      };
    h();
    let d = new ResizeObserver(h);
    return (
      d.observe(u.current),
      () => {
        (d.disconnect(), bi(s.current));
      }
    );
  }, [C]),
    (0, P.useLayoutEffect)(() => {
      let b = f.current;
      if (b.hold) return;
      let [h, d] = m(r());
      Math.abs(h - b.x.to) < 0.5 || (b.x.set(0.4, 0.74), (b.x.to = h), (b.w.to = d), Jt(s.current));
    }, [l]),
    (0, P.useEffect)(() => {
      let b = u.current,
        h = f.current,
        d = null,
        v = (E) => {
          let S = 0,
            D = 1e9;
          return (
            o.current.items.forEach((j, G) => {
              let [H, U] = m(G),
                B = Math.abs(H + U / 2 - E);
              B < D && ((D = B), (S = G));
            }),
            S
          );
        },
        L = (E) => {
          if (E.button) return;
          let S = b.getBoundingClientRect(),
            D = E.clientX - S.left,
            j = v(D),
            G = o.current.items[j][0] === o.current.value;
          ((d = {
            x0: E.clientX,
            l: S.left,
            i: j,
            on: G,
            dx: G ? D - h.x.x - h.w.x / 2 : 0,
            y0: E.clientY,
            id: E.pointerId,
          }),
            G && ((h.hold = !0), (h.k.to = 1), Jt(s.current)),
            addEventListener("pointermove", w, { passive: !0 }),
            addEventListener("pointerup", N),
            addEventListener("pointercancel", p));
        },
        w = (E) => {
          if (!d) return;
          let S = E.clientX - d.l;
          if (!d.go) {
            if (Math.abs(E.clientX - d.x0) < 5) return;
            ((d.go = !0), (h.hold = !0), (h.k.to = 1));
          }
          h.x.set(0.17, 0.82);
          let D = h.w.x,
            j = b.clientWidth,
            G = S - d.dx - D / 2,
            H = Math.max(0, j - D);
          h.x.to = G < 0 ? Ci(G, 14) : G > H ? H + Ci(G - H, 14) : G;
          let U = v(S - d.dx);
          (U !== d.i && ((d.i = U), (h.w.to = m(U)[1]), At(5)), Jt(s.current));
        },
        _ = (E) => {
          if (!d) return;
          let { i: S } = d;
          ((d = null),
            (h.hold = !1),
            (h.k.to = 0),
            removeEventListener("pointermove", w),
            removeEventListener("pointerup", N),
            removeEventListener("pointercancel", p));
          let D =
              o.current.items[
                E
                  ? S
                  : Math.max(
                      0,
                      o.current.items.findIndex((U) => U[0] === o.current.value),
                    )
              ]?.[0],
            j = o.current.items.findIndex((U) => U[0] === D),
            [G, H] = m(j);
          (h.x.set(0.4, 0.7),
            (h.x.to = G),
            (h.w.to = H),
            Jt(s.current),
            D !== o.current.value && (At(), o.current.onChange(D)));
        },
        N = () => _(!0),
        p = () => _(!1);
      return (
        b.addEventListener("pointerdown", L),
        () => {
          (b.removeEventListener("pointerdown", L),
            removeEventListener("pointermove", w),
            removeEventListener("pointerup", N),
            removeEventListener("pointercancel", p));
        }
      );
    }, []));
  let x = (b) => {
    let h = { ArrowLeft: 1, ArrowRight: -1 }[b.key];
    if (!h) return;
    b.preventDefault();
    let d = (r() + h + t.length) % t.length;
    (e(t[d][0]), u.current.children[d + 1].focus());
  };
  return (0, nl.jsxs)("div", {
    ref: u,
    className: "tabs " + n,
    role: "tablist",
    "aria-label": a,
    onKeyDown: x,
    children: [
      (0, nl.jsx)("div", {
        ref: i,
        className: "drip",
        "aria-hidden": "true",
        children: (0, nl.jsx)("div", {
          ref: c,
          className: "under",
          children: t.map(([b, , h]) => (0, nl.jsx)("span", { className: "tb", children: h }, b)),
        }),
      }),
      t.map(([b, h, d]) =>
        (0, nl.jsx)(
          "button",
          {
            role: "tab",
            className: "tb",
            "aria-selected": b === l,
            tabIndex: b === l ? 0 : -1,
            "aria-label": h,
            title: h,
            onClick: (v) => {
              !v.detail && b !== l && e(b);
            },
            children: d,
          },
          b,
        ),
      ),
    ],
  });
}
var s8 = 5,
  Si = (0, P.memo)(function ({
    items: l,
    value: e,
    onLive: a,
    onPick: n,
    label: u,
    pitch: i = 68,
    name: c,
    size: f = 58,
  }) {
    let o = (0, P.useRef)(),
      m = (0, P.useRef)(),
      y = (0, P.useRef)({
        i: -1,
        raf: 0,
        t: 0,
        mute: !1,
        v: 0,
        q: 0,
        k: new Zt(0, 0.34, 0.56),
        w: new Zt(0, 0.3, 0.42),
      }),
      s = (0, P.useRef)({});
    s.current = { items: l, onLive: a, onPick: n, value: e };
    let r = () => {
        let p = l.findIndex((E) => E.id === e);
        return p < 0 ? 0 : p;
      },
      C = () => -o.current.scrollLeft / i,
      [x, b] = (0, P.useState)(l.length < 12),
      h = (0, P.useRef)(r());
    (0, P.useEffect)(() => {
      if (x) return;
      let p = setTimeout(() => (0, P.startTransition)(() => b(!0)), 420);
      return () => clearTimeout(p);
    }, []);
    let d = (p) => {
        let E = y.current,
          S = o.current.children,
          D = s.current.items.length,
          j = Math.max(0, Math.floor(p) - s8),
          G = Math.min(D - 1, Math.ceil(p) + s8),
          H = f1(E.q, -0.3, 0.3),
          U = Math.abs(H);
        for (let R = E.a ?? j; R <= (E.b ?? G); R++)
          if (R < j || R > G) {
            let Dt = S[R]?.firstChild;
            Dt && (Dt.style.willChange = "");
          }
        ((E.a = j), (E.b = G));
        for (let R = j; R <= G; R++) {
          let Dt = R - p,
            Et = Math.min(1, Math.abs(Dt)),
            st = Et * Et * (3 - 2 * Et),
            Xl = 0.98 - 0.2 * st + E.w.x * (1 - st),
            It = -Math.sign(Dt) * Et * 15 - Dt * U * 10,
            r1 = S[R].firstChild;
          ((r1.style.willChange ||= "transform"),
            (r1.style.transform = `translate(${It.toFixed(2)}px,${(-3 * (1 - st)).toFixed(2)}px) scale(${(Xl * (1 + U * 0.5)).toFixed(3)},${(Xl * (1 - U * 0.45)).toFixed(3)})`));
        }
        let B = E.w.x,
          Z = E.k.x;
        m.current.style.transform = `translateX(${(-H * 34).toFixed(2)}px) scale(${(1 + Z * 0.05 + U * 0.62 + B * 0.6).toFixed(3)},${(1 + Z * 0.05 - U * 0.46 + B * 0.6).toFixed(3)})`;
      },
      v = (0, P.useRef)();
    v.current = d;
    let L = (0, P.useRef)((p) => {
        let E = y.current;
        if (!o.current) return !1;
        let S = C(),
          D = (S - (E.p ?? S)) / p;
        ((E.p = S), (E.v += (D - E.v) * Math.min(1, p * 14)));
        let j = f1(E.v * 0.02, -0.3, 0.3);
        ((E.q += (j - E.q) * Math.min(1, p * 20)),
          (E.k.to = Math.abs(E.v) > 0.35 || E.held ? 1 : 0),
          E.fast && Math.abs(E.v) < 1.2
            ? ((E.w.v += E.fast * 0.9), (E.fast = 0))
            : Math.abs(E.v) > 3 && (E.fast = 1));
        let G =
          [E.k.step(p), E.w.step(p)].some(Boolean) || Math.abs(E.v) > 0.02 || Math.abs(E.q) > 0.002;
        return (G || ((E.q = 0), (E.v = 0)), v.current(S), G || !!E.held);
      }),
      w = (p, E, S = 0) => {
        let D = y.current,
          j = o.current;
        (cancelAnimationFrame(D.raf), (D.mute = E));
        let G = C(),
          H = 0;
        j.style.scrollSnapType = "none";
        let U = (B) => {
          let Z = H ? Math.min(0.032, (B - H) / 1e3) : 0.011111111111111112;
          H = B;
          for (let Dt = 0; Dt < 4; Dt++)
            ((S += ((-230 * (G - p) - 25 * S) * Z) / 4), (G += (S * Z) / 4));
          let R = Math.abs(S) < 0.02 && Math.abs(G - p) < 0.004;
          ((j.scrollLeft = -(R ? p : G) * i),
            R
              ? ((D.raf = 0), (j.style.scrollSnapType = ""), D.end())
              : (D.raf = requestAnimationFrame(U)));
        };
        ((D.raf = requestAnimationFrame(U)), Jt(L.current));
      };
    ((0, P.useLayoutEffect)(() => {
      let p = y.current,
        E = o.current,
        S = l.length;
      ((p.i = r()),
        (p.p = void 0),
        (E.style.scrollSnapType = "none"),
        (E.scrollLeft = -p.i * i),
        d(p.i),
        requestAnimationFrame(() => {
          p.raf || (E.style.scrollSnapType = "");
        }),
        (p.end = () => {
          clearTimeout(p.t);
          let vt = s.current.items[p.i];
          (!p.mute && vt && vt.id !== s.current.value && s.current.onPick(vt.id), (p.mute = !1));
        }));
      let D = () => {
          let vt = C(),
            Ml = f1(Math.round(vt), 0, S - 1);
          (Jt(L.current),
            Ml !== p.i &&
              ((p.i = Ml), p.mute || (At(5), s.current.onLive?.(s.current.items[Ml].id))),
            clearTimeout(p.t),
            p.raf || (p.t = setTimeout(p.end, 130)));
        },
        j = 0,
        G = 0,
        H = 0,
        U = !1,
        B = 0,
        Z = 0,
        R = 0,
        Dt = () => {
          (cancelAnimationFrame(p.raf), (p.raf = 0), (p.mute = !1));
        },
        Et = () => {
          (Dt(), (E.style.scrollSnapType = ""), (p.held = !0), Jt(L.current));
        },
        st = () => {
          p.held = !1;
        },
        Xl = (vt) => {
          vt.pointerType !== "mouse" ||
            vt.button ||
            ((U = !0),
            (j = G = vt.clientX),
            (H = C()),
            (B = 0),
            (p.drag = !1),
            (p.held = !0),
            Jt(L.current));
        },
        It = (vt) => {
          if (!U) return;
          if (!p.drag) {
            if (Math.abs(vt.clientX - G) < 4) return;
            ((p.drag = !0), Dt(), (E.style.scrollSnapType = "none"), E.classList.add("drag"));
          }
          let Ml = performance.now(),
            Cu = (vt.clientX - j) / i;
          ((B = B * 0.5 + (Cu / Math.max(0.004, (Ml - Z) / 1e3)) * 0.5),
            (Z = Ml),
            (j = vt.clientX));
          let Ia = H + (vt.clientX - G) / i;
          E.scrollLeft = -Ia * i;
        },
        r1 = () => {
          ((p.held = !1),
            U &&
              ((U = !1),
              p.drag &&
                (E.classList.remove("drag"),
                performance.now() - Z > 80 && (B = 0),
                w(f1(Math.round(C() + B * 0.16), 0, S - 1), !1, B))));
        },
        Wa = (vt) => {
          if (Math.abs(vt.deltaX) > Math.abs(vt.deltaY)) return;
          (vt.preventDefault(), (R += vt.deltaY / (vt.deltaMode ? 3 : 100)));
          let Ml = Math.trunc(R) || (Math.abs(R) > 0.3 ? Math.sign(R) : 0);
          Ml && ((R = 0), (p.to = f1((p.raf ? (p.to ?? p.i) : p.i) + Ml, 0, S - 1)), w(p.to, !1));
        };
      return (
        E.addEventListener("scroll", D, { passive: !0 }),
        E.addEventListener("touchstart", Et, { passive: !0 }),
        E.addEventListener("touchend", st, { passive: !0 }),
        E.addEventListener("touchcancel", st, { passive: !0 }),
        E.addEventListener("pointerdown", Xl),
        addEventListener("pointermove", It),
        addEventListener("pointerup", r1),
        E.addEventListener("wheel", Wa, { passive: !1 }),
        () => {
          (cancelAnimationFrame(p.raf),
            clearTimeout(p.t),
            (p.raf = 0),
            bi(L.current),
            E.removeEventListener("scroll", D),
            E.removeEventListener("touchstart", Et),
            E.removeEventListener("touchend", st),
            E.removeEventListener("touchcancel", st),
            E.removeEventListener("pointerdown", Xl),
            removeEventListener("pointermove", It),
            removeEventListener("pointerup", r1),
            E.removeEventListener("wheel", Wa));
        }
      );
    }, [c, l.length]),
      (0, P.useEffect)(() => {
        let p = y.current,
          E = r();
        E !== p.i && !p.drag && w(E, !0);
      }, [e]));
    let _ = (p) => {
        let E = y.current;
        if (E.drag) {
          E.drag = !1;
          return;
        }
        ((E.to = p), p !== E.i ? w(p, !1) : ((E.w.v += 0.9), Jt(L.current)));
      },
      N = (p) => {
        let E = { ArrowLeft: 1, ArrowRight: -1 }[p.key];
        if (E) {
          p.preventDefault();
          let S = y.current;
          ((S.to = f1((S.raf ? S.to : S.i) + E, 0, l.length - 1)), w(S.to, !1));
        }
      };
    return (0, nl.jsxs)("div", {
      className: "dial",
      style: { "--p": i + "px", "--d": f + "px" },
      children: [
        (0, nl.jsx)("i", { ref: m, className: "mark", "aria-hidden": "true" }),
        (0, nl.jsx)("div", {
          ref: o,
          className: "wheel",
          role: "listbox",
          "aria-label": u,
          tabIndex: 0,
          onKeyDown: N,
          children: l.map((p, E) =>
            (0, nl.jsx)(
              "div",
              {
                className: "stop",
                role: "option",
                "aria-selected": p.id === e,
                "aria-label": p.name,
                onClick: () => _(E),
                children: (0, nl.jsx)("div", {
                  className: "drop",
                  children: x || Math.abs(E - h.current) < 7 ? p.node : null,
                }),
              },
              p.id ?? "none",
            ),
          ),
        }),
      ],
    });
  });
function h8({ children: t, className: l = "", label: e }) {
  let a = (0, P.useRef)();
  return (
    (0, P.useEffect)(() => {
      let n = a.current,
        u = 0,
        i = 0,
        c = 0,
        f = 0,
        o = !1,
        m = !1,
        y = 0,
        s = null,
        r = 0,
        C = new Zt(0, 0.3, 0.55),
        x = () => {
          ((u *= 0.94),
            (n.scrollLeft += u),
            (i = Math.abs(u) > 0.3 ? requestAnimationFrame(x) : 0));
        },
        b = [],
        h = -1,
        d = new Set(),
        v = (S) => {
          let D = n.scrollLeft,
            j = n.clientWidth;
          ((r += ((D - (s ?? D)) / S - r) * Math.min(1, S * 16)),
            (s = D),
            (C.to = f1(r / 7e3, -0.22, 0.22)));
          let G = C.step(S) || Math.abs(r) > 6,
            H = Math.abs(C.x);
          h !== n.scrollWidth &&
            ((h = n.scrollWidth), (b = [...n.children].map((Z) => [Z.offsetLeft, Z.offsetWidth])));
          let U = G
              ? `skewX(${(C.x * 26).toFixed(2)}deg) scale(${(1 + H * 0.55).toFixed(3)},${(1 - H * 0.5).toFixed(3)})`
              : "",
            B = new Set();
          G &&
            b.forEach(([Z, R], Dt) => {
              let Et = Z - D;
              Et < j + 20 && Et + R > -20 && B.add(Dt);
            });
          for (let Z of d)
            if (!B.has(Z)) {
              let R = n.children[Z]?.firstElementChild;
              R && (R.style.transform = "");
            }
          for (let Z of B) {
            let R = n.children[Z]?.firstElementChild;
            R && (R.style.transform = U);
          }
          return ((d = B), G || (s = null), G);
        },
        L = () => Jt(v),
        w = (S) => {
          Math.abs(S.deltaX) > Math.abs(S.deltaY) ||
            n.scrollWidth <= n.clientWidth ||
            (S.preventDefault(),
            (u = f1(u - S.deltaY * 0.085, -46, 46)),
            i || (i = requestAnimationFrame(x)));
        },
        _ = (S) => {
          S.pointerType !== "mouse" ||
            S.button ||
            ((o = !0), (m = !1), (c = S.clientX), (f = n.scrollLeft), (u = 0));
        },
        N = (S) => {
          if (!o) return;
          let D = S.clientX - c;
          if (!m && Math.abs(D) < 5) return;
          m || ((m = !0), n.classList.add("drag"));
          let j = n.scrollLeft;
          n.scrollLeft = f - D;
          let G = performance.now();
          ((u = u * 0.5 + (n.scrollLeft - j) * 0.5 * Math.min(2, 16 / Math.max(4, G - y))),
            (y = G));
        },
        p = () => {
          o &&
            ((o = !1),
            m &&
              (performance.now() - y > 80 && (u = 0),
              (i ||= requestAnimationFrame(x)),
              setTimeout(() => n.classList.remove("drag"))));
        },
        E = (S) => {
          m && (S.stopPropagation(), S.preventDefault(), (m = !1));
        };
      return (
        n.addEventListener("scroll", L, { passive: !0 }),
        n.addEventListener("wheel", w, { passive: !1 }),
        n.addEventListener("pointerdown", _),
        addEventListener("pointermove", N),
        addEventListener("pointerup", p),
        n.addEventListener("click", E, !0),
        () => {
          (bi(v),
            cancelAnimationFrame(i),
            n.removeEventListener("scroll", L),
            n.removeEventListener("wheel", w),
            n.removeEventListener("pointerdown", _),
            removeEventListener("pointermove", N),
            removeEventListener("pointerup", p),
            n.removeEventListener("click", E, !0));
        }
      );
    }, []),
    (0, nl.jsx)("div", {
      ref: a,
      className: "rail " + l,
      role: "group",
      "aria-label": e,
      children: t,
    })
  );
}
var pi = new Map(),
  Li = [],
  m8 = 0,
  v8 = () => {
    let t = performance.now();
    for (; Li.length && performance.now() - t < 5;) {
      let [l, e] = Li.shift();
      l.isConnected && e();
    }
    m8 = Li.length ? requestAnimationFrame(v8) : 0;
  },
  Pf = new IntersectionObserver(
    (t) =>
      t.forEach((l) => {
        if (l.isIntersecting) {
          Pf.unobserve(l.target);
          let e = pi.get(l.target);
          (pi.delete(l.target), e && (Li.push([l.target, e]), (m8 ||= requestAnimationFrame(v8))));
        }
      }),
    { rootMargin: "60px 220px" },
  ),
  y8 = (t, l) => (
    pi.set(t, l),
    Pf.observe(t),
    () => {
      (pi.delete(t), Pf.unobserve(t));
    }
  );
var o1 = {
  hoodie: {
    size: [72.78, 87.35, 36.76],
    X: 39.118,
    Y: 46.548,
    lo: -43.68,
    at: [
      [0.36, 12.81],
      [0.1, 18.97],
      [-4.57, -3.65],
      [4.61, -3.66],
    ],
  },
  tee: {
    size: [57.11, 62.79, 27.96],
    X: 31.126,
    Y: 34.023,
    lo: -31.39,
    at: [
      [-0.01, 14.07],
      [-0.28, 13.64],
      [-3.61, 16.37],
      [3.71, 16.1],
    ],
  },
  shirt: {
    size: [63.09, 81.9, 28.87],
    X: 34.176,
    Y: 43.769,
    lo: -40.95,
    at: [
      [0.1, 17.75],
      [-0.04, 17.82],
      [-4.88, 2.68],
      [4.89, 3.28],
    ],
  },
  pull: {
    size: [71.44, 72.06, 29.21],
    X: 38.434,
    Y: 38.751,
    lo: -36.03,
    at: [
      [0.1, 15.9],
      [0.28, 15.93],
      [-2.53, 0.14],
      [2.48, 0.22],
    ],
  },
  jacket: {
    size: [72.87, 76.06, 32.69],
    X: 39.164,
    Y: 40.791,
    lo: -38.03,
    at: [
      [0, 16.51],
      [-0.04, 16.17],
      [-3.22, -3.06],
      [3.13, -2.89],
    ],
  },
};
var qe = Math.PI,
  se = qe / 2,
  t5 = [0, 2, 1, 3],
  g8 = "#f4f2ee",
  mh = { ombre: 1, sunset: 1, half: 2, retro: 3, sash: 3, tie: 4 },
  Ye = (t, l, e) => Math.max(l, Math.min(e, t)),
  l5 = (t) => ((t % 4) + 4) % 4,
  Ei = (t, l) =>
    Object.assign(document.createElement("canvas"), {
      width: Math.max(1, Math.round(t)),
      height: Math.max(1, Math.round(l)),
    }),
  Ti = new Map(),
  e5 = (t) => {
    if (!Ti.has(t)) {
      let l = new Image();
      ((l.src = t),
        Ti.set(
          t,
          l.decode().then(
            () => l,
            (e) => {
              throw (Ti.delete(t), e);
            },
          ),
        ));
    }
    return Ti.get(t);
  },
  re = new Map(),
  mu = (t, l) => {
    let e = t + l;
    return (
      re.has(e) ||
        re.set(
          e,
          Promise.all(["a", "s", "t", "k"].map((a) => e5(`f/${t}-${l}-${a}.webp`)))
            .then(([a, n, u, i]) => {
              let c = Ei(64, 64),
                f = c.getContext("2d", { willReadFrequently: !0 });
              f.drawImage(a, 0, 0, 64, 64);
              let o = f.getImageData(0, 0, 64, 64).data,
                m = {
                  a,
                  s: n,
                  t: u,
                  k: i,
                  hit: (y, s) =>
                    y >= 0 &&
                    s >= 0 &&
                    y < 1 &&
                    s < 1 &&
                    o[(((s * 64) | 0) * 64 + ((y * 64) | 0)) * 4 + 3] > 120,
                };
              return (re.set(e + "!", m), m);
            })
            .catch((a) => {
              throw (re.delete(e), a);
            }),
        ),
      re.get(e)
    );
  },
  p8 = (t) => [1, 3, 5].map((l) => parseInt(t.slice(l, l + 2), 16)),
  de = 512,
  L8 = "",
  C8 = null,
  vh = (t, l) => {
    let e = t + l;
    if (e === L8) return C8;
    let a = Ei(de, de),
      n = a.getContext("2d"),
      u = wu(t, de).getContext("2d").getImageData(0, 0, de, de),
      i = u.data,
      c = l.concat("#000000", "#000000").slice(0, 3).map(p8);
    for (let f = 0; f < i.length; f += 4) {
      let o = i[f],
        m = i[f + 1],
        y = i[f + 2],
        s = o + m + y;
      if (s) for (let r = 0; r < 3; r++) i[f + r] = (c[0][r] * o + c[1][r] * m + c[2][r] * y) / s;
      i[f + 3] = Math.min(255, s);
    }
    return (n.putImageData(u, 0, 0), (L8 = e), (C8 = a));
  },
  Mi = class {
    constructor(l, e) {
      ((this.flat = !0),
        (this.canvas = l),
        (this.ui = e),
        (this.g = l.getContext("2d")),
        (this.mode = "edit"),
        (this.items = []),
        (this.sel = null),
        (this.c = { base: g8 }),
        (this.ink = []),
        (this.k = 1),
        (this.pat = null),
        (this.yaw = new Zt(0, 0.55, 0.8)),
        (this.pop = new Zt(0.94, 0.5, 0.62)),
        (this.pop.to = 1),
        (this.zoom = new Zt(1, 0.4, 0.8)),
        (this.old = new Set()),
        (this.shown = new Map()),
        (this.ptr = new Map()),
        (this.dpr = Math.min(2, devicePixelRatio || 1)),
        l.addEventListener("pointerdown", this.down),
        l.addEventListener("pointermove", this.move),
        l.addEventListener("pointerup", this.up),
        l.addEventListener("pointercancel", this.up),
        l.addEventListener("contextmenu", (a) => a.preventDefault()));
    }
    get busy() {
      return this.ptr.size > 0 || this.mode === "show";
    }
    layout(l, e, a) {
      ((this.W = l),
        (this.H = e),
        (this.hero = a),
        (this.canvas.width = Math.round(l * this.dpr)),
        (this.canvas.height = Math.round(e * this.dpr)),
        this.all(),
        this.wake());
    }
    get at() {
      let l = o1[this.kind],
        e = this.hero;
      return {
        s: Math.min(e.h / (l.size[1] * 1.03), e.w / (l.size[0] * 1.1), 13),
        cx: e.x + e.w / 2,
        cy: e.y + e.h / 2,
      };
    }
    get scale() {
      return this.kind ? this.at.s : 6;
    }
    all() {
      (this.shown.clear(), this.wake());
    }
    async wear(l) {
      ((this.want = l),
        await mu(l, 0),
        this.want === l &&
          ((this.kind = l),
          this.pick(null),
          this.yaw.jump(0),
          (this.pop.x = 0.92),
          this.all(),
          this.solo && this.rest()));
    }
    rest() {
      for (let l of [1, 2, 3])
        mu(this.kind, l).then(
          () => this.wake(),
          () => {},
        );
    }
    colors(l) {
      ((this.c = l), this.all());
    }
    inks(l) {
      ((this.ink = l), this.all());
    }
    pattern(l, e = 1) {
      ((this.pat = l), (this.k = e), this.all());
    }
    async place(l) {
      let e = (this.nth = (this.nth || 0) + 1),
        a = (
          await Promise.all(
            l.map(async (n) => {
              let u =
                n.art.canvas ||
                (await e5(n.art.src)
                  .catch(() => e5(n.art.thumb))
                  .catch(() => null));
              return u && { ...n, el: u, asp: n.art.asp };
            }),
          )
        ).filter(Boolean);
      e === this.nth &&
        ((this.items = a),
        a.length < l.length && setTimeout(() => e === this.nth && this.place(l), 1500),
        this.sel && !this.items.some((n) => n.id === this.sel) && this.pick(null),
        this.all());
    }
    pick(l) {
      this.sel !== l && ((this.sel = l), this.ui.select(l), this.wake());
    }
    get face() {
      return t5[l5(Math.round(this.yaw.x / se))];
    }
    side() {
      return t5[l5(Math.round(this.yaw.to / se))];
    }
    turn(l) {
      this.rest();
      let e = [0, qe, se, -se][l],
        a = e + Math.round((this.yaw.x - e) / qe / 2) * qe * 2;
      ((this.yaw.to = a), this.ui.side(l), this.wake());
    }
    kick() {
      ((this.pop.v -= 1.6), this.wake());
    }
    show() {
      this.kick();
    }
    twirl() {
      (this.solo && (this.yaw.to = (Math.round(this.yaw.x / qe / 2) + 1) * qe * 2),
        this.ui.side(0),
        this.wake());
    }
    anchor() {
      return [0, 0];
    }
    spot(l, e, a, n, u, i) {
      let c = o1[this.kind],
        f = re.get(this.kind + l + "!"),
        [o, m] = c.at[l];
      return f
        ? R5((y, s) => f.hit((o + y) / c.X / 2 + 0.5, 0.5 - (m + s) / c.Y / 2), i, l, e, a, n, u)
        : [n, u];
    }
    cast(l, e) {
      if (!this.kind) return null;
      let a = o1[this.kind],
        { s: n, cx: u, cy: i } = this.at,
        c = this.face,
        f = (l - u) / n,
        o = (i - e) / n,
        m = re.get(this.kind + c + "!");
      if (!m || !m.hit(f / a.X / 2 + 0.5, 0.5 - o / a.Y / 2)) return null;
      let [y, s] = a.at[c];
      return { side: c, u: f - y, v: o - s, back: !1 };
    }
    make(l, e, { raw: a, bare: n } = {}) {
      let u = o1[this.kind],
        i = re.get(this.kind + l + "!");
      if (!i) return null;
      let c = e / u.Y / 2,
        f = u.X * 2 * c,
        o = Ei(f, e),
        m = o.getContext("2d"),
        y = Ei(f, e),
        s = y.getContext("2d"),
        r = o.width,
        C = o.height,
        { base: x, sleeve: b, trim: h } = this.c,
        d = (N, p = "destination-in") => {
          (s.setTransform(1, 0, 0, 1, 0, 0),
            (s.globalCompositeOperation = p),
            s.drawImage(N, 0, 0, r, C),
            (s.globalCompositeOperation = "source-over"));
        };
      if (
        ((m.imageSmoothingQuality = s.imageSmoothingQuality = "high"),
        (m.fillStyle = a ? g8 : x),
        m.fillRect(0, 0, r, C),
        !a)
      )
        for (let [N, p] of [
          [b, i.s],
          [h, i.t],
        ])
          N &&
            N !== x &&
            (s.clearRect(0, 0, r, C),
            (s.fillStyle = N),
            s.fillRect(0, 0, r, C),
            d(p),
            m.drawImage(y, 0, 0));
      let [v, L] = u.at[l],
        w = r / 2 + v * c,
        _ = C / 2 - L * c;
      if (this.pat && !a) {
        let N = vh(this.pat, this.ink),
          p = mh[this.pat] || 0,
          E = Qe[this.pat].cm * this.k * c;
        if ((s.clearRect(0, 0, r, C), p > 2)) s.drawImage(N, w - E / 2, _ - E / 2, E, E);
        else {
          let S = s.createPattern(N, p ? "repeat-x" : "repeat"),
            D = p ? C / 2 - u.lo * c - E : _ - E / 2;
          (s.setTransform(E / de, 0, 0, E / de, w - E / 2, D), (s.fillStyle = S));
          let j = de / E;
          s.fillRect(-(w - E / 2) * j, -D * j, r * j, C * j);
        }
        (d(i.t, "destination-out"), m.drawImage(y, 0, 0));
      }
      if (!a && !n) for (let N of this.items) N.side === l && this.stick(m, N, w, _, c);
      return (
        m.setTransform(1, 0, 0, 1, 0, 0),
        (m.globalCompositeOperation = "multiply"),
        m.drawImage(i.a, 0, 0, r, C),
        (m.globalCompositeOperation = "lighter"),
        m.drawImage(i.k, 0, 0, r, C),
        (m.globalCompositeOperation = "destination-in"),
        m.drawImage(i.a, 0, 0, r, C),
        o
      );
    }
    stick(l, e, a, n, u, i = 1) {
      (l.save(),
        l.translate(a + e.x * u, n - e.y * u),
        l.rotate(-e.r),
        l.scale(e.flip ? -i : i, i));
      let c = e.w * u,
        f = c * e.asp;
      (l.drawImage(e.el, -c / 2, -f / 2, c, f), l.restore());
    }
    wake() {
      Jt(this.tick);
    }
    tick = (l) => {
      if (!this.kind || !this.W) return !1;
      let e = !1;
      if (this.mode === "show")
        if (((this.clock += l), this.clock >= this.T)) (this.finish(), (e = !0));
        else return (this.film(), !0);
      return (
        this.spin || (e = this.yaw.step(l, 0.002) || e),
        (e = this.pop.step(l) || e),
        (e = this.zoom.step(l) || e),
        this.draw(),
        e
      );
    };
    view(l) {
      if (!this.shown.has(l)) {
        let e = this.make(l, Math.min(1400, o1[this.kind].Y * 2 * this.at.s * this.dpr));
        if (!e) return null;
        this.shown.set(l, e);
      }
      return this.shown.get(l);
    }
    blit(l, e = 1, a = 1) {
      let { g: n } = this,
        u = o1[this.kind],
        { s: i, cx: c, cy: f } = this.at,
        o = u.X * 2 * i * e,
        m = u.Y * 2 * i * a;
      n.drawImage(l, c - o / 2, f - m / 2, o, m);
    }
    draw() {
      let { g: l } = this,
        e = this.yaw.x,
        a = Math.round(e / se),
        n = e - a * se,
        u = this.view(t5[l5(a)]) || this.view(0),
        i = this.pop.x * this.zoom.x,
        c = Math.min(0.05, Math.abs(this.yaw.v) * 0.006);
      (l.setTransform(this.dpr, 0, 0, this.dpr, 0, 0),
        l.clearRect(0, 0, this.W, this.H),
        u &&
          this.blit(u, i * (Math.cos(n) * 1.06 - 0.06) * (1 + (1 - this.pop.x) * 0.8), i * (1 - c)),
        this.frame(1));
    }
    frame(l) {
      let e = o1[this.kind],
        { s: a, cx: n, cy: u } = this.at,
        i = this.ui.frame.size,
        c = this.ui.floor,
        f = e.size[0] * 0.62 * a;
      ((c.style.transform = `translate(${n - 100}px,${u + (e.size[1] / 2 + 1.6) * a - 14}px) scale(${f / 200},${f / 320})`),
        (c.style.opacity = l));
      let o = this.mode === "edit" && this.items.find((d) => d.id === this.sel);
      if (!o || o.side !== this.face || Math.abs(this.yaw.v) > 0.5) {
        i.style.visibility = "hidden";
        return;
      }
      let [m, y] = e.at[o.side],
        s = n + (m + o.x) * a,
        r = u - (y + o.y) * a,
        C = Math.cos(-o.r),
        x = Math.sin(-o.r),
        b = (o.w * a) / 2 + 3,
        h = (o.w * o.asp * a) / 2 + 3;
      ((this.mid2 = [s, r]),
        (i.style.visibility = "visible"),
        (i.style.opacity = 1),
        (i.style.transform = `translate(${Ye(s + b * C - h * x, 26, this.W - 26).toFixed(1)}px,${Ye(r + b * x + h * C, 26, this.H - 26).toFixed(1)}px)`));
    }
    local(l) {
      let e = this.canvas.getBoundingClientRect();
      return [l.clientX - e.left, l.clientY - e.top];
    }
    in(l, e) {
      if (!e || e.side !== l.side) return !1;
      let a = e.u - l.x,
        n = e.v - l.y,
        u = Math.cos(-l.r),
        i = Math.sin(-l.r);
      return (
        Math.abs(a * u - n * i) < l.w / 2 + 0.5 && Math.abs(a * i + n * u) < (l.w * l.asp) / 2 + 0.5
      );
    }
    redo(l) {
      (this.shown.delete(l), this.wake());
    }
    down = (l) => {
      if (this.mode === "show" || !this.kind) return;
      let [e, a] = this.local(l);
      try {
        this.canvas.setPointerCapture(l.pointerId);
      } catch {}
      (this.ptr.set(l.pointerId, { x: e, y: a }), (this.moved = !1));
      let n = [...this.ptr.values()];
      if (n.length === 2) {
        let c = this.mode === "edit" && this.items.find((f) => f.id === this.sel);
        ((this.pin = {
          d: Math.hypot(n[0].x - n[1].x, n[0].y - n[1].y),
          a: Math.atan2(n[0].y - n[1].y, n[0].x - n[1].x),
          i: c,
          w: c?.w,
          r: c?.r,
        }),
          (this.grab = this.spin = null),
          c && this.ui.begin());
        return;
      }
      let u = this.mode === "edit" && this.cast(e, a),
        i =
          u &&
          ([this.items.find((c) => c.id === this.sel)].find((c) => c && this.in(c, u)) ||
            [...this.items].reverse().find((c) => this.in(c, u)));
      (i
        ? ((this.grab = { i, du: i.x - u.u, dv: i.y - u.v, x: e, y: a }),
          this.pick(i.id),
          this.ui.begin())
        : (this.rest(), (this.spin = { x: e, yaw: this.yaw.x, v: 0, lx: e, t: l.timeStamp })),
        this.wake());
    };
    move = (l) => {
      let e = this.ptr.get(l.pointerId);
      if (!e) return;
      let [a, n] = this.local(l);
      ((e.x = a), (e.y = n));
      let u = [...this.ptr.values()];
      if (this.pin && u.length === 2) {
        let i = this.pin,
          c = Math.hypot(u[0].x - u[1].x, u[0].y - u[1].y),
          f = Math.atan2(u[0].y - u[1].y, u[0].x - u[1].x);
        return (
          i.i
            ? ((i.i.w = Ye((i.w * c) / i.d, 3, 46)), (i.i.r = i.r - (f - i.a)), this.redo(i.i.side))
            : this.zoom.jump(Ye(c / i.d, 0.8, 2)),
          (this.moved = !0),
          this.wake()
        );
      }
      if (this.grab) {
        let i = this.grab;
        if (!this.moved && Math.hypot(a - i.x, n - i.y) < 3) return;
        this.moved = !0;
        let c = this.cast(a, n);
        c &&
          ((i.i.x = c.u + i.du),
          (i.i.y = c.v + i.dv),
          i.i.side < 2 && Math.abs(i.i.x) < 0.9 && (i.i.x = 0),
          this.redo(i.i.side));
        return;
      }
      if (this.spin) {
        let i = this.spin,
          c = 3.6 / Math.min(this.W, 460),
          f = Math.max(1, l.timeStamp - i.t) / 1e3;
        (Math.abs(a - i.x) > 4 && (this.moved = !0),
          (i.v = i.v * 0.6 + (((a - i.lx) * c) / f) * 0.4),
          (i.lx = a),
          (i.t = l.timeStamp),
          this.yaw.jump(i.yaw + (a - i.x) * c),
          this.wake());
      }
    };
    up = (l) => {
      if (this.ptr.delete(l.pointerId)) {
        if (this.pin)
          return (
            this.pin.i && this.ui.commit(this.items),
            (this.zoom.to = 1),
            (this.pin = null),
            this.ptr.clear(),
            this.wake()
          );
        if (this.grab)
          return (this.moved && this.ui.commit(this.items), (this.grab = null), this.wake());
        if (this.spin) {
          let e = this.spin;
          ((this.spin = null),
            !this.moved && this.mode === "edit" && this.pick(null),
            (this.yaw.v = l.timeStamp - e.t > 90 ? 0 : e.v),
            (this.yaw.to = Math.round((this.yaw.x + this.yaw.v * 0.22) / se) * se),
            this.ui.side(this.side()),
            this.wake());
        }
      }
    };
    handle = (l) => {
      let e = this.items.find((r) => r.id === this.sel);
      if (!e) return;
      (l.stopPropagation(), l.preventDefault());
      let [a, n] = this.mid2,
        u = l.currentTarget,
        i = this.local(l),
        c = Math.hypot(i[0] - a, i[1] - n),
        f = Math.atan2(i[1] - n, i[0] - a),
        o = e.w,
        m = e.r;
      (u.setPointerCapture(l.pointerId), this.ui.begin());
      let y = (r) => {
          let C = this.local(r);
          ((e.w = Ye((o * Math.hypot(C[0] - a, C[1] - n)) / c, 3, 46)),
            (e.r = m - (Math.atan2(C[1] - n, C[0] - a) - f)),
            this.redo(e.side));
        },
        s = () => {
          (u.removeEventListener("pointermove", y),
            u.removeEventListener("pointerup", s),
            u.removeEventListener("pointercancel", s),
            this.ui.commit(this.items));
        };
      (u.addEventListener("pointermove", y),
        u.addEventListener("pointerup", s),
        u.addEventListener("pointercancel", s));
    };
    async print(l) {
      (this.pick(null),
        await mu(this.kind, 0),
        (this.hero = l),
        this.all(),
        this.yaw.jump(0),
        this.zoom.jump(1));
      let e = Math.min(1400, o1[this.kind].Y * 2 * this.at.s * this.dpr);
      ((this.A = this.make(0, e, { raw: !0 })),
        (this.B = this.make(0, e, { bare: !0 })),
        (this.C = this.make(0, e)),
        (this.L = this.items.filter((n) => n.side === 0)),
        (this.T1 = 2.5),
        (this.T = this.T1 + 0.35 + Math.min(1.6, this.L.length * 0.32) + 0.3),
        (this.clock = 0),
        (this.mode = "show"),
        (this.dark =
          [...this.ink, this.c.base].find((n) => {
            let u = p8(n);
            return 0.3 * u[0] + 0.59 * u[1] + 0.11 * u[2] < 150;
          }) || "#6b7280"),
        this.wake());
      let a = new Promise((n) => (this.end = n));
      return (this.hop && this.skip(), a);
    }
    film() {
      let { g: l, clock: e } = this,
        a = o1[this.kind],
        { s: n, cx: u, cy: i } = this.at,
        c = 14,
        f = Ye((e - 0.35) / (this.T1 - 0.35), 0, 1),
        o = f * c,
        m = Math.min(c - 1, o | 0),
        y = o - m,
        s = m & 1 ? -1 : 1,
        r = u - a.X * n,
        C = a.X * 2 * n,
        x = i + a.Y * n,
        b = (a.Y * 2 * n) / c;
      if (
        (l.setTransform(this.dpr, 0, 0, this.dpr, 0, 0),
        l.clearRect(0, 0, this.W, this.H),
        this.blit(this.A),
        l.save(),
        l.beginPath(),
        l.rect(r, x - b * m, C, b * m + 1),
        l.rect(s > 0 ? r : r + C * (1 - y), x - b * (m + 1), C * y, b + 1),
        l.clip(),
        this.blit(this.B),
        l.restore(),
        f > 0 && f < 1)
      ) {
        let h = s > 0 ? r + C * y : r + C * (1 - y),
          d = x - b * (m + 0.5 + 0.3 * Math.sin(y * qe * 6)),
          v = u + (h - u) * 0.3;
        l.lineCap = "round";
        for (let [L, w, _] of [
          [5, "rgba(20,20,40,.14)", 3.4],
          [0, this.dark, 2.8],
        ])
          ((l.strokeStyle = w),
            (l.lineWidth = _),
            l.beginPath(),
            l.moveTo(v + L, -20),
            l.bezierCurveTo(
              v + L - 14,
              d * 0.45,
              h + L + 30 * s,
              d * 0.75,
              h + L * 0.4,
              d + L * 0.4,
            ),
            l.stroke());
      } else if (f >= 1) {
        let [h, d] = a.at[0],
          v =
            (e - this.T1 - 0.1) /
            Math.max(0.32, (this.T - this.T1 - 0.4) / Math.max(1, this.L.length));
        this.L.forEach((L, w) => {
          let _ = Ye(v - w, 0, 1);
          _ > 0 &&
            ((l.globalAlpha = Math.min(1, _ * 3)),
            this.stick(l, L, u + h * n, i - d * n, n, 1 + 0.5 * (1 - _) ** 3),
            (l.globalAlpha = 1));
        });
      }
      this.frame(1);
    }
    finish() {
      ((this.hop = !1),
        (this.mode = "result"),
        this.ui.side(0),
        this.end?.(),
        (this.end = null),
        this.wake());
    }
    skip() {
      if (this.mode !== "show") {
        this.hop = !0;
        return;
      }
      (this.finish(), (this.pop.x = 0.93), this.wake());
    }
    again() {
      ((this.mode = "edit"), this.all(), this.turn(0));
    }
    stop() {}
    async thumbs(l) {
      return Promise.all([0, 1, 2, 3].map(async (e) => (await mu(this.kind, e), this.make(e, l))));
    }
    async shot(l) {
      await mu(this.kind, l);
      let e = this.make(l, 2e3);
      return new Promise((a) => e.toBlob(a, "image/png"));
    }
  };
var Ge = [
  ["\u0623\u0628\u064A\u0636", "#ffffff"],
  ["\u0623\u0648\u0641 \u0648\u0627\u064A\u062A", "#f4f1ea"],
  ["\u0643\u0631\u064A\u0645\u064A", "#efe3cc"],
  ["\u0631\u0645\u0644\u064A", "#d9c3a0"],
  ["\u0628\u064A\u062C", "#c4a784"],
  ["\u0643\u0631\u0627\u0645\u064A\u0644", "#b07a45"],
  ["\u0639\u0633\u0644\u064A", "#8f5a22"],
  ["\u0628\u0646\u064A", "#7a4e2d"],
  ["\u0634\u0648\u0643\u0648\u0644\u0627\u062A\u0629", "#5a3422"],
  ["\u0642\u0647\u0648\u0629", "#3f2a20"],
  ["\u0623\u0633\u0648\u062F", "#17171a"],
  ["\u0641\u062D\u0645\u064A", "#35363b"],
  ["\u062C\u0631\u0627\u0641\u064A\u062A", "#4f525a"],
  ["\u0631\u0635\u0627\u0635\u064A", "#6f727a"],
  ["\u0631\u0645\u0627\u062F\u064A \u062F\u0627\u0641\u064A", "#8d8780"],
  ["\u0641\u0636\u064A", "#a9acb3"],
  ["\u0631\u0645\u0627\u062F\u064A \u0641\u0627\u062A\u062D", "#d6d7db"],
  ["\u062B\u0644\u062C\u064A", "#e9eef2"],
  ["\u0623\u0632\u0631\u0642 \u0644\u064A\u0644\u064A", "#131b33"],
  ["\u0643\u062D\u0644\u064A", "#1c2a4a"],
  ["\u062C\u064A\u0646\u0632", "#3f5b86"],
  ["\u0646\u064A\u0644\u064A", "#27408b"],
  ["\u0623\u0632\u0631\u0642 \u0645\u0644\u0643\u064A", "#2456d6"],
  ["\u0623\u0632\u0631\u0642 \u0643\u0647\u0631\u0628\u0627", "#1f3bff"],
  ["\u0623\u0632\u0631\u0642", "#3d8bff"],
  ["\u062F\u062E\u0627\u0646\u064A", "#7f9ab8"],
  ["\u0633\u0645\u0627\u0648\u064A", "#8cc4f5"],
  ["\u0644\u0628\u0646\u064A", "#cfe3f5"],
  ["\u0633\u064A\u0627\u0646", "#22b5e6"],
  ["\u0628\u062A\u0631\u0648\u0644\u064A", "#0f5a66"],
  ["\u0628\u062A\u0631\u0648\u0644\u064A \u063A\u0627\u0645\u0642", "#0b3a44"],
  ["\u062A\u0631\u0643\u0648\u0627\u0632", "#1fa7a3"],
  ["\u0641\u064A\u0631\u0648\u0632\u064A", "#3fd4cf"],
  ["\u0623\u0643\u0648\u0627", "#a4e6ec"],
  ["\u0646\u0639\u0646\u0627\u0639\u064A", "#a9dccb"],
  ["\u0645\u064A\u0646\u062A", "#d3f2e3"],
  ["\u0623\u062E\u0636\u0631 \u063A\u0627\u0645\u0642", "#17402f"],
  ["\u0632\u0645\u0631\u062F\u064A", "#0c7a5b"],
  ["\u0623\u062E\u0636\u0631", "#1f8a4c"],
  ["\u0639\u0634\u0628\u064A", "#5fb04a"],
  ["\u0623\u062E\u0636\u0631 \u0646\u064A\u0648\u0646", "#6bf04f"],
  ["\u0644\u064A\u0645\u0648\u0646\u064A", "#c5de52"],
  ["\u0641\u0633\u0641\u0648\u0631\u064A", "#e3ff3a"],
  ["\u0632\u064A\u062A\u064A", "#5c6238"],
  ["\u0643\u0627\u0643\u064A", "#8b8558"],
  ["\u062C\u064A\u0634\u064A", "#3b4527"],
  ["\u0645\u0631\u064A\u0645\u064A\u0629", "#a9b89a"],
  ["\u0641\u0633\u062A\u0642\u064A", "#cfdc9f"],
  ["\u0623\u0635\u0641\u0631", "#ffcf33"],
  ["\u0643\u0646\u0627\u0631\u064A", "#fff066"],
  ["\u062F\u0647\u0628\u064A", "#b88a1e"],
  ["\u062E\u0631\u062F\u0644\u064A", "#d49a1f"],
  ["\u0632\u0628\u062F\u064A", "#fbe7a1"],
  ["\u0645\u0627\u0646\u062C\u0627", "#ffab1f"],
  ["\u0628\u0631\u062A\u0642\u0627\u0644\u064A", "#ff7f2a"],
  ["\u0628\u0631\u062A\u0642\u0627\u0644\u064A \u0645\u062D\u0631\u0648\u0642", "#cf5a14"],
  ["\u0645\u0634\u0645\u0634\u064A", "#ffb37a"],
  ["\u062E\u0648\u062E\u064A", "#ffd2b8"],
  ["\u0637\u0648\u0628\u064A", "#b5532f"],
  ["\u062A\u0631\u0627\u0643\u0648\u062A\u0627", "#c9785a"],
  ["\u0646\u062D\u0627\u0633\u064A", "#8a3f22"],
  ["\u0623\u062D\u0645\u0631", "#d92a2f"],
  ["\u0623\u062D\u0645\u0631 \u0646\u0627\u0631\u064A", "#ff3b1f"],
  ["\u0646\u0628\u064A\u062A\u064A", "#6b1a2a"],
  ["\u0643\u0631\u0632\u064A", "#a5122e"],
  ["\u0639\u0646\u0627\u0628\u064A", "#4a1019"],
  ["\u0645\u0631\u062C\u0627\u0646\u064A", "#ff6b5c"],
  ["\u0633\u0644\u0645\u0648\u0646", "#ffa396"],
  ["\u0648\u0631\u062F\u064A", "#ff8fb1"],
  ["\u0628\u0645\u0628\u064A", "#ffc6d6"],
  ["\u0648\u0631\u062F\u064A \u0628\u0627\u0647\u062A", "#e3b1b4"],
  ["\u0645\u063A\u0628\u0631", "#b56b78"],
  ["\u0641\u0648\u0634\u064A\u0627", "#e0287d"],
  ["\u0628\u064A\u0646\u0643 \u0646\u064A\u0648\u0646", "#ff3fae"],
  ["\u0645\u0627\u062C\u0646\u062A\u0627", "#b0187f"],
  ["\u0628\u0646\u0641\u0633\u062C\u064A", "#6a3fc4"],
  ["\u0628\u0646\u0641\u0633\u062C\u064A \u063A\u0627\u0645\u0642", "#41217f"],
  ["\u0628\u0627\u0630\u0646\u062C\u0627\u0646\u064A", "#3b1f47"],
  ["\u0623\u0631\u062C\u0648\u0627\u0646\u064A", "#8d2fb0"],
  ["\u0644\u0627\u0641\u0646\u062F\u0631", "#c0aef0"],
  ["\u0644\u064A\u0644\u0643\u064A", "#e2d6fb"],
  ["\u0645\u0648\u0641", "#96719c"],
  ["\u0623\u0648\u0631\u0643\u064A\u062F", "#d58be0"],
  ["\u0623\u0632\u0631\u0642 \u0628\u0646\u0641\u0633\u062C\u064A", "#5a5bf0"],
];
var a5 = [
  ["hoopoe", "\u0627\u0644\u0647\u062F\u0647\u062F", "film", 1.3088],
  [
    "crocknight",
    "\u0627\u0644\u062A\u0645\u0633\u0627\u062D \u0627\u0644\u0641\u0627\u0631\u0633",
    "film",
    1.3853,
  ],
  ["cobra", "\u0627\u0644\u0643\u0648\u0628\u0631\u0627", "film", 0.8266],
  ["button", "\u0632\u0631\u0627\u0631", "film", 1.2903],
  ["robot", "\u0631\u0648\u0628\u0648\u062A", "film", 0.9281],
  ["wave", "\u0645\u0648\u062C\u0629", "film", 0.9109],
  ["count", "\u0627\u0644\u0643\u0648\u0646\u062A \u0637\u0631\u0628\u0648\u0634", "film", 1.2598],
  ["moth", "\u0623\u0628\u0648 \u062F\u0642\u064A\u0642", "film", 1.1679],
  ["volcano", "\u0628\u0631\u0643\u0627\u0646", "film", 1.3417],
  ["samurai", "\u0633\u0627\u0645\u0648\u0631\u0627\u064A", "film", 1.0649],
  ["pirate", "\u0627\u0644\u0642\u0631\u0635\u0627\u0646", "film", 0.8688],
  ["detective", "\u0627\u0644\u0645\u062D\u0642\u0642", "film", 0.8828],
  ["cowboy", "\u0643\u0627\u0648\u0628\u0648\u064A", "film", 0.9922],
  [
    "haunted",
    "\u0627\u0644\u0628\u064A\u062A \u0627\u0644\u0645\u0633\u0643\u0648\u0646",
    "film",
    1.1348,
  ],
  ["octopus", "\u0627\u0644\u0623\u062E\u0637\u0628\u0648\u0637", "film", 1.0207],
  ["flytuk", "\u062A\u0648\u0643\u062A\u0648\u0643 \u0637\u0627\u064A\u0631", "film", 0.7063],
  ["potion", "\u0627\u0644\u0625\u0643\u0633\u064A\u0631", "film", 1.8079],
  ["treasure", "\u0627\u0644\u0643\u0646\u0632", "film", 0.9844],
  ["popcorn", "\u0641\u0634\u0627\u0631", "film", 1.2774],
  ["clapper", "\u0643\u0644\u0627\u0643\u064A\u062A", "film", 1.0667],
  ["threed", "\u0646\u0636\u0627\u0631\u0629 \u0633\u064A\u0646\u0645\u0627", "film", 0.5672],
  ["reel", "\u0628\u0643\u0631\u0629 \u0641\u064A\u0644\u0645", "film", 0.7703],
  [
    "moviecam",
    "\u0643\u0627\u0645\u064A\u0631\u0627 \u0633\u064A\u0646\u0645\u0627",
    "film",
    1.2826,
  ],
  ["tickets", "\u062A\u0630\u0627\u0643\u0631", "film", 0.95],
  ["director", "\u0643\u0631\u0633\u064A \u0627\u0644\u0645\u062E\u0631\u062C", "film", 1.2379],
  ["projector", "\u0628\u0631\u0648\u062C\u064A\u0643\u062A\u0648\u0631", "film", 0.7359],
  ["masks", "\u0636\u062D\u0643 \u0648\u0639\u064A\u0627\u0637", "film", 0.75],
  ["goal", "\u062C\u0648\u0646", "ball", 0.7156],
  ["tennis", "\u062A\u0646\u0633", "ball", 1.1287],
  ["boxing", "\u0628\u0648\u0643\u0633", "ball", 1.2749],
  ["hoop", "\u0633\u0644\u0629", "ball", 1.0016],
  ["volley", "\u0643\u0648\u0631\u0629 \u0637\u0627\u064A\u0631\u0629", "ball", 1.0016],
  ["bike", "\u0639\u062C\u0644\u0629", "ball", 0.6625],
  ["pingpong", "\u0628\u064A\u0646\u062C \u0628\u0648\u0646\u062C", "ball", 1.0684],
  ["surf", "\u0633\u064A\u0631\u0641", "ball", 2.3881],
  ["cards", "\u0643\u0631\u0648\u062A \u0627\u0644\u062D\u0643\u0645", "ball", 0.875],
  ["football", "\u0643\u0648\u0631\u0629", "ball", 1],
  ["cup", "\u0643\u0627\u0633", "ball", 1.1307],
  ["boot", "\u062C\u0632\u0645\u0629 \u0643\u0648\u0631\u0629", "ball", 0.5625],
  ["glove", "\u062C\u0648\u0627\u0646\u062A\u064A", "ball", 1.3169],
  ["whistle", "\u0635\u0641\u0627\u0631\u0629", "ball", 0.6438],
  ["basket", "\u0643\u0648\u0631\u0629 \u0633\u0644\u0629", "ball", 1],
  ["medal", "\u0645\u064A\u062F\u0627\u0644\u064A\u0629", "ball", 1.6],
  ["fireball", "\u0643\u0648\u0631\u0629 \u0646\u0627\u0631", "ball", 0.9656],
  ["corner", "\u0639\u0644\u0645 \u0627\u0644\u0643\u0648\u0631\u0646\u0631", "ball", 0.9984],
  ["tower", "\u0628\u0631\u062C \u0627\u0644\u0642\u0627\u0647\u0631\u0629", "egypt", 2.3704],
  ["foulcart", "\u0639\u0631\u0628\u064A\u0629 \u0641\u0648\u0644", "egypt", 1.0526],
  ["koshary", "\u0643\u0634\u0631\u064A", "egypt", 0.825],
  ["falafel", "\u0641\u0644\u0627\u0641\u0644", "egypt", 0.925],
  ["kanaka", "\u0643\u0646\u0643\u0629", "egypt", 0.9125],
  ["tawla", "\u0637\u0627\u0648\u0644\u0629", "egypt", 0.8453],
  ["fanous", "\u0641\u0627\u0646\u0648\u0633", "egypt", 1.6842],
  ["lotus", "\u0644\u0648\u062A\u0633", "egypt", 0.825],
  ["tabla", "\u0637\u0628\u0644\u0629", "egypt", 1.5238],
  ["pyramid", "\u0627\u0644\u0647\u0631\u0645", "egypt", 0.6219],
  ["tuktuk", "\u062A\u0648\u0643\u062A\u0648\u0643", "egypt", 0.825],
  ["tarboush", "\u0637\u0631\u0628\u0648\u0634", "egypt", 0.9938],
  ["tea", "\u0634\u0627\u064A \u0628\u0646\u0639\u0646\u0627\u0639", "egypt", 1.658],
  ["camel", "\u062C\u0645\u0644", "egypt", 0.8547],
  ["oud", "\u0639\u0648\u062F", "egypt", 1.0207],
  ["felucca", "\u0641\u0644\u0648\u0643\u0629", "egypt", 1.147],
  ["palm", "\u0646\u062E\u0644\u0629", "egypt", 1.0273],
  ["scarab", "\u062C\u0639\u0631\u0627\u0646", "egypt", 0.9344],
  ["penguin", "\u0628\u0637\u0631\u064A\u0642", "pets", 1.2982],
  ["fox", "\u062A\u0639\u0644\u0628", "pets", 0.8859],
  ["panda", "\u0628\u0627\u0646\u062F\u0627", "pets", 1.1985],
  ["axolotl", "\u0623\u0643\u0633\u0648\u0644\u0648\u062A\u0644", "pets", 0.7063],
  ["turtle", "\u0633\u0644\u062D\u0641\u0629", "pets", 0.7297],
  ["parrot", "\u0628\u0628\u063A\u0627\u0621", "pets", 1.28],
  ["goldfish", "\u0633\u0645\u0643\u0629", "pets", 1.2167],
  ["snail", "\u062D\u0644\u0632\u0648\u0646", "pets", 0.6813],
  ["dino", "\u062F\u064A\u0646\u0627\u0635\u0648\u0631", "pets", 0.9656],
  ["cat", "\u0642\u0637\u0629", "pets", 1.0997],
  ["shiba", "\u0634\u064A\u0628\u0627", "pets", 1.0306],
  ["bear", "\u062F\u0628\u062F\u0648\u0628", "pets", 0.8438],
  ["bunny", "\u0623\u0631\u0646\u0628", "pets", 1.3853],
  ["frog", "\u0636\u0641\u062F\u0639", "pets", 0.9969],
  ["butterfly", "\u0641\u0631\u0627\u0634\u0629", "pets", 0.7594],
  ["whale", "\u062D\u0648\u062A", "pets", 0.8172],
  ["duck", "\u0628\u0637\u0629", "pets", 1.1388],
  ["tiger", "\u0646\u0645\u0631", "pets", 0.9641],
  ["croissant", "\u0643\u0631\u0648\u0627\u0633\u0648\u0646", "food", 0.8406],
  ["sushi", "\u0633\u0648\u0634\u064A", "food", 0.7281],
  ["donut", "\u062F\u0648\u0646\u0627\u062A", "food", 0.9984],
  ["icedcoffee", "\u0622\u064A\u0633 \u0643\u0648\u0641\u064A", "food", 1.6327],
  ["lemon", "\u0644\u064A\u0645\u0648\u0646", "food", 0.9594],
  ["mango", "\u0645\u0627\u0646\u062C\u0627", "food", 1.024],
  ["taco", "\u062A\u0627\u0643\u0648", "food", 0.8],
  ["popsicle", "\u0645\u0635\u0627\u0635\u0629", "food", 1.9453],
  ["ramen", "\u0631\u0627\u0645\u0646", "food", 1.0016],
  ["pizza", "\u0628\u064A\u062A\u0632\u0627", "food", 1.039],
  ["burger", "\u0628\u0631\u062C\u0631", "food", 0.9469],
  ["fries", "\u0628\u0637\u0627\u0637\u0633", "food", 1.219],
  ["strawberry", "\u0641\u0631\u0627\u0648\u0644\u0629", "food", 1.2379],
  ["cherry", "\u0643\u0631\u0632", "food", 0.9734],
  ["avocado", "\u0623\u0641\u0648\u0643\u0627\u062F\u0648", "food", 1.2851],
  ["icecream", "\u0622\u064A\u0633 \u0643\u0631\u064A\u0645", "food", 1.6368],
  ["boba", "\u0628\u0627\u0628\u0644 \u062A\u064A", "food", 1.3913],
  ["melon", "\u0628\u0637\u064A\u062E", "food", 1],
  ["daisy", "\u0623\u0642\u062D\u0648\u0627\u0646", "rose", 1.2574],
  ["tulip", "\u062A\u0648\u0644\u064A\u0628", "rose", 1.4128],
  ["roseflower", "\u0648\u0631\u062F\u0629", "rose", 1.3169],
  ["sunflower", "\u0639\u0628\u0627\u062F \u0627\u0644\u0634\u0645\u0633", "rose", 1.2929],
  ["mushroom", "\u0641\u0637\u0631", "rose", 1.1449],
  ["cactus", "\u0635\u0628\u0651\u0627\u0631", "rose", 1.4447],
  ["rainbow", "\u0642\u0648\u0633 \u0642\u0632\u062D", "rose", 0.6594],
  ["blossom", "\u0632\u0647\u0631 \u0627\u0644\u0643\u0631\u0632", "rose", 0.9688],
  ["clover", "\u0628\u0631\u0633\u064A\u0645", "rose", 1.1348],
  ["goose", "\u0648\u0632\u0629 \u0628\u0641\u064A\u0648\u0646\u0643\u0629", "cute", 1.2355],
  ["ballet", "\u0628\u0627\u0644\u064A\u0631\u064A\u0646\u0627", "cute", 1.1615],
  ["lipstick", "\u0631\u0648\u062C", "cute", 2.7119],
  ["pearl", "\u0644\u0624\u0644\u0624\u0629", "cute", 1.0702],
  ["mirror", "\u0645\u0631\u0627\u064A\u0629 \u0642\u0644\u0628", "cute", 1.4191],
  ["cupcake", "\u0643\u0628 \u0643\u064A\u0643", "cute", 1.3883],
  ["letter", "\u062C\u0648\u0627\u0628 \u062D\u0628", "cute", 0.7172],
  ["bow", "\u0641\u064A\u0648\u0646\u0643\u0629", "cute", 0.9313],
  ["heart", "\u0642\u0644\u0628", "cute", 0.8891],
  ["disco", "\u062F\u064A\u0633\u0643\u0648", "cute", 1.17],
  ["diamond", "\u0623\u0644\u0645\u0627\u0638\u0629", "cute", 0.9062],
  ["sparkle", "\u0644\u0645\u0639\u0629", "cute", 0.9969],
  ["crown", "\u062A\u0627\u062C", "cute", 0.7516],
  ["eye", "\u0639\u064A\u0646 \u0632\u0631\u0642\u0627", "cute", 1],
  ["cupid", "\u0642\u0644\u0628 \u0648\u0633\u0647\u0645", "cute", 0.8078],
  ["shades", "\u0646\u0636\u0627\u0631\u0629 \u0642\u0644\u0648\u0628", "cute", 0.4516],
  ["boombox", "\u0643\u0627\u0633\u064A\u062A \u0643\u0628\u064A\u0631", "street", 0.8547],
  ["guitar", "\u062C\u064A\u062A\u0627\u0631", "street", 2.2695],
  ["arcade", "\u0623\u0631\u0643\u064A\u062F", "street", 1.4884],
  ["roller", "\u0631\u0648\u0644\u0631 \u0633\u0643\u064A\u062A", "street", 1.1054],
  ["spray", "\u0633\u0628\u0631\u0627\u064A", "street", 1.3445],
  ["megaphone", "\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646", "street", 0.9625],
  ["scooter", "\u0633\u0643\u0648\u062A\u0631", "street", 1.0373],
  ["flame", "\u0644\u0647\u0628", "street", 1.2524],
  ["bolt", "\u0628\u0631\u0642", "street", 1.5842],
  ["dice", "\u0632\u0647\u0631", "street", 0.8562],
  ["cassette", "\u0634\u0631\u064A\u0637", "street", 0.6891],
  ["headphones", "\u0633\u0645\u0627\u0639\u0627\u062A", "street", 1.0306],
  ["vinyl", "\u0623\u0633\u0637\u0648\u0627\u0646\u0629", "street", 1],
  ["skate", "\u0633\u0643\u064A\u062A", "street", 0.6656],
  ["pad", "\u062F\u0631\u0627\u0639 \u0628\u0644\u0627\u064A", "street", 0.6391],
  ["sneaker", "\u0643\u0648\u062A\u0634\u064A", "street", 0.5219],
  ["rocket", "\u0635\u0627\u0631\u0648\u062E", "space", 1.0903],
  ["saturn", "\u0632\u062D\u0644", "space", 0.6281],
  ["helmet", "\u062E\u0648\u0630\u0629 \u0641\u0636\u0627\u0621", "space", 0.975],
  ["ufo", "\u0637\u0628\u0642 \u0637\u0627\u064A\u0631", "space", 0.9328],
  ["moon", "\u0642\u0645\u0631", "space", 1.0978],
  ["star", "\u0646\u062C\u0645\u0629", "space", 0.9766],
  ["sun", "\u0634\u0645\u0633", "space", 1.0016],
  ["alien", "\u0641\u0636\u0627\u0626\u064A", "space", 1.2851],
  ["comet", "\u0634\u0647\u0627\u0628", "space", 0.9078],
];
var n5 = new Map(),
  yh = /[\u0600-\u06ff]/,
  Ni = [
    ["words", "\u0643\u0644\u0627\u0645", ["words"]],
    ["film", "\u0633\u064A\u0646\u0645\u0627", ["film"]],
    ["ball", "\u0643\u0648\u0631\u0629", ["ball"]],
    ["egypt", "\u0645\u0635\u0631\u064A", ["egypt"]],
    [
      "nature",
      "\u062D\u064A\u0648\u0627\u0646\u0627\u062A \u0648\u0648\u0631\u062F",
      ["pets", "rose"],
    ],
    ["food", "\u0623\u0643\u0644", ["food"]],
    ["fun", "\u0633\u062A\u0631\u064A\u062A \u0648\u0641\u0636\u0627", ["street", "cute", "space"]],
  ],
  gh = [
    ["\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F", "#e5432d", "die"],
    ["OFFLINE", "#1b1b1f", "label"],
    [
      "\u0627\u0644\u0642\u0627\u0647\u0631\u0629/\u0663\u0660\u066B\u0660\u0664\xB0 \u0634\u0645\u0627\u0644",
      "#2d5bff",
      "stack",
    ],
    ["SLOW DOWN", "#ffc531", "tape"],
    ["\u0631\u0648\u0642\u0627\u0646", "#1f9d55", "pill"],
    ["07", "#e5432d", "varsity"],
    ["\u0646\u0648\u0633\u062A\u0627\u0644\u062C\u064A\u0627", "#6a3fc4", "die"],
    ["SIDE B", "#ff7f2a", "badge"],
    ["\u0645\u0634 \u062F\u0644\u0648\u0642\u062A\u064A", "#1b1b1f", "pill"],
    ["CAIRO", "#1f9d55", "varsity"],
    ["\u0628\u062D\u0631", "#2d5bff", "die"],
    ["AFTER/DARK", "#6a3fc4", "stack"],
    ["\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629", "#1fa7a3", "label"],
    ["NO SIGNAL", "#1b1b1f", "tape"],
    ["\u0647\u0627\u062F\u064A", "#ffc531", "badge"],
    ["1998", "#2d5bff", "varsity"],
    ["\u0639\u0644\u0649 \u0645\u0647\u0644\u0643", "#ff7f2a", "die"],
    ["TAKE/YOUR TIME", "#e5432d", "stack"],
    ["\u0633\u0643\u0648\u062A", "#e5432d", "label"],
    ["EST. 2026", "#1f9d55", "pill"],
    ["\u0634\u062A\u0627", "#1fa7a3", "badge"],
    ["EGYPT", "#e5432d", "die"],
    ["\u0628\u0639\u062F \u0646\u0635 \u0627\u0644\u0644\u064A\u0644", "#1b1b1f", "tape"],
    ["\u0644\u064A\u0644", "#6a3fc4", "varsity"],
  ],
  b8 = ["die", "label", "pill", "tape", "badge", "varsity"],
  wi = (t) => {
    let l = [1, 3, 5].map((e) => parseInt(t.slice(e, e + 2), 16) / 255);
    return 0.3 * l[0] + 0.59 * l[1] + 0.11 * l[2];
  },
  zi = "#1b1b1f",
  xi = "#ffffff";
function Lh(t, l, e = "die") {
  let a = "w:" + t + "|" + l + "|" + e;
  if (n5.has(a)) return n5.get(a);
  let n = (e === "stack" ? t.split("/") : [t.replace("/", " ")]).map((H) => ({
      t: H,
      ar: yh.test(H),
    })),
    u = document.createElement("canvas").getContext("2d"),
    i = n.map((H, U) => (U ? 74 : 200)),
    c = n.map((H, U) => (H.ar ? 0 : e === "die" ? -4 : U ? 9 : e === "varsity" ? 0 : 3)),
    f = n.map((H, U) => {
      ((u.font = `900 ${i[U]}px Thm`),
        (u.direction = H.ar ? "rtl" : "ltr"),
        (u.letterSpacing = c[U] + "px"));
      let B = u.measureText(H.t);
      return {
        L: B.actualBoundingBoxLeft,
        R: B.actualBoundingBoxRight,
        U: B.actualBoundingBoxAscent,
        D: B.actualBoundingBoxDescent,
      };
    });
  if (n[1]) {
    let H = f[0].L + f[0].R,
      U = f[1].L + f[1].R,
      B = Math.min(1.7, Math.max(0.5, H / U));
    i[1] *= B;
    for (let Z in f[1]) f[1][Z] *= B;
    c[1] *= B;
  }
  let o = 34,
    m = Math.max(...f.map((H) => H.L + H.R)),
    y = f.reduce((H, U) => H + U.U + U.D, 0) + o * (n.length - 1),
    s = e !== "die" && e !== "varsity",
    r = wi(l) > 0.62 ? zi : xi,
    C = { label: 58, pill: 84, tape: 74, badge: 0, stack: 54 }[e] || 0,
    x = { label: 44, pill: 46, tape: 38, badge: 0, stack: 48 }[e] || 0,
    b = m + C * 2,
    h = y + x * 2;
  e === "badge" && ((b = Math.max(m + 130, 360)), (h = Math.max(y + 150, b * 0.78)));
  let d = Math.max(b, h),
    v = Math.max(9, (d * 0.034) / (1 - 0.068)),
    L = e === "varsity" ? d * 0.038 : 0,
    w = v + L + 4,
    _ = Math.min(3, 820 / (d + w * 2)),
    N = document.createElement("canvas"),
    p = b + w * 2,
    E = h + w * 2;
  ((N.width = Math.ceil(p * _)), (N.height = Math.ceil(E * _)));
  let S = N.getContext("2d");
  (S.scale(_, _), (S.lineJoin = S.lineCap = "round"));
  let D = (H) => {
      let U = (E - y) / 2;
      n.forEach((B, Z) => {
        let R = f[Z];
        ((S.font = `900 ${i[Z]}px Thm`),
          (S.direction = B.ar ? "rtl" : "ltr"),
          (S.letterSpacing = c[Z] + "px"),
          H(B.t, (p - R.L - R.R) / 2 + R.L, U + R.U),
          (U += R.U + R.D + o));
      });
    },
    j = (H) => {
      let U = b + H * 2,
        B = h + H * 2,
        Z = w - H,
        R = w - H;
      if ((S.beginPath(), e === "badge")) S.ellipse(p / 2, E / 2, U / 2, B / 2, 0, 0, 7);
      else if (e === "tape") {
        let Et = B / 7;
        (S.moveTo(Z, R), S.lineTo(Z + U, R));
        for (let st = 0; st < 7; st++)
          (S.lineTo(Z + U + (st & 1 ? 0 : -Et * 0.55), R + Et * (st + 0.5)),
            S.lineTo(Z + U, R + Et * (st + 1)));
        S.lineTo(Z, R + B);
        for (let st = 7; st > 0; st--)
          (S.lineTo(Z + (st & 1 ? Et * 0.55 : 0), R + Et * (st - 0.5)),
            S.lineTo(Z, R + Et * (st - 1)));
        S.closePath();
      } else S.roundRect(Z, R, U, B, e === "pill" ? B / 2 : 46 + H);
    };
  if (s) {
    let H = wi(l) > 0.97 ? zi : xi;
    ((S.fillStyle = H),
      e === "tape"
        ? (j(0), (S.strokeStyle = H), (S.lineWidth = v * 2), S.stroke(), S.fill())
        : (j(v), S.fill()),
      (S.fillStyle = l),
      j(0),
      S.fill(),
      e === "badge" &&
        ((S.strokeStyle = r),
        (S.lineWidth = 9),
        S.beginPath(),
        S.ellipse(p / 2, E / 2, b / 2 - 26, h / 2 - 26, 0, 0, 7),
        S.stroke()),
      (S.fillStyle = r),
      D((U, B, Z) => S.fillText(U, B, Z)));
  } else {
    let H = wi(l) > 0.82 ? zi : xi,
      U = L ? (wi(l) > 0.82 ? "#e5432d" : zi) : H;
    ((S.strokeStyle = S.fillStyle = H),
      (S.lineWidth = (v + L) * 2),
      D((B, Z, R) => {
        (S.strokeText(B, Z, R), S.fillText(B, Z, R));
      }),
      Ch(S, N, (v + L) * _),
      S.setTransform(_, 0, 0, _, 0, 0),
      L &&
        ((S.strokeStyle = U),
        (S.lineWidth = L * 2),
        D((B, Z, R) => S.strokeText(B, Z, R)),
        (S.strokeStyle = xi),
        (S.lineWidth = L * 0.8),
        D((B, Z, R) => S.strokeText(B, Z, R))),
      (S.fillStyle = l),
      D((B, Z, R) => S.fillText(B, Z, R)));
  }
  let G = { src: a, canvas: N, asp: N.height / N.width, text: t.replace("/", " "), color: l };
  return (n5.set(a, G), G);
}
function Ch(t, l, e) {
  let a = Math.max(1, Math.round(e / 3)),
    n = Math.ceil(l.width / a),
    u = Math.ceil(l.height / a),
    i = document.createElement("canvas");
  ((i.width = n), (i.height = u));
  let c = i.getContext("2d", { willReadFrequently: !0 });
  c.drawImage(l, 0, 0, n, u);
  let f = c.getImageData(0, 0, n, u),
    o = f.data,
    m = new Uint8Array(n * u),
    y = [];
  for (let s = 0; s < n; s++) y.push(s, (u - 1) * n + s);
  for (let s = 0; s < u; s++) y.push(s * n, s * n + n - 1);
  for (; y.length;) {
    let s = y.pop();
    if (m[s] || o[s * 4 + 3] > 120) continue;
    m[s] = 1;
    let r = s % n;
    (r && y.push(s - 1),
      r < n - 1 && y.push(s + 1),
      s >= n && y.push(s - n),
      s < n * (u - 1) && y.push(s + n));
  }
  for (let s = 0; s < n * u; s++)
    !m[s] &&
      o[s * 4 + 3] <= 120 &&
      (t.save(),
      t.setTransform(1, 0, 0, 1, 0, 0),
      t.fillRect((s % n) * a - 1, ((s / n) | 0) * a - 1, a + 2, a + 2),
      t.restore());
}
var S8 = Object.fromEntries(
    a5.map(([t, l, e, a]) => [
      t,
      { src: `s/${t}.webp`, thumb: `s/${t}-t.webp`, asp: a, name: l, cat: e, id: t },
    ]),
  ),
  s1 = (t) => (t.startsWith("w:") ? Lh(...t.slice(2).split("|")) : S8[t]),
  u5 = (t) => (t.startsWith("w:") ? t.slice(2).split("|")[0].replace("/", " ") : S8[t].name),
  i5 = (t) =>
    t === "words"
      ? gh.map((l) => "w:" + l.join("|"))
      : Ni.find((l) => l[0] === t)[2]
          .flatMap((l) => a5.filter((e) => e[2] === l))
          .map((l) => l[0]);
var vu = (t) => [1, 3, 5].map((l) => parseInt(t.slice(l, l + 2), 16)),
  T8 = (t, l) => (
    (t = vu(t)),
    (l = vu(l)),
    Math.hypot((t[0] - l[0]) * 0.6, t[1] - l[1], (t[2] - l[2]) * 0.5)
  ),
  ph = (t) => {
    let l = vu(t);
    return 0.3 * l[0] + 0.59 * l[1] + 0.11 * l[2];
  },
  bh = { geese: ["#6fb1f2"], swans: ["#ff8fb8"] },
  Ve = (t, l) => {
    let e = [];
    return Qe[t].inks.map((a) => {
      let n = a;
      return (
        T8(n, l) < 62 &&
          (n = [
            ...(bh[t] || []),
            ph(l) > 140 ? "#1b1b1f" : "#ffffff",
            "#2d5bff",
            "#ffc531",
            "#e5432d",
          ].find((u) => T8(u, l) >= 62 && !e.includes(u))),
        e.push(n),
        n
      );
    });
  },
  c5 = new Map(),
  Ka = 148,
  Sh = (t) => (
    c5.has(t) || c5.set(t, wu(t, Ka).getContext("2d").getImageData(0, 0, Ka, Ka).data),
    c5.get(t)
  ),
  Ja = [],
  E8 = 0,
  M8 = () => {
    let t = performance.now();
    for (; Ja.length && performance.now() - t < 6;) {
      let [l, e, a, n] = Ja.shift();
      if (!l.isConnected) continue;
      let u = Sh(e),
        i = vu(a),
        c = n.concat("#000000", "#000000").slice(0, 3).map(vu),
        f = l.getContext("2d"),
        o = f.createImageData(Ka, Ka),
        m = o.data;
      for (let y = 0; y < m.length; y += 4) {
        let s = 255 - u[y] - u[y + 1] - u[y + 2];
        for (let r = 0; r < 3; r++)
          m[y + r] = (i[r] * s + c[0][r] * u[y] + c[1][r] * u[y + 1] + c[2][r] * u[y + 2]) / 255;
        m[y + 3] = 255;
      }
      f.putImageData(o, 0, 0);
    }
    E8 = Ja.length ? requestAnimationFrame(M8) : 0;
  },
  w8 = (t, l, e, a) => {
    let n = Ja.findIndex((u) => u[0] === t);
    (n >= 0 && Ja.splice(n, 1), Ja.push([t, l, e, a]), (E8 ||= requestAnimationFrame(M8)));
  },
  f5 = Ka;
var z8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M6.87348 7.87351C9.01606 5.73093 12.1674 5.20915 14.8007 6.31053L15.9309 5.18031C12.6515 3.53123 8.55119 4.07447 5.81282 6.81285C2.39573 10.2299 2.39573 15.7701 5.81282 19.1872C9.2299 22.6043 14.7701 22.6043 18.1872 19.1872C20.1746 17.1998 21.0057 14.4934 20.6819 11.9074C20.6304 11.4964 20.2555 11.2049 19.8445 11.2564C19.4335 11.3078 19.142 11.6827 19.1935 12.0937C19.4622 14.2401 18.7727 16.4803 17.1265 18.1266C14.2952 20.9579 9.70478 20.9579 6.87348 18.1266C4.04217 15.2953 4.04217 10.7048 6.87348 7.87351Z" clip-rule="evenodd" opacity=".5"/><path fill="currentColor" d="M18.7212 4.20119C18.7212 3.89785 18.5384 3.62437 18.2582 3.50828C17.9779 3.3922 17.6553 3.45637 17.4408 3.67086L15.9314 5.18028L14.8012 6.3105L13.1982 7.9135C12.9837 8.128 12.9195 8.45059 13.0356 8.73085C13.1517 9.0111 13.4252 9.19383 13.7285 9.19383H17.9712C18.3854 9.19383 18.7212 8.85805 18.7212 8.44383V4.20119Z"/></svg>';
var x8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M5.77667 18.265V10.2955C5.77667 9.61172 5.77667 9.26982 5.64528 8.96928C5.51389 8.66875 5.26714 8.44624 4.77364 8.00123L4.58835 7.83416C3.53212 6.8817 3.004 6.40548 3.00003 5.71612C2.99605 5.02677 3.46446 4.59391 4.40129 3.72818C4.5431 3.59713 4.68359 3.47455 4.81923 3.36582C5.29062 2.98797 5.95689 2.57442 6.46683 2.27565C6.944 1.99609 7.50458 1.93167 8.03445 2.07103L8.52454 2.19993C8.91264 2.302 9.25065 2.5526 9.47256 2.90278C10.0737 3.85146 11.0369 4.32581 12 4.32581V22C10.5325 22 9.27582 21.8521 8.28392 21.6696C7.21092 21.4723 6.67443 21.3736 6.22555 20.8116C5.77667 20.2497 5.77667 19.5881 5.77667 18.265Z" clip-rule="evenodd"/><path fill="currentColor" d="M18.2233 18.265V10.2955C18.2233 9.61172 18.2233 9.26982 18.3547 8.96928C18.4861 8.66875 18.7329 8.44624 19.2264 8.00123L19.4116 7.83416C20.4679 6.8817 20.996 6.40547 21 5.71612C21.004 5.02677 20.5355 4.59391 19.5987 3.72818C19.4569 3.59713 19.3164 3.47455 19.1808 3.36582C18.7094 2.98797 18.0431 2.57442 17.5332 2.27565C17.056 1.99609 16.4954 1.93167 15.9656 2.07103L15.4755 2.19993C15.0874 2.302 14.7493 2.5526 14.5274 2.90278C13.9263 3.85146 12.9631 4.32581 12 4.32581V22C13.4675 22 14.7242 21.8521 15.7161 21.6696C16.7891 21.4723 17.3256 21.3736 17.7745 20.8116C18.2233 20.2497 18.2233 19.5881 18.2233 18.265Z" opacity=".5"/></svg>';
var N8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M6 2C8.20914 2 10 3.79086 10 6V7.90039L13.2842 4.61621C14.8627 3.03793 17.4215 3.03792 19 4.61621C20.5551 6.17129 20.5815 8.68397 19.0596 10.2715L13.2217 16.3613L9.24805 20.3359C9.25891 20.3209 9.26766 20.3043 9.27832 20.2891C8.55516 21.3228 7.35733 22 6 22C3.79086 22 2 20.2091 2 18V6C2 3.79086 3.79086 2 6 2Z" clip-rule="evenodd" opacity=".5"/><path fill="currentColor" d="M13.2842 4.61609C14.8627 3.03788 17.4215 3.03788 19 4.61609C20.5551 6.17117 20.5815 8.68482 19.0596 10.2723L13.2217 16.3612L9.24707 20.3358C9.72057 19.6786 10 18.8717 10 17.9999V7.90027L13.2842 4.61609Z" opacity=".5"/><path fill="currentColor" d="M17.8994 14C20.1086 14 21.8994 15.7909 21.8994 18C21.8994 20.2091 20.1086 22 17.8994 22H6C7.35277 22 8.54757 21.3277 9.27148 20.2998C9.26322 20.3115 9.25643 20.3243 9.24805 20.3359L13.2217 16.3613L15.4863 14H17.8994Z"/><path fill="currentColor" d="M6 17C6.55228 17 7 17.4477 7 18C7 18.5523 6.55228 19 6 19C5.44772 19 5 18.5523 5 18C5 17.4477 5.44772 17 6 17Z"/></svg>';
var O8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M22 12C22 16.714 21.9997 19.0711 20.5352 20.5361C19.0707 21.9999 16.7137 22 12 22V12H22Z"/><path fill="currentColor" d="M12 12H2C2 7.286 2.00034 4.92887 3.46484 3.46387C4.92926 2.00011 7.28626 2 12 2V12Z"/><g fill="currentColor" opacity=".5"><path d="M12 12V22C7.28626 22 4.92926 21.9999 3.46484 20.5361C2.00034 19.0711 2 16.714 2 12H12Z"/><path d="M12 2C16.7137 2 19.0707 2.00011 20.5352 3.46387C21.9997 4.92887 22 7.286 22 12H12V2Z"/></g></svg>';
var A8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M22 12C22 12.4857 21.8312 12.9458 21.5537 13.3389C21.5148 13.3939 21.4737 13.4477 21.4307 13.5C21.3714 13.5721 21.3085 13.6417 21.2422 13.708L13.708 21.2422C13.6417 21.3085 13.5721 21.3714 13.5 21.4307C13.4477 21.4737 13.3939 21.5148 13.3389 21.5537C12.9458 21.8312 12.4857 22 12 22C12 21.4484 11.9999 20.9513 12.0029 20.5C12.0121 19.1389 12.0481 18.1945 12.1953 17.4297C12.1756 17.5323 12.1586 17.6384 12.1426 17.748C12.0952 17.7492 12.0476 17.75 12 17.75C10.7151 17.75 9.52608 17.3232 8.55371 16.6025C8.22102 16.3559 8.15099 15.8865 8.39746 15.5537C8.64407 15.221 9.11354 15.151 9.44629 15.3975C10.1746 15.9373 11.0541 16.25 12 16.25C12.1964 16.25 12.3902 16.2362 12.5801 16.21C12.5692 16.2351 12.5585 16.2608 12.5479 16.2861C13.3126 14.4676 14.8138 13.0486 16.6885 12.3926C17.5893 12.0775 18.6665 12.0152 20.5 12.0029C20.9513 11.9999 21.4484 12 22 12Z" clip-rule="evenodd"/><path fill="currentColor" d="M9 9C9.55228 9 10 9.67157 10 10.5C10 11.3284 9.55228 12 9 12C8.44771 12 8 11.3284 8 10.5C8 9.67157 8.44771 9 9 9Z"/><path fill="currentColor" d="M15 9C15.5523 9 16 9.67157 16 10.5C16 11.3284 15.5523 12 15 12C14.4477 12 14 11.3284 14 10.5C14 9.67157 14.4477 9 15 9Z"/><path fill="currentColor" d="M12 2C17.5228 2 22 6.47715 22 12C21.4484 12 20.9513 12 20.5 12.003C18.6662 12.0153 17.5889 12.0776 16.688 12.3928C14.6773 13.0964 13.0964 14.6773 12.3928 16.688C12.0776 17.5889 12.0153 18.6662 12.003 20.5C12 20.9513 12 21.4484 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2Z" opacity=".5"/></svg>';
var _8 = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M16.9 7.1c3.600 1.200 5.100 4.900 2.600 7.300-2.400 2.300-6 1-6.400 3.600-.4 2.500 3 3.700 7.300 2.700" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" opacity=".5"/><path fill="currentColor" fill-rule="evenodd" transform="rotate(45 12 12)" d="M12-1.700a2.700 2.700 0 0 1 2.700 2.700v4.700l-1.800 18.600a.9.9 0 0 1-1.800 0L9.300 5.700V1A2.700 2.700 0 0 1 12-1.700Zm0 2.200a.95.950 0 0 0-.95.950v3.600a.95.950 0 0 0 1.900 0v-3.600A.95.950 0 0 0 12 .5Z"/></svg>
`;
var D8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M9.42578 11.4815C9.83777 11.4383 10.2049 11.7548 10.2461 12.1885L10.7461 17.4522C10.7871 17.8858 10.4862 18.2721 10.0742 18.3154C9.66223 18.3586 9.29511 18.0421 9.25391 17.6084L8.75391 12.3457C8.71269 11.9119 9.01362 11.5248 9.42578 11.4815Z"/><path fill="currentColor" d="M14.5742 11.4815C14.9864 11.5248 15.2873 11.9119 15.2461 12.3457L14.7461 17.6084C14.7049 18.0422 14.3378 18.3586 13.9258 18.3154C13.5138 18.2721 13.2129 17.8858 13.2539 17.4522L13.7539 12.1885C13.7951 11.7548 14.1623 11.4384 14.5742 11.4815Z"/><path fill="currentColor" d="M13.7393 2.00002C13.9618 1.99986 14.1558 1.99998 14.3389 2.03322C15.0621 2.16462 15.688 2.67737 16.0264 3.41603C16.112 3.60305 16.1729 3.8126 16.2432 4.05275L16.3584 4.44435C16.3778 4.51052 16.383 4.52913 16.3877 4.54396C16.5678 5.11018 17.1279 5.49355 17.6572 5.50881H20.2285C20.6545 5.50881 20.9999 5.90141 21 6.38576C21 6.87022 20.6546 7.26271 20.2285 7.26271H3.77148C3.34544 7.26271 3 6.87022 3 6.38576C3.00011 5.90141 3.3455 5.50881 3.77148 5.50881H6.43555C6.9649 5.49355 7.43218 5.11018 7.6123 4.54396C7.61702 4.52913 7.6222 4.51055 7.6416 4.44435L7.75684 4.05275C7.82709 3.8126 7.88799 3.60305 7.97363 3.41603C8.31193 2.67739 8.93792 2.16467 9.66113 2.03322C9.84415 1.99999 10.0383 1.99986 10.2607 2.00002H13.7393Z"/><path fill="currentColor" d="M11.5956 22.0001H12.4044C15.1871 22.0001 16.5785 22.0001 17.4831 21.1142C18.3878 20.2283 18.4803 18.7751 18.6654 15.8686L18.9321 11.6807C19.0326 10.1037 19.0828 9.31524 18.6289 8.81558C18.1751 8.31592 17.4087 8.31592 15.876 8.31592H8.12405C6.59127 8.31592 5.82488 8.31592 5.37105 8.81558C4.91722 9.31524 4.96744 10.1037 5.06788 11.6807L5.33459 15.8686C5.5197 18.7751 5.61225 20.2283 6.51689 21.1142C7.42153 22.0001 8.81289 22.0001 11.5956 22.0001Z" opacity=".5"/></svg>';
var H8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6.59961 11.3974C6.59961 8.67119 6.59961 7.3081 7.44314 6.46118C8.28667 5.61426 9.64432 5.61426 12.3596 5.61426H15.2396C17.9549 5.61426 19.3125 5.61426 20.1561 6.46118C20.9996 7.3081 20.9996 8.6712 20.9996 11.3974V16.2167C20.9996 18.9429 20.9996 20.306 20.1561 21.1529C19.3125 21.9998 17.9549 21.9998 15.2396 21.9998H12.3596C9.64432 21.9998 8.28667 21.9998 7.44314 21.1529C6.59961 20.306 6.59961 18.9429 6.59961 16.2167V11.3974Z"/><path fill="currentColor" d="M4.17157 3.17157C3 4.34315 3 6.22876 3 10V12C3 15.7712 3 17.6569 4.17157 18.8284C4.78913 19.446 5.6051 19.738 6.79105 19.8761C6.59961 19.0353 6.59961 17.8796 6.59961 16.2167V11.3974C6.59961 8.6712 6.59961 7.3081 7.44314 6.46118C8.28667 5.61426 9.64432 5.61426 12.3596 5.61426H15.2396C16.8915 5.61426 18.0409 5.61426 18.8777 5.80494C18.7403 4.61146 18.4484 3.79154 17.8284 3.17157C16.6569 2 14.7712 2 11 2C7.22876 2 5.34315 2 4.17157 3.17157Z" opacity=".5"/></svg>';
var U8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" opacity=".5"><path d="M22 5.88659V18.1138C22 19.816 22 20.6671 21.4576 20.9462C20.9152 21.2253 20.2226 20.7307 18.8375 19.7413L17.2563 18.6118C16.6404 18.1719 16.3325 17.952 16.1663 17.6289C16 17.3059 16 16.9275 16 16.1706V7.82978C16 7.07295 16 6.69453 16.1662 6.37148C16.3325 6.04843 16.6404 5.82848 17.2563 5.38858L18.8375 4.25912C20.2226 3.26977 20.9152 2.77509 21.4576 3.05423C22 3.33337 22 4.18444 22 5.88659Z"/><path d="M2 5.88659L2 18.1138C2 19.816 2 20.6671 2.54242 20.9462C3.08484 21.2253 3.77738 20.7307 5.16248 19.7413L6.74372 18.6118C7.35957 18.1719 7.6675 17.952 7.83375 17.6289C8 17.3059 8 16.9275 8 16.1706L8 7.82978C8 7.07295 8 6.69453 7.83375 6.37148C7.6675 6.04843 7.35957 5.82848 6.74372 5.38858L5.16248 4.25912C3.77738 3.26977 3.08484 2.7751 2.54242 3.05423C2 3.33337 2 4.18445 2 5.88659Z"/></g><path fill="currentColor" fill-rule="evenodd" d="M12 22.75C11.5858 22.75 11.25 22.4142 11.25 22L11.25 18C11.25 17.5858 11.5858 17.25 12 17.25C12.4142 17.25 12.75 17.5858 12.75 18L12.75 22C12.75 22.4142 12.4142 22.75 12 22.75ZM12 14.75C11.5858 14.75 11.25 14.4142 11.25 14L11.25 10C11.25 9.58579 11.5858 9.25 12 9.25C12.4142 9.25 12.75 9.58579 12.75 10L12.75 14C12.75 14.4142 12.4142 14.75 12 14.75ZM12 6.75C11.5858 6.75 11.25 6.41421 11.25 6L11.25 2C11.25 1.58579 11.5858 1.25 12 1.25C12.4142 1.25 12.75 1.58579 12.75 2L12.75 6C12.75 6.41421 12.4142 6.75 12 6.75Z" clip-rule="evenodd"/></svg>';
var R8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" opacity=".5"><path d="M4.9788 14.685C2.9929 13.891 2 13.494 2 13C2 12.506 2.9929 12.109 4.9788 11.315L7.7873 10.192C9.7732 9.397 10.7661 9 12 9C13.2339 9 14.2268 9.397 16.2127 10.192L19.0212 11.315C21.0071 12.109 22 12.506 22 13C22 13.494 21.0071 13.891 19.0212 14.685L16.2127 15.808C14.2268 16.603 13.2339 17 12 17C10.7661 17 9.7732 16.603 7.7873 15.808L4.9788 14.685Z"/><path fill-rule="evenodd" d="M2 13C2 13.494 2.9929 13.891 4.9788 14.685L7.7873 15.808C9.7732 16.603 10.7661 17 12 17C13.2339 17 14.2268 16.603 16.2127 15.808L19.0212 14.685C21.0071 13.891 22 13.494 22 13C22 12.506 21.0071 12.109 19.0212 11.315L16.2127 10.192C14.2268 9.397 13.2339 9 12 9C10.7661 9 9.7732 9.397 7.7873 10.192L4.9788 11.315C2.9929 12.109 2 12.506 2 13Z" clip-rule="evenodd"/></g><path fill="currentColor" d="M19.0215 15.3155C21.0071 16.1093 22 16.5061 22 17C22 17.494 21.0071 17.8907 19.0215 18.6846L16.2129 19.8076C14.227 20.6026 13.2339 21 12 21C10.7661 21 9.77301 20.6026 7.78711 19.8076L4.97852 18.6846C2.99288 17.8907 2 17.494 2 17C2.00003 16.5061 2.9929 16.1093 4.97852 15.3155L5.76562 15L7.78711 15.8076C9.77301 16.6026 10.7661 17 12 17C13.2339 17 14.227 16.6026 16.2129 15.8076L18.2344 15L19.0215 15.3155Z"/><path fill="currentColor" d="M11.4697 2.47073C11.7626 2.17773 12.2374 2.17773 12.5303 2.47073L15.5303 5.47073C15.823 5.76374 15.8231 6.23737 15.5303 6.5303C15.2374 6.82328 14.7626 6.82329 14.4697 6.5303L12.75 4.81057V12C12.75 12.414 12.4142 12.75 12 12.75C11.6118 12.75 11.2925 12.4551 11.2539 12.0772L11.25 12V4.81057L9.53027 6.5303L9.47363 6.58205C9.17903 6.82205 8.74433 6.8053 8.46973 6.5303C8.19518 6.25632 8.17775 5.82138 8.41797 5.52639L8.46973 5.47073L11.4697 2.47073Z"/></svg>';
var B8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M3 14.25C3.41421 14.25 3.75 14.5858 3.75 15C3.75 16.4354 3.75159 17.4365 3.85315 18.1919C3.9518 18.9257 4.13225 19.3142 4.40901 19.591C4.68577 19.8678 5.07435 20.0482 5.80812 20.1469C6.56347 20.2484 7.56459 20.25 9 20.25H15C16.4354 20.25 17.4365 20.2484 18.1919 20.1469C18.9257 20.0482 19.3142 19.8678 19.591 19.591C19.8678 19.3142 20.0482 18.9257 20.1469 18.1919C20.2484 17.4365 20.25 16.4354 20.25 15C20.25 14.5858 20.5858 14.25 21 14.25C21.4142 14.25 21.75 14.5858 21.75 15V15.0549C21.75 16.4225 21.75 17.5248 21.6335 18.3918C21.5125 19.2919 21.2536 20.0497 20.6517 20.6516C20.0497 21.2536 19.2919 21.5125 18.3918 21.6335C17.5248 21.75 16.4225 21.75 15.0549 21.75H8.94513C7.57754 21.75 6.47522 21.75 5.60825 21.6335C4.70814 21.5125 3.95027 21.2536 3.34835 20.6517C2.74643 20.0497 2.48754 19.2919 2.36652 18.3918C2.24996 17.5248 2.24998 16.4225 2.25 15.0549C2.25 15.0366 2.25 15.0183 2.25 15C2.25 14.5858 2.58579 14.25 3 14.25Z" opacity=".5"/><path d="M12 16.75C12.2106 16.75 12.4114 16.6615 12.5535 16.5061L16.5535 12.1311C16.833 11.8254 16.8118 11.351 16.5061 11.0715C16.2004 10.792 15.726 10.8132 15.4465 11.1189L12.75 14.0682V3C12.75 2.58579 12.4142 2.25 12 2.25C11.5858 2.25 11.25 2.58579 11.25 3V14.0682L8.55353 11.1189C8.27403 10.8132 7.79963 10.792 7.49393 11.0715C7.18823 11.351 7.16698 11.8254 7.44648 12.1311L11.4465 16.5061C11.5886 16.6615 11.7894 16.75 12 16.75Z"/></g></svg>';
var Z8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M2 12C2 10.7632 2 9.68872 2.02644 8.75H21.9736C22 9.68872 22 10.7632 22 12C22 16.714 22 19.071 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.071 2 16.714 2 12Z" clip-rule="evenodd" opacity=".5"/><path fill="currentColor" d="M10.5 11.6045C11.0004 11.2866 11.6716 11.719 13.0137 12.585C14.3377 13.4392 15 13.8666 15 14.5C15 15.1334 14.3377 15.5608 13.0137 16.415C11.6716 17.281 11.0004 17.7134 10.5 17.3955C9.99968 17.0776 10 16.2185 10 14.5C10 12.7815 9.99968 11.9224 10.5 11.6045Z"/><path fill="currentColor" d="M6.59766 7.25H2.10352C2.25076 5.48602 2.60632 4.32249 3.46387 3.46484C4.7162 2.21251 6.62118 2.03116 10.0947 2.00488L6.59766 7.25Z"/><path fill="currentColor" d="M11.999 2C13.8441 2 15.3284 2.00009 16.5391 2.08789L13.0977 7.25H8.40039L11.9004 2H11.999Z"/><path fill="currentColor" d="M18.1982 2.30371C19.1919 2.51314 19.9379 2.86754 20.5352 3.46484C21.3926 4.32248 21.7483 5.48613 21.8955 7.25H14.9004L18.1982 2.30371Z"/></svg>';
var Y8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" opacity=".5"/><path fill="currentColor" d="M15.658 3.22334L14.3376 4.15456C13.6404 4.6463 13.1571 4.98717 12.7387 5.17554V9.57381L14.2887 10.7593L18.3858 9.0626C18.4193 8.60569 18.5719 8.03567 18.7915 7.21528L19.2095 5.65341L19.3212 5.20978C20.9695 6.99304 21.9769 9.37874 21.9769 12C21.9769 12.1971 21.9712 12.3929 21.96 12.5872L20.4493 11.5886C19.7353 11.1166 19.2411 10.79 18.9132 10.4677L14.7009 12.2121L14.1186 14.0986L16.6986 17.0828C17.146 17 17.7315 17 18.5696 17H20.6406C19.2551 19.3979 16.9037 21.1663 14.1189 21.772L14.1917 21.5L14.7793 19.7351C15.0515 18.9175 15.2394 18.3531 15.4674 17.9522L12.9151 15H11.0415L8.71853 17.9583C8.9449 18.3588 9.13229 18.9216 9.40314 19.7351L9.99076 21.5L10.0999 21.8215C7.20965 21.2678 4.76172 19.467 3.33628 17H5.61279C6.45913 17 7.04778 17 7.49688 17.0852L9.85371 14.0838L9.27685 12.2149L5.12864 10.4667C4.8008 10.7893 4.30632 11.1161 3.59168 11.5885L2.04097 12.6136L2.01944 12.6289C2.00654 12.421 2 12.2112 2 12C2 9.35924 3.02243 6.95755 4.69259 5.17007L4.8315 5.65332L5.24951 7.21519C5.46881 8.03457 5.62126 8.60419 5.65502 9.06081L9.68715 10.7601L11.2387 9.57341V5.15773C10.8253 4.96004 10.3502 4.60934 9.66562 4.10403L8.16997 3L7.9628 2.84539C9.19428 2.30182 10.5562 2 11.9885 2C13.436 2 14.8117 2.30828 16.0534 2.86285L15.658 3.22334Z"/></svg>';
var q8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M9.60601 6.5625C10.3721 6.5625 10.5197 6.40636 12 6.40636C13.4804 6.40636 13.6279 6.5625 14.394 6.5625C15.0324 6.5625 16.9477 5.00011 17.9053 5.00011C18.8629 5.00011 19.9801 5.56261 19.9801 7.18761V9.0625C19.9781 9.55469 19.7993 11.0634 19.0993 10.6602C20.2113 11.9744 19.98 13.5815 19.9801 15C19.9801 18.9062 14.7132 20 12 20C9.28677 20 4.01994 18.9062 4.01994 15C4.01995 13.5815 3.78875 11.9744 4.90066 10.6602C4.20072 11.0634 4.02188 9.55469 4.01995 9.0625V7.1875C4.01995 5.5625 5.13715 5 6.09476 5C7.05236 5 8.9676 6.5625 9.60601 6.5625Z" opacity=".5"/><path fill="currentColor" d="M9.01622 12.0625C8.52738 12.0625 8.20149 12.38 8.03646 12.6464C7.86433 12.9243 7.78235 13.2612 7.78235 13.5938C7.78235 13.9263 7.86433 14.2632 8.03646 14.5411C8.20149 14.8075 8.52738 15.125 9.01622 15.125C9.50506 15.125 9.83095 14.8075 9.99598 14.5411C10.1681 14.2632 10.2501 13.9263 10.2501 13.5938C10.2501 13.2612 10.1681 12.9243 9.99598 12.6464C9.83095 12.38 9.50506 12.0625 9.01622 12.0625Z"/><path fill="currentColor" d="M14.0365 12.6464C14.2015 12.38 14.5274 12.0625 15.0162 12.0625C15.5051 12.0625 15.831 12.38 15.996 12.6464C16.1681 12.9243 16.2501 13.2612 16.2501 13.5938C16.2501 13.9263 16.1681 14.2632 15.996 14.5411C15.831 14.8075 15.5051 15.125 15.0162 15.125C14.5274 15.125 14.2015 14.8075 14.0365 14.5411C13.8643 14.2632 13.7823 13.9263 13.7823 13.5938C13.7823 13.2612 13.8643 12.9243 14.0365 12.6464Z"/><path fill="currentColor" fill-rule="evenodd" d="M11.1782 15.0797C11.4305 14.9819 11.7282 14.9375 12.0194 14.9375C12.3107 14.9375 12.6083 14.9819 12.8607 15.0797C12.9844 15.1276 13.1358 15.2032 13.2691 15.3254C13.403 15.448 13.5759 15.675 13.5759 16C13.5759 16.325 13.403 16.552 13.2691 16.6746C13.1358 16.7968 12.9844 16.8724 12.8607 16.9203C12.6083 17.0181 12.3107 17.0625 12.0194 17.0625C11.7282 17.0625 11.4305 17.0181 11.1782 16.9203C11.0545 16.8724 10.9031 16.7968 10.7697 16.6746C10.6359 16.552 10.463 16.325 10.463 16C10.463 15.675 10.6359 15.448 10.7697 15.3254C10.9031 15.2032 11.0545 15.1276 11.1782 15.0797Z" clip-rule="evenodd"/><path fill="currentColor" d="M17.8634 14.375C17.8634 13.9608 18.1992 13.625 18.6134 13.625C18.9091 13.625 19.2636 13.6924 19.594 13.7737C19.9387 13.8585 20.3134 13.9729 20.6705 14.095C21.3544 14.3289 22.0797 14.6271 22.4074 14.8387C22.7553 15.0634 22.8552 15.5277 22.6305 15.8756C22.4058 16.2236 21.9415 16.3235 21.5936 16.0988C21.4374 15.9979 20.8723 15.7493 20.1852 15.5144C19.8569 15.4021 19.526 15.3017 19.2356 15.2302C18.9309 15.1553 18.7208 15.125 18.6134 15.125C18.1992 15.125 17.8634 14.7892 17.8634 14.375Z"/><path fill="currentColor" d="M17.9679 16.125C17.5536 16.125 17.2179 16.4608 17.2179 16.875C17.2179 17.2892 17.5536 17.625 17.9679 17.625C18.1741 17.625 18.5175 17.7402 18.9481 17.9678C19.2901 18.1485 19.6038 18.3533 19.8491 18.5134C19.8952 18.5435 19.9393 18.5723 19.9803 18.5988C20.3283 18.8235 20.7925 18.7236 21.0173 18.3756C21.242 18.0277 21.1421 17.5634 20.7941 17.3387C20.761 17.3173 20.7232 17.2926 20.6812 17.2652C20.4388 17.1067 20.0586 16.8581 19.6489 16.6416C19.1925 16.4004 18.5681 16.125 17.9679 16.125Z"/><path fill="currentColor" d="M3.81532 15.5144C3.12823 15.7493 2.5632 15.9979 2.40698 16.0988C2.05903 16.3235 1.59478 16.2236 1.37006 15.8756C1.14534 15.5277 1.24524 15.0634 1.5932 14.8387C1.92085 14.6271 2.64614 14.3289 3.33003 14.095C3.68718 13.9729 4.0619 13.8585 4.4066 13.7737C4.73696 13.6924 5.09144 13.625 5.38719 13.625C5.80141 13.625 6.13719 13.9608 6.13719 14.375C6.13719 14.7892 5.80141 15.125 5.38719 15.125C5.27973 15.125 5.06968 15.1553 4.76496 15.2302C4.47458 15.3017 4.14365 15.4021 3.81532 15.5144Z"/><path fill="currentColor" d="M4.02026 18.5988C4.06139 18.5722 4.10522 18.5436 4.15147 18.5134C4.3968 18.3533 4.71048 18.1485 5.05248 17.9678C5.48313 17.7402 5.82654 17.625 6.03273 17.625C6.44695 17.625 6.78273 17.2892 6.78273 16.875C6.78273 16.4608 6.44695 16.125 6.03273 16.125C5.43247 16.125 4.80813 16.4004 4.35169 16.6416C3.94197 16.8581 3.56178 17.1067 3.31938 17.2652C3.27751 17.2925 3.23956 17.3174 3.20648 17.3387C2.85852 17.5634 2.75862 18.0277 2.98334 18.3756C3.20806 18.7236 3.67231 18.8235 4.02026 18.5988Z"/></svg>';
var G8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M4.20019 5.26252C8.80019 2.36252 15.2002 2.36252 19.8002 5.26252C20.9002 5.96252 21.3002 7.16252 20.7002 8.26252L13.2002 20.1625C12.7002 21.1625 11.3002 21.1625 10.8002 20.1625L3.30019 8.26252C2.70019 7.16252 3.10019 5.96252 4.20019 5.26252Z" clip-rule="evenodd" opacity=".5"/><path fill="currentColor" d="M11.5 15.4127C11.9693 15.4127 12.3504 15.7931 12.3506 16.2623C12.3505 16.7317 11.9694 17.1129 11.5 17.1129C11.0308 17.1127 10.6505 16.7315 10.6504 16.2623C10.6506 15.7932 11.0309 15.4129 11.5 15.4127Z"/><path fill="currentColor" d="M14.2002 10.6627C14.9181 10.6627 15.4999 11.2446 15.5 11.9625C15.4999 12.6805 14.9182 13.2623 14.2002 13.2623C13.4823 13.2622 12.9005 12.6804 12.9004 11.9625C12.9005 11.2447 13.4824 10.6628 14.2002 10.6627Z"/><path fill="currentColor" d="M9.2998 10.1627C10.0177 10.1627 10.5995 10.7446 10.5996 11.4625C10.5995 12.1805 10.0178 12.7623 9.2998 12.7623C8.58193 12.7622 8.00007 12.1804 8 11.4625C8.00011 10.7447 8.58196 10.1628 9.2998 10.1627Z"/><path fill="currentColor" d="M4.03223 9.3092C8.86106 6.57981 15.1418 6.57994 19.9707 9.3092C19.9878 9.31884 20.0045 9.3297 20.0205 9.34045L19.2217 10.609C14.8552 8.14643 9.14536 8.14567 4.7793 10.609L3.98047 9.34143C3.99713 9.33014 4.01441 9.31928 4.03223 9.3092Z"/></svg>';
var V8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M2.2509 11.8809C2.2404 12.057 2.26536 12.2706 2.3153 12.6978L2.71598 16.1258C2.89681 17.6729 3.72352 19.0714 4.99182 19.9757C5.9263 20.6419 7.04537 21 8.19303 21H11.8069C12.9546 21 14.0736 20.6419 15.0081 19.9757C15.8116 19.4028 16.4378 18.6317 16.8349 17.75H19C21.0711 17.75 22.75 16.0711 22.75 14C22.75 11.9289 21.0711 10.25 19 10.25H16.7212C16.5325 10.1455 16.3244 10.0703 16.1027 10.0309C15.929 10 15.7139 10 15.2838 10H4.71612C4.286 10 4.07094 10 3.89725 10.0309C2.98677 10.1928 2.30599 10.9577 2.2509 11.8809ZM17.7369 11.75C17.7424 11.7932 17.7464 11.8369 17.749 11.8809C17.7595 12.057 17.7346 12.2706 17.6847 12.6977L17.284 16.1258C17.2791 16.1673 17.2738 16.2087 17.268 16.25H19C20.2426 16.25 21.25 15.2426 21.25 14C21.25 12.7574 20.2426 11.75 19 11.75H17.7369Z"/><g opacity=".5"><path d="M10.5307 1.46967C10.8236 1.76256 10.8236 2.23744 10.5307 2.53033C10.2713 2.78972 10.2713 3.21028 10.5307 3.46967C11.3758 4.31485 11.3758 5.68515 10.5307 6.53033C10.2378 6.82322 9.7629 6.82322 9.47001 6.53033C9.17712 6.23744 9.17712 5.76256 9.47001 5.46967C9.7294 5.21028 9.7294 4.78972 9.47001 4.53033C8.62483 3.68515 8.62483 2.31485 9.47001 1.46967C9.7629 1.17678 10.2378 1.17678 10.5307 1.46967Z"/><path d="M6.03052 2.96967C6.32341 3.26256 6.32341 3.73744 6.03052 4.03033L5.9144 4.14645C5.67115 4.3897 5.64379 4.77479 5.85019 5.05C6.50448 5.92239 6.41772 7.14313 5.64664 7.91421L5.53052 8.03033C5.23763 8.32322 4.76275 8.32322 4.46986 8.03033C4.17697 7.73744 4.17697 7.26256 4.46986 6.96967L4.58598 6.85355C4.82923 6.6103 4.85659 6.22521 4.65019 5.95C3.9959 5.07761 4.08266 3.85687 4.85374 3.08579L4.96986 2.96967C5.26275 2.67678 5.73763 2.67678 6.03052 2.96967Z"/><path d="M15.5305 2.96967C15.8234 3.26256 15.8234 3.73744 15.5305 4.03033L15.4144 4.14645C15.1712 4.3897 15.1438 4.77479 15.3502 5.05C16.0045 5.92239 15.9177 7.14313 15.1466 7.91421L15.0305 8.03033C14.7376 8.32322 14.2628 8.32322 13.9699 8.03033C13.677 7.73744 13.677 7.26256 13.9699 6.96967L14.086 6.85355C14.3292 6.6103 14.3566 6.22521 14.1502 5.95C13.4959 5.07761 13.5827 3.85687 14.3537 3.08579L14.4699 2.96967C14.7628 2.67678 15.2376 2.67678 15.5305 2.96967Z"/></g></g></svg>';
var X8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12.8324 21.8013C15.9583 21.1747 20 18.926 20 13.1112C20 7.8196 16.1267 4.29593 13.3415 2.67685C12.7235 2.31757 12 2.79006 12 3.50492V5.3334C12 6.77526 11.3938 9.40711 9.70932 10.5018C8.84932 11.0607 7.92052 10.2242 7.816 9.20388L7.73017 8.36604C7.6304 7.39203 6.63841 6.80075 5.85996 7.3946C4.46147 8.46144 3 10.3296 3 13.1112C3 20.2223 8.28889 22.0001 10.9333 22.0001C11.0871 22.0001 11.2488 21.9955 11.4171 21.9858C11.863 21.9296 11.4171 22.085 12.8324 21.8013Z" opacity=".5"/><path fill="currentColor" d="M8 18.4442C8 21.064 10.1113 21.8742 11.4171 21.9858C11.863 21.9296 11.4171 22.085 12.8324 21.8013C13.871 21.4343 15 20.4922 15 18.4442C15 17.1465 14.1814 16.3459 13.5401 15.9711C13.3439 15.8564 13.1161 16.0008 13.0985 16.2273C13.0429 16.9454 12.3534 17.5174 11.8836 16.9714C11.4685 16.4889 11.2941 15.784 11.2941 15.3331V14.7439C11.2941 14.3887 10.9365 14.1533 10.631 14.3346C9.49507 15.0085 8 16.3949 8 18.4442Z"/></svg>';
var j8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12Z" opacity=".5"/><path fill="currentColor" d="M9.95197 6.25001C9.52212 6.24994 9.12024 6.24987 8.79192 6.29892C8.42103 6.35433 8.04 6.48531 7.73543 6.82372C7.44103 7.15083 7.3371 7.54062 7.29205 7.91295C7.24993 8.26097 7.24997 8.69239 7.25 9.17955L7.25 9.75001C7.25 10.1642 7.58579 10.5 8 10.5C8.41422 10.5 8.75 10.1642 8.75 9.75001V9.22223C8.75 8.67932 8.7513 8.34012 8.78118 8.09314C8.79521 7.97726 8.81273 7.91049 8.8269 7.87222C8.83886 7.83994 8.8474 7.83047 8.85023 7.82732L8.85104 7.82638C8.85241 7.82474 8.85341 7.82354 8.86242 7.81941C8.87905 7.81181 8.92169 7.79618 9.01354 7.78246C9.21765 7.75197 9.50512 7.75001 10 7.75001H11.25V16.25H9.5C9.08579 16.25 8.75 16.5858 8.75 17C8.75 17.4142 9.08579 17.75 9.5 17.75H15C15.4142 17.75 15.75 17.4142 15.75 17C15.75 16.5858 15.4142 16.25 15 16.25H12.75V7.75001H14C14.4949 7.75001 14.7824 7.75197 14.9865 7.78246C15.0783 7.79618 15.121 7.81181 15.1376 7.81941C15.1466 7.82354 15.1476 7.82474 15.149 7.82638L15.1496 7.82717C15.1525 7.83032 15.1612 7.83994 15.1731 7.87222C15.1873 7.91049 15.2048 7.97726 15.2188 8.09314C15.2487 8.34012 15.25 8.67932 15.25 9.22223V9.75001C15.25 10.1642 15.5858 10.5 16 10.5C16.4142 10.5 16.75 10.1642 16.75 9.75001L16.75 9.17954V9.17953C16.75 8.69239 16.7501 8.26096 16.708 7.91295C16.6629 7.54062 16.559 7.15083 16.2646 6.82372C15.96 6.48531 15.579 6.35433 15.2081 6.29892C14.8798 6.24987 14.4779 6.24994 14.048 6.25001H9.95197Z"/></svg>';
var Q8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><g fill="currentColor" opacity=".5"><path d="M20 21.2498C20.4142 21.2498 20.75 21.5855 20.75 21.9998C20.75 22.414 20.4142 22.7498 20 22.7498H4C3.58579 22.7498 3.25 22.414 3.25 21.9998C3.25 21.5855 3.58579 21.2498 4 21.2498H20Z"/><path d="M14.6309 2.92163C15.8597 1.69279 17.8522 1.69279 19.0811 2.92163C20.3096 4.15048 20.3098 6.14309 19.0811 7.37182L18.3711 8.08178C18.342 8.07215 18.3121 8.06187 18.2822 8.05151C17.5324 7.79136 16.5493 7.3 15.626 6.3767C14.7026 5.45331 14.2113 4.47033 13.9512 3.72045C13.9408 3.69044 13.9306 3.66081 13.9209 3.63159L14.6309 2.92163Z"/></g><path fill="currentColor" d="M13.9511 3.59961L13.9205 3.63017C13.9303 3.65952 13.9403 3.68928 13.9508 3.71942C14.211 4.4693 14.7018 5.45232 15.6252 6.37574C16.5487 7.29915 17.5317 7.79002 18.2816 8.05018C18.3113 8.0605 18.3407 8.07046 18.3696 8.08005L11.5198 14.9299C11.058 15.3917 10.827 15.6227 10.5724 15.8213C10.2721 16.0555 9.94711 16.2564 9.60326 16.4202C9.31177 16.5591 9.00196 16.6624 8.38235 16.869L5.11497 17.9581C4.81005 18.0597 4.47388 17.9804 4.24661 17.7531C4.01934 17.5258 3.93998 17.1897 4.04162 16.8847L5.13074 13.6173C5.33728 12.9977 5.44055 12.6879 5.57947 12.3964C5.74334 12.0526 5.94418 11.7276 6.17844 11.4273C6.37702 11.1727 6.60794 10.9418 7.06971 10.48L13.9511 3.59961Z"/></svg>';
var K8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M7.53033 3.46967C7.82322 3.76256 7.82322 4.23744 7.53033 4.53033L5.06066 7L7.53033 9.46967C7.82322 9.76256 7.82322 10.2374 7.53033 10.5303C7.23744 10.8232 6.76256 10.8232 6.46967 10.5303L3.46967 7.53033C3.17678 7.23744 3.17678 6.76256 3.46967 6.46967L6.46967 3.46967C6.76256 3.17678 7.23744 3.17678 7.53033 3.46967Z" clip-rule="evenodd"/><path fill="currentColor" d="M5.06067 7L5.81067 6.25H15.0358C15.94 6.24999 16.6693 6.24998 17.2576 6.3033C17.864 6.35826 18.3938 6.47456 18.875 6.75241C19.4451 7.08154 19.9185 7.55492 20.2476 8.12499C20.5255 8.60624 20.6418 9.13604 20.6967 9.74239C20.75 10.3307 20.75 11.06 20.75 11.9643V12.0358C20.75 12.94 20.75 13.6693 20.6967 14.2576C20.6418 14.8639 20.5255 15.3938 20.2476 15.875C19.9185 16.4451 19.4451 16.9185 18.875 17.2476C18.3938 17.5254 17.864 17.6417 17.2576 17.6967C16.6693 17.75 15.94 17.75 15.0358 17.75H8.00002C7.5858 17.75 7.25002 17.4142 7.25002 17C7.25002 16.5858 7.5858 16.25 8.00002 16.25H15C15.9484 16.25 16.6096 16.2493 17.1222 16.2028C17.6245 16.1573 17.9101 16.0726 18.125 15.9486C18.4671 15.7511 18.7511 15.467 18.9486 15.125C19.0726 14.9101 19.1573 14.6245 19.2028 14.1222C19.2493 13.6096 19.25 12.9484 19.25 12C19.25 11.0516 19.2493 10.3904 19.2028 9.87779C19.1573 9.37548 19.0726 9.0899 18.9486 8.87499C18.7511 8.53296 18.4671 8.24892 18.125 8.05145C17.9101 7.92737 17.6245 7.84271 17.1222 7.79718C16.6096 7.75072 15.9484 7.75 15 7.75H5.81067L5.06067 7Z" opacity=".5"/></svg>';
var J8 =
  '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M3.845 3.845a2.883 2.883 0 0 0 0 4.077L5.432 9.51c.012-.014.555.503.568.49l4-4c.013-.013-.504-.556-.49-.568L7.922 3.845a2.883 2.883 0 0 0-4.077 0m1.288 11.462a.483.483 0 0 1 .9 0l.157.4a.48.48 0 0 0 .272.273l.398.157a.486.486 0 0 1 0 .903l-.398.158a.48.48 0 0 0-.272.273l-.157.4a.483.483 0 0 1-.9 0l-.157-.4a.48.48 0 0 0-.272-.273l-.398-.158a.486.486 0 0 1 0-.903l.398-.157a.48.48 0 0 0 .272-.274z" opacity=".5"/><path fill="currentColor" d="M19.967 9.13a.483.483 0 0 1 .9 0l.156.399c.05.125.148.224.273.273l.398.158a.486.486 0 0 1 0 .902l-.398.158a.5.5 0 0 0-.273.273l-.156.4a.483.483 0 0 1-.9 0l-.157-.4a.5.5 0 0 0-.272-.273l-.398-.158a.486.486 0 0 1 0-.902l.398-.158a.5.5 0 0 0 .272-.273z" opacity=".2"/><path fill="currentColor" d="M16.1 2.307a.483.483 0 0 1 .9 0l.43 1.095a.48.48 0 0 0 .272.274l1.091.432a.486.486 0 0 1 0 .903l-1.09.432a.5.5 0 0 0-.273.273L17 6.81a.483.483 0 0 1-.9 0l-.43-1.095a.5.5 0 0 0-.273-.273l-1.09-.432a.486.486 0 0 1 0-.903l1.09-.432a.5.5 0 0 0 .273-.274z" opacity=".7"/><path fill="currentColor" d="M10.568 6.49c-.012.014-.555-.503-.568-.49l-4 4c-.013.013.504.556.49.568l9.588 9.587a2.883 2.883 0 1 0 4.078-4.077z"/></svg>';
var k8 = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18.2929 6.29289C18.6834 5.90237 19.3164 5.90237 19.707 6.29289C20.0975 6.68342 20.0975 7.31643 19.707 7.70696L9.70696 17.707C9.31643 18.0975 8.68342 18.0975 8.29289 17.707L4.29289 13.707C3.90237 13.3164 3.90237 12.6834 4.29289 12.2929C4.68342 11.9024 5.31643 11.9024 5.70696 12.2929L8.99992 15.5859L18.2929 6.29289Z" fill="currentColor"/>
</svg>
`;
var $8 = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.03516 19.96V14.96C3.03532 14.4079 3.48297 13.96 4.03516 13.96H9.03516C9.58734 13.96 10.035 14.4079 10.0352 14.96C10.0352 15.5123 9.58744 15.96 9.03516 15.96H6.19629C6.85443 16.9191 7.74527 17.707 8.79688 18.2413C10.3148 19.0123 12.0621 19.2034 13.7109 18.7793C15.3596 18.3553 16.7973 17.345 17.7549 15.9375C18.7125 14.5299 19.1242 12.8213 18.9131 11.1319C18.7019 9.44248 17.8821 7.88748 16.6074 6.75883C15.3328 5.6304 13.6906 5.00514 11.9883 5.00004C10.2858 4.99495 8.63978 5.61054 7.3584 6.73149C6.07709 7.85242 5.24771 9.40192 5.02637 11.0899C4.95459 11.6374 4.45282 12.0239 3.90527 11.9522C3.35767 11.8804 2.97217 11.3777 3.04395 10.8301C3.32847 8.65997 4.39378 6.66782 6.04102 5.2266C7.68851 3.78532 9.80519 2.99351 11.9941 3.00004C14.1831 3.00659 16.2947 3.81066 17.9336 5.26176C19.5725 6.71289 20.6259 8.71175 20.8975 10.8838C21.169 13.0559 20.6394 15.2527 19.4082 17.0625C18.177 18.8722 16.3288 20.1717 14.209 20.7168C12.0892 21.262 9.84308 21.0156 7.8916 20.0245C6.78408 19.4618 5.81474 18.6801 5.03516 17.7383V19.96C5.03516 20.5123 4.58744 20.96 4.03516 20.96C3.48287 20.96 3.03516 20.5123 3.03516 19.96Z" fill="currentColor"/>
</svg>
`;
var F8 = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M18 16.75C16.7574 16.75 15.75 17.7574 15.75 19C15.75 20.2426 16.7574 21.25 18 21.25C19.2426 21.25 20.25 20.2426 20.25 19C20.25 17.7574 19.2426 16.75 18 16.75ZM14.25 19C14.25 16.9289 15.9289 15.25 18 15.25C20.0711 15.25 21.75 16.9289 21.75 19C21.75 21.0711 20.0711 22.75 18 22.75C15.9289 22.75 14.25 21.0711 14.25 19Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
<path d="M18 2.75C16.7574 2.75 15.75 3.75736 15.75 5C15.75 6.24264 16.7574 7.25 18 7.25C19.2426 7.25 20.25 6.24264 20.25 5C20.25 3.75736 19.2426 2.75 18 2.75ZM14.25 5C14.25 2.92893 15.9289 1.25 18 1.25C20.0711 1.25 21.75 2.92893 21.75 5C21.75 7.07107 20.0711 8.75 18 8.75C15.9289 8.75 14.25 7.07107 14.25 5Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
<path d="M6 9.75C4.75736 9.75 3.75 10.7574 3.75 12C3.75 13.2426 4.75736 14.25 6 14.25C7.24264 14.25 8.25 13.2426 8.25 12C8.25 10.7574 7.24264 9.75 6 9.75ZM2.25 12C2.25 9.92893 3.92893 8.25 6 8.25C8.07107 8.25 9.75 9.92893 9.75 12C9.75 14.0711 8.07107 15.75 6 15.75C3.92893 15.75 2.25 14.0711 2.25 12Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
<path d="M8.1279 9.84882L15.1279 5.84882L15.8721 7.15118L8.8721 11.1512L8.1279 9.84882Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
<path d="M15.1279 18.1512L8.1279 14.1512L8.8721 12.8488L15.8721 16.8488L15.1279 18.1512Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>
<path d="M6 9.75C4.75736 9.75 3.75 10.7574 3.75 12C3.75 13.2426 4.75736 14.25 6 14.25C7.24264 14.25 8.25 13.2426 8.25 12C8.25 10.7574 7.24264 9.75 6 9.75Z" fill="currentColor"/>
<path d="M18 2.75C16.7574 2.75 15.75 3.75736 15.75 5C15.75 6.24264 16.7574 7.25 18 7.25C19.2426 7.25 20.25 6.24264 20.25 5C20.25 3.75736 19.2426 2.75 18 2.75Z" fill="currentColor"/>
<path d="M18 16.75C16.7574 16.75 15.75 17.7574 15.75 19C15.75 20.2426 16.7574 21.25 18 21.25C19.2426 21.25 20.25 20.2426 20.25 19C20.25 17.7574 19.2426 16.75 18 16.75Z" fill="currentColor"/>
</svg>
`;
var W8 = kt(El(), 1),
  o5 = (t, l = 2.2) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`,
  Jh = o5('<path d="m9.5 5.5 6.500 6.500-6.500 6.500"/>'),
  kh = o5(
    '<path d="M8.200 8.300a3.900 3.900 0 1 1 5.900 3.400c-1.300.8-2.100 1.500-2.100 3"/><path d="M12 19.200v.01" stroke-width="2.900"/>',
  ),
  $h = o5('<path d="m7 7 10 10M17 7 7 17"/>'),
  Fh = {
    tee: x8,
    colors: N8,
    pattern: O8,
    sticker: A8,
    needle: _8,
    reset: z8,
    help: kh,
    trash: D8,
    copy: H8,
    flip: U8,
    front: R8,
    download: B8,
    film: Z8,
    ball: Y8,
    nature: q8,
    food: G8,
    egypt: V8,
    fun: X8,
    words: j8,
    pen: Q8,
    undo: K8,
    magic: J8,
    tick: k8,
    resize: $8,
    share: F8,
    back: Jh,
    cross: $h,
  },
  _t = ({ n: t, s: l = 24, c: e }) =>
    (0, W8.jsx)("span", {
      className: "ic",
      "aria-hidden": "true",
      style: { width: l, height: l, color: e },
      dangerouslySetInnerHTML: { __html: Fh[t] },
    });
var ul = kt(Fe(), 1);
var Yt = kt(El(), 1);
function I8({ id: t, base: l, inks: e }) {
  let a = (0, ul.useRef)(),
    n = l + e;
  return (
    (0, ul.useEffect)(() => y8(a.current, () => w8(a.current, t, l, e)), [t, n]),
    (0, Yt.jsx)("canvas", { ref: a, width: f5, height: f5 })
  );
}
function s5({ open: t, onClose: l, title: e, sub: a, children: n }) {
  let [u, i] = (0, ul.useState)(t),
    c = (0, ul.useRef)(),
    f = (0, ul.useRef)(),
    o = (0, ul.useRef)(),
    m = (0, ul.useRef)();
  (0, ul.useEffect)(() => {
    t && ((m.current = document.activeElement), i(!0));
  }, [t]);
  let y = () => c.current.offsetHeight + 40,
    s = (d, v, L) => {
      o.current?.cancel();
      let w = c.current,
        _ = y();
      ((w.style.transform = `translateY(${v}px)`),
        (f.current.style.opacity = v ? 0 : 1),
        (o.current = w.animate(
          [{ transform: `translateY(${d}px)` }, { transform: `translateY(${v}px)` }],
          { duration: v ? 420 : vi.ms, easing: v ? "cubic-bezier(.4,0,.2,1)" : vi.ease },
        )),
        f.current.animate([{ opacity: 1 - d / _ }, { opacity: 1 - v / _ }], {
          duration: 380,
          easing: "cubic-bezier(.3,0,.2,1)",
        }),
        L && (o.current.onfinish = L));
    },
    r = () => new DOMMatrixReadOnly(getComputedStyle(c.current).transform).m42;
  if (
    ((0, ul.useLayoutEffect)(() => {
      u && t && (s(y(), 0), c.current.focus({ preventScroll: !0 }));
    }, [u]),
    (0, ul.useEffect)(() => {
      u &&
        !t &&
        c.current &&
        s(r(), y(), () => {
          (i(!1), m.current?.focus?.({ preventScroll: !0 }));
        });
    }, [t]),
    (0, ul.useEffect)(() => {
      if (!u) return;
      let d = (v) => v.key === "Escape" && l();
      return (addEventListener("keydown", d), () => removeEventListener("keydown", d));
    }, [u]),
    !u)
  )
    return null;
  let C = null,
    x = (d) => {
      d.target.closest("input,.out") ||
        (C = { y0: d.clientY, y: 0, lv: 0, ly: d.clientY, lt: d.timeStamp, on: !1 });
    },
    b = (d) => {
      if (!C) return;
      if (!C.on) {
        if (Math.abs(d.clientY - C.y0) < 6) return;
        ((C.on = !0), (C.y = d.clientY - r()), d.currentTarget.setPointerCapture(d.pointerId));
      }
      let v = d.clientY - C.y,
        L = v < 0 ? Math.log1p(-v / 40) * 14 : 0;
      v < 0 && (v = 0);
      let w = Math.max(1, d.timeStamp - C.lt);
      ((C.lv = C.lv * 0.5 + ((d.clientY - C.ly) / w) * 0.5),
        (C.ly = d.clientY),
        (C.lt = d.timeStamp),
        o.current?.cancel(),
        (c.current.style.transform = L
          ? `scale(${1 - L / 2600},${1 + L / y()})`
          : `translateY(${v}px)`),
        (f.current.style.opacity = 1 - v / y()));
    },
    h = () => {
      if (!C) return;
      let d = C.on,
        v = C.lv;
      if (((C = null), !d)) return;
      let L = r();
      if (L > y() * 0.34 || v > 0.5) l();
      else if (L > 0) s(L, 0);
      else {
        let w = c.current,
          _ = w.style.transform;
        ((w.style.transform = ""),
          (o.current = w.animate([{ transform: _ }, { transform: "none" }], {
            duration: mi.ms,
            easing: mi.ease,
          })));
      }
    };
  return (0, Yt.jsxs)("div", {
    className: "over",
    children: [
      (0, Yt.jsx)("div", { ref: f, className: "dim", onClick: l }),
      (0, Yt.jsxs)("div", {
        ref: c,
        className: "sheet",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": e,
        tabIndex: -1,
        onPointerDown: x,
        onPointerMove: b,
        onPointerUp: h,
        onPointerCancel: h,
        children: [
          (0, Yt.jsx)("svg", {
            className: "grab",
            viewBox: "0 0 44 12",
            "aria-hidden": "true",
            children: (0, Yt.jsx)("path", { d: "M4 4 22 8 40 4" }),
          }),
          (0, Yt.jsxs)("div", {
            className: "top",
            children: [
              (0, Yt.jsx)(Tt, {
                className: "round small",
                wrap: "out",
                "aria-label": "\u0627\u0642\u0641\u0644",
                onClick: l,
                children: (0, Yt.jsx)(_t, { n: "cross", s: 20 }),
              }),
              (0, Yt.jsx)("h2", { children: e }),
            ],
          }),
          a && (0, Yt.jsx)("p", { className: "sub", children: a }),
          n,
        ],
      }),
    ],
  });
}
var ka = ({ icon: t, color: l, title: e, children: a, i: n = 0 }) =>
  (0, Yt.jsxs)("li", {
    className: "row",
    style: { "--d": n },
    children: [
      (0, Yt.jsx)(_t, { n: t, s: 28, c: l }),
      (0, Yt.jsxs)("div", {
        children: [(0, Yt.jsx)("b", { children: e }), (0, Yt.jsx)("p", { children: a })],
      }),
    ],
  });
var P8 = {
  tee: {
    base: "M14.7 1.1L17 1.4L19.8 1.4L21.2 1.1L21.4 1.3L21.4 1.6L21.1 2.2L20.8 2.5L20 3L19.1 3.2L17.5 3.3L16.6 3.2L15.8 2.9L15.2 2.6L14.9 2.3L14.5 1.4L14.6 1.2ZM23.6 1.8L25.2 2.3L27.6 3.4L27.9 3.8L27.8 4.1L27.7 5.4L27.3 6.4L27.2 8.1L27 8.6L27 9.2L26.7 10.1L26.5 11.7L26.5 12.7L26.9 13.3L27.2 14.3L26.8 28.3L27.2 31.2L27.2 34.5L27 34.7L26.6 34.8L24.3 35L12.2 35L10.5 34.9L9.1 34.7L8.9 34.6L8.8 34.3L8.9 30.9L9.2 28.4L8.9 15.4L8.8 14.6L9 14L9.5 13.2L9.5 12.2L9.3 10.3L9 9.1L8.9 7.8L8.5 6.2L8.1 3.8L8.4 3.5L10.6 2.4L12 1.8L12.3 1.8L12.5 2L12.8 2.7L14 4L14.6 4.4L15.6 4.8L16.9 5.2L17.6 5.3L18.6 5.3L20.1 5L21.7 4.2L22.9 3.1L23.2 2.5L23.4 1.9Z",
    sleeve:
      "M7 4.6L7.2 4.7L7.3 4.9L7.3 5.6L7.9 7.8L8 9.1L8.3 10L8.4 11L8.5 13L7.9 14.1L7.7 14.8L7.8 15.6L8.1 16L8.1 16.2L7.9 16.5L7.7 16.5L7.2 16.1L5.5 15.3L3.8 14.5L3.6 14.5L3.3 14.7L3 14.7L2.6 14.4L2.6 14.2L5.9 6.3L6.7 4.9ZM28.8 4.6L29 4.6L29.2 4.8L30.2 6.6L33.4 14.2L33.3 14.5L33.1 14.5L32.8 14.3L32.5 14.3L30.5 15.2L29 16L28.2 16.6L28 16.5L27.8 16.1L28.2 15.5L28.2 15.2L28 13.6L27.5 12.7L27.6 11.3L27.7 10.1L28 9.2L28 8.6L28.2 8.1L28.3 6.4L28.7 5.4Z",
    trim: "M13.7 0.9L13.9 0.9L14.2 1.2L14.5 2.2L15 2.8L15.8 3.2L16.6 3.5L17.5 3.6L18.5 3.6L19.2 3.5L20.2 3.2L20.8 2.9L21.2 2.5L21.6 1.8L21.8 1.2L22 0.9L22.2 0.9L22.8 1.2L23.2 1.5L22.9 2.5L22.7 2.8L22.6 3.1L21.7 3.9L20.1 4.7L19.5 4.8L18.4 5L16.9 4.9L15.6 4.5L14.6 4.1L14 3.7L13.1 2.7L12.8 2L12.8 1.6L13 1.2Z",
  },
  hoodie: {
    base: "M17.3 1L20 1.1L21.2 1.3L22.1 1.7L22.4 2.1L22.8 2.8L23.2 4.7L23.7 5.7L23.8 6.4L24.2 6.6L26.6 7.6L27.4 8.1L27.6 8.3L27.6 8.6L26.7 9.5L26 11L25.7 12.3L25.5 13.7L25.6 21.2L26 22.4L26 22.9L25.8 23.4L25.9 24.1L25.9 27L26.1 29.2L26 30.3L25.8 30.5L25.4 30.3L24.3 30.3L22.1 30.4L18.8 30.4L17 30.6L10.2 30.7L10 30.4L9.9 30L9.9 28.9L10.1 27L10.1 24L10.2 23.7L10 22.4L10.4 21.1L10.5 13.2L10.3 12L10 10.8L9.7 10.3L8.9 9.4L8.8 8.6L8.5 8.3L8.5 8.2L8.7 8L9.3 7.6L11.9 6.6L12.2 6.4L12.3 5.8L12.8 4.6L13.2 3L13.5 2.2L13.8 1.8L14.5 1.5L15.3 1.2Z",
    sleeve:
      "M28.1 9.1L28.3 9.1L28.6 9.5L29 10.7L30.2 16.3L30.5 18.5L31.1 20.1L31.1 21.6L31.6 24.2L31.7 26.2L32 28.2L32 29.9L32.2 30.8L32 30.8L31.1 30.8L30.1 31L28.7 31.4L28.5 31.2L28 29.6L27.8 28.3L27.2 26.2L27.1 25.2L26.4 23.9L26.6 21.8L26.5 13.3L26.7 12.3L27 11.1L27.8 9.4ZM7.7 9.2L7.9 9.3L8.9 10.6L9.2 11.3L9.4 12.3L9.5 13.7L9.4 21.4L9.6 24L8.9 25.2L8.8 26.1L8.4 27.4L7.9 30.2L7.5 31.4L7.3 31.7L7.1 31.7L6 31.4L5 31L3.9 30.8L3.8 30.6L4 29.8L4 28.4L4.3 26.4L4.4 24.4L5 21.5L4.9 20.1L5.5 18.5L5.8 16.2L7 10.7L7.3 9.7Z",
    trim: "M24.1 30.8L25.4 30.8L25.6 31L25.7 33.4L25.5 33.6L21.1 33.7L11.9 33.6L10.5 33.6L10.3 33.5L10.3 33.2L10.4 32.3L10.4 31.4L10.6 31.2L17 31.1ZM31.1 31.3L31.8 31.3L32.2 31.6L32.2 32L32 32.6L32 34.6L31.9 34.8L31.5 34.9L30.7 35L30 35L29.4 34.9L29.2 34.6L29.1 33.1L28.8 31.9L29 31.8ZM4.1 31.4L5 31.5L7.1 32.2L7.1 32.5L6.9 33.2L6.9 34.5L6.7 34.8L6.2 35L5 35L4.2 34.8L4 34.6L4 34.2L4.1 32.7L3.8 31.8Z",
  },
  shirt: {
    base: "M13.8 4L14 4.1L14.1 4.8L14.5 6.6L15.1 7.2L15.3 7.2L15.8 7L16.6 6.1L16.8 5.5L17.4 5.1L17.9 5.3L19.1 5.4L19.3 5.6L19.7 6.3L20.2 6.9L20.8 7.2L21 7.2L21.5 6.8L21.6 6.6L22 4.9L22 4.3L22.2 4L22.4 4.1L23.8 4.7L26.3 5.7L26.8 6L26.8 6.2L26.6 6.4L26.4 6.8L26.2 7.9L25.8 9.1L25.4 10.2L25.3 11.1L24.9 12.2L24.8 12.8L25 14.1L24.8 16L25 16.7L24.9 18.7L25.1 20.2L24.9 24.3L25.1 25L25.6 27.3L26 31.1L25.9 31.7L25.3 32.5L24.8 33L24 33.7L23.2 34.1L21.8 34.6L20.2 34.9L17.2 35L15 34.8L13.1 34.2L12.2 33.8L11.3 33.2L10.5 32.3L10.1 31.6L10.3 27.8L10.7 25.6L11.1 24.2L11.1 23.1L10.9 21.3L10.9 20.2L11.1 18.4L11 16.8L11.2 16.1L11.2 15.6L11.1 14.5L11.1 12.2L10.6 10.3L10.1 8.8L9.7 6.6L9.3 6.1L9.3 5.9L9.6 5.7L12.4 4.6Z",
    sleeve:
      "M8.5 6.6L8.7 6.8L9.1 9.1L9.6 10.3L10.1 12.2L10.1 15L10.5 16.6L10.5 17.1L10.1 18.8L9.8 19.5L9.9 20.2L9.9 20.7L9.5 21.6L9.3 23.1L9 24.2L8.8 25.5L8.4 26.5L8.3 27.2L8.2 27.4L7.5 27.3L6.7 27.5L5.9 27.6L5.1 27.9L5 27.5L4.9 24.8L5.3 20.3L5.3 18.9L5.4 18.4L5.7 17.6L5.7 16.5L6.3 13.2L6.9 9.3L7.6 7.5L8.1 6.9ZM27.5 6.7L27.8 6.8L28.4 7.6L29.1 9.3L29.8 13.8L30.3 16.6L30.4 17.7L30.8 19L30.7 20.4L31.1 24.8L31 27.6L30.8 27.8L29.7 27.7L28.8 27.8L27.9 28L27.8 27.8L27.7 26.5L27.2 25.5L27 24.2L26.6 23L26.5 21.6L26.1 20.6L26.2 19.7L25.9 18.8L25.5 17L25.5 16.7L25.9 15.1L26 13.8L25.8 13.1L25.9 12.4L26.3 11.1L26.4 10.2L26.8 9.1L27.2 7.9L27.3 7Z",
    trim: "M17.6 1L19.6 1.1L20.1 1.2L20.5 1.5L20.8 1.9L21.6 4.1L21.5 4.9L21.1 6.6L20.9 6.7L20.5 6.5L20.1 6.2L19.8 5.6L19.2 5L19 4.8L18.3 4.8L17.9 4.8L17.4 4.6L17 4.8L16.3 5.5L16 6.2L15.3 6.8L15.1 6.7L15 6.5L14.6 4.8L14.6 4L15.3 1.6L15.6 1.4L16 1.2ZM7.5 27.8L7.9 27.8L8.1 28L8 28.9L7.9 31.7L7.8 31.9L7.2 32.1L6.3 32.2L5.8 32.1L5.3 31.9L5.1 31.5L5.2 28.5L5.4 28.3L5.8 28.2ZM29.7 28.2L30.6 28.2L30.8 28.4L31 31.4L30.9 31.7L30.5 32L29.7 32.2L29.3 32.2L28.5 32.1L28.1 31.7L28 28.6L28.3 28.4Z",
  },
  pull: {
    base: "M14.8 1.1L17.3 1.2L21.2 1.1L21.3 1.2L21.2 2L21 2.5L20.6 2.9L19.9 3.2L18.6 3.6L17.6 3.6L16.4 3.4L15.6 3L15 2.6L14.7 1.8L14.7 1.2ZM12.5 2.1L12.7 2.2L12.9 2.7L13.3 3.3L14.5 4.4L15.5 4.9L16.8 5.3L17.8 5.4L18.6 5.4L19.7 5.2L20.7 4.8L21.7 4.2L22.8 3.2L23.4 2.1L23.9 2.2L27 3.8L28 4.4L28.6 5.1L28.6 5.2L28.2 5.8L28.1 6.9L27.6 7.6L27.4 8.2L26.4 10.1L25.9 11.7L25.8 13.1L25.7 17.2L26.2 18.2L26.2 20.2L26 21.6L26 23.7L26.2 25.2L26.4 29.1L26.4 31.3L26.6 33.2L26.6 33.8L26.2 34.1L24.5 34.4L22.3 34.4L19 34.7L17.5 34.7L13.8 34.4L10.8 34.3L9.7 34.1L9.4 33.8L9.3 33.1L9.6 31L9.6 29L10 23.8L10 21.4L9.8 20.4L9.8 18.2L10.2 17.1L10.2 12.8L10 11.5L9.6 10.4L8.8 9.1L8.4 8.2L8.2 6.2L7.9 5.8L7.4 5.3L7.3 5.1L7.7 4.7L8.6 4Z",
    sleeve:
      "M6.8 5.9L7 6L7.2 6.3L7.5 8.5L7.9 9.2L8.4 9.9L8.9 11.3L9.2 12.8L9.2 18.1L8.8 19.3L8.6 20.7L8.1 21.9L7.8 23.8L7.1 25.3L6.4 27.9L5.7 29.7L5.2 31.4L5.1 31.7L4.8 31.8L4.4 31.5L4 31.3L2.2 31L1.2 31L1.1 30.8L1.2 29.2L1.4 28.2L2 25.8L3.3 19.9L3.5 17.4L5.6 9.8L6.1 7.4L6.6 6.2ZM29.2 6.3L29.5 6.4L29.8 7.2L30.4 10.2L32.4 17.4L32.6 18.5L32.7 19.9L33.8 25.3L34.6 28.1L34.8 29.4L34.8 30.9L34.7 31.5L32 31.5L31.5 31.6L31.1 31.8L30.9 31.7L30.8 31.4L30.2 29.5L29.6 28.2L28.9 25.8L28.1 23.4L27.8 22L27.3 20.8L27.1 19.4L26.7 18.1L26.8 13.1L26.9 11.7L27.5 9.8L28.3 8.3L28.6 7.6L29.1 6.9Z",
    trim: "M13.9 1.1L14.2 1.1L14.3 1.2L14.5 2.2L15.1 3L16.1 3.6L16.8 3.8L17.6 3.9L18.6 3.9L19.5 3.7L20.3 3.3L21 2.9L21.3 2.6L21.6 1.9L21.7 1.4L21.9 1.1L22.2 1.2L22.6 1.4L22.9 1.8L22.9 2.3L22.7 2.9L22.4 3.2L21.4 4.1L20.1 4.7L19.1 5L18.2 5.1L16.8 5L15.7 4.7L14.8 4.2L13.6 3.3L13.2 2.6L13 1.8L13.2 1.5ZM1.6 31.3L2.2 31.3L3.8 31.6L4.4 31.8L4.8 32.1L4.8 32.4L4.5 33.7L4.5 34.6L4.3 35L4 35L1.3 34.9L1.1 34.8L0.9 34.6L0.8 34.2L1.1 33L1.1 31.7L1.3 31.4ZM32.4 31.8L34.3 31.8L34.6 31.9L34.8 32.1L35.1 34.2L35.1 34.6L34.7 34.9L33.7 34.9L31.8 35L31.5 34.8L31.4 33.5L31.2 32.3L31.5 31.9Z",
  },
  jacket: {
    base: "M18 4.3L18.5 4.4L18.8 4.5L18.8 4.7L18 6.1L18.1 6.3L18.7 6.8L19.9 6.6L21.5 6L22.4 5.2L22.9 4.5L23.1 4.5L28 6.7L28.8 7.3L28.8 7.6L28.5 8.1L27.8 10.7L26.3 13L25.9 13.8L25.7 14.5L25.7 17.1L26.1 18.8L26.2 19.6L26.2 21.1L26.6 22L26.6 23.2L26.8 25.3L26.8 27.4L26.7 28.1L26.4 28.7L26.3 28.8L25.9 28.8L17.9 28.8L10.7 28.7L9.6 28.8L9.5 28.7L9.2 27.5L9.1 25.3L9.3 23.6L9.3 22L9.8 21.2L9.9 18.9L10.2 17.4L10.2 14.8L10.1 14.2L8.5 11.7L8 9.8L7.6 8.7L7.5 8.1L7.2 7.7L7.2 7.4L7.4 7.1L8 6.7L11.2 5.3L12.8 4.5L13.1 4.5L13.5 5.1L14.5 6L16 6.6L17.3 6.8L17.8 6.4L17.9 6.1L17.1 4.5L17.3 4.4Z",
    sleeve:
      "M6.4 8.7L6.6 8.8L6.9 9.4L7.5 11.7L9.2 14.5L9.2 17.4L8.9 18.9L8.8 20L8.8 22.8L8.1 25.1L7.3 28.6L6.9 29.6L6.9 31L6.8 31.4L6.7 31.8L6.5 31.9L5.9 31.6L4.7 31.5L3 31.4L1.8 31.6L1.8 31.2L1.9 30.9L1.9 30.5L1.8 29.9L1.8 29.1L2.4 24.2L2.8 21.9L2.8 20.4L3.4 19.1L4.1 15.8L5.5 10.8L6.1 9.2ZM29.4 8.7L29.6 8.8L29.8 9L30.6 11.2L31.9 15.9L32.5 18.8L33.2 20.3L33.1 21.9L33.5 23.9L33.7 26L34.2 29.2L34.2 29.9L34.1 30.7L34.2 31.3L34.2 31.7L33.2 31.4L31.4 31.5L30.2 31.6L29.8 31.8L29.6 31.9L29.4 31.9L29.1 31.4L29 29.7L28.6 28.5L27.8 25.2L27.2 23.1L27.1 22.4L27.2 19.6L26.7 17.1L26.8 14.1L27.6 12.3L28.8 10.7L29 9.6L29.3 8.8Z",
    trim: "M17.3 1L18.9 1L20.4 1.2L21.1 1.4L21.4 1.8L21.7 3.1L22.3 4.3L22.2 4.8L21.8 5.3L21.2 5.7L19.9 6.1L19.3 6.3L18.7 6.3L18.6 6L18.7 5.7L19.1 4.9L19.6 4.3L19.7 4L19.4 3.9L18.6 3.9L16.5 3.9L16.2 4L16.3 4.3L16.8 5L17.2 5.7L17.3 6.1L17.2 6.3L16 6.1L14.6 5.6L14.2 5.3L13.7 4.7L13.6 4.2L14.2 3.1L14.4 2L14.7 1.5L15.1 1.2L15.4 1.2ZM10.7 29.2L26 29.3L26.1 29.4L26.1 31.5L26.1 31.7L25.9 31.8L25.4 31.8L25.2 31.7L19.5 31.8L10 31.8L9.8 31.5L9.8 29.4L10 29.2ZM3 31.9L4.7 32L6.1 32.2L6.2 32.4L5.9 33.2L5.8 34.7L5.5 34.9L5.2 34.9L2.9 34.9L2.4 34.8L2.2 34.7L2.2 32.9L2 32.2L2.2 32ZM32.3 31.9L33.2 31.9L33.9 32.1L34 32.3L33.8 32.9L33.7 34.6L33.5 34.8L33.2 34.9L31.5 35L30.6 34.9L30.2 34.8L30.1 34.3L30.1 33.3L29.8 32.3L30 32.2L30.6 32.1Z",
  },
};
var yu = {
  "w:\u0648\u0633\u0637 \u0627\u0644\u0628\u0644\u062F|#e5432d|die": [0, 300, 112],
  "w:OFFLINE|#1b1b1f|label": [1, 300, 111],
  "w:\u0627\u0644\u0642\u0627\u0647\u0631\u0629/\u0663\u0660\u066B\u0660\u0664\xB0 \u0634\u0645\u0627\u0644|#2d5bff|stack":
    [2, 300, 216],
  "w:SLOW DOWN|#ffc531|tape": [3, 300, 89],
  "w:\u0631\u0648\u0642\u0627\u0646|#1f9d55|pill": [4, 300, 155],
  "w:07|#e5432d|varsity": [5, 300, 207],
  "w:\u0646\u0648\u0633\u062A\u0627\u0644\u062C\u064A\u0627|#6a3fc4|die": [6, 300, 118],
  "w:SIDE B|#ff7f2a|badge": [7, 300, 245],
  "w:\u0645\u0634 \u062F\u0644\u0648\u0642\u062A\u064A|#1b1b1f|pill": [8, 300, 118],
  "w:CAIRO|#1f9d55|varsity": [9, 300, 124],
  "w:\u0628\u062D\u0631|#2d5bff|die": [10, 300, 195],
  "w:AFTER/DARK|#6a3fc4|stack": [11, 300, 168],
  "w:\u0625\u0633\u0643\u0646\u062F\u0631\u064A\u0629|#1fa7a3|label": [12, 300, 126],
  "w:NO SIGNAL|#1b1b1f|tape": [13, 300, 94],
  "w:\u0647\u0627\u062F\u064A|#ffc531|badge": [14, 300, 245],
  "w:1998|#2d5bff|varsity": [15, 300, 139],
  "w:\u0639\u0644\u0649 \u0645\u0647\u0644\u0643|#ff7f2a|die": [16, 300, 94],
  "w:TAKE/YOUR TIME|#e5432d|stack": [17, 300, 182],
  "w:\u0633\u0643\u0648\u062A|#e5432d|label": [18, 300, 132],
  "w:EST. 2026|#1f9d55|pill": [19, 300, 100],
  "w:\u0634\u062A\u0627|#1fa7a3|badge": [20, 300, 246],
  "w:EGYPT|#e5432d|die": [21, 300, 108],
  "w:\u0628\u0639\u062F \u0646\u0635 \u0627\u0644\u0644\u064A\u0644|#1b1b1f|tape": [22, 300, 101],
  "w:\u0644\u064A\u0644|#6a3fc4|varsity": [23, 300, 257],
};
var to = `<svg width="1091" height="128" viewBox="0 0 1091 128" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="1091" height="128" fill="#F5F5F5"/>
<g id="Cover">
<rect width="1600" height="900" transform="translate(-254 -692)" fill="#F4F8FC"/>
<g id="Status Bar - Light">
<rect id="BG" width="1091" height="128" rx="24" fill="white"/>
<g id="Battery">
<path id="Outline" d="M951.27 55.2766C951.27 48.8499 956.48 43.64 962.907 43.64H1003.63C1010.06 43.64 1015.27 48.8499 1015.27 55.2766V69.8224C1015.27 76.2491 1010.06 81.459 1003.63 81.459H962.907C956.48 81.459 951.27 76.2491 951.27 69.8224V55.2766Z" fill-rule="evenodd" clip-rule="evenodd" fill="#B2B2B2"/>
<path id="Rectangle 1" d="M951.27 55.2766C951.27 48.8499 956.48 43.64 962.907 43.64H997.816V81.459H962.907C956.48 81.459 951.27 76.2491 951.27 69.8224V55.2766Z" fill="#222227"/>
<path id="Battery End" d="M1018.18 57.6263V69.4317C1020.56 68.4318 1022.1 66.1059 1022.1 63.529C1022.1 60.9521 1020.56 58.6261 1018.18 57.6263" fill="#B2B2B2"/>
<g id="&#226;&#156;&#143;&#239;&#184;&#143; Percentage">
<path d="M966.132 72.7316L974.868 56.0124V55.7568H964.527V52.2197H979.186V55.7994L970.621 72.7316H966.132Z" fill="white"/>
<path d="M990.824 73.2571C989.337 73.2571 988.011 72.9399 986.847 72.3054C985.691 71.6709 984.763 70.7523 984.062 69.5497C982.917 67.7883 982.344 65.4823 982.344 62.6319C982.344 59.2322 983.101 56.5617 984.616 54.6204C986.132 52.679 988.224 51.7084 990.895 51.7084C992.846 51.7084 994.508 52.234 995.881 53.2851C997.263 54.3363 998.102 55.7189 998.395 57.4329H994.148C993.949 56.7606 993.551 56.2255 992.955 55.8278C992.368 55.43 991.671 55.2312 990.867 55.2312C989.465 55.2312 988.362 55.8609 987.557 57.1204C986.761 58.3704 986.387 60.0608 986.435 62.1916H986.69C987.154 61.2256 987.841 60.4822 988.75 59.9614C989.669 59.4311 990.725 59.1659 991.918 59.1659C993.859 59.1659 995.469 59.8099 996.747 61.0978C998.026 62.3857 998.665 64.0098 998.665 65.97C998.665 68.1008 997.931 69.848 996.463 71.2116C994.995 72.5753 993.116 73.2571 990.824 73.2571ZM988.139 68.6832C988.849 69.3839 989.73 69.7343 990.781 69.7343C991.832 69.7343 992.713 69.3887 993.423 68.6974C994.143 67.9966 994.503 67.1301 994.503 66.0979C994.503 65.0562 994.153 64.1944 993.452 63.5126C992.751 62.8213 991.866 62.4756 990.796 62.4756C989.725 62.4756 988.835 62.8166 988.125 63.4984C987.424 64.1802 987.074 65.0325 987.074 66.0553C987.074 67.097 987.429 67.9729 988.139 68.6832Z" fill="white"/>
</g>
</g>
<path id="Wifi" d="M913.959 50.8742C920.859 50.8745 927.494 53.5806 932.495 58.433C932.871 58.8077 933.473 58.803 933.844 58.4225L937.443 54.7145C937.631 54.5215 937.736 54.2601 937.734 53.9881C937.733 53.7161 937.625 53.456 937.435 53.2653C924.311 40.4267 903.606 40.4267 890.482 53.2653C890.291 53.4559 890.184 53.7159 890.182 53.9879C890.18 54.2599 890.285 54.5214 890.472 54.7145L894.073 58.4225C894.443 58.8035 895.046 58.8083 895.422 58.433C900.423 53.5802 907.059 50.8742 913.959 50.8742ZM914.059 62.0682C917.849 62.0679 921.505 63.5062 924.315 66.1035C924.695 66.4721 925.294 66.4641 925.664 66.0854L929.259 62.3775C929.449 62.183 929.554 61.9192 929.551 61.645C929.548 61.3709 929.438 61.1092 929.245 60.9187C920.688 52.794 907.436 52.794 898.88 60.9187C898.686 61.1092 898.576 61.371 898.573 61.6452C898.571 61.9195 898.676 62.1833 898.866 62.3775L902.46 66.0854C902.831 66.4641 903.429 66.4721 903.809 66.1035C906.618 63.5079 910.27 62.0698 914.059 62.0682ZM921.369 69.3055C921.375 69.5804 921.269 69.8455 921.077 70.0381L914.858 76.4443C914.675 76.6326 914.427 76.7386 914.168 76.7386C913.908 76.7386 913.66 76.6326 913.477 76.4443L907.257 70.0381C907.065 69.8454 906.96 69.5802 906.965 69.3053C906.971 69.0303 907.088 68.77 907.288 68.5857C911.259 65.1568 917.076 65.1568 921.048 68.5857C921.247 68.7701 921.364 69.0306 921.369 69.3055Z" fill-rule="evenodd" clip-rule="evenodd" fill="#222227"/>
<g id="Mobile Signal">
<path d="M854.154 52.028C854.154 50.4831 855.406 49.2308 856.951 49.2308H859.748C861.293 49.2308 862.545 50.4831 862.545 52.028V74.4056C862.545 75.9504 861.293 77.2028 859.748 77.2028H856.951C855.406 77.2028 854.154 75.9504 854.154 74.4056V52.028Z" fill="#222227"/>
<path d="M868.14 46.4336C868.14 44.8887 869.392 43.6364 870.937 43.6364H873.734C875.279 43.6364 876.531 44.8887 876.531 46.4336V74.4056C876.531 75.9504 875.279 77.2028 873.734 77.2028H870.937C869.392 77.2028 868.14 75.9504 868.14 74.4056V46.4336Z" fill="#222227"/>
<path d="M840.168 61.8182C840.168 60.2733 841.42 59.021 842.965 59.021H845.762C847.307 59.021 848.559 60.2733 848.559 61.8182V74.4056C848.559 75.9504 847.307 77.2028 845.762 77.2028H842.965C841.42 77.2028 840.168 75.9504 840.168 74.4056V61.8182Z" fill="#222227"/>
<path d="M826.182 68.8112C826.182 67.2663 827.434 66.014 828.979 66.014H831.776C833.321 66.014 834.573 67.2663 834.573 68.8112V74.4056C834.573 75.9504 833.321 77.2028 831.776 77.2028H828.979C827.434 77.2028 826.182 75.9504 826.182 74.4056V68.8112Z" fill="#222227"/>
</g>
<g id="Time">
<path d="M129.206 79.3125C126.038 79.3125 123.439 78.446 121.408 76.7131C119.376 74.9801 118.297 72.75 118.169 70.0227H123.325C123.496 71.429 124.128 72.5653 125.222 73.4318C126.315 74.2983 127.658 74.7315 129.249 74.7315C131.053 74.7315 132.509 74.1775 133.616 73.0696C134.739 71.9474 135.3 70.4702 135.3 68.6378C135.3 66.8054 134.739 65.321 133.616 64.1846C132.509 63.0341 131.067 62.4588 129.291 62.4588C128.041 62.4588 126.926 62.7216 125.946 63.2471C124.98 63.7727 124.213 64.5184 123.645 65.4844H118.659L120.257 47.7997H138.773V52.4446H124.518L123.773 61.0738H124.135C125.555 59.1562 127.722 58.1974 130.634 58.1974C133.545 58.1974 135.932 59.1633 137.793 61.0952C139.668 63.027 140.605 65.4986 140.605 68.5099C140.605 71.7202 139.554 74.3267 137.452 76.3295C135.364 78.3182 132.615 79.3125 129.206 79.3125Z" fill="#222227"/>
<path d="M149.862 75.2855C148.868 75.2855 148.051 74.9659 147.412 74.3267C146.773 73.6875 146.453 72.8849 146.453 71.919C146.453 70.9389 146.773 70.1363 147.412 69.5113C148.051 68.8721 148.868 68.5525 149.862 68.5525C150.871 68.5525 151.688 68.8721 152.313 69.5113C152.952 70.1363 153.271 70.9389 153.271 71.919C153.271 72.8849 152.952 73.6875 152.313 74.3267C151.688 74.9659 150.871 75.2855 149.862 75.2855ZM149.862 59.3054C148.868 59.3054 148.051 58.9929 147.412 58.3679C146.773 57.7287 146.453 56.9261 146.453 55.9602C146.453 54.9801 146.773 54.1775 147.412 53.5525C148.051 52.9133 148.868 52.5937 149.862 52.5937C150.871 52.5937 151.688 52.9133 152.313 53.5525C152.952 54.1775 153.271 54.9801 153.271 55.9602C153.271 56.9261 152.952 57.7287 152.313 58.3679C151.688 58.9929 150.871 59.3054 149.862 59.3054Z" fill="#222227"/>
<path d="M167.195 78.5454V53.3395H166.833L159.183 58.7088V53.4247L167.216 47.7997H172.692V78.5454H167.195Z" fill="#222227"/>
<path d="M188 64.9091V60.6477H191.75C193.313 60.6477 194.584 60.2216 195.564 59.3693C196.544 58.5028 197.034 57.3807 197.034 56.0028C197.034 54.6392 196.551 53.5525 195.586 52.7429C194.634 51.919 193.355 51.5071 191.75 51.5071C190.159 51.5071 188.867 51.9261 187.872 52.7642C186.892 53.6023 186.353 54.7457 186.253 56.1946H181.118C181.26 53.3679 182.297 51.1378 184.229 49.5042C186.161 47.8565 188.725 47.0327 191.921 47.0327C194.904 47.0327 197.382 47.8139 199.357 49.3764C201.346 50.9247 202.34 52.8778 202.34 55.2358C202.34 57.0398 201.836 58.5809 200.827 59.8594C199.833 61.1378 198.483 61.9545 196.779 62.3096V62.6719C198.881 62.9133 200.536 63.7017 201.743 65.0369C202.965 66.3721 203.576 68.0625 203.576 70.1079C203.576 72.75 202.468 74.9446 200.252 76.6917C198.05 78.4389 195.28 79.3125 191.942 79.3125C188.632 79.3125 185.934 78.4673 183.846 76.777C181.772 75.0866 180.664 72.8352 180.522 70.0227H185.784C185.898 71.4432 186.516 72.5795 187.638 73.4318C188.76 74.2699 190.209 74.6889 191.985 74.6889C193.746 74.6889 195.181 74.2344 196.289 73.3253C197.411 72.402 197.972 71.2159 197.972 69.767C197.972 68.2613 197.425 67.0753 196.331 66.2088C195.238 65.3423 193.746 64.9091 191.857 64.9091H188Z" fill="#222227"/>
</g>
</g>
</g>
</svg>
`;
var $a = kt(El(), 1),
  Ih = to
    .replace(/ id="[^"]*"/g, "")
    .replace(/<rect[^>]*\/>/g, "")
    .replace(/<\/?g>/g, "")
    .replace(/^\s*<svg[^>]*>|<\/svg>\s*$/g, "")
    .replace(/fill="#B2B2B2"/g, 'fill="#222227" fill-opacity=".34"'),
  lo = ({ x: t, w: l, c: e }) =>
    (0, $a.jsx)("svg", {
      className: e,
      viewBox: `${t} 38 ${l} 48`,
      style: { width: l / 2.72, height: 48 / 2.72 },
      fill: "none",
      dangerouslySetInnerHTML: { __html: Ih },
    }),
  eo = () =>
    (0, $a.jsxs)("div", {
      className: "status",
      "aria-hidden": "true",
      children: [
        (0, $a.jsx)(lo, { x: 117, w: 89, c: "time" }),
        (0, $a.jsx)(lo, { x: 825.5, w: 197.5, c: "sig" }),
      ],
    });
var T = kt(El(), 1),
  ao = navigator.userAgent,
  Ph = /iP(hone|ad|od)/.test(ao) || (/Macintosh/.test(ao) && navigator.maxTouchPoints > 1),
  r5 = new URLSearchParams(location.search),
  oo = [
    ["hoodie", "\u0647\u0648\u062F\u064A"],
    ["tee", "\u062A\u064A\u0634\u0631\u062A"],
    ["shirt", "\u0642\u0645\u064A\u0635"],
    ["pull", "\u0628\u0644\u0648\u0641\u0631"],
    ["jacket", "\u062C\u0627\u0643\u064A\u062A"],
  ],
  d5 = Object.fromEntries(oo),
  tm = [
    ["kind", "\u0627\u0644\u0642\u0637\u0639\u0629", "tee"],
    ["color", "\u0627\u0644\u0644\u0648\u0646", "colors"],
    ["pat", "\u0627\u0644\u0646\u0642\u0634\u0629", "pattern"],
    ["art", "\u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A", "sticker"],
  ].map(([t, l, e]) => [t, l, (0, T.jsx)(_t, { n: e, s: 26 })]),
  lm = [
    ["base", "\u0627\u0644\u0642\u0645\u0627\u0634"],
    ["sleeve", "\u0627\u0644\u0623\u0643\u0645\u0627\u0645"],
    ["trim", "\u0627\u0644\u062D\u0648\u0627\u0641"],
  ],
  h5 = [
    "\u0627\u0644\u0623\u0645\u0627\u0645\u064A",
    "\u0627\u0644\u062E\u0644\u0641\u064A",
    "\u0627\u0644\u064A\u0645\u064A\u0646",
    "\u0627\u0644\u0634\u0645\u0627\u0644",
  ],
  em = [
    "\u0623\u0645\u0627\u0645\u064A",
    "\u062E\u0644\u0641\u064A",
    "\u064A\u0645\u064A\u0646",
    "\u0634\u0645\u0627\u0644",
  ],
  no = [0, 2, 1, 3],
  am = Ni.map(([t, l]) => [t, l, (0, T.jsx)(_t, { n: t, s: 24 })]),
  Oi = "#f4f1ea",
  gu = {
    kind: "tee",
    base: Oi,
    sleeve: null,
    trim: null,
    pat: null,
    inks: [],
    own: !1,
    k: 1,
    items: [],
  },
  Lu = 1,
  so = { shirt: [10.5, 2, 0.62], jacket: [10.5, 2, 0.62] },
  m5 = (t, l) => {
    let [e, a, n] = (l.side === 0 && so[t]) || [0, 0, 1];
    return { ...l, x: e + l.auto.x * n, y: a + l.auto.y * n, w: l.auto.w * n };
  },
  nm = (t, l, e = 0, a = 19, n = 1) =>
    m5(t, { id: Lu++, art: l, side: e, r: 0, flip: !1, auto: { x: 0, y: n, w: a } }),
  uo = (t) => new Promise((l) => setTimeout(l, t)),
  Fa = (t) => t[(Math.random() * t.length) | 0],
  um = oo.map(([t, l]) => ({
    id: t,
    name: l,
    node: (0, T.jsx)("span", {
      className: "gar",
      children: (0, T.jsx)("img", { src: `k/${t}.webp`, alt: "", draggable: !1 }),
    }),
  })),
  v5 = (t, l, e) => ({
    id: t,
    name: l,
    c: e,
    node: (0, T.jsx)("i", { className: "ball", style: { "--c": e } }),
  }),
  io = Ge.map(([t, l]) => v5(l, t, l)),
  im = new Set(Ge.map((t) => t[1])),
  y5 = "sammem-design",
  cm = () => {
    try {
      let t = JSON.parse(sessionStorage.getItem(y5));
      if ((sessionStorage.removeItem(y5), t))
        return ((Lu = Math.max(Lu, ...t.items.map((l) => l.id + 1))), t);
    } catch {}
    return gu;
  };
function g5() {
  let [t, l] = (0, A.useState)(cm),
    [e, a] = (0, A.useState)([]),
    [n, u] = (0, A.useState)("kind"),
    [i, c] = (0, A.useState)("base"),
    [f, o] = (0, A.useState)("pat"),
    [m, y] = (0, A.useState)("words"),
    [s, r] = (0, A.useState)(null),
    [C, x] = (0, A.useState)(0),
    [b, h] = (0, A.useState)("edit"),
    [d, v] = (0, A.useState)(!1),
    [L, w] = (0, A.useState)(null),
    [_, N] = (0, A.useState)(!1),
    [p, E] = (0, A.useState)(null),
    [S, D] = (0, A.useState)(!1),
    [j, G] = (0, A.useState)(null),
    [H, U] = (0, A.useState)(null),
    [B, Z] = (0, A.useState)(!1),
    [R, Dt] = (0, A.useState)(!1),
    [Et, st] = (0, A.useState)(null),
    [Xl, It] = (0, A.useState)(null),
    [r1, Wa] = (0, A.useState)(1),
    vt = (0, A.useRef)(),
    Ml = (0, A.useRef)(),
    Cu = (0, A.useRef)(),
    Ia = (0, A.useRef)(),
    Pa = (0, A.useRef)(),
    tn = (0, A.useRef)(),
    J = (0, A.useRef)(),
    jl = (0, A.useRef)(),
    yt = (0, A.useRef)(t),
    _i = (0, A.useRef)(b),
    Di = (0, A.useRef)(null),
    Hi = (0, A.useRef)({}),
    C5 = (0, A.useRef)(),
    O1 = (0, A.useRef)({}),
    Ui = (0, A.useRef)(),
    p5 = (0, A.useRef)(),
    pu = (0, A.useRef)({}),
    b5 = (0, A.useRef)(),
    Ri = (0, A.useRef)();
  ((yt.current = t), (_i.current = b));
  let ln = (0, A.useCallback)((g, M = yt.current) => {
      (a((O) => [...O.slice(-59), M]), (yt.current = g), l(g));
    }, []),
    A1 = (g) => ln({ ...yt.current, ...g }),
    S5 = (g, M) => {
      (clearTimeout(b5.current),
        U({ text: g, act: M, id: Math.random() }),
        (b5.current = setTimeout(() => U(null), M ? 4600 : 2600)));
    },
    en = (0, A.useCallback)((g) => {
      let M = vt.current,
        O = M.clientWidth,
        q = M.clientHeight,
        tt = O > q * 1.15 && O > 600,
        Q = Ia.current.offsetTop + Ia.current.offsetHeight;
      if (
        ((O1.current = tt
          ? {
              edit: {
                x: Pa.current.offsetWidth + 16,
                y: 20,
                w: O - Pa.current.offsetWidth - 16,
                h: q - 56,
              },
              done: {
                x: tn.current.offsetWidth + 16,
                y: 20,
                w: O - tn.current.offsetWidth - 16,
                h: q - 56,
              },
            }
          : {
              edit: { x: 0, y: Q, w: O, h: Pa.current.offsetTop - Q - 22 },
              done: { x: 0, y: Q, w: O, h: tn.current.offsetTop - Q - 26 },
            }),
        (O1.current.size = [O, q]),
        Ui.current)
      ) {
        let F = i8(O, q, 25);
        (Ui.current.setAttribute("d", F), M.style.setProperty("--clip", `path("${F}")`));
      }
      for (let F of new Set([J.current, jl.current]))
        F &&
          F.mode !== "show" &&
          F.layout(O, q, F.mode === "result" ? O1.current.done : O1.current.edit, g);
    }, []),
    ho = (g) =>
      g.some((M) => M.art.startsWith("w:"))
        ? document.fonts.load("900 40px Thm", "\u0635\u0645").catch(() => {})
        : null,
    mo = (g) => g.map((M) => ({ ...M, art: s1(M.art) })),
    T5 = async (g) => {
      let M;
      do
        ((M = yt.current),
          g.colors(M, !0),
          M.pat && g.inks(M.inks, !0),
          g.pattern(M.pat, M.k, !0),
          await ho(M.items),
          await g.place(mo(M.items)),
          await g.inking,
          g.on !== M.kind && (await g.wear(M.kind, !0)),
          (g.on = M.kind));
      while (M !== yt.current);
    },
    Bi = (g) => g.layout(...O1.current.size, O1.current.edit, !0),
    Zi = () => {
      let g = jl.current;
      return (
        It(null),
        T5(g)
          .then(() => Z(!0))
          .catch(() => {
            J.current === g &&
              It({
                t: "\u0627\u0644\u0642\u0637\u0639\u0629 \u0645\u0627 \u062D\u0645\u0651\u0644\u062A\u0634",
                s: "\u0627\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A",
                f: () => Zi(),
              });
          })
      );
    },
    Yi = (0, A.useRef)(0),
    E5 = (0, A.useRef)(),
    qi = (g) => {
      let M = J.current;
      if (((jl.current.solo = !0), jl.current.kind && jl.current.rest(), M !== jl.current)) {
        let O = M.items?.map((q) => q.id);
        (M.leave?.(),
          (jl.current.mode = "edit"),
          (J.current = jl.current),
          (jl.current.on = null),
          Dt(!1),
          _i.current !== "edit" && h("edit"),
          O && Zi());
      }
      if (g !== "no" && Yi.current++ < 5)
        return (
          clearTimeout(E5.current),
          (E5.current = setTimeout(() => Wa((O) => O + 1), 350 * Yi.current))
        );
      It({
        t:
          g === "no"
            ? "\u0627\u0644\u0640 3D \u0645\u0634 \u0645\u062F\u0639\u0648\u0645"
            : "\u0627\u0644\u0640 3D \u0648\u0642\u0641 \u0644\u062D\u0638\u0629",
        s: "\u0643\u0645\u0651\u0644 \u0639\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629 \u0639\u0627\u062F\u064A",
        f: vo,
      });
    },
    vo = () => {
      if ((It(null), r1 > 6)) {
        try {
          sessionStorage.setItem(y5, JSON.stringify(yt.current));
        } catch {}
        return location.reload();
      }
      Wa((g) => g + 1);
    };
  ((0, A.useEffect)(() => {
    Ri.current = {
      frame: Hi.current,
      floor: C5.current,
      select: r,
      side: x,
      begin: () => (Di.current = yt.current),
      commit: (O) => {
        let q = new Map(O.map((Q) => [Q.id, Q])),
          tt = {
            ...yt.current,
            items: yt.current.items.map((Q) => {
              let F = q.get(Q.id);
              return F &&
                (F.side !== Q.side || F.x !== Q.x || F.y !== Q.y || F.w !== Q.w || F.r !== Q.r)
                ? { ...Q, auto: null, side: F.side, x: F.x, y: F.y, w: F.w, r: F.r }
                : Q;
            }),
          };
        (ln(tt, Di.current || yt.current), (Di.current = null));
      },
    };
    let g = (J.current = jl.current = new Mi(Cu.current, Ri.current)),
      M = (O) => J.current.handle(O);
    (Hi.current.size.addEventListener("pointerdown", M),
      en(!0),
      Bi(g),
      Zi(),
      r5.has("dev") && (window.design = (O) => ln({ ...yt.current, ...O })));
  }, []),
    (0, A.useEffect)(() => {
      let g = !0,
        M = setTimeout(
          () =>
            g && st("\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0642\u0637\u0639\u0629"),
          900,
        ),
        O = setTimeout(
          () =>
            g &&
            st(
              "\u0627\u0644\u0646\u062A \u0636\u0639\u064A\u0641\u060C \u0628\u0646\u0643\u0645\u0651\u0644 \u062A\u062D\u0645\u064A\u0644",
            ),
          14e3,
        );
      return (
        (async () => {
          let q;
          try {
            if (r5.has("flat") || !window.WebGL2RenderingContext) throw "no";
            await B5("studio");
            let { Studio: tt } = await import("./c/studio.js");
            if (!g) return;
            for (
              q = new tt(Ml.current, {
                ...Ri.current,
                lost: () => {
                  J.current === q ? qi("lost") : g && ((g = !1), q.leave(), qi("lost"));
                },
              }),
                Bi(q);
              ;
            ) {
              await T5(q);
              let Q = yt.current;
              for (; g && (J.current.busy || _i.current !== "edit");) await uo(160);
              if (!g || Q === yt.current) break;
            }
            if (!g) return q.leave();
            (J.current.sel && J.current.pick(null),
              (J.current = q),
              Bi(q),
              r5.has("dev") && (window.studio = q),
              Z(!0),
              Dt(!0),
              It(null),
              setTimeout(() => {
                g && (Yi.current = 0);
              }, 3e4),
              q.warm());
          } catch (tt) {
            (g && (q?.leave(), qi(tt === "no" ? "no" : "err")), tt !== "no" && console.warn(tt));
          } finally {
            (clearTimeout(M), clearTimeout(O), st(null));
          }
        })(),
        () => {
          ((g = !1), clearTimeout(M), clearTimeout(O));
        }
      );
    }, [r1]),
    (0, A.useLayoutEffect)(() => {
      en(!0);
      let g = new ResizeObserver(() => en(!0));
      return (
        g.observe(vt.current),
        g.observe(Pa.current),
        g.observe(tn.current),
        () => g.disconnect()
      );
    }, []));
  let M5 = (g) => {
      let M = J.current,
        O = setTimeout(() => st("\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644" + d5[g]), 260);
      return M.wear(g)
        .then(
          () => {
            M.on = g;
          },
          () => {
            yt.current.kind === g &&
              It({
                t: `\u0627\u0644${d5[g]} \u0645\u0627 \u062D\u0645\u0651\u0644\u0634`,
                s: "\u0627\u062A\u0623\u0643\u062F \u0645\u0646 \u0627\u0644\u0646\u062A",
                f: () => {
                  (It(null), M5(g));
                },
              });
          },
        )
        .finally(() => {
          (clearTimeout(O), yt.current.kind === g && st(null));
        });
    },
    an = (0, A.useRef)(!0);
  ((0, A.useEffect)(() => {
    an.current || (It(null), M5(t.kind));
  }, [t.kind]),
    (0, A.useEffect)(() => {
      an.current || J.current.colors(t);
    }, [t.base, t.sleeve, t.trim]),
    (0, A.useEffect)(() => {
      if (an.current) return;
      let g = J.current;
      (t.pat && g.inks(t.inks, g.pat !== t.pat), g.pattern(t.pat, t.k));
    }, [t.pat, t.k, t.inks]),
    (0, A.useEffect)(() => {
      if (an.current) {
        an.current = !1;
        return;
      }
      let g = !0,
        M = J.current;
      return (
        M.place(t.items.map((O) => ({ ...O, art: s1(O.art), fresh: !0 }))).then(() => {
          g && M.next && (M.pick(M.next), (M.next = null));
        }),
        () => {
          g = !1;
        }
      );
    }, [t.items]));
  let w5 = () => {
      if ((U(null), !e.length)) return;
      At();
      let g = e[e.length - 1];
      (a(e.slice(0, -1)), (yt.current = g), l(g), J.current.pick(null));
    },
    z5 = (0, A.useRef)();
  z5.current = w5;
  let yo = (g, M, O) => {
      let q = yt.current,
        [tt, Q, F] = (g === 0 && so[q.kind]) || [0, 0, 1],
        [d1, h1] = J.current.spot(
          g,
          M * F,
          O * F,
          tt,
          Q,
          q.items.map((Ql) => ({ ...Ql, asp: s1(Ql.art).asp })),
        );
      return { side: g, x: (d1 - tt) / F, y: (h1 - Q) / F };
    },
    Gi = (g, M) => {
      let O = J.current,
        q = s1(g),
        tt = Math.min(g.startsWith("w:") ? 22 : 15, 16.5 / q.asp),
        Q = M || yo(O.side(), tt, tt * q.asp),
        F = {
          id: Lu++,
          art: g,
          side: Q.side,
          x: Q.x,
          y: Q.y,
          w: M?.w || tt,
          r: 0,
          flip: !1,
          auto: M ? null : { x: Q.x, y: Q.y, w: tt },
        };
      (F.auto && (F = m5(t.kind, F)),
        (O.next = F.id),
        At(12),
        O.kick(0.6),
        A1({ items: [...yt.current.items, F].slice(-40) }));
    },
    bu = (g) => {
      let M = yt.current.items,
        O = M.find((q) => q.id === s);
      O && A1({ items: g(M, O) });
    },
    Vi = () => {
      (At(), bu((g, M) => g.filter((O) => O !== M)));
    },
    go = () => {
      (At(),
        bu((g, M) => {
          let O = { ...M, id: Lu++, auto: null, x: M.x + 3, y: M.y - 3 };
          return ((J.current.next = O.id), [...g, O]);
        }));
    },
    Lo = () => {
      (At(), bu((g, M) => g.map((O) => (O === M ? { ...M, flip: !M.flip } : O))));
    },
    Co = () => {
      (At(), bu((g, M) => [...g.filter((O) => O !== M), M]));
    },
    x5 = (0, A.useRef)(Vi);
  ((x5.current = Vi),
    (0, A.useEffect)(() => {
      let g = (M) => {
        M.target.matches("input") ||
          ((M.key === "Delete" || M.key === "Backspace") && s && (M.preventDefault(), x5.current()),
          M.key === "z" &&
            (M.ctrlKey || M.metaKey) &&
            b === "edit" &&
            (M.preventDefault(), z5.current()));
      };
      return (addEventListener("keydown", g), () => removeEventListener("keydown", g));
    }, [s, b]));
  let po = (g) => (M) => {
      if (M.button) return;
      let O = M.currentTarget,
        q = M.clientX,
        tt = M.clientY,
        Q = p5.current,
        F = M.pointerType !== "mouse",
        d1 = new Zt(0, 0.16, 0.62),
        h1 = new Zt(0, 0.16, 0.62),
        Ql,
        cn = !1,
        fn,
        Qi,
        he = null,
        Yo = (wl) => {
          let Tu = [d1.step(wl, 0.1), h1.step(wl, 0.1)].some(Boolean),
            on = Math.hypot(d1.v, h1.v),
            sn = Math.min(0.22, on / 6500),
            je = Math.atan2(h1.v, d1.v);
          return (
            (Q.style.transform = `translate(${d1.x.toFixed(1)}px,${h1.x.toFixed(1)}px) translate(-50%,-50%) rotate(${je.toFixed(3)}rad) scale(${(1 + sn).toFixed(3)},${(1 - sn * 0.8).toFixed(3)}) rotate(${(-je).toFixed(3)}rad)`),
            Tu && cn
          );
        },
        H5 = (wl) => {
          let Tu = wl.clientX - q,
            on = wl.clientY - tt;
          if (!cn)
            if (on < -9 && -on > Math.abs(Tu) * 0.9) {
              ((cn = !0),
                (fn = J.current),
                (Ql = s1(g)),
                (Qi = Math.min(g.startsWith("w:") ? 22 : 15, 16.5 / Ql.asp)));
              try {
                O.setPointerCapture(wl.pointerId);
              } catch {}
              ((O.dataset.away = 1), fn.pick(null), (Q.innerHTML = ""));
              let Mu = Ql.canvas
                  ? Ql.canvas
                  : Object.assign(new Image(), { src: Ql.src, draggable: !1 }),
                Ji = Ql.canvas
                  ? Object.assign(document.createElement("canvas"), {
                      width: Mu.width,
                      height: Mu.height,
                    })
                  : Mu;
              (Ql.canvas && Ji.getContext("2d").drawImage(Mu, 0, 0),
                (Ji.style.width = Qi * fn.scale + "px"),
                Q.append(Ji),
                (Q.className = "ghost on"));
            } else {
              Math.hypot(Tu, on) > 12 && U5();
              return;
            }
          wl.preventDefault();
          let sn = vt.current.getBoundingClientRect(),
            je = wl.clientX - sn.left,
            Ki = wl.clientY - sn.top - (F ? 34 : 0);
          (!d1.x && !h1.x && (d1.jump(je), h1.jump(Ki)), (d1.to = je), (h1.to = Ki), Jt(Yo));
          let Eu = fn.cast(je, Ki);
          ((he = Eu && Eu.side < 4 && !Eu.back ? Eu : null), Q.classList.toggle("ok", !!he));
        },
        Su = () => {
          if (cn) {
            if (he) {
              let wl = fn.anchor(he.side);
              (Gi(g, { side: he.side, x: he.u - wl[0], y: he.v - wl[1], w: Qi }),
                (Q.className = "ghost"));
            } else Q.className = "ghost back";
            ((O.dataset.lock = 1), setTimeout(() => delete O.dataset.lock, 50));
          }
          ((cn = !1), U5());
        },
        U5 = () => {
          (delete O.dataset.away,
            removeEventListener("pointermove", H5),
            removeEventListener("pointerup", Su),
            removeEventListener("pointercancel", Su));
        };
      (addEventListener("pointermove", H5, { passive: !1 }),
        addEventListener("pointerup", Su),
        addEventListener("pointercancel", Su));
    },
    nn = n === "pat" && f !== "pat" ? t.inks[f] : i === "base" ? t.base : t[i] || t.base,
    N5 = (g, M) => {
      let O = yt.current,
        q = J.current,
        tt;
      (n === "pat" && f !== "pat"
        ? ((tt = { ...O, inks: O.inks.map((Q, F) => (F === f ? g : Q)), own: !0 }),
          M || q.inks(tt.inks))
        : ((tt = { ...O, [i]: i !== "base" && g === O.base ? null : g }),
          i === "base" && O.pat && !O.own && (tt.inks = Ve(O.pat, g)),
          M || (q.colors(tt), tt.inks !== O.inks && q.inks(tt.inks))),
        M && ln(tt));
    },
    un = (0, A.useRef)();
  un.current = {
    live: (g) => N5(g),
    pick: (g) => {
      (N5(g, !0), J.current.kick(0.35));
    },
    kind: (g) => {
      (At(12), A1({ kind: g, items: yt.current.items.map((M) => (M.auto ? m5(g, M) : M)) }));
    },
    pat: (g) => {
      (At(12),
        J.current.kick(0.5),
        A1(
          g
            ? { pat: g, inks: Ve(g, yt.current.base), own: !1, k: 1 }
            : { pat: null, inks: [], own: !1 },
        ));
    },
  };
  let bo = (0, A.useCallback)((g) => un.current.live(g), []),
    So = (0, A.useCallback)((g) => un.current.pick(g), []),
    To = (0, A.useCallback)((g) => un.current.kind(g), []),
    Eo = (0, A.useCallback)((g) => un.current.pat(g), []),
    Mo = (0, A.useMemo)(
      () =>
        im.has(nn) || !nn
          ? io
          : [v5(nn, "\u0644\u0648\u0646 \u0627\u0644\u0646\u0642\u0634\u0629", nn), ...io],
      [n, f, i, t.pat],
    ),
    wo = (0, A.useMemo)(
      () => [
        v5(null, "\u0633\u0627\u062F\u0629", t.base),
        ...ki.map((g) => ({
          id: g,
          name: Qe[g].name,
          node: (0, T.jsx)("span", {
            className: "ball pt",
            children: (0, T.jsx)(I8, {
              id: g,
              base: t.base,
              inks: t.pat === g ? t.inks : Ve(g, t.base),
            }),
          }),
        })),
      ],
      [t.base, t.pat, t.inks],
    ),
    zo = n === "color" ? (i === "base" ? t.base !== Oi : !!t[i]) : n === "pat" ? !!t.pat : !1,
    Xi = JSON.stringify({ ...t, inks: [] }) === JSON.stringify(gu),
    xo = () => {
      if ((At(12), J.current.kick(0.4), n === "color")) {
        let g = { [i]: i === "base" ? Oi : null };
        return (i === "base" && t.pat && !t.own && (g.inks = Ve(t.pat, Oi)), A1(g));
      }
      if (f !== "pat") return A1({ inks: Ve(t.pat, t.base), own: !1 });
      A1({ pat: null, inks: [], own: !1 });
    },
    No = () => {
      Xi ||
        (At(14),
        J.current.pick(null),
        o("pat"),
        c("base"),
        ln(gu),
        S5(
          "\u0631\u062C\u0639\u062A \u0644\u0623\u0648\u0644 \u0627\u0644\u0637\u0631\u064A\u0642",
          "\u062A\u0631\u0627\u062C\u0639",
        ));
    },
    Oo = () => {
      At(16);
      let g = t.kind,
        M = Fa(Ge)[1],
        O = Math.random() < 0.6 ? Fa(ki) : null,
        q = Math.random() < 0.5,
        tt = {
          base: M,
          sleeve: q ? Fa(Ge)[1] : null,
          trim: Math.random() < 0.5 ? Fa(["#ffffff", "#17171a", Fa(Ge)[1]]) : null,
          pat: O,
          inks: O ? Ve(O, M) : [],
          own: !1,
          items: [],
        };
      if (!O || Math.random() < 0.5) {
        let Q = Fa(Ni.flatMap((F) => i5(F[0])));
        tt.items.push(nm(g, Q, 0, Math.min(Q.startsWith("w:") ? 26 : 20, 19 / s1(Q).asp)));
      }
      (o("pat"), J.current.twirl(), A1(tt));
    },
    Ao = (g) => {
      (u(g), o("pat"), s && J.current.pick(null));
    },
    _o = (g) => {
      (c(g), J.current.show(g));
    },
    Do = async () => {
      if (b !== "edit" || !B) return;
      (At(14), U(null), It(null));
      let g = J.current;
      (g.pick(null),
        E(null),
        G(null),
        (pu.current = {}),
        h("show"),
        await uo(140),
        en(),
        await g.print(O1.current.done),
        J.current === g &&
          (x(0),
          h("done"),
          g.thumbs(150).then(
            (M) => {
              J.current === g && G(M);
            },
            () => {},
          )));
    },
    Xe = (0, A.useRef)(),
    ji = (0, A.useRef)(C),
    O5 = (g) => {
      let M = pu.current;
      if (M[g]) return Promise.resolve(M[g]);
      if (Xe.current?.v === g && Xe.current.bag === M) return Xe.current.p;
      let O = (Xe.current = { v: g, bag: M });
      return (O.p = J.current
        .shot(g)
        .then(
          (q) =>
            (M[g] = new File([q], `${d5[yt.current.kind]}-${em[g]}.png`, { type: "image/png" })),
        )
        .catch(() => null)
        .finally(() => {
          Xe.current === O && (Xe.current = null);
        }));
    };
  ((ji.current = C),
    (0, A.useEffect)(() => {
      if ((E(null), D(!1), b !== "done")) return;
      let g = !0,
        M = setTimeout(async () => {
          for (let O of [C, ...no.filter((q) => q !== C)]) {
            if (!g) return;
            let q = await O5(O);
            g && q && O === C && E(O);
          }
          J.current.rested?.();
        }, 200);
      return () => {
        ((g = !1), clearTimeout(M));
      };
    }, [b, C]));
  let A5 = () => {
      (h("edit"), (pu.current = {}));
      let g = J.current;
      (g.stop(), g.again(), (g.hero = O1.current.edit), en());
    },
    Ho = () => {
      (a([]), (yt.current = gu), l(gu), u("kind"), o("pat"), c("base"), A5());
    },
    _5 = () => {
      (D(!0), setTimeout(() => D(!1), 2400));
    },
    D5 = (g) => {
      let M = document.createElement("a"),
        O = URL.createObjectURL(g);
      ((M.href = O),
        (M.download = g.name),
        document.body.append(M),
        M.click(),
        M.remove(),
        setTimeout(() => URL.revokeObjectURL(O), 6e4),
        _5());
    },
    Uo = (g) => Ph && navigator.canShare?.({ files: [g] }),
    Ro = async (g) => {
      try {
        (await navigator.share({ files: [g] }), _5());
      } catch (M) {
        M.name !== "AbortError" && D5(g);
      }
    },
    Bo = async () => {
      if (_) return;
      At();
      let g = C,
        M = pu.current[g];
      if (!M) {
        N(!0);
        for (let O = 0; O < 2 && !M && ji.current === g; O++) {
          let q = O5(g);
          ((J.current.hurry = !0), (M = await q));
        }
        N(!1);
      }
      if (!M)
        return (
          ji.current === g &&
          S5(
            "\u0645\u0627 \u0627\u062A\u062D\u0645\u0651\u0644\u062A\u0634\u060C \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A",
          )
        );
      (E(g), Uo(M) ? navigator.userActivation?.isActive !== !1 && Ro(M) : D5(M));
    },
    Zo = (0, A.useMemo)(
      () =>
        no.map((g) => [
          g,
          h5[g],
          j ? (0, T.jsx)(sm, { c: j[g] }) : (0, T.jsx)(co, { kind: t.kind, on: "all" }),
        ]),
      [j, t.kind],
    ),
    _1 = s ? "tools" : n === "pat" && !t.pat ? "none" : n;
  return (0, T.jsxs)("div", {
    className: "page",
    children: [
      (0, T.jsx)("svg", {
        className: "edge",
        "aria-hidden": "true",
        children: (0, T.jsx)("path", { ref: Ui }),
      }),
      (0, T.jsxs)("main", {
        ref: vt,
        className: "panel " + b + (B ? " ready" : "") + (R ? " solid" : ""),
        children: [
          (0, T.jsx)("i", { ref: C5, className: "floor" }),
          (0, T.jsx)("canvas", {
            ref: Cu,
            className: "flat",
            "aria-label":
              "\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0644\u064A \u0628\u062A\u0635\u0645\u0651\u0645\u0647\u0627\u060C \u0627\u0633\u062D\u0628 \u0639\u0634\u0627\u0646 \u062A\u0644\u0641\u0651\u0647\u0627",
          }),
          (0, T.jsx)(
            "canvas",
            {
              ref: Ml,
              className: "deep",
              "aria-label":
                "\u0627\u0644\u0642\u0637\u0639\u0629 \u0627\u0644\u0644\u064A \u0628\u062A\u0635\u0645\u0651\u0645\u0647\u0627\u060C \u0627\u0633\u062D\u0628 \u0639\u0634\u0627\u0646 \u062A\u0644\u0641\u0651\u0647\u0627",
            },
            r1,
          ),
          (0, T.jsx)("button", {
            className: "knob",
            ref: (g) => (Hi.current.size = g),
            "aria-label":
              "\u0643\u0628\u0651\u0631 \u0648\u0644\u0641\u0651 \u0627\u0644\u0645\u0644\u0635\u0642",
            style: { visibility: "hidden" },
            children: (0, T.jsx)("span", { children: (0, T.jsx)(_t, { n: "resize", s: 17 }) }),
          }),
          (0, T.jsx)(eo, {}),
          (0, T.jsxs)("header", {
            ref: Ia,
            children: [
              b === "edit" &&
                (0, T.jsxs)(T.Fragment, {
                  children: [
                    (0, T.jsx)(
                      Tt,
                      {
                        className: "round",
                        wrap: "in",
                        "aria-label": "\u0625\u0632\u0627\u064A \u062A\u0635\u0645\u0651\u0645",
                        title: "\u0625\u0632\u0627\u064A \u062A\u0635\u0645\u0651\u0645",
                        onClick: () => v(!0),
                        children: (0, T.jsx)(_t, { n: "help", s: 23 }),
                      },
                      "h",
                    ),
                    (0, T.jsx)(
                      Tt,
                      {
                        className: "round again",
                        wrap: "in" + (Xi ? " off" : ""),
                        disabled: Xi,
                        "aria-label":
                          "\u0631\u062C\u0651\u0639 \u0643\u0644 \u062D\u0627\u062C\u0629 \u0632\u064A \u0627\u0644\u0623\u0648\u0644",
                        title:
                          "\u0631\u062C\u0651\u0639 \u0643\u0644 \u062D\u0627\u062C\u0629 \u0632\u064A \u0627\u0644\u0623\u0648\u0644",
                        onClick: No,
                        children: (0, T.jsx)(_t, { n: "reset", s: 23 }),
                      },
                      "r",
                    ),
                  ],
                }),
              b === "done" &&
                (0, T.jsx)(
                  Tt,
                  {
                    className: "round",
                    wrap: "in",
                    "aria-label":
                      "\u0627\u0631\u062C\u0639 \u0644\u0644\u062A\u0639\u062F\u064A\u0644",
                    title: "\u0627\u0631\u062C\u0639 \u0644\u0644\u062A\u0639\u062F\u064A\u0644",
                    onClick: A5,
                    children: (0, T.jsx)(_t, { n: "back", s: 23 }),
                  },
                  "b",
                ),
              b === "show" &&
                (0, T.jsxs)(T.Fragment, {
                  children: [
                    (0, T.jsx)("i", {}),
                    (0, T.jsx)(
                      Tt,
                      {
                        className: "skip",
                        wrap: "in late",
                        onClick: () => J.current.skip(),
                        children: (0, T.jsx)("b", { children: "\u062A\u062E\u0637\u0651\u064A" }),
                      },
                      "s",
                    ),
                  ],
                }),
            ],
          }),
          (0, T.jsx)("div", {
            className: "toasts",
            "aria-live": "polite",
            children: Xl
              ? (0, T.jsx)(
                  "div",
                  {
                    className: "gw drop-in",
                    children: (0, T.jsxs)("div", {
                      className: "g fail",
                      role: "alert",
                      children: [
                        (0, T.jsxs)("div", {
                          children: [
                            (0, T.jsx)("b", { children: Xl.t }),
                            (0, T.jsx)("p", { children: Xl.s }),
                          ],
                        }),
                        (0, T.jsx)("button", {
                          className: "try",
                          onClick: Xl.f,
                          children: "\u062D\u0627\u0648\u0644 \u062A\u0627\u0646\u064A",
                        }),
                        B &&
                          (0, T.jsx)("button", {
                            className: "shut",
                            "aria-label": "\u0627\u0642\u0641\u0644",
                            onClick: () => It(null),
                            children: (0, T.jsx)(_t, { n: "cross", s: 19 }),
                          }),
                      ],
                    }),
                  },
                  "fail",
                )
              : H
                ? (0, T.jsxs)(
                    Tt,
                    {
                      as: "div",
                      still: !0,
                      className: "toast",
                      wrap: "drop-in",
                      children: [
                        (0, T.jsx)("span", { children: H.text }),
                        H.act &&
                          (0, T.jsxs)("button", {
                            onClick: w5,
                            children: [(0, T.jsx)(_t, { n: "undo", s: 20 }), H.act],
                          }),
                      ],
                    },
                    H.id,
                  )
                : Et && b === "edit"
                  ? (0, T.jsxs)(
                      Tt,
                      {
                        as: "div",
                        still: !0,
                        className: "toast",
                        wrap: "drop-in",
                        children: [
                          (0, T.jsx)("i", { className: "blob" }),
                          (0, T.jsx)("span", { children: Et }),
                        ],
                      },
                      "slow",
                    )
                  : null,
          }),
          (0, T.jsxs)("section", {
            ref: Pa,
            className: "deck",
            inert: b !== "edit",
            children: [
              (0, T.jsxs)(
                "div",
                {
                  className: "cap",
                  children: [
                    _1 === "tools" &&
                      (0, T.jsx)(Tt, {
                        as: "div",
                        still: !0,
                        className: "pill tools",
                        children: [
                          ["copy", "\u0646\u0633\u062E", go],
                          ["flip", "\u0627\u0642\u0644\u0628", Lo],
                          ["front", "\u062E\u0644\u0651\u064A\u0647 \u0641\u0648\u0642", Co],
                          ["trash", "\u0627\u0645\u0633\u062D", Vi],
                        ].map(([g, M, O]) =>
                          (0, T.jsx)(
                            "button",
                            {
                              className: g,
                              "aria-label": M,
                              title: M,
                              onClick: O,
                              children: (0, T.jsx)(_t, { n: g, s: 24 }),
                            },
                            g,
                          ),
                        ),
                      }),
                    _1 === "kind" &&
                      (0, T.jsxs)(Tt, {
                        className: "pill magic",
                        onClick: Oo,
                        children: [
                          (0, T.jsx)(_t, { n: "magic", s: 24 }),
                          (0, T.jsx)("b", { children: "\u0641\u0627\u062C\u0626\u0646\u064A" }),
                        ],
                      }),
                    _1 === "color" &&
                      (0, T.jsx)(Tt, {
                        as: "div",
                        still: !0,
                        className: "pill",
                        children: (0, T.jsx)(Qa, {
                          className: "parts",
                          label: "\u0627\u0644\u062C\u0632\u0621",
                          value: i,
                          onChange: _o,
                          items: lm.map(([g, M]) => [
                            g,
                            M,
                            (0, T.jsx)(co, { kind: t.kind, on: g }),
                          ]),
                        }),
                      }),
                    _1 === "pat" &&
                      (0, T.jsx)(Tt, {
                        as: "div",
                        still: !0,
                        className: "pill",
                        children: (0, T.jsx)(Qa, {
                          className: "parts",
                          label:
                            "\u0627\u0644\u0646\u0642\u0634\u0629 \u0648\u0623\u0644\u0648\u0627\u0646\u0647\u0627",
                          value: f,
                          onChange: o,
                          items: [
                            [
                              "pat",
                              "\u0627\u0644\u0646\u0642\u0634\u0627\u062A",
                              (0, T.jsx)(_t, { n: "pattern", s: 25 }),
                            ],
                            ...t.inks.map((g, M) => [
                              M,
                              "\u0644\u0648\u0646 " + (M + 1),
                              (0, T.jsx)(om, { c: g }),
                            ]),
                          ],
                        }),
                      }),
                    _1 === "art" &&
                      (0, T.jsx)(Tt, {
                        as: "div",
                        still: !0,
                        className: "pill",
                        children: (0, T.jsx)(Qa, {
                          className: "cats",
                          label:
                            "\u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A",
                          value: m,
                          onChange: y,
                          items: am,
                        }),
                      }),
                    (_1 === "color" || _1 === "pat") &&
                      zo &&
                      (0, T.jsx)(Tt, {
                        className: "round small again",
                        wrap: "pop",
                        "aria-label":
                          "\u0631\u062C\u0651\u0639 \u0627\u0644\u062C\u0632\u0621 \u062F\u0647 \u0632\u064A \u0627\u0644\u0623\u0648\u0644",
                        title:
                          "\u0631\u062C\u0651\u0639 \u0627\u0644\u062C\u0632\u0621 \u062F\u0647 \u0632\u064A \u0627\u0644\u0623\u0648\u0644",
                        onClick: xo,
                        children: (0, T.jsx)(_t, { n: "reset", s: 21 }),
                      }),
                  ],
                },
                "c-" + _1,
              ),
              (0, T.jsxs)(
                "div",
                {
                  className: "belt",
                  children: [
                    n === "kind" &&
                      (0, T.jsx)(Si, {
                        name: "kind",
                        label: "\u0627\u0644\u0642\u0637\u0639\u0629",
                        pitch: 86,
                        size: 66,
                        items: um,
                        value: t.kind,
                        onPick: To,
                      }),
                    (n === "color" || (n === "pat" && f !== "pat")) &&
                      (0, T.jsx)(
                        Si,
                        {
                          name: "color",
                          label: "\u0627\u0644\u0623\u0644\u0648\u0627\u0646",
                          items: Mo,
                          value: nn,
                          onLive: bo,
                          onPick: So,
                        },
                        "c" + f + i,
                      ),
                    n === "pat" &&
                      f === "pat" &&
                      (0, T.jsx)(
                        Si,
                        {
                          name: "pat",
                          label: "\u0627\u0644\u0646\u0642\u0634\u0627\u062A",
                          items: wo,
                          value: t.pat,
                          onPick: Eo,
                        },
                        "p",
                      ),
                    n === "art" &&
                      (0, T.jsxs)(h8, {
                        label: "\u0627\u0644\u0645\u0644\u0635\u0642\u0627\u062A",
                        children: [
                          m === "words" &&
                            (0, T.jsxs)(Tt, {
                              className: "pill write",
                              onClick: () => w({ t: "", c: "#e5432d", cut: "die" }),
                              children: [
                                (0, T.jsx)(_t, { n: "pen", s: 23 }),
                                (0, T.jsx)("b", {
                                  children:
                                    "\u0627\u0643\u062A\u0628 \u0643\u0644\u0645\u062A\u0643",
                                }),
                              ],
                            }),
                          (0, T.jsx)(fm, {
                            all: i5(m),
                            n: 9,
                            children: (g) =>
                              (0, T.jsx)(
                                "button",
                                {
                                  className: "stk",
                                  "aria-label": u5(g),
                                  title: u5(g),
                                  onPointerDown: po(g),
                                  onClick: (M) => {
                                    M.currentTarget.dataset.lock || Gi(g);
                                  },
                                  children: yu[g]
                                    ? (0, T.jsx)("img", {
                                        src: `s/w${yu[g][0]}-t.webp`,
                                        width: yu[g][1],
                                        height: yu[g][2],
                                        loading: "lazy",
                                        alt: "",
                                        draggable: !1,
                                        decoding: "async",
                                        className: "wd",
                                      })
                                    : (0, T.jsx)("img", {
                                        src: s1(g).thumb,
                                        width: 86,
                                        height: Math.round(86 * s1(g).asp),
                                        loading: "lazy",
                                        alt: "",
                                        draggable: !1,
                                        decoding: "async",
                                      }),
                                },
                                g,
                              ),
                          }),
                        ],
                      }),
                  ],
                },
                "b-" + n + (n === "art" ? m : ""),
              ),
              (0, T.jsxs)("div", {
                className: "bar",
                children: [
                  (0, T.jsx)(Tt, {
                    as: "div",
                    still: !0,
                    className: "pill nav",
                    children: (0, T.jsx)(Qa, {
                      label: "\u0627\u0644\u0623\u0642\u0633\u0627\u0645",
                      value: n,
                      onChange: Ao,
                      items: tm,
                    }),
                  }),
                  (0, T.jsxs)(Tt, {
                    dark: !0,
                    className: "cta",
                    wrap: "grow",
                    onClick: Do,
                    children: [
                      (0, T.jsx)(_t, { n: "needle", s: 27 }),
                      (0, T.jsx)("b", { children: "\u0627\u0637\u0628\u0639" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, T.jsxs)("section", {
            ref: tn,
            className: "foot",
            inert: b !== "done",
            children: [
              (0, T.jsx)("div", {
                className: "views",
                children: (0, T.jsx)(Tt, {
                  as: "div",
                  still: !0,
                  className: "pill",
                  children: (0, T.jsx)(Qa, {
                    className: "shots",
                    label: "\u0627\u0644\u0627\u062A\u062C\u0627\u0647",
                    value: C,
                    onChange: (g) => {
                      (x(g), J.current.turn(g));
                    },
                    items: Zo,
                  }),
                }),
              }),
              (0, T.jsx)("h1", {
                children: "\u062A\u0635\u0645\u064A\u0645\u0643 \u062C\u0627\u0647\u0632",
              }),
              (0, T.jsx)("p", {
                children:
                  "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0648\u062D\u0645\u0651\u0644\u0647 \u0645\u0646 \u063A\u064A\u0631 \u062E\u0644\u0641\u064A\u0629",
              }),
              (0, T.jsx)(Tt, {
                dark: !0,
                className: "cta big" + (_ ? " busy" : ""),
                onClick: Bo,
                children: (0, T.jsx)(
                  "span",
                  {
                    className: "fade",
                    children: _
                      ? "\u062B\u0627\u0646\u064A\u0629 \u0648\u0627\u062D\u062F\u0629\u2026"
                      : (0, T.jsxs)(T.Fragment, {
                          children: [
                            (0, T.jsx)(_t, { n: S ? "tick" : "download", s: 25 }),
                            S
                              ? `\u0627\u062A\u062D\u0645\u0651\u0644 ${h5[C]}`
                              : `\u062A\u062D\u0645\u064A\u0644 ${h5[C]}`,
                          ],
                        }),
                  },
                  _ + "" + S + C,
                ),
              }),
              (0, T.jsx)("button", {
                className: "plain",
                onClick: Ho,
                children: "\u062A\u0635\u0645\u064A\u0645 \u062C\u062F\u064A\u062F",
              }),
            ],
          }),
          (0, T.jsx)("div", { ref: p5, className: "ghost" }),
          (0, T.jsx)(s5, {
            open: d,
            onClose: () => v(!1),
            title: "\u0635\u0645\u0651\u0645 \u0644\u0646\u0641\u0633\u0643",
            sub: "\u062E\u0645\u0633 \u062E\u0637\u0648\u0627\u062A \u0628\u0633",
            children: (0, T.jsxs)("ul", {
              className: "rows",
              children: [
                (0, T.jsx)(ka, {
                  i: 0,
                  icon: "tee",
                  color: "#2d6bff",
                  title: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0637\u0639\u0629",
                  children:
                    "\u0639\u0646\u062F\u0643 \u062E\u0645\u0633 \u0642\u0637\u0639 \u062A\u062E\u062A\u0627\u0631 \u0645\u0646\u0647\u0645",
                }),
                (0, T.jsx)(ka, {
                  i: 1,
                  icon: "colors",
                  color: "#f03d5f",
                  title: "\u063A\u064A\u0651\u0631 \u0627\u0644\u0623\u0644\u0648\u0627\u0646",
                  children:
                    "\u062A\u0642\u062F\u0631 \u062A\u0644\u0648\u0651\u0646 \u0643\u0644 \u062C\u0632\u0621 \u0641\u064A \u0627\u0644\u0642\u0637\u0639\u0629 \u0644\u0648\u062D\u062F\u0647",
                }),
                (0, T.jsx)(ka, {
                  i: 2,
                  icon: "pattern",
                  color: "#7a45f0",
                  title: "\u062D\u0637 \u0646\u0642\u0634\u0629",
                  children:
                    "\u0643\u0644 \u0646\u0642\u0634\u0629 \u064A\u0646\u0641\u0639 \u062A\u063A\u064A\u0651\u0631 \u0623\u0644\u0648\u0627\u0646\u0647\u0627 \u0648\u062D\u062C\u0645\u0647\u0627",
                }),
                (0, T.jsx)(ka, {
                  i: 3,
                  icon: "sticker",
                  color: "#f59a0b",
                  title: "\u0627\u0644\u0632\u0642 \u0645\u0644\u0635\u0642\u0627\u062A",
                  children:
                    "\u0627\u0644\u0645\u0633 \u0627\u0644\u0645\u0644\u0635\u0642 \u0648\u062D\u0631\u0651\u0643\u0647 \u0648\u0643\u0628\u0651\u0631\u0647",
                }),
                (0, T.jsx)(ka, {
                  i: 4,
                  icon: "needle",
                  color: "#14a058",
                  title: "\u0627\u0637\u0628\u0639 \u0648\u062D\u0645\u0651\u0644",
                  children:
                    "\u0647\u062A\u0627\u062E\u062F \u0635\u0648\u0631\u0629 \u0644\u0643\u0644 \u0627\u062A\u062C\u0627\u0647 \u0645\u0646 \u063A\u064A\u0631 \u062E\u0644\u0641\u064A\u0629",
                }),
              ],
            }),
          }),
          (0, T.jsx)(s5, {
            open: !!L,
            onClose: () => w(null),
            title: "\u0627\u0643\u062A\u0628 \u0643\u0644\u0645\u062A\u0643",
            sub: "\u0627\u0633\u0645 \u0623\u0648 \u0631\u0642\u0645 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0628\u062A\u062D\u0628\u0647\u0627",
            children: (0, T.jsx)(dm, {
              v: L,
              set: w,
              done: (g) => {
                (w(null), Gi(g));
              },
            }),
          }),
        ],
      }),
    ],
  });
}
var Ai = class extends A.Component {
  state = { bad: !1 };
  static getDerivedStateFromError() {
    return { bad: !0 };
  }
  render() {
    return this.state.bad
      ? (0, T.jsxs)("div", {
          className: "stop0",
          children: [
            (0, T.jsx)("b", {
              children:
                "\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0635\u063A\u064A\u0631\u0629",
            }),
            (0, T.jsx)("p", {
              children:
                "\u062D\u0645\u0651\u0644 \u0627\u0644\u0635\u0641\u062D\u0629 \u062A\u0627\u0646\u064A \u0648\u0643\u0645\u0651\u0644",
            }),
            (0, T.jsx)("button", {
              onClick: () => location.reload(),
              children: "\u062D\u0627\u0648\u0644 \u062A\u0627\u0646\u064A",
            }),
          ],
        })
      : this.props.children;
  }
};
function fm({ all: t, n: l, children: e }) {
  let [a, n] = (0, A.useState)(t.length <= l);
  return (
    (0, A.useEffect)(() => {
      if (a) return;
      let u = setTimeout(() => (0, A.startTransition)(() => n(!0)), 380);
      return () => clearTimeout(u);
    }, []),
    (a ? t : t.slice(0, l)).map(e)
  );
}
var co = ({ kind: t, on: l }) =>
    (0, T.jsx)("svg", {
      className: "sil",
      viewBox: "0 0 36 36",
      fill: "currentColor",
      fillRule: "evenodd",
      "aria-hidden": "true",
      children: ["base", "sleeve", "trim"].map((e) =>
        (0, T.jsx)("path", { d: P8[t][e], opacity: e === l ? 1 : 0.3 }, e),
      ),
    }),
  om = ({ c: t }) =>
    (0, T.jsxs)("svg", {
      className: "sil bead",
      viewBox: "0 0 36 36",
      "aria-hidden": "true",
      children: [
        (0, T.jsx)("circle", { cx: "18", cy: "18", r: "13", fill: t }),
        (0, T.jsx)("circle", {
          cx: "18",
          cy: "18",
          r: "12.300",
          fill: "none",
          stroke: "#14142a",
          strokeOpacity: ".1",
          strokeWidth: "1.4",
        }),
        (0, T.jsx)("ellipse", {
          cx: "14.500",
          cy: "12",
          rx: "5.500",
          ry: "3.300",
          fill: "#fff",
          opacity: ".35",
        }),
      ],
    }),
  sm = ({ c: t }) => {
    let l = (0, A.useRef)();
    return (
      (0, A.useLayoutEffect)(() => {
        let e = l.current;
        ((e.width = t.width), (e.height = t.height), e.getContext("2d").drawImage(t, 0, 0));
      }, [t]),
      (0, T.jsx)("canvas", { ref: l, className: "pic" })
    );
  };
function fo({ id: t }) {
  let l = (0, A.useRef)();
  return (
    (0, A.useEffect)(() => {
      (() => {
        let a = s1(t).canvas,
          n = l.current;
        if (!n) return;
        let u = Math.min(1, 220 / Math.max(a.width, a.height)),
          i = 13;
        ((n.width = Math.round(a.width * u) + i * 2),
          (n.height = Math.round(a.height * u) + i * 2));
        let c = n.getContext("2d");
        ((c.imageSmoothingQuality = "high"),
          (c.shadowColor = "rgba(20,20,40,.26)"),
          (c.shadowBlur = 9),
          (c.shadowOffsetY = 4),
          c.drawImage(a, i, i, n.width - i * 2, n.height - i * 2));
      })();
    }, [t]),
    (0, T.jsx)("canvas", { ref: l, width: 150, height: 92 })
  );
}
var rm = [
  "#e5432d",
  "#ff7f2a",
  "#ffc531",
  "#1f9d55",
  "#2d5bff",
  "#6a3fc4",
  "#1b1b1f",
  "#ffffff",
  "#ff5c95",
  "#ff9ec0",
  "#5cc4ff",
  "#1fa7a3",
  "#8f2f45",
  "#8a5a34",
];
function dm({ v: t, set: l, done: e }) {
  let a = (0, A.useRef)(t);
  t && (a.current = t);
  let { t: n, c: u, cut: i } = a.current,
    c = n.trim().replace(/[|/]/g, ""),
    f = (o) => "w:" + (c || "\u0627\u0633\u0645\u0643") + "|" + u + "|" + o;
  return (0, T.jsxs)("form", {
    onSubmit: (o) => {
      (o.preventDefault(), c && e(f(i)));
    },
    children: [
      (0, T.jsx)("div", {
        className: "see" + (c ? "" : " none"),
        children: (0, T.jsx)(fo, { id: f(i) }),
      }),
      (0, T.jsx)("input", {
        className: "field",
        value: n,
        maxLength: 14,
        autoFocus: !0,
        placeholder: "\u0627\u0633\u0645\u0643",
        "aria-label": "\u0627\u0644\u0643\u0644\u0645\u0629",
        enterKeyHint: "done",
        onChange: (o) => l({ t: o.target.value, c: u, cut: i }),
      }),
      (0, T.jsx)("div", {
        className: "cuts",
        children: b8.map((o) =>
          (0, T.jsx)(
            "button",
            {
              type: "button",
              "aria-pressed": o === i,
              "aria-label": "\u0634\u0643\u0644 \u0627\u0644\u0645\u0644\u0635\u0642",
              onClick: () => {
                (At(), l({ t: n, c: u, cut: o }));
              },
              children: (0, T.jsx)(fo, {
                id: "w:" + (/[A-Za-z0-9]/.test(c) ? "Ab" : "\u0623\u0628") + "|" + u + "|" + o,
              }),
            },
            o,
          ),
        ),
      }),
      (0, T.jsx)("div", {
        className: "tints",
        children: rm.map((o) =>
          (0, T.jsx)(
            "button",
            {
              type: "button",
              className: "ball",
              "aria-pressed": o === u,
              "aria-label": Ge.find((m) => m[1] === o)?.[0] || "\u0644\u0648\u0646",
              style: { "--c": o },
              onClick: () => {
                (At(), l({ t: n, c: o, cut: i }));
              },
            },
            o,
          ),
        ),
      }),
      (0, T.jsx)(Tt, {
        dark: !0,
        className: "cta big",
        disabled: !c,
        children: (0, T.jsx)("b", { children: "\u0627\u0644\u0632\u0642\u0647\u0627" }),
      }),
    ],
  });
}
var L5 = kt(El(), 1);
(0, ro.createRoot)(document.getElementById("app")).render(
  (0, L5.jsx)(Ai, { children: (0, L5.jsx)(g5, {}) }),
);
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
