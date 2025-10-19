import ae, { useState as z, useCallback as S, useEffect as M } from "react";
import { ChevronLeft as oe, ChevronRight as se } from "lucide-react";
var E = { exports: {} }, p = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var U;
function le() {
  if (U) return p;
  U = 1;
  var l = Symbol.for("react.transitional.element"), f = Symbol.for("react.fragment");
  function h(m, i, c) {
    var b = null;
    if (c !== void 0 && (b = "" + c), i.key !== void 0 && (b = "" + i.key), "key" in i) {
      c = {};
      for (var u in i)
        u !== "key" && (c[u] = i[u]);
    } else c = i;
    return i = c.ref, {
      $$typeof: l,
      type: m,
      key: b,
      ref: i !== void 0 ? i : null,
      props: c
    };
  }
  return p.Fragment = f, p.jsx = h, p.jsxs = h, p;
}
var v = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var W;
function ie() {
  return W || (W = 1, process.env.NODE_ENV !== "production" && (function() {
    function l(e) {
      if (e == null) return null;
      if (typeof e == "function")
        return e.$$typeof === te ? null : e.displayName || e.name || null;
      if (typeof e == "string") return e;
      switch (e) {
        case R:
          return "Fragment";
        case G:
          return "Profiler";
        case q:
          return "StrictMode";
        case Z:
          return "Suspense";
        case Q:
          return "SuspenseList";
        case ee:
          return "Activity";
      }
      if (typeof e == "object")
        switch (typeof e.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), e.$$typeof) {
          case V:
            return "Portal";
          case B:
            return e.displayName || "Context";
          case X:
            return (e._context.displayName || "Context") + ".Consumer";
          case H:
            var t = e.render;
            return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
          case K:
            return t = e.displayName || null, t !== null ? t : l(e.type) || "Memo";
          case k:
            t = e._payload, e = e._init;
            try {
              return l(e(t));
            } catch {
            }
        }
      return null;
    }
    function f(e) {
      return "" + e;
    }
    function h(e) {
      try {
        f(e);
        var t = !1;
      } catch {
        t = !0;
      }
      if (t) {
        t = console;
        var r = t.error, o = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return r.call(
          t,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          o
        ), f(e);
      }
    }
    function m(e) {
      if (e === R) return "<>";
      if (typeof e == "object" && e !== null && e.$$typeof === k)
        return "<...>";
      try {
        var t = l(e);
        return t ? "<" + t + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function i() {
      var e = T.A;
      return e === null ? null : e.getOwner();
    }
    function c() {
      return Error("react-stack-top-frame");
    }
    function b(e) {
      if ($.call(e, "key")) {
        var t = Object.getOwnPropertyDescriptor(e, "key").get;
        if (t && t.isReactWarning) return !1;
      }
      return e.key !== void 0;
    }
    function u(e, t) {
      function r() {
        Y || (Y = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          t
        ));
      }
      r.isReactWarning = !0, Object.defineProperty(e, "key", {
        get: r,
        configurable: !0
      });
    }
    function n() {
      var e = l(this.type);
      return I[e] || (I[e] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), e = this.props.ref, e !== void 0 ? e : null;
    }
    function d(e, t, r, o, _, y) {
      var s = r.ref;
      return e = {
        $$typeof: C,
        type: e,
        key: t,
        props: r,
        _owner: o
      }, (s !== void 0 ? s : null) !== null ? Object.defineProperty(e, "ref", {
        enumerable: !1,
        get: n
      }) : Object.defineProperty(e, "ref", { enumerable: !1, value: null }), e._store = {}, Object.defineProperty(e._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(e, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(e, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: _
      }), Object.defineProperty(e, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: y
      }), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
    }
    function P(e, t, r, o, _, y) {
      var s = t.children;
      if (s !== void 0)
        if (o)
          if (re(s)) {
            for (o = 0; o < s.length; o++)
              A(s[o]);
            Object.freeze && Object.freeze(s);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else A(s);
      if ($.call(t, "key")) {
        s = l(e);
        var g = Object.keys(t).filter(function(ne) {
          return ne !== "key";
        });
        o = 0 < g.length ? "{key: someKey, " + g.join(": ..., ") + ": ...}" : "{key: someKey}", F[s + o] || (g = 0 < g.length ? "{" + g.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          o,
          s,
          g,
          s
        ), F[s + o] = !0);
      }
      if (s = null, r !== void 0 && (h(r), s = "" + r), b(t) && (h(t.key), s = "" + t.key), "key" in t) {
        r = {};
        for (var N in t)
          N !== "key" && (r[N] = t[N]);
      } else r = t;
      return s && u(
        r,
        typeof e == "function" ? e.displayName || e.name || "Unknown" : e
      ), d(
        e,
        s,
        r,
        i(),
        _,
        y
      );
    }
    function A(e) {
      O(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e !== null && e.$$typeof === k && (e._payload.status === "fulfilled" ? O(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
    }
    function O(e) {
      return typeof e == "object" && e !== null && e.$$typeof === C;
    }
    var w = ae, C = Symbol.for("react.transitional.element"), V = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), q = Symbol.for("react.strict_mode"), G = Symbol.for("react.profiler"), X = Symbol.for("react.consumer"), B = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), Z = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), K = Symbol.for("react.memo"), k = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.client.reference"), T = w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $ = Object.prototype.hasOwnProperty, re = Array.isArray, j = console.createTask ? console.createTask : function() {
      return null;
    };
    w = {
      react_stack_bottom_frame: function(e) {
        return e();
      }
    };
    var Y, I = {}, D = w.react_stack_bottom_frame.bind(
      w,
      c
    )(), L = j(m(c)), F = {};
    v.Fragment = R, v.jsx = function(e, t, r) {
      var o = 1e4 > T.recentlyCreatedOwnerStacks++;
      return P(
        e,
        t,
        r,
        !1,
        o ? Error("react-stack-top-frame") : D,
        o ? j(m(e)) : L
      );
    }, v.jsxs = function(e, t, r) {
      var o = 1e4 > T.recentlyCreatedOwnerStacks++;
      return P(
        e,
        t,
        r,
        !0,
        o ? Error("react-stack-top-frame") : D,
        o ? j(m(e)) : L
      );
    };
  })()), v;
}
var J;
function ce() {
  return J || (J = 1, process.env.NODE_ENV === "production" ? E.exports = le() : E.exports = ie()), E.exports;
}
var a = ce();
const x = [
  {
    id: 1,
    image_url: "/slide-1.jpg",
    headline: "Transform Your Digital Presence",
    subheadline: "Build stunning, responsive websites that convert visitors into customers",
    cta_text: "Get Started"
  },
  {
    id: 2,
    image_url: "/slide-2.jpg",
    headline: "Empower Your Team with Digital Skills",
    subheadline: "Professional training programs designed to bridge the digital gap",
    cta_text: "Learn More"
  },
  {
    id: 3,
    image_url: "/slide-3.jpg",
    headline: "Custom Solutions for Modern Businesses",
    subheadline: "Tailored web applications that solve real business challenges",
    cta_text: "View Portfolio"
  },
  {
    id: 4,
    image_url: "/slide-4.jpg",
    headline: "Partner with Excellence",
    subheadline: "Join leading organizations who trust us with their digital transformation",
    cta_text: "Contact Us"
  }
], me = () => {
  const [l, f] = z(0), [h, m] = z("next"), i = S(() => {
    m("next"), f((n) => (n + 1) % x.length);
  }, []), c = S(() => {
    m("prev"), f(
      (n) => n === 0 ? x.length - 1 : n - 1
    );
  }, []), b = S((n) => {
    m(n > l ? "next" : "prev"), f(n);
  }, [l]);
  M(() => {
    const n = setInterval(() => {
      i();
    }, 5e3);
    return () => clearInterval(n);
  }, [l, i]), M(() => {
    const n = (d) => {
      d.key === "ArrowLeft" && c(), d.key === "ArrowRight" && i();
    };
    return window.addEventListener("keydown", n), () => window.removeEventListener("keydown", n);
  }, [i, c]);
  const u = x[l];
  return /* @__PURE__ */ a.jsxs("div", { className: "relative w-full h-screen overflow-hidden bg-gray-900", children: [
    /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0 w-full h-full", children: x.map((n, d) => /* @__PURE__ */ a.jsx(
      "div",
      {
        className: `
              absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out
              ${d === l ? "opacity-100" : "opacity-0"}
            `,
        style: {
          backgroundImage: `url(${n.image_url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        },
        "aria-hidden": d !== l,
        children: /* @__PURE__ */ a.jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" })
      },
      n.id
    )) }),
    /* @__PURE__ */ a.jsx("div", { className: "relative z-10 flex items-center h-full", children: /* @__PURE__ */ a.jsx("div", { className: "container mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ a.jsx("div", { className: "max-w-3xl mx-auto md:mx-0", children: /* @__PURE__ */ a.jsxs(
      "div",
      {
        className: `
                animate-in fade-in slide-in-from-${h === "next" ? "right" : "left"}-8
                duration-700
              `,
        children: [
          /* @__PURE__ */ a.jsx("h1", { className: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-2xl", children: u.headline }),
          /* @__PURE__ */ a.jsx("p", { className: "text-lg sm:text-xl lg:text-2xl text-white/90 mb-6 sm:mb-8 lg:mb-10 leading-relaxed drop-shadow-lg max-w-2xl", children: u.subheadline }),
          /* @__PURE__ */ a.jsx(
            "button",
            {
              className: `
                  w-full sm:w-auto
                  px-6 py-3 sm:px-8 sm:py-4 lg:px-10 lg:py-5
                  bg-white text-gray-900
                  font-semibold text-base sm:text-lg lg:text-xl
                  rounded-lg
                  shadow-2xl
                  hover:bg-white hover:text-gray-900 hover:scale-105
                  active:scale-95
                  transition-all duration-300
                  focus:outline-none focus:ring-4 focus:ring-white/50
                `,
              onClick: () => {
                console.log(`CTA clicked: ${u.cta_text}`);
              },
              "aria-label": `${u.cta_text} - ${u.headline}`,
              children: u.cta_text
            }
          )
        ]
      },
      u.id
    ) }) }) }),
    /* @__PURE__ */ a.jsx(
      "button",
      {
        onClick: c,
        className: `
          absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/30 backdrop-blur-sm
          text-white
          rounded-full p-2 sm:p-3 md:p-4
          shadow-lg hover:shadow-xl
          transition-all duration-200
          hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-white/50
        `,
        "aria-label": "Previous slide",
        children: /* @__PURE__ */ a.jsx(oe, { className: "w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" })
      }
    ),
    /* @__PURE__ */ a.jsx(
      "button",
      {
        onClick: i,
        className: `
          absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20
          bg-white/20 hover:bg-white/30 backdrop-blur-sm
          text-white
          rounded-full p-2 sm:p-3 md:p-4
          shadow-lg hover:shadow-xl
          transition-all duration-200
          hover:scale-110 active:scale-95
          focus:outline-none focus:ring-4 focus:ring-white/50
        `,
        "aria-label": "Next slide",
        children: /* @__PURE__ */ a.jsx(se, { className: "w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" })
      }
    ),
    /* @__PURE__ */ a.jsx("div", { className: "absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-20", children: /* @__PURE__ */ a.jsx("div", { className: "flex items-center gap-2 sm:gap-3", children: x.map((n, d) => /* @__PURE__ */ a.jsx(
      "button",
      {
        onClick: () => b(d),
        className: `
                rounded-full transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-white/50
                ${d === l ? "w-3 h-3 sm:w-4 sm:h-4 bg-white scale-125 shadow-lg" : "w-2 h-2 sm:w-3 sm:h-3 bg-white/50 hover:bg-white/70 hover:scale-110"}
              `,
        "aria-label": `Go to slide ${d + 1}: ${n.headline}`,
        "aria-current": d === l
      },
      n.id
    )) }) }),
    /* @__PURE__ */ a.jsx("div", { className: "hidden sm:block absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 z-20", children: /* @__PURE__ */ a.jsxs("div", { className: "bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-sm sm:text-base font-semibold shadow-lg", children: [
      l + 1,
      " / ",
      x.length
    ] }) })
  ] });
};
export {
  me as FullPageSlider
};
