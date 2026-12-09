import { openBlock as o, createElementBlock as m, createElementVNode as s, normalizeClass as _, createBlock as L, unref as l, renderSlot as p, createVNode as $, createCommentVNode as j, ref as R, computed as O, resolveDynamicComponent as de, withCtx as y, toDisplayString as z, toRefs as J, reactive as ce, watch as M, onMounted as ie, nextTick as te, withKeys as we, createTextVNode as fe, Fragment as Y, renderList as ne, mergeProps as K, withDirectives as pe, vShow as $e, normalizeProps as N, guardReactiveProps as G, useAttrs as Ae, withModifiers as ue, Transition as Ve, normalizeStyle as Ie, Teleport as Oe } from "vue";
import { get as i, templateRef as le, onClickOutside as ke, set as h, syncRef as ee, refThrottled as Te, asyncComputed as Fe, whenever as he, useMounted as je, useMediaQuery as me, refAutoReset as He, useMemory as Re } from "@vueuse/core";
import { Combobox as ye, ComboboxLabel as Ce, ComboboxInput as ge, ComboboxOptions as be, ComboboxOption as ve, Switch as ze, TransitionRoot as Be, Dialog as Se, TransitionChild as re, DialogPanel as _e, DialogTitle as Pe, Menu as Ze, MenuButton as Ke, MenuItems as Ee } from "@headlessui/vue";
import { vElementHover as De } from "@vueuse/components";
import Ue from "md5";
import { v4 as Ne } from "uuid";
function Ge(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Le(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function qe(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M11.47 4.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1-1.06 1.06L12 6.31 8.78 9.53a.75.75 0 0 1-1.06-1.06l3.75-3.75Zm-3.75 9.75a.75.75 0 0 1 1.06 0L12 17.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 0 1 0-1.06Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Qe(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function We(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Je(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Xe(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Ye(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function ae(e, n) {
  return o(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    s("path", {
      "fill-rule": "evenodd",
      d: "M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z",
      "clip-rule": "evenodd"
    })
  ]);
}
const et = { class: "flex" }, tt = {
  class: /* @__PURE__ */ _(["flex-shrink-0"])
}, nt = { class: "ml-3" }, lt = ["innerHTML"], at = {
  key: 0,
  class: "ml-auto pl-3"
}, st = { class: "-mx-1.5 -my-1.5" }, dn = {
  __name: "Alert",
  props: {
    message: {
      type: String,
      required: !1,
      default: ""
    },
    type: {
      type: String,
      default: () => "default",
      validator: (e) => ["default", "success", "danger", "warning", "info"].includes(e)
    },
    dismissable: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const r = e, t = (d) => d === r.type;
    return (d, u) => (o(), m("div", {
      class: _([
        "rounded-md p-4",
        {
          "bg-gray-50": t("default"),
          "bg-green-50": t("success"),
          "bg-red-50": t("danger"),
          "bg-yellow-50": t("warning"),
          "bg-primary-50": t("info")
        }
      ])
    }, [
      s("div", et, [
        s("div", tt, [
          t("success") ? (o(), L(l(Ge), {
            key: 0,
            class: _(["h-5 w-5 text-green-400"]),
            "aria-hidden": "true"
          })) : t("warning") ? (o(), L(l(We), {
            key: 1,
            class: _(["h-5 w-5 text-yellow-400"]),
            "aria-hidden": "true"
          })) : t("danger") ? (o(), L(l(Ye), {
            key: 2,
            class: _(["h-5 w-5 text-red-400"]),
            "aria-hidden": "true"
          })) : (o(), L(l(Je), {
            key: 3,
            class: _(["h-5 w-5", { "text-gray-400": t("default"), "text-primary-400": t("info") }]),
            "aria-hidden": "true"
          }, null, 8, ["class"]))
        ]),
        s("div", nt, [
          p(d.$slots, "default", {}, () => [
            s("p", {
              class: "font-medium text-gray-800",
              innerHTML: e.message
            }, null, 8, lt)
          ])
        ]),
        e.dismissable ? (o(), m("div", at, [
          s("div", st, [
            s("button", {
              type: "button",
              class: _([
                "inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2",
                {
                  "bg-gray-50": t("default"),
                  "bg-green-50": t("success"),
                  "bg-red-50": t("danger"),
                  "bg-yellow-50": t("warning"),
                  "bg-primary-50": t("info")
                },
                {
                  "text-gray-400": t("default"),
                  "text-green-400": t("success"),
                  "text-red-400": t("danger"),
                  "text-yellow-400": t("warning"),
                  "text-primary-400": t("info")
                }
              ]),
              onClick: u[0] || (u[0] = (c) => d.$emit("close"))
            }, [
              u[1] || (u[1] = s("span", { class: "sr-only" }, "Dismiss", -1)),
              $(l(ae), {
                class: "h-5 w-5",
                "aria-hidden": "true"
              })
            ], 2)
          ])
        ])) : j("", !0)
      ])
    ], 2));
  }
}, Me = (e, n) => {
  const r = e.__vccOpts || e;
  for (const [t, d] of n)
    r[t] = d;
  return r;
}, ot = {}, rt = {
  class: "animate-spin",
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24"
};
function it(e, n) {
  return o(), m("svg", rt, [...n[0] || (n[0] = [
    s("circle", {
      class: "opacity-25",
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      "stroke-width": "4"
    }, null, -1),
    s("path", {
      class: "opacity-75",
      fill: "currentColor",
      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    }, null, -1)
  ])]);
}
const ut = /* @__PURE__ */ Me(ot, [["render", it]]), dt = { key: 2 }, cn = {
  __name: "Button",
  props: {
    as: {
      type: [String, Object],
      default: () => "button"
    },
    type: {
      type: String,
      default: void 0
    },
    noFlex: {
      type: Boolean,
      default: !1
    },
    noPadding: {
      type: Boolean,
      default: !1
    },
    noBorder: {
      type: Boolean,
      default: !1
    },
    noShadow: {
      type: Boolean,
      default: !1
    },
    noRound: {
      type: Boolean,
      default: !1
    },
    noRing: {
      type: Boolean,
      default: !1
    },
    theme: {
      type: String,
      default: "default",
      validator: (e) => ["default", "primary", "danger", "cancel"].includes(e)
    },
    iconRight: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingText: {
      type: String,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const n = e, r = R(["group", "disabled:opacity-80", "disabled:cursor-default"]), t = O(() => n.noFlex ? [] : ["inline-flex", "items-center", "justify-center", "gap-2"]), d = O(() => n.noPadding ? [] : ["py-2", "px-4"]), u = O(() => n.noBorder ? [] : ["border"]), c = O(() => n.noShadow ? [] : ["shadow-sm"]), T = O(() => n.noRound ? [] : ["rounded-md"]), C = O(() => n.noRing ? [] : ["focus:outline-none", "focus:ring-2", "focus:ring-offset-2"]), v = O(() => [n.iconRight ? "-mr-1 order-last" : "-ml-1", "h-4 w-4 empty:hidden"]), k = O(() => {
      const w = {
        default: ["enabled:hover:bg-gray-50"],
        primary: ["text-white", "bg-primary-700", "enabled:hover:bg-primary-800", "enabled:focus:ring-primary-500"],
        danger: ["text-white", "bg-red-600", "enabled:hover:bg-red-700", "enabled:focus:ring-red-500"],
        cancel: [
          "text-gray-700",
          "bg-white",
          "enabled:hover:bg-gray-600 enabled:hover:text-white enabled:hover:border-gray-200",
          "enabled:focus:ring-primary-500"
        ]
      };
      if (n.as !== "button")
        for (const H of Object.keys(w)) {
          const F = w[H];
          for (const D in F)
            F[D] = F[D].replaceAll("enabled:", "");
        }
      return w[n.theme] ?? w.default;
    }), q = O(() => [
      ...i(r),
      ...i(t),
      ...i(d),
      ...i(u),
      ...i(c),
      ...i(T),
      ...i(C),
      ...i(k)
    ]), I = O(() => n.loadingText ?? "Please wait..."), A = O(() => n.as === "button" ? n.type ?? "button" : void 0);
    return (w, H) => (o(), L(de(e.as), {
      disabled: e.disabled || e.loading,
      type: A.value,
      class: _(q.value)
    }, {
      default: y(() => [
        e.loading ? (o(), L(ut, {
          key: 0,
          class: _(v.value)
        }, null, 8, ["class"])) : (o(), m("span", {
          key: 1,
          class: _(v.value)
        }, [
          p(w.$slots, "icon")
        ], 2)),
        e.loading ? (o(), m("span", dt, z(I.value), 1)) : p(w.$slots, "default", {}, void 0, void 0, 3)
      ]),
      _: 3
    }, 8, ["disabled", "type", "class"]));
  }
}, xe = {
  fr: {
    input: "Rechercher",
    open: "Ouvrir la liste",
    clear: "Effacer la sélection",
    remove: "Retirer"
  },
  en: {
    input: "Search",
    open: "Open the list",
    clear: "Clear the selection",
    remove: "Remove"
  }
};
function W() {
  return (typeof document < "u" && document.documentElement.lang || typeof navigator < "u" && navigator.language || "en").toLowerCase().startsWith("fr") ? xe.fr : xe.en;
}
const ct = { class: "relative" }, ft = { class: "inline-block w-full rounded-md shadow-sm" }, pt = { class: "relative w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-2 pr-10 text-left transition duration-150 ease-in-out focus-within:border-primary-500 focus-within:outline-none focus-within:ring-1 focus-within:ring-primary-500 sm:text-sm sm:leading-5" }, mt = { class: "block flex flex-wrap gap-2" }, yt = { class: "flex items-center gap-1 rounded bg-primary-600 text-white px-2 py-0.5" }, gt = ["aria-label", "onClick"], bt = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, vt = ["aria-label"], ht = ["aria-label"], xt = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, wt = {
  __name: "MultiCombobox",
  props: {
    items: {
      type: Array,
      // Choices of the combobox.
      required: !0
    },
    modelValue: {
      type: Array,
      // Selected choices of the combobox.
      default: () => []
    },
    query: {
      default: ""
    },
    stringify: {
      type: Function,
      // How to render a choice as a string.
      default: void 0
    },
    uniqueKey: {
      type: Function,
      // How to render a choice as a unique ID.
      default: void 0
    },
    filter: {
      type: Function,
      // How to filter choices based on query.
      default: void 0
    },
    inputAttrs: {
      type: Object,
      // Attributes to pass to the <input> tag.
      default: () => ({})
    },
    excludeSelected: {
      type: Boolean,
      // Exclude already selected choices from available items.
      default: !1
    },
    hideTags: {
      type: Boolean,
      // Hide selected choices as "tags".
      default: !1
    },
    clearable: {
      type: Boolean,
      // Display a clear button to remove all selected choices.
      default: !1
    },
    label: {
      type: String,
      // Label to display.
      default: void 0
    },
    disabled: {
      type: Array,
      // Choices that are not selectable.
      default: () => []
    },
    autoHide: {
      type: Boolean,
      // Hide choices after picking one.
      default: !1
    },
    autofocus: {
      type: Boolean,
      default: !1
    },
    inputLabel: {
      type: String,
      // Accessible name of the <input> tag, used when there is no visible label.
      default: () => W().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => W().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears all selected choices.
      default: () => W().clear
    },
    removeLabel: {
      type: String,
      // Accessible name of the button that removes a selected choice, followed by the choice.
      default: () => W().remove
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const r = n, t = e, d = R(!1), u = () => h(d, !i(d)), { items: c, excludeSelected: T, modelValue: C, query: v } = J(t), k = t.stringify ?? ((f) => (f == null ? void 0 : f.name) ?? f ?? ""), q = t.uniqueKey ?? ((f) => (f == null ? void 0 : f.id) ?? f), I = ce([]), A = R(i(v)), w = R([]), H = O(
      () => I.filter((f) => i(w).map(q).includes(q(f)))
    ), F = t.filter ?? (async (f, V) => i(V).filter((a) => k(a).toLowerCase().includes(f.toLowerCase()))), D = O(
      () => i(c).filter((f) => !i(w).map(q).includes(q(f)))
    ), U = R(i(c)), Z = le("input"), g = () => h(d, !0), x = () => h(d, !1), B = () => i(Z).$el.focus();
    function P(f) {
      f.value === "" && i(A) !== "" && (f.value = i(A));
    }
    async function E() {
      h(w, []), h(A, ""), await te(), B(), r("clear");
    }
    async function X(f) {
      h(
        w,
        i(w).filter((V) => q(V) !== q(f))
      ), await te(), B();
    }
    const Q = le("container");
    return ke(Q, () => x()), M(
      c,
      (f) => {
        f.forEach((V) => {
          I.findIndex((a) => q(a) === q(V)) === -1 && I.push(V);
        });
      },
      { immediate: !0 }
    ), M(C, (f) => h(w, f), { immediate: !0 }), M(w, (f) => r("update:modelValue", f)), M(w, () => h(A, "")), M(A, (f) => r("update:query", f)), M(A, async (f) => {
      const V = await F(i(f), i(T) ? i(D) : i(c));
      h(U, i(V) ?? []);
    }), M(v, (f) => h(A, f != null ? `${f}` : "")), ee(c, U, { direction: "ltr" }), M(A, (f) => i(Z).$el.value = f), M(w, () => t.autoHide && x()), M(A, () => g()), ie(() => te().then(() => i(Z).$el.value = i(A))), ie(() => t.autofocus && B()), (f, V) => (o(), m("div", {
      ref_key: "container",
      ref: Q,
      onKeydown: we(x, ["esc"]),
      onKeyup: V[4] || (V[4] = ({ code: a }) => ["ArrowUp", "ArrowDown"].includes(a) && g())
    }, [
      $(l(ye), {
        as: "div",
        modelValue: w.value,
        "onUpdate:modelValue": V[3] || (V[3] = (a) => w.value = a),
        multiple: ""
      }, {
        default: y(() => [
          p(f.$slots, "label", {}, () => [
            e.label ? (o(), L(l(Ce), {
              key: 0,
              class: "block text-sm font-medium leading-5 text-gray-700 empty:hidden"
            }, {
              default: y(() => [
                fe(z(e.label), 1)
              ]),
              _: 1
            })) : j("", !0)
          ]),
          s("div", ct, [
            s("span", ft, [
              s("div", pt, [
                s("span", mt, [
                  w.value.length === 0 ? (o(), m("span", {
                    key: 0,
                    class: "p-0.5 cursor-pointer empty:hidden",
                    onClick: B
                  }, [
                    p(f.$slots, "empty-state")
                  ])) : j("", !0),
                  e.hideTags ? j("", !0) : (o(!0), m(Y, { key: 1 }, ne(H.value, (a) => (o(), m("span", {
                    key: l(q)(a)
                  }, [
                    p(f.$slots, "selected-items", K({ ref_for: !0 }, { item: a, stringify: l(k), remove: X }), () => [
                      s("span", yt, [
                        s("span", null, z(l(k)(a)), 1),
                        s("button", {
                          role: "button",
                          "aria-label": `${e.removeLabel} ${l(k)(a)}`,
                          onClick: (b) => X(a)
                        }, [
                          $(l(ae), {
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          })
                        ], 8, gt)
                      ])
                    ])
                  ]))), 128)),
                  $(l(ge), K({
                    ref_key: "input",
                    ref: Z,
                    autocomplete: "off",
                    "aria-label": e.label ? void 0 : e.inputLabel
                  }, e.inputAttrs, {
                    class: "reset border-none p-0 focus:ring-0 grow",
                    onFocus: g,
                    onBlur: V[0] || (V[0] = (a) => P(a.target)),
                    onChange: V[1] || (V[1] = (a) => A.value = a.target.value)
                  }), null, 16, ["aria-label"])
                ]),
                s("div", bt, [
                  e.clearable && w.value.length !== 0 ? (o(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": e.clearLabel,
                    onClick: E
                  }, [
                    $(l(ae), {
                      class: "h-5 w-5 text-gray-300",
                      "aria-hidden": "true"
                    })
                  ], 8, vt)) : j("", !0),
                  s("button", {
                    type: "button",
                    "aria-label": e.openLabel,
                    onClick: u
                  }, [
                    $(l(qe), {
                      class: "h-5 w-5 text-gray-400",
                      "aria-hidden": "true"
                    })
                  ], 8, ht)
                ])
              ])
            ]),
            pe(s("div", xt, [
              U.value.length > 0 ? (o(), L(l(be), {
                key: 0,
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (o(!0), m(Y, null, ne(U.value, (a) => (o(), L(l(ve), {
                    key: l(q)(a),
                    value: l(q)(a),
                    disabled: e.disabled.includes(l(q)(a)),
                    onClick: V[2] || (V[2] = () => e.autoHide && x())
                  }, {
                    default: y(({ active: b, selected: S }) => [
                      p(f.$slots, "default", K({ ref_for: !0 }, { item: a, active: b, selected: S, stringify: l(k) }), () => [
                        s("li", {
                          class: _(["relative cursor-default select-none py-2 pl-3 pr-9 focus:outline-none", b ? "bg-primary-600 text-white" : "text-gray-900"])
                        }, [
                          s("span", {
                            class: _(["block", { truncate: !b, "font-semibold": S, "font-normal": !S }])
                          }, z(l(k)(a)), 3),
                          S ? (o(), m("span", {
                            key: 0,
                            class: _(["absolute inset-y-0 right-0 flex items-center pr-4", { "text-white": b, "text-primary-600": !b }])
                          }, [
                            $(l(Le), { class: "h-5 w-5" })
                          ], 2)) : j("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])) : j("", !0)
            ], 512), [
              [$e, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, $t = { class: "relative" }, kt = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, Ct = ["aria-label"], Bt = ["aria-label"], St = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, _t = {
  __name: "SingleCombobox",
  props: {
    items: {
      type: Array,
      // Choices of the combobox.
      required: !0
    },
    modelValue: {
      type: [String, Number, Object],
      // Selected choice of the combobox.
      default: null
    },
    query: {
      default: ""
    },
    stringify: {
      type: Function,
      // How to render a choice as a string.
      default: void 0
    },
    uniqueKey: {
      type: Function,
      // How to render a choice as a unique ID.
      default: void 0
    },
    filter: {
      type: Function,
      // How to filter choices based on query.
      default: void 0
    },
    inputAttrs: {
      type: Object,
      // Attributes to pass to the <input> tag.
      default: () => ({})
    },
    excludeSelected: {
      type: Boolean,
      // Exclude already selected choices from available items.
      default: !1
    },
    clearable: {
      type: Boolean,
      // Display a clear button to remove all selected choices.
      default: !1
    },
    label: {
      type: String,
      // Label to display.
      default: void 0
    },
    disabled: {
      type: Array,
      // Choices that are not selectable.
      default: () => []
    },
    autoHide: {
      type: Boolean,
      // Hide choices after picking one.
      default: !1
    },
    autofocus: {
      type: Boolean,
      default: !1
    },
    inputLabel: {
      type: String,
      // Accessible name of the <input> tag, used when there is no visible label.
      default: () => W().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => W().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears the selected choice.
      default: () => W().clear
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const r = n, t = e, d = R(!1), u = () => h(d, !i(d)), { items: c, excludeSelected: T, modelValue: C, query: v } = J(t), k = t.stringify ?? ((a) => (a == null ? void 0 : a.name) ?? a ?? void 0), q = (a) => {
      try {
        const b = k(a);
        if (b == null)
          throw Error("Cannot stringify nullish value");
        return `${b}`;
      } catch (b) {
        return console.debug("Unable to stringify item", a, b), "";
      }
    }, I = t.uniqueKey ?? ((a) => (a == null ? void 0 : a.id) ?? a), A = ce([]);
    function w(a) {
      return A.find((b) => I(b) === a) || null;
    }
    const H = R(i(v)), F = R(), D = t.filter ?? (async (a, b) => i(b).filter((S) => q(S).toLowerCase().includes(a.toLowerCase()))), U = O(() => i(c).filter((a) => I(a) !== I(i(C)))), Z = R(i(c)), g = (a) => a != null ? q(a) : i(H), x = le("input"), B = () => h(d, !0), P = () => h(d, !1), E = () => i(x).$el.focus();
    function X(a) {
      a.value === "" && i(H) !== "" && (a.value = i(H));
    }
    async function Q() {
      h(F, null), h(H, ""), await te(), E(), r("clear");
    }
    const f = (a) => i(F) != null && I(a) === I(i(F)), V = le("container");
    return ke(V, () => P()), M(
      c,
      (a) => {
        a.forEach((b) => {
          A.findIndex((S) => I(S) === I(b)) === -1 && A.push(b);
        });
      },
      { immediate: !0 }
    ), M(
      A,
      async () => {
        i(F) == null && t.modelValue != null && (h(F, w(I(t.modelValue))), await te(), P());
      },
      { immediate: !0 }
    ), M(C, (a) => h(F, w(a)), { immediate: !0 }), M(F, (a) => {
      I(a) !== I(t.modelValue) && r("update:modelValue", I(a));
    }), M(F, (a) => {
      a == null ? h(H, "") : h(H, q(a));
    }), M(H, (a) => r("update:query", a)), M(H, async (a) => {
      const b = await D(i(a), i(T) ? i(U) : i(c));
      h(Z, i(b) ?? []);
    }), M(v, (a) => h(H, a != null ? `${a}` : "")), M(F, () => t.autoHide && P()), M(H, () => B()), ee(c, Z, { direction: "ltr" }), ie(() => t.autofocus && E()), (a, b) => (o(), m("div", {
      ref_key: "container",
      ref: V,
      onKeydown: we(P, ["esc"]),
      onKeyup: b[4] || (b[4] = ({ code: S }) => ["ArrowUp", "ArrowDown"].includes(S) && B())
    }, [
      $(l(ye), {
        as: "div",
        modelValue: F.value,
        "onUpdate:modelValue": b[3] || (b[3] = (S) => F.value = S)
      }, {
        default: y(() => [
          p(a.$slots, "label", {}, () => [
            e.label ? (o(), L(l(Ce), {
              key: 0,
              class: "block text-sm font-medium text-gray-700 mb-1 empty:hidden"
            }, {
              default: y(() => [
                fe(z(e.label), 1)
              ]),
              _: 1
            })) : j("", !0)
          ]),
          s("div", $t, [
            $(l(ge), K({
              ref_key: "input",
              ref: x,
              "display-value": g,
              autocomplete: "off",
              "aria-label": e.label ? void 0 : e.inputLabel
            }, e.inputAttrs, {
              class: "w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:outline-none focus:ring-1 sm:text-sm",
              onFocus: B,
              onBlur: b[0] || (b[0] = (S) => X(S.target)),
              onChange: b[1] || (b[1] = (S) => H.value = S.target.value)
            }), null, 16, ["aria-label"]),
            s("div", kt, [
              e.clearable && l(C) != null ? (o(), m("button", {
                key: 0,
                type: "button",
                "aria-label": e.clearLabel,
                onClick: Q
              }, [
                $(l(ae), {
                  name: "x",
                  class: "h-5 w-5 text-gray-300",
                  "aria-hidden": "true"
                })
              ], 8, Ct)) : j("", !0),
              s("button", {
                type: "button",
                "aria-label": e.openLabel,
                onClick: u
              }, [
                $(l(qe), {
                  class: "h-5 w-5 text-gray-400",
                  "aria-hidden": "true"
                })
              ], 8, Bt)
            ]),
            pe(s("div", St, [
              $(l(be), {
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (o(!0), m(Y, null, ne(Z.value, (S) => (o(), L(l(ve), {
                    key: l(I)(S),
                    value: S,
                    disabled: e.disabled.includes(l(I)(S)),
                    onClick: b[2] || (b[2] = () => e.autoHide && P())
                  }, {
                    default: y(({ active: oe }) => [
                      p(a.$slots, "default", K({ ref_for: !0 }, { item: S, active: oe, selected: f(S), stringify: q }), () => [
                        s("li", {
                          class: _([
                            "relative cursor-pointer select-none py-2 pl-3 pr-9",
                            oe ? "bg-indigo-600 text-white" : "text-gray-900"
                          ])
                        }, [
                          s("span", {
                            class: _(["block", !oe && "truncate", f(S) && "font-semibold"])
                          }, z(q(S)), 3),
                          f(S) ? (o(), m("span", {
                            key: 0,
                            class: _([
                              "absolute inset-y-0 right-0 flex items-center pr-4",
                              oe ? "text-white" : "text-indigo-600"
                            ])
                          }, [
                            $(l(Le), {
                              class: "h-5 w-5",
                              "aria-hidden": "true"
                            })
                          ], 2)) : j("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])
            ], 512), [
              [$e, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, fn = {
  __name: "ComboBox",
  props: {
    items: {
      type: Array,
      required: !0
    },
    modelValue: {
      type: [String, Number, Object, Array],
      default: void 0
    },
    stringify: {
      type: Function,
      default: void 0
    },
    uniqueKey: {
      type: Function,
      default: void 0
    },
    filter: {
      type: Function,
      default: void 0
    },
    inputAttrs: {
      type: Object,
      default: () => ({})
    },
    excludeSelected: {
      type: Boolean,
      default: !1
    },
    clearable: {
      type: Boolean,
      default: !1
    },
    label: {
      type: String,
      default: void 0
    }
  },
  setup(e) {
    return (n, r) => Array.isArray(e.modelValue) ? (o(), L(wt, K({
      key: 0,
      items: e.items,
      "model-value": e.modelValue,
      stringify: e.stringify,
      "unique-key": e.uniqueKey,
      filter: e.filter,
      "input-attrs": e.inputAttrs,
      "exclude-selected": e.excludeSelected,
      clearable: e.clearable,
      label: e.label
    }, n.$attrs), {
      label: y(() => [
        p(n.$slots, "label")
      ]),
      "selected-items": y(({ item: t, stringify: d, remove: u }) => [
        p(n.$slots, "selected-items", N(G({ item: t, stringify: d, remove: u })))
      ]),
      default: y(({ item: t, active: d, selected: u, stringify: c }) => [
        p(n.$slots, "default", N(G({ item: t, active: d, selected: u, stringify: c })))
      ]),
      _: 3
    }, 16, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"])) : (o(), L(_t, K({
      key: 1,
      items: e.items,
      "model-value": e.modelValue,
      stringify: e.stringify,
      "unique-key": e.uniqueKey,
      filter: e.filter,
      "input-attrs": e.inputAttrs,
      "exclude-selected": e.excludeSelected,
      clearable: e.clearable,
      label: e.label
    }, n.$attrs), {
      label: y(() => [
        p(n.$slots, "label")
      ]),
      default: y(({ item: t, active: d, selected: u, stringify: c }) => [
        p(n.$slots, "default", N(G({ item: t, active: d, selected: u, stringify: c })))
      ]),
      _: 3
    }, 16, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"]));
  }
}, Lt = {
  key: 0,
  class: "h-3 w-3 text-gray-400",
  fill: "none",
  viewBox: "0 0 12 12"
}, qt = {
  key: 0,
  class: "h-3 w-3 text-green-600",
  fill: "currentColor",
  viewBox: "0 0 12 12"
}, pn = {
  __name: "Toggle",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: n }) {
    const r = e, t = n, { modelValue: d } = J(r), u = R(l(d));
    function c(v) {
      u.value = v, t("update:modelValue", v), t("change", v);
    }
    M(d, () => u.value = d.value);
    const T = Ae(), C = O(() => Object.keys(l(T)).includes("disabled") && l(T).disabled !== !1);
    return (v, k) => (o(), L(l(ze), {
      modelValue: u.value,
      "onUpdate:modelValue": [
        k[0] || (k[0] = (q) => u.value = q),
        c
      ],
      class: _([
        u.value && !C.value ? "bg-green-600" : "bg-gray-200",
        C.value ? "cursor-not-allowed" : "",
        "relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      ])
    }, {
      default: y(() => [
        k[3] || (k[3] = s("span", { class: "sr-only" }, "Use setting", -1)),
        s("span", {
          class: _([
            u.value ? "translate-x-5" : "translate-x-0",
            "pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"
          ])
        }, [
          s("span", {
            class: _([
              u.value ? "opacity-0 ease-out duration-100" : "opacity-100 ease-in duration-200",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            C.value ? j("", !0) : (o(), m("svg", Lt, [...k[1] || (k[1] = [
              s("path", {
                d: "M4 8l2-2m0 0l2-2M6 6L4 4m2 2l2 2",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, null, -1)
            ])]))
          ], 2),
          s("span", {
            class: _([
              u.value ? "opacity-100 ease-in duration-200" : "opacity-0 ease-out duration-100",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            C.value ? j("", !0) : (o(), m("svg", qt, [...k[2] || (k[2] = [
              s("path", { d: "M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" }, null, -1)
            ])]))
          ], 2)
        ], 2)
      ]),
      _: 1
    }, 8, ["modelValue", "class"]));
  }
}, mn = {
  __name: "HoverableElement",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    const n = R(!1);
    function r(t) {
      n.value = t;
    }
    return (t, d) => pe((o(), L(de(e.as), null, {
      default: y(() => [
        p(t.$slots, "default", { isHovered: n.value })
      ]),
      _: 3
    })), [
      [l(De), r]
    ]);
  }
}, Mt = { class: "flex items-center justify-center min-h-full p-4 text-center sm:p-0" }, At = {
  __name: "Modal",
  props: {
    open: {
      type: Boolean,
      default: !1
    },
    hideCloseIcon: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["submit", "reset", "close"],
  setup(e, { emit: n }) {
    const r = n, t = e, { open: d } = J(t), u = R(t.open);
    function c() {
      r("close");
    }
    return ee(d, u, { direction: "ltr" }), (T, C) => (o(), L(l(Be), {
      as: "template",
      show: u.value
    }, {
      default: y(() => [
        $(l(Se), {
          as: "div",
          class: "relative z-10",
          onClose: c
        }, {
          default: y(() => [
            $(l(re), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...C[1] || (C[1] = [
                s("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            s("div", {
              class: "fixed z-10 inset-0 overflow-y-auto",
              onSubmit: C[0] || (C[0] = ue((...v) => T.submit && T.submit(...v), ["prevent"]))
            }, [
              s("div", Mt, [
                $(l(re), {
                  as: "template",
                  enter: "ease-out duration-300",
                  "enter-from": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                  "enter-to": "opacity-100 translate-y-0 sm:scale-100",
                  leave: "ease-in duration-200",
                  "leave-from": "opacity-100 translate-y-0 sm:scale-100",
                  "leave-to": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                }, {
                  default: y(() => [
                    $(l(_e), {
                      class: _([
                        e.hideCloseIcon ? "pt-5" : "pt-8",
                        "relative bg-white rounded-lg",
                        "px-4 pb-4",
                        "text-left overflow-hidden shadow-xl",
                        "transform transition-all",
                        "max-w-lg w-full"
                      ])
                    }, {
                      default: y(() => [
                        e.hideCloseIcon ? j("", !0) : (o(), m("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-0 right-0 p-3 focus:outline-none",
                          onClick: c
                        }, [
                          $(l(ae), { class: "h-5 w-5 text-gray-800 hover:text-black" })
                        ])),
                        p(T.$slots, "default")
                      ]),
                      _: 3
                    }, 8, ["class"])
                  ]),
                  _: 3
                })
              ])
            ], 32)
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["show"]));
  }
}, Vt = { class: "mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:grid-flow-row-dense empty:hidden" }, It = {
  type: "submit",
  class: "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
}, Ot = {
  type: "reset",
  class: "w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
}, yn = {
  __name: "Prompt",
  props: {
    open: {
      type: Boolean,
      default: !1
    },
    resetButtonText: {
      type: String,
      default: "Cancel"
    },
    submitButtonText: {
      type: String,
      default: "Submit"
    },
    onReset: {
      type: Function,
      default: void 0
    },
    onSubmit: {
      type: Function,
      default: void 0
    },
    hideOnSubmit: {
      type: Boolean,
      default: !0
    },
    hideOnReset: {
      type: Boolean,
      default: !0
    },
    noFooter: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["submit", "reset"],
  setup(e, { emit: n }) {
    const r = n, t = e, { open: d } = J(t), u = R(t.open), c = le("FormHTMLElement");
    async function T() {
      await (t.onSubmit ?? ((k) => r("submit", { form: i(k), visible: u })))({ form: i(c), visible: u }), t.hideOnSubmit && h(u, !1);
    }
    async function C() {
      await (t.onReset ?? ((k) => r("reset", { form: i(k), visible: u })))({ form: i(c), visible: u }), t.hideOnReset && h(u, !1);
    }
    return ee(d, u, { direction: "ltr" }), (v, k) => (o(), L(At, { open: u.value }, {
      default: y(() => [
        s("form", {
          ref_key: "FormHTMLElement",
          ref: c,
          onSubmit: ue(T, ["prevent"]),
          onReset: ue(C, ["prevent"])
        }, [
          s("div", null, [
            p(v.$slots, "default", { form: l(c) })
          ]),
          p(v.$slots, "footer", {}, () => [
            s("footer", Vt, [
              p(v.$slots, "buttons", {}, () => [
                s("button", It, z(e.submitButtonText), 1),
                s("button", Ot, z(e.resetButtonText), 1)
              ])
            ])
          ])
        ], 544)
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, Tt = {}, Ft = {
  class: "mx-auto flex items-center justify-center h-12 w-12 mb-3 sm:mb-5",
  "aria-hidden": "true"
};
function jt(e, n) {
  return o(), m("div", Ft, [
    p(e.$slots, "default")
  ]);
}
const gn = /* @__PURE__ */ Me(Tt, [["render", jt]]), bn = {
  __name: "PromptTitle",
  props: {
    tag: {
      type: String,
      default: "h3"
    }
  },
  setup(e) {
    return (n, r) => (o(), L(l(Pe), {
      as: e.tag,
      class: "mb-2 text-center text-lg leading-6 font-medium text-gray-900"
    }, {
      default: y(() => [
        p(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["as"]));
  }
}, Ht = { class: "fixed inset-0 z-10 overflow-y-auto p-12 sm:p-6 md:p-20" }, Rt = { class: "relative" }, zt = { class: "border-t border-gray-100 py-4 px-6 text-center text-sm italic text-gray-500 sm:px-14" }, Pt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, Zt = {
  key: 0,
  class: "bg-gray-100 py-2.5 px-4 text-xs font-semibold text-gray-900"
}, Kt = { class: "mt-2 text-sm text-gray-800" }, Et = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, vn = {
  __name: "CommandPalette",
  props: {
    open: {
      type: Boolean,
      default: !1
    },
    query: {
      type: String,
      default: ""
    },
    items: {
      type: Array,
      default: () => []
    },
    groupGetter: {
      type: Function,
      default: void 0
    },
    stringify: {
      type: Function,
      default: void 0
    },
    filter: {
      type: Function,
      default: void 0
    },
    prompt: {
      type: Boolean,
      default: !1
    },
    enableLoader: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: "Search..."
    },
    delayBetweenRequests: {
      type: Number,
      default: 0
    }
  },
  emits: ["close", "update:open", "update:query", "pick"],
  setup(e, { emit: n }) {
    const r = n, t = e, { open: d, query: u } = J(t), c = R(i(u)), T = Te(c, t.delayBetweenRequests), C = R(!0), v = R(!1);
    ee(d, C, { direction: "ltr" }), ee(u, c, { direction: "ltr" });
    const k = async (g, x, B) => g === "" && t.prompt ? [] : x.filter((P) => B(P).toLowerCase().includes(g.toLowerCase())), q = t.filter ?? k, I = async function(g, x, B) {
      h(v, !0);
      try {
        return await q(g, x, B);
      } finally {
        h(v, !1);
      }
    }, A = Fe(() => I(i(T), t.items, w), t.items), w = t.stringify ?? ((g) => g == null ? void 0 : g.name), H = t.groupGetter ?? (() => {
    }), F = O(
      () => A.value.reduce((g, x) => {
        let B = H(x);
        return { ...g, [B]: [...g[B] || [], x] };
      }, {})
    );
    function D(g) {
      h(c, g);
    }
    M(T, (g) => r("update:query", g));
    function U(g) {
      r("pick", g), Z();
    }
    function Z() {
      r("close"), r("update:open", !1), h(C, !1);
    }
    return (g, x) => (o(), L(l(Be), {
      show: C.value,
      as: "template",
      onAfterLeave: x[2] || (x[2] = (B) => c.value = ""),
      appear: ""
    }, {
      default: y(() => [
        $(l(Se), {
          as: "div",
          class: "relative z-10",
          onClose: x[1] || (x[1] = (B) => Z())
        }, {
          default: y(() => [
            $(l(re), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...x[3] || (x[3] = [
                s("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            s("div", Ht, [
              $(l(re), {
                as: "template",
                enter: "ease-out duration-300",
                "enter-from": "opacity-0 scale-95",
                "enter-to": "opacity-100 scale-100",
                leave: "ease-in duration-200",
                "leave-from": "opacity-100 scale-100",
                "leave-to": "opacity-0 scale-95"
              }, {
                default: y(() => [
                  $(l(_e), { class: "mx-auto max-w-xl transform overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all" }, {
                    default: y(() => [
                      $(l(ye), { "onUpdate:modelValue": U }, {
                        default: y(() => [
                          s("div", Rt, [
                            p(g.$slots, "search-icon", {}, () => [
                              $(l(Xe), { class: "pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" })
                            ]),
                            p(g.$slots, "input", N(G({ query: c.value })), () => [
                              $(l(ge), {
                                class: "h-12 w-full border-0 bg-transparent pl-11 pr-4 text-gray-800 placeholder-gray-400 focus:ring-0 sm:text-sm",
                                style: { "box-shadow": "none" },
                                placeholder: e.placeholder,
                                onChange: x[0] || (x[0] = (B) => D(B.target.value))
                              }, null, 8, ["placeholder"])
                            ])
                          ]),
                          e.enableLoader && v.value ? p(g.$slots, "loader", N(G({ query: c.value, isLoading: v.value })), () => [
                            s("div", zt, [
                              p(g.$slots, "loader-inner", {}, () => [
                                x[4] || (x[4] = fe("Loading, please wait...", -1))
                              ])
                            ])
                          ], void 0, 0) : e.prompt && c.value === "" ? p(g.$slots, "prompt", N(G({ query: c.value, isLoading: v.value })), () => [
                            s("div", Pt, [
                              p(g.$slots, "prompt-inner")
                            ])
                          ], void 0, 1) : !e.prompt || l(A).length > 0 ? (o(), L(l(be), {
                            key: 2,
                            static: "",
                            class: "max-h-80 scroll-pt-11 scroll-pb-2 space-y-2 overflow-y-auto pb-2 empty:hidden"
                          }, {
                            default: y(() => [
                              (o(!0), m(Y, null, ne(Object.entries(F.value), ([B, P]) => (o(), m("li", { key: B }, [
                                p(g.$slots, "group", K({ ref_for: !0 }, { group: B, items: P, query: c.value }), () => [
                                  B !== "undefined" ? (o(), m("h2", Zt, z(B), 1)) : j("", !0)
                                ]),
                                s("ul", Kt, [
                                  (o(!0), m(Y, null, ne(P, (E, X) => (o(), L(l(ve), {
                                    key: E.id,
                                    value: E,
                                    as: "template"
                                  }, {
                                    default: y(({ active: Q }) => [
                                      p(g.$slots, "default", K({ ref_for: !0 }, { group: B, item: E, items: P, index: X, active: Q, stringify: l(w), query: c.value }), () => [
                                        s("li", {
                                          class: _(["cursor-pointer select-none px-4 py-2", Q && "bg-indigo-600 text-white"])
                                        }, z(l(w)(E)), 3)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["value"]))), 128))
                                ])
                              ]))), 128))
                            ]),
                            _: 3
                          })) : c.value !== "" && l(A).length === 0 ? p(g.$slots, "empty-state", N(G({ query: c.value, isLoading: v.value })), () => [
                            s("div", Et, [
                              p(g.$slots, "empty-state-inner", {}, () => [
                                x[5] || (x[5] = s("p", { class: "mt-4 font-semibold text-gray-900" }, "No results found", -1)),
                                x[6] || (x[6] = s("p", { class: "mt-2 text-gray-500" }, "We couldn’t find anything with that term. Please try again.", -1))
                              ])
                            ])
                          ], void 0, 3) : j("", !0)
                        ]),
                        _: 3
                      })
                    ]),
                    _: 3
                  })
                ]),
                _: 3
              })
            ])
          ]),
          _: 3
        })
      ]),
      _: 3
    }, 8, ["show"]));
  }
}, Dt = { class: "sr-only" }, hn = {
  __name: "ContextualMenu",
  props: {
    iconClasses: {
      type: [String, Array],
      default: void 0
    },
    srOnly: {
      type: String,
      default: "Open"
    },
    fromBottom: {
      type: Boolean,
      default: !1
    },
    fromLeft: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const n = e, r = O(() => {
      const t = ["size-7"];
      return n.disabled && t.push("opacity-60", "cursor-not-allowed"), n.iconClasses ?? t;
    });
    return (t, d) => (o(), L(l(Ze), {
      as: "div",
      class: "relative flex justify-end items-center"
    }, {
      default: y(() => [
        $(l(Ke), {
          disabled: e.disabled,
          class: "w-8 h-8 inline-flex items-center justify-center text-gray-400 rounded-full hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        }, {
          default: y(() => [
            s("span", Dt, z(e.srOnly), 1),
            p(t.$slots, "icon", N(G({ iconClasses: r.value })), () => [
              $(l(Qe), {
                class: _(r.value)
              }, null, 8, ["class"])
            ])
          ]),
          _: 3
        }, 8, ["disabled"]),
        $(Ve, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: y(() => [
            e.disabled ? j("", !0) : (o(), L(l(Ee), {
              key: 0,
              class: _([
                e.fromBottom ? "bottom-0" : "top-0",
                e.fromLeft ? "left-7" : "right-7",
                "mx-3 origin-top-right absolute min-w-48 w-auto mt-1 rounded-md shadow-lg z-10 bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-200 focus:outline-none"
              ])
            }, {
              default: y(() => [
                p(t.$slots, "default")
              ]),
              _: 3
            }, 8, ["class"]))
          ]),
          _: 3
        })
      ]),
      _: 3
    }));
  }
}, xn = {
  __name: "Blink",
  props: {
    condition: {
      type: Boolean,
      default: !0
    },
    interval: {
      type: Number,
      default: 1e3
    }
  },
  setup(e) {
    const n = e, r = O(() => n.condition === !0), t = O(() => n.condition === !1), d = R(!1), u = () => d.value = !d.value, c = R(), T = () => {
      clearInterval(i(c)), i(r) && h(c, setInterval(u, n.interval));
    }, C = () => {
      clearInterval(i(c)), h(d, !1);
    };
    return he(r, T, { immediate: !0 }), he(t, C, { immediate: !0 }), (v, k) => (o(), m("span", {
      class: _([d.value ? "invisible" : "visible"])
    }, [
      p(v.$slots, "default")
    ], 2));
  }
}, Ut = (e) => {
  let n = 0;
  for (let t = 0; t < e.length; t++)
    n = e.charCodeAt(t) + ((n << 5) - n);
  let r = "#";
  for (let t = 0; t < 3; t++) {
    let d = n >> t * 8 & 255;
    r += ("00" + d.toString(16)).substr(-2);
  }
  return r;
}, Nt = { class: "text-xs font-medium leading-none text-white" }, wn = {
  __name: "GeneratedAvatar",
  props: {
    id: {
      type: String,
      required: !0
    },
    text: {
      type: String
    }
  },
  setup(e) {
    const n = e, { id: r } = J(n), t = O(() => Ut(Ue(r.value.toLowerCase())));
    return (d, u) => (o(), m("span", {
      class: "inline-flex items-center justify-center rounded-full p-4",
      style: Ie({ backgroundColor: t.value })
    }, [
      s("span", Nt, z(e.text), 1)
    ], 4));
  }
}, Gt = { class: "absolute inset-0 overflow-auto" }, $n = {
  __name: "Scrollable",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    return (n, r) => (o(), L(de(e.as), { class: "relative" }, {
      default: y(() => [
        s("div", Gt, [
          p(n.$slots, "default")
        ])
      ]),
      _: 3
    }));
  }
}, kn = {
  __name: "TeleportIf",
  props: {
    condition: {
      type: Boolean,
      required: !0
    },
    to: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    return (n, r) => e.condition ? (o(), L(Oe, K({
      key: 0,
      to: e.to
    }, n.$attrs), [
      p(n.$slots, "default")
    ], 16, ["to"])) : p(n.$slots, "default", {}, void 0, void 0, 1);
  }
}, Cn = {
  __name: "UniqueId",
  setup(e) {
    const n = Ne();
    return (r, t) => p(r.$slots, "default", { id: l(n) });
  }
}, Bn = {
  __name: "WhenMounted",
  setup(e) {
    const n = je();
    return (r, t) => l(n) ? p(r.$slots, "default", {}, void 0, void 0, 0) : j("", !0);
  }
}, se = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
}, Sn = (e) => {
  const n = se[e] || 0;
  return me(`(min-width: ${n}px)`);
}, _n = (e) => {
  const n = se[e] || se.sm;
  return me(`(max-width: ${n - 1}px)`);
}, Qt = () => {
  const e = ce({});
  for (const n in se) {
    const r = se[n];
    e[n] = me(`(min-width: ${r}px)`);
  }
  return O(() => {
    const n = Object.entries(e).filter(([r, t]) => t);
    return Object.keys(Object.fromEntries(n))[n.length - 1];
  });
}, Wt = {
  key: 0,
  class: "absolute inset-0 h-screen w-screen bg-white bg-opacity-75 text-black z-500 flex items-center overflow-hidden"
}, Jt = { class: "mx-auto text-5xl uppercase" }, Ln = {
  __name: "DebugBreakpoint",
  setup(e) {
    const n = He(!1, 200), r = Qt();
    return M(r, () => h(n, !0)), (t, d) => l(n) ? (o(), m("div", Wt, [
      s("div", Jt, z(l(r)), 1)
    ])) : j("", !0);
  }
}, Xt = {
  key: 0,
  class: "inline-grid grid-cols-2 gap-x-4 gap-y-2 w-full"
}, Yt = { class: "text-right" }, en = { class: "text-right" }, tn = { class: "text-right" }, nn = {
  key: 1,
  class: "text-xs italic text-gray-600"
}, qn = {
  __name: "DebugMemory",
  setup(e) {
    const n = (d) => `${(d / 1024 / 1024).toFixed(2)} MB`, { isSupported: r, memory: t } = Re();
    return (d, u) => l(r) && l(t) ? (o(), m("div", Xt, [
      l(t) ? (o(), m(Y, { key: 0 }, [
        u[0] || (u[0] = s("div", null, "Used", -1)),
        s("div", Yt, z(n(l(t).usedJSHeapSize)), 1),
        u[1] || (u[1] = s("div", null, "Allocated", -1)),
        s("div", en, z(n(l(t).totalJSHeapSize)), 1),
        u[2] || (u[2] = s("div", null, "Limit", -1)),
        s("div", tn, z(n(l(t).jsHeapSizeLimit)), 1)
      ], 64)) : j("", !0)
    ])) : (o(), m("div", nn, "Performance memory API not supported"));
  }
};
export {
  dn as Alert,
  xn as Blink,
  cn as Button,
  fn as ComboBox,
  vn as CommandPalette,
  hn as ContextualMenu,
  Ln as DebugBreakpoint,
  qn as DebugMemory,
  wn as GeneratedAvatar,
  mn as HoverableElement,
  At as Modal,
  yn as Prompt,
  gn as PromptIcon,
  bn as PromptTitle,
  $n as Scrollable,
  ut as SpinnerIcon,
  kn as TeleportIf,
  pn as Toggle,
  Cn as UniqueId,
  Bn as WhenMounted,
  _n as isMaxBreakpoint,
  Sn as isMinBreakpoint,
  Ut as stringToColor,
  Qt as useCurrentBreakpoint
};
