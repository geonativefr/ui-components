import { openBlock as o, createElementBlock as m, createElementVNode as s, normalizeClass as B, createBlock as _, unref as l, renderSlot as p, createVNode as $, createCommentVNode as H, ref as T, computed as I, onMounted as ue, resolveDynamicComponent as fe, withCtx as y, toDisplayString as z, useSlots as Ce, toRefs as X, reactive as pe, watch as M, nextTick as te, withKeys as Be, createTextVNode as me, Fragment as Y, renderList as ne, mergeProps as D, withDirectives as ye, vShow as _e, createSlots as we, normalizeProps as G, guardReactiveProps as Q, useAttrs as Te, withModifiers as ce, Transition as Fe, normalizeStyle as je, Teleport as He } from "vue";
import { get as i, templateRef as le, onClickOutside as Se, set as x, syncRef as ee, refThrottled as Re, asyncComputed as ze, whenever as $e, useMounted as Pe, useMediaQuery as ge, refAutoReset as Ze, useMemory as Ee } from "@vueuse/core";
import { Combobox as be, ComboboxLabel as Le, ComboboxInput as ve, ComboboxOptions as he, ComboboxOption as xe, Switch as Ke, TransitionRoot as qe, Dialog as Me, TransitionChild as de, DialogPanel as Ae, DialogTitle as De, Menu as Ue, MenuButton as Ne, MenuItems as Ge } from "@headlessui/vue";
import { vElementHover as Qe } from "@vueuse/components";
import We from "md5";
import { v4 as Je } from "uuid";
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
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Ve(e, n) {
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
function Ie(e, n) {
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
      d: "M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function et(e, n) {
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
function tt(e, n) {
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
function nt(e, n) {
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
function lt(e, n) {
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
const at = { class: "flex" }, st = {
  class: /* @__PURE__ */ B(["flex-shrink-0"])
}, ot = { class: "ml-3" }, rt = ["innerHTML"], it = {
  key: 0,
  class: "ml-auto pl-3"
}, ut = { class: "-mx-1.5 -my-1.5" }, mn = {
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
    const r = e, t = (f) => f === r.type;
    return (f, u) => (o(), m("div", {
      class: B([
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
      s("div", at, [
        s("div", st, [
          t("success") ? (o(), _(l(Xe), {
            key: 0,
            class: B(["h-5 w-5 text-green-400"]),
            "aria-hidden": "true"
          })) : t("warning") ? (o(), _(l(et), {
            key: 1,
            class: B(["h-5 w-5 text-yellow-400"]),
            "aria-hidden": "true"
          })) : t("danger") ? (o(), _(l(lt), {
            key: 2,
            class: B(["h-5 w-5 text-red-400"]),
            "aria-hidden": "true"
          })) : (o(), _(l(tt), {
            key: 3,
            class: B(["h-5 w-5", { "text-gray-400": t("default"), "text-primary-400": t("info") }]),
            "aria-hidden": "true"
          }, null, 8, ["class"]))
        ]),
        s("div", ot, [
          p(f.$slots, "default", {}, () => [
            s("p", {
              class: "font-medium text-gray-800",
              innerHTML: e.message
            }, null, 8, rt)
          ])
        ]),
        e.dismissable ? (o(), m("div", it, [
          s("div", ut, [
            s("button", {
              type: "button",
              class: B([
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
              onClick: u[0] || (u[0] = (d) => f.$emit("close"))
            }, [
              u[1] || (u[1] = s("span", { class: "sr-only" }, "Dismiss", -1)),
              $(l(ae), {
                class: "h-5 w-5",
                "aria-hidden": "true"
              })
            ], 2)
          ])
        ])) : H("", !0)
      ])
    ], 2));
  }
}, Oe = (e, n) => {
  const r = e.__vccOpts || e;
  for (const [t, f] of n)
    r[t] = f;
  return r;
}, dt = {}, ct = {
  class: "animate-spin",
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24"
};
function ft(e, n) {
  return o(), m("svg", ct, [...n[0] || (n[0] = [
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
const pt = /* @__PURE__ */ Oe(dt, [["render", ft]]), mt = { key: 2 }, yn = {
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
    const n = e, r = T(["group", "disabled:opacity-80", "disabled:cursor-default"]), t = I(() => n.noFlex ? [] : ["inline-flex", "items-center", "justify-center", "gap-2"]), f = I(() => n.noPadding ? [] : ["py-2", "px-4"]), u = I(() => n.noBorder ? [] : ["border"]), d = I(() => n.noShadow ? [] : ["shadow-sm"]), F = I(() => n.noRound ? [] : ["rounded-md"]), b = I(() => n.noRing ? [] : ["focus:outline-none", "focus:ring-2", "focus:ring-offset-2"]), w = I(() => [n.iconRight ? "-mr-1 order-last" : "-ml-1", "h-4 w-4 empty:hidden"]), S = I(() => {
      const k = {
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
        for (const R of Object.keys(k)) {
          const j = k[R];
          for (const U in j)
            j[U] = j[U].replaceAll("enabled:", "");
        }
      return k[n.theme] ?? k.default;
    }), K = I(() => [
      ...i(r),
      ...i(t),
      ...i(f),
      ...i(u),
      ...i(d),
      ...i(F),
      ...i(b),
      ...i(S)
    ]), E = I(() => n.loadingText ?? "Please wait..."), L = I(() => n.as === "button" ? n.type ?? "button" : void 0), q = T(null), O = T(null);
    return ue(() => {
    }), (k, R) => (o(), _(fe(e.as), {
      ref_key: "root",
      ref: q,
      disabled: e.disabled || e.loading,
      type: L.value,
      class: B(K.value)
    }, {
      default: y(() => [
        e.loading ? (o(), _(pt, {
          key: 0,
          class: B(w.value)
        }, null, 8, ["class"])) : (o(), m("span", {
          key: 1,
          ref_key: "iconElement",
          ref: O,
          class: B(w.value)
        }, [
          p(k.$slots, "icon")
        ], 2)),
        e.loading ? (o(), m("span", mt, z(E.value), 1)) : p(k.$slots, "default", {}, void 0, void 0, 3)
      ]),
      _: 3
    }, 8, ["disabled", "type", "class"]));
  }
}, ke = {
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
function J() {
  return (typeof document < "u" && document.documentElement.lang || typeof navigator < "u" && navigator.language || "en").toLowerCase().startsWith("fr") ? ke.fr : ke.en;
}
const yt = { class: "relative" }, gt = { class: "inline-block w-full rounded-md shadow-sm" }, bt = { class: "relative w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-2 pr-10 text-left transition duration-150 ease-in-out focus-within:border-primary-500 focus-within:outline-none focus-within:ring-1 focus-within:ring-primary-500 sm:text-sm sm:leading-5" }, vt = { class: "block flex flex-wrap gap-2" }, ht = { class: "flex items-center gap-1 rounded bg-primary-600 text-white px-2 py-0.5" }, xt = ["aria-label", "onClick"], wt = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, $t = ["aria-label"], kt = ["aria-label"], Ct = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, Bt = {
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
      default: () => J().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => J().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears all selected choices.
      default: () => J().clear
    },
    removeLabel: {
      type: String,
      // Accessible name of the button that removes a selected choice, followed by the choice.
      default: () => J().remove
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const r = n, t = e, f = Ce(), u = () => f.label || !t.label ? t.label || t.inputLabel : void 0, d = T(!1), F = () => x(d, !i(d)), { items: b, excludeSelected: w, modelValue: S, query: K } = X(t), E = t.stringify ?? ((c) => (c == null ? void 0 : c.name) ?? c ?? ""), L = t.uniqueKey ?? ((c) => (c == null ? void 0 : c.id) ?? c), q = pe([]), O = T(i(K)), k = T([]), R = I(
      () => q.filter((c) => i(k).map(L).includes(L(c)))
    ), j = t.filter ?? (async (c, V) => i(V).filter((a) => E(a).toLowerCase().includes(c.toLowerCase()))), U = I(
      () => i(b).filter((c) => !i(k).map(L).includes(L(c)))
    ), g = T(i(b)), h = le("input"), A = () => x(d, !0), P = () => x(d, !1), Z = () => i(h).$el.focus();
    function N(c) {
      c.value === "" && i(O) !== "" && (c.value = i(O));
    }
    async function W() {
      x(k, []), x(O, ""), await te(), Z(), r("clear");
    }
    async function oe(c) {
      x(
        k,
        i(k).filter((V) => L(V) !== L(c))
      ), await te(), Z();
    }
    const re = le("container");
    return Se(re, () => P()), M(
      b,
      (c) => {
        c.forEach((V) => {
          q.findIndex((a) => L(a) === L(V)) === -1 && q.push(V);
        });
      },
      { immediate: !0 }
    ), M(S, (c) => x(k, c), { immediate: !0 }), M(k, (c) => r("update:modelValue", c)), M(k, () => x(O, "")), M(O, (c) => r("update:query", c)), M(O, async (c) => {
      const V = await j(i(c), i(w) ? i(U) : i(b));
      x(g, i(V) ?? []);
    }), M(K, (c) => x(O, c != null ? `${c}` : "")), ee(b, g, { direction: "ltr" }), M(O, (c) => i(h).$el.value = c), M(k, () => t.autoHide && P()), M(O, () => A()), ue(() => te().then(() => i(h).$el.value = i(O))), ue(() => t.autofocus && Z()), (c, V) => (o(), m("div", {
      ref_key: "container",
      ref: re,
      onKeydown: Be(P, ["esc"]),
      onKeyup: V[4] || (V[4] = ({ code: a }) => ["ArrowUp", "ArrowDown"].includes(a) && A())
    }, [
      $(l(be), {
        as: "div",
        modelValue: k.value,
        "onUpdate:modelValue": V[3] || (V[3] = (a) => k.value = a),
        multiple: ""
      }, {
        default: y(() => [
          p(c.$slots, "label", {}, () => [
            e.label ? (o(), _(l(Le), {
              key: 0,
              class: "block text-sm font-medium leading-5 text-gray-700 empty:hidden"
            }, {
              default: y(() => [
                me(z(e.label), 1)
              ]),
              _: 1
            })) : H("", !0)
          ]),
          s("div", yt, [
            s("span", gt, [
              s("div", bt, [
                s("span", vt, [
                  k.value.length === 0 ? (o(), m("span", {
                    key: 0,
                    class: "p-0.5 cursor-pointer empty:hidden",
                    onClick: Z
                  }, [
                    p(c.$slots, "empty-state")
                  ])) : H("", !0),
                  e.hideTags ? H("", !0) : (o(!0), m(Y, { key: 1 }, ne(R.value, (a) => (o(), m("span", {
                    key: l(L)(a)
                  }, [
                    p(c.$slots, "selected-items", D({ ref_for: !0 }, { item: a, stringify: l(E), remove: oe }), () => [
                      s("span", ht, [
                        s("span", null, z(l(E)(a)), 1),
                        s("button", {
                          type: "button",
                          "aria-label": `${e.removeLabel} ${l(E)(a)}`,
                          onClick: (v) => oe(a)
                        }, [
                          $(l(ae), {
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          })
                        ], 8, xt)
                      ])
                    ])
                  ]))), 128)),
                  $(l(ve), D({
                    ref_key: "input",
                    ref: h,
                    autocomplete: "off",
                    "aria-label": u()
                  }, e.inputAttrs, {
                    class: "reset border-none p-0 focus:ring-0 grow",
                    onFocus: A,
                    onBlur: V[0] || (V[0] = (a) => N(a.target)),
                    onChange: V[1] || (V[1] = (a) => O.value = a.target.value)
                  }), null, 16, ["aria-label"])
                ]),
                s("div", wt, [
                  e.clearable && k.value.length !== 0 ? (o(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": e.clearLabel,
                    onClick: W
                  }, [
                    $(l(ae), {
                      class: "h-5 w-5 text-gray-300",
                      "aria-hidden": "true"
                    })
                  ], 8, $t)) : H("", !0),
                  s("button", {
                    type: "button",
                    "aria-label": e.openLabel,
                    onClick: F
                  }, [
                    $(l(Ie), {
                      class: "h-5 w-5 text-gray-400",
                      "aria-hidden": "true"
                    })
                  ], 8, kt)
                ])
              ])
            ]),
            ye(s("div", Ct, [
              g.value.length > 0 ? (o(), _(l(he), {
                key: 0,
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (o(!0), m(Y, null, ne(g.value, (a) => (o(), _(l(xe), {
                    key: l(L)(a),
                    value: l(L)(a),
                    disabled: e.disabled.includes(l(L)(a)),
                    onClick: V[2] || (V[2] = () => e.autoHide && P())
                  }, {
                    default: y(({ active: v, selected: C }) => [
                      p(c.$slots, "default", D({ ref_for: !0 }, { item: a, active: v, selected: C, stringify: l(E) }), () => [
                        s("li", {
                          class: B(["relative cursor-default select-none py-2 pl-3 pr-9 focus:outline-none", v ? "bg-primary-600 text-white" : "text-gray-900"])
                        }, [
                          s("span", {
                            class: B(["block", { truncate: !v, "font-semibold": C, "font-normal": !C }])
                          }, z(l(E)(a)), 3),
                          C ? (o(), m("span", {
                            key: 0,
                            class: B(["absolute inset-y-0 right-0 flex items-center pr-4", { "text-white": v, "text-primary-600": !v }])
                          }, [
                            $(l(Ve), { class: "h-5 w-5" })
                          ], 2)) : H("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])) : H("", !0)
            ], 512), [
              [_e, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, _t = { class: "relative" }, St = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, Lt = ["aria-label"], qt = ["aria-label"], Mt = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, At = {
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
      default: () => J().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => J().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears the selected choice.
      default: () => J().clear
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const r = n, t = e, f = Ce(), u = () => f.label || !t.label ? t.label || t.inputLabel : void 0, d = T(!1), F = () => x(d, !i(d)), { items: b, excludeSelected: w, modelValue: S, query: K } = X(t), E = t.stringify ?? ((a) => (a == null ? void 0 : a.name) ?? a ?? void 0), L = (a) => {
      try {
        const v = E(a);
        if (v == null)
          throw Error("Cannot stringify nullish value");
        return `${v}`;
      } catch (v) {
        return console.debug("Unable to stringify item", a, v), "";
      }
    }, q = t.uniqueKey ?? ((a) => (a == null ? void 0 : a.id) ?? a), O = pe([]);
    function k(a) {
      return O.find((v) => q(v) === a) || null;
    }
    const R = T(i(K)), j = T(), U = t.filter ?? (async (a, v) => i(v).filter((C) => L(C).toLowerCase().includes(a.toLowerCase()))), g = I(() => i(b).filter((a) => q(a) !== q(i(S)))), h = T(i(b)), A = (a) => a != null ? L(a) : i(R), P = le("input"), Z = () => x(d, !0), N = () => x(d, !1), W = () => i(P).$el.focus();
    function oe(a) {
      a.value === "" && i(R) !== "" && (a.value = i(R));
    }
    async function re() {
      x(j, null), x(R, ""), await te(), W(), r("clear");
    }
    const c = (a) => i(j) != null && q(a) === q(i(j)), V = le("container");
    return Se(V, () => N()), M(
      b,
      (a) => {
        a.forEach((v) => {
          O.findIndex((C) => q(C) === q(v)) === -1 && O.push(v);
        });
      },
      { immediate: !0 }
    ), M(
      O,
      async () => {
        i(j) == null && t.modelValue != null && (x(j, k(q(t.modelValue))), await te(), N());
      },
      { immediate: !0 }
    ), M(S, (a) => x(j, k(a)), { immediate: !0 }), M(j, (a) => {
      q(a) !== q(t.modelValue) && r("update:modelValue", q(a));
    }), M(j, (a) => {
      a == null ? x(R, "") : x(R, L(a));
    }), M(R, (a) => r("update:query", a)), M(R, async (a) => {
      const v = await U(i(a), i(w) ? i(g) : i(b));
      x(h, i(v) ?? []);
    }), M(K, (a) => x(R, a != null ? `${a}` : "")), M(j, () => t.autoHide && N()), M(R, () => Z()), ee(b, h, { direction: "ltr" }), ue(() => t.autofocus && W()), (a, v) => (o(), m("div", {
      ref_key: "container",
      ref: V,
      onKeydown: Be(N, ["esc"]),
      onKeyup: v[4] || (v[4] = ({ code: C }) => ["ArrowUp", "ArrowDown"].includes(C) && Z())
    }, [
      $(l(be), {
        as: "div",
        modelValue: j.value,
        "onUpdate:modelValue": v[3] || (v[3] = (C) => j.value = C)
      }, {
        default: y(() => [
          p(a.$slots, "label", {}, () => [
            e.label ? (o(), _(l(Le), {
              key: 0,
              class: "block text-sm font-medium text-gray-700 mb-1 empty:hidden"
            }, {
              default: y(() => [
                me(z(e.label), 1)
              ]),
              _: 1
            })) : H("", !0)
          ]),
          s("div", _t, [
            $(l(ve), D({
              ref_key: "input",
              ref: P,
              "display-value": A,
              autocomplete: "off",
              "aria-label": u()
            }, e.inputAttrs, {
              class: "w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:outline-none focus:ring-1 sm:text-sm",
              onFocus: Z,
              onBlur: v[0] || (v[0] = (C) => oe(C.target)),
              onChange: v[1] || (v[1] = (C) => R.value = C.target.value)
            }), null, 16, ["aria-label"]),
            s("div", St, [
              e.clearable && l(S) != null ? (o(), m("button", {
                key: 0,
                type: "button",
                "aria-label": e.clearLabel,
                onClick: re
              }, [
                $(l(ae), {
                  name: "x",
                  class: "h-5 w-5 text-gray-300",
                  "aria-hidden": "true"
                })
              ], 8, Lt)) : H("", !0),
              s("button", {
                type: "button",
                "aria-label": e.openLabel,
                onClick: F
              }, [
                $(l(Ie), {
                  class: "h-5 w-5 text-gray-400",
                  "aria-hidden": "true"
                })
              ], 8, qt)
            ]),
            ye(s("div", Mt, [
              $(l(he), {
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (o(!0), m(Y, null, ne(h.value, (C) => (o(), _(l(xe), {
                    key: l(q)(C),
                    value: C,
                    disabled: e.disabled.includes(l(q)(C)),
                    onClick: v[2] || (v[2] = () => e.autoHide && N())
                  }, {
                    default: y(({ active: ie }) => [
                      p(a.$slots, "default", D({ ref_for: !0 }, { item: C, active: ie, selected: c(C), stringify: L }), () => [
                        s("li", {
                          class: B([
                            "relative cursor-pointer select-none py-2 pl-3 pr-9",
                            ie ? "bg-indigo-600 text-white" : "text-gray-900"
                          ])
                        }, [
                          s("span", {
                            class: B(["block", !ie && "truncate", c(C) && "font-semibold"])
                          }, z(L(C)), 3),
                          c(C) ? (o(), m("span", {
                            key: 0,
                            class: B([
                              "absolute inset-y-0 right-0 flex items-center pr-4",
                              ie ? "text-white" : "text-indigo-600"
                            ])
                          }, [
                            $(l(Ve), {
                              class: "h-5 w-5",
                              "aria-hidden": "true"
                            })
                          ], 2)) : H("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])
            ], 512), [
              [_e, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, gn = {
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
    return (n, r) => Array.isArray(e.modelValue) ? (o(), _(Bt, D({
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
    }, n.$attrs), we({
      "selected-items": y(({ item: t, stringify: f, remove: u }) => [
        p(n.$slots, "selected-items", G(Q({ item: t, stringify: f, remove: u })))
      ]),
      default: y(({ item: t, active: f, selected: u, stringify: d }) => [
        p(n.$slots, "default", G(Q({ item: t, active: f, selected: u, stringify: d })))
      ]),
      _: 2
    }, [
      n.$slots.label ? {
        name: "label",
        fn: y(() => [
          p(n.$slots, "label")
        ]),
        key: "0"
      } : void 0
    ]), 1040, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"])) : (o(), _(At, D({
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
    }, n.$attrs), we({
      default: y(({ item: t, active: f, selected: u, stringify: d }) => [
        p(n.$slots, "default", G(Q({ item: t, active: f, selected: u, stringify: d })))
      ]),
      _: 2
    }, [
      n.$slots.label ? {
        name: "label",
        fn: y(() => [
          p(n.$slots, "label")
        ]),
        key: "0"
      } : void 0
    ]), 1040, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"]));
  }
}, Vt = {
  key: 0,
  class: "h-3 w-3 text-gray-400",
  fill: "none",
  viewBox: "0 0 12 12"
}, It = {
  key: 0,
  class: "h-3 w-3 text-green-600",
  fill: "currentColor",
  viewBox: "0 0 12 12"
}, bn = {
  __name: "Toggle",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: n }) {
    const r = e, t = n, { modelValue: f } = X(r), u = T(l(f));
    function d(w) {
      u.value = w, t("update:modelValue", w), t("change", w);
    }
    M(f, () => u.value = f.value);
    const F = Te(), b = I(() => Object.keys(l(F)).includes("disabled") && l(F).disabled !== !1);
    return (w, S) => (o(), _(l(Ke), {
      modelValue: u.value,
      "onUpdate:modelValue": [
        S[0] || (S[0] = (K) => u.value = K),
        d
      ],
      class: B([
        u.value && !b.value ? "bg-green-600" : "bg-gray-200",
        b.value ? "cursor-not-allowed" : "",
        "relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      ])
    }, {
      default: y(() => [
        S[3] || (S[3] = s("span", { class: "sr-only" }, "Use setting", -1)),
        s("span", {
          class: B([
            u.value ? "translate-x-5" : "translate-x-0",
            "pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"
          ])
        }, [
          s("span", {
            class: B([
              u.value ? "opacity-0 ease-out duration-100" : "opacity-100 ease-in duration-200",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            b.value ? H("", !0) : (o(), m("svg", Vt, [...S[1] || (S[1] = [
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
            class: B([
              u.value ? "opacity-100 ease-in duration-200" : "opacity-0 ease-out duration-100",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            b.value ? H("", !0) : (o(), m("svg", It, [...S[2] || (S[2] = [
              s("path", { d: "M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" }, null, -1)
            ])]))
          ], 2)
        ], 2)
      ]),
      _: 1
    }, 8, ["modelValue", "class"]));
  }
}, vn = {
  __name: "HoverableElement",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    const n = T(!1);
    function r(t) {
      n.value = t;
    }
    return (t, f) => ye((o(), _(fe(e.as), null, {
      default: y(() => [
        p(t.$slots, "default", { isHovered: n.value })
      ]),
      _: 3
    })), [
      [l(Qe), r]
    ]);
  }
}, Ot = { class: "flex items-center justify-center min-h-full p-4 text-center sm:p-0" }, Tt = {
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
    const r = n, t = e, { open: f } = X(t), u = T(t.open);
    function d() {
      r("close");
    }
    return ee(f, u, { direction: "ltr" }), (F, b) => (o(), _(l(qe), {
      as: "template",
      show: u.value
    }, {
      default: y(() => [
        $(l(Me), {
          as: "div",
          class: "relative z-10",
          onClose: d
        }, {
          default: y(() => [
            $(l(de), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...b[1] || (b[1] = [
                s("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            s("div", {
              class: "fixed z-10 inset-0 overflow-y-auto",
              onSubmit: b[0] || (b[0] = ce((...w) => F.submit && F.submit(...w), ["prevent"]))
            }, [
              s("div", Ot, [
                $(l(de), {
                  as: "template",
                  enter: "ease-out duration-300",
                  "enter-from": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                  "enter-to": "opacity-100 translate-y-0 sm:scale-100",
                  leave: "ease-in duration-200",
                  "leave-from": "opacity-100 translate-y-0 sm:scale-100",
                  "leave-to": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                }, {
                  default: y(() => [
                    $(l(Ae), {
                      class: B([
                        e.hideCloseIcon ? "pt-5" : "pt-8",
                        "relative bg-white rounded-lg",
                        "px-4 pb-4",
                        "text-left overflow-hidden shadow-xl",
                        "transform transition-all",
                        "max-w-lg w-full"
                      ])
                    }, {
                      default: y(() => [
                        e.hideCloseIcon ? H("", !0) : (o(), m("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-0 right-0 p-3 focus:outline-none",
                          onClick: d
                        }, [
                          $(l(ae), { class: "h-5 w-5 text-gray-800 hover:text-black" })
                        ])),
                        p(F.$slots, "default")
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
}, Ft = { class: "mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:grid-flow-row-dense empty:hidden" }, jt = {
  type: "submit",
  class: "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
}, Ht = {
  type: "reset",
  class: "w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
}, hn = {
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
    const r = n, t = e, { open: f } = X(t), u = T(t.open), d = le("FormHTMLElement");
    async function F() {
      await (t.onSubmit ?? ((S) => r("submit", { form: i(S), visible: u })))({ form: i(d), visible: u }), t.hideOnSubmit && x(u, !1);
    }
    async function b() {
      await (t.onReset ?? ((S) => r("reset", { form: i(S), visible: u })))({ form: i(d), visible: u }), t.hideOnReset && x(u, !1);
    }
    return ee(f, u, { direction: "ltr" }), (w, S) => (o(), _(Tt, { open: u.value }, {
      default: y(() => [
        s("form", {
          ref_key: "FormHTMLElement",
          ref: d,
          onSubmit: ce(F, ["prevent"]),
          onReset: ce(b, ["prevent"])
        }, [
          s("div", null, [
            p(w.$slots, "default", { form: l(d) })
          ]),
          p(w.$slots, "footer", {}, () => [
            s("footer", Ft, [
              p(w.$slots, "buttons", {}, () => [
                s("button", jt, z(e.submitButtonText), 1),
                s("button", Ht, z(e.resetButtonText), 1)
              ])
            ])
          ])
        ], 544)
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, Rt = {}, zt = {
  class: "mx-auto flex items-center justify-center h-12 w-12 mb-3 sm:mb-5",
  "aria-hidden": "true"
};
function Pt(e, n) {
  return o(), m("div", zt, [
    p(e.$slots, "default")
  ]);
}
const xn = /* @__PURE__ */ Oe(Rt, [["render", Pt]]), wn = {
  __name: "PromptTitle",
  props: {
    tag: {
      type: String,
      default: "h3"
    }
  },
  setup(e) {
    return (n, r) => (o(), _(l(De), {
      as: e.tag,
      class: "mb-2 text-center text-lg leading-6 font-medium text-gray-900"
    }, {
      default: y(() => [
        p(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["as"]));
  }
}, Zt = { class: "fixed inset-0 z-10 overflow-y-auto p-12 sm:p-6 md:p-20" }, Et = { class: "relative" }, Kt = { class: "border-t border-gray-100 py-4 px-6 text-center text-sm italic text-gray-500 sm:px-14" }, Dt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, Ut = {
  key: 0,
  class: "bg-gray-100 py-2.5 px-4 text-xs font-semibold text-gray-900"
}, Nt = { class: "mt-2 text-sm text-gray-800" }, Gt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, $n = {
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
    const r = n, t = e, { open: f, query: u } = X(t), d = T(i(u)), F = Re(d, t.delayBetweenRequests), b = T(!0), w = T(!1);
    ee(f, b, { direction: "ltr" }), ee(u, d, { direction: "ltr" });
    const S = async (g, h, A) => g === "" && t.prompt ? [] : h.filter((P) => A(P).toLowerCase().includes(g.toLowerCase())), K = t.filter ?? S, E = async function(g, h, A) {
      x(w, !0);
      try {
        return await K(g, h, A);
      } finally {
        x(w, !1);
      }
    }, L = ze(() => E(i(F), t.items, q), t.items), q = t.stringify ?? ((g) => g == null ? void 0 : g.name), O = t.groupGetter ?? (() => {
    }), k = I(
      () => L.value.reduce((g, h) => {
        let A = O(h);
        return { ...g, [A]: [...g[A] || [], h] };
      }, {})
    );
    function R(g) {
      x(d, g);
    }
    M(F, (g) => r("update:query", g));
    function j(g) {
      r("pick", g), U();
    }
    function U() {
      r("close"), r("update:open", !1), x(b, !1);
    }
    return (g, h) => (o(), _(l(qe), {
      show: b.value,
      as: "template",
      onAfterLeave: h[2] || (h[2] = (A) => d.value = ""),
      appear: ""
    }, {
      default: y(() => [
        $(l(Me), {
          as: "div",
          class: "relative z-10",
          onClose: h[1] || (h[1] = (A) => U())
        }, {
          default: y(() => [
            $(l(de), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...h[3] || (h[3] = [
                s("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            s("div", Zt, [
              $(l(de), {
                as: "template",
                enter: "ease-out duration-300",
                "enter-from": "opacity-0 scale-95",
                "enter-to": "opacity-100 scale-100",
                leave: "ease-in duration-200",
                "leave-from": "opacity-100 scale-100",
                "leave-to": "opacity-0 scale-95"
              }, {
                default: y(() => [
                  $(l(Ae), { class: "mx-auto max-w-xl transform overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all" }, {
                    default: y(() => [
                      $(l(be), { "onUpdate:modelValue": j }, {
                        default: y(() => [
                          s("div", Et, [
                            p(g.$slots, "search-icon", {}, () => [
                              $(l(nt), { class: "pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" })
                            ]),
                            p(g.$slots, "input", G(Q({ query: d.value })), () => [
                              $(l(ve), {
                                class: "h-12 w-full border-0 bg-transparent pl-11 pr-4 text-gray-800 placeholder-gray-400 focus:ring-0 sm:text-sm",
                                style: { "box-shadow": "none" },
                                placeholder: e.placeholder,
                                onChange: h[0] || (h[0] = (A) => R(A.target.value))
                              }, null, 8, ["placeholder"])
                            ])
                          ]),
                          e.enableLoader && w.value ? p(g.$slots, "loader", G(Q({ query: d.value, isLoading: w.value })), () => [
                            s("div", Kt, [
                              p(g.$slots, "loader-inner", {}, () => [
                                h[4] || (h[4] = me("Loading, please wait...", -1))
                              ])
                            ])
                          ], void 0, 0) : e.prompt && d.value === "" ? p(g.$slots, "prompt", G(Q({ query: d.value, isLoading: w.value })), () => [
                            s("div", Dt, [
                              p(g.$slots, "prompt-inner")
                            ])
                          ], void 0, 1) : !e.prompt || l(L).length > 0 ? (o(), _(l(he), {
                            key: 2,
                            static: "",
                            class: "max-h-80 scroll-pt-11 scroll-pb-2 space-y-2 overflow-y-auto pb-2 empty:hidden"
                          }, {
                            default: y(() => [
                              (o(!0), m(Y, null, ne(Object.entries(k.value), ([A, P]) => (o(), m("li", { key: A }, [
                                p(g.$slots, "group", D({ ref_for: !0 }, { group: A, items: P, query: d.value }), () => [
                                  A !== "undefined" ? (o(), m("h2", Ut, z(A), 1)) : H("", !0)
                                ]),
                                s("ul", Nt, [
                                  (o(!0), m(Y, null, ne(P, (Z, N) => (o(), _(l(xe), {
                                    key: Z.id,
                                    value: Z,
                                    as: "template"
                                  }, {
                                    default: y(({ active: W }) => [
                                      p(g.$slots, "default", D({ ref_for: !0 }, { group: A, item: Z, items: P, index: N, active: W, stringify: l(q), query: d.value }), () => [
                                        s("li", {
                                          class: B(["cursor-pointer select-none px-4 py-2", W && "bg-indigo-600 text-white"])
                                        }, z(l(q)(Z)), 3)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["value"]))), 128))
                                ])
                              ]))), 128))
                            ]),
                            _: 3
                          })) : d.value !== "" && l(L).length === 0 ? p(g.$slots, "empty-state", G(Q({ query: d.value, isLoading: w.value })), () => [
                            s("div", Gt, [
                              p(g.$slots, "empty-state-inner", {}, () => [
                                h[5] || (h[5] = s("p", { class: "mt-4 font-semibold text-gray-900" }, "No results found", -1)),
                                h[6] || (h[6] = s("p", { class: "mt-2 text-gray-500" }, "We couldn’t find anything with that term. Please try again.", -1))
                              ])
                            ])
                          ], void 0, 3) : H("", !0)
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
}, Qt = { class: "sr-only" }, kn = {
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
    const n = e, r = I(() => {
      const t = ["size-7"];
      return n.disabled && t.push("opacity-60", "cursor-not-allowed"), n.iconClasses ?? t;
    });
    return (t, f) => (o(), _(l(Ue), {
      as: "div",
      class: "relative flex justify-end items-center"
    }, {
      default: y(() => [
        $(l(Ne), {
          disabled: e.disabled,
          class: "w-8 h-8 inline-flex items-center justify-center text-gray-400 rounded-full hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        }, {
          default: y(() => [
            s("span", Qt, z(e.srOnly), 1),
            p(t.$slots, "icon", G(Q({ iconClasses: r.value })), () => [
              $(l(Ye), {
                class: B(r.value)
              }, null, 8, ["class"])
            ])
          ]),
          _: 3
        }, 8, ["disabled"]),
        $(Fe, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: y(() => [
            e.disabled ? H("", !0) : (o(), _(l(Ge), {
              key: 0,
              class: B([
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
}, Cn = {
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
    const n = e, r = I(() => n.condition === !0), t = I(() => n.condition === !1), f = T(!1), u = () => f.value = !f.value, d = T(), F = () => {
      clearInterval(i(d)), i(r) && x(d, setInterval(u, n.interval));
    }, b = () => {
      clearInterval(i(d)), x(f, !1);
    };
    return $e(r, F, { immediate: !0 }), $e(t, b, { immediate: !0 }), (w, S) => (o(), m("span", {
      class: B([f.value ? "invisible" : "visible"])
    }, [
      p(w.$slots, "default")
    ], 2));
  }
}, Wt = (e) => {
  let n = 0;
  for (let t = 0; t < e.length; t++)
    n = e.charCodeAt(t) + ((n << 5) - n);
  let r = "#";
  for (let t = 0; t < 3; t++) {
    let f = n >> t * 8 & 255;
    r += ("00" + f.toString(16)).substr(-2);
  }
  return r;
}, Jt = { class: "text-xs font-medium leading-none text-white" }, Bn = {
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
    const n = e, { id: r } = X(n), t = I(() => Wt(We(r.value.toLowerCase())));
    return (f, u) => (o(), m("span", {
      class: "inline-flex items-center justify-center rounded-full p-4",
      style: je({ backgroundColor: t.value })
    }, [
      s("span", Jt, z(e.text), 1)
    ], 4));
  }
}, Xt = { class: "absolute inset-0 overflow-auto" }, _n = {
  __name: "Scrollable",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    return (n, r) => (o(), _(fe(e.as), { class: "relative" }, {
      default: y(() => [
        s("div", Xt, [
          p(n.$slots, "default")
        ])
      ]),
      _: 3
    }));
  }
}, Sn = {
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
    return (n, r) => e.condition ? (o(), _(He, D({
      key: 0,
      to: e.to
    }, n.$attrs), [
      p(n.$slots, "default")
    ], 16, ["to"])) : p(n.$slots, "default", {}, void 0, void 0, 1);
  }
}, Ln = {
  __name: "UniqueId",
  setup(e) {
    const n = Je();
    return (r, t) => p(r.$slots, "default", { id: l(n) });
  }
}, qn = {
  __name: "WhenMounted",
  setup(e) {
    const n = Pe();
    return (r, t) => l(n) ? p(r.$slots, "default", {}, void 0, void 0, 0) : H("", !0);
  }
}, se = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
}, Mn = (e) => {
  const n = se[e] || 0;
  return ge(`(min-width: ${n}px)`);
}, An = (e) => {
  const n = se[e] || se.sm;
  return ge(`(max-width: ${n - 1}px)`);
}, Yt = () => {
  const e = pe({});
  for (const n in se) {
    const r = se[n];
    e[n] = ge(`(min-width: ${r}px)`);
  }
  return I(() => {
    const n = Object.entries(e).filter(([r, t]) => t);
    return Object.keys(Object.fromEntries(n))[n.length - 1];
  });
}, en = {
  key: 0,
  class: "absolute inset-0 h-screen w-screen bg-white bg-opacity-75 text-black z-500 flex items-center overflow-hidden"
}, tn = { class: "mx-auto text-5xl uppercase" }, Vn = {
  __name: "DebugBreakpoint",
  setup(e) {
    const n = Ze(!1, 200), r = Yt();
    return M(r, () => x(n, !0)), (t, f) => l(n) ? (o(), m("div", en, [
      s("div", tn, z(l(r)), 1)
    ])) : H("", !0);
  }
}, nn = {
  key: 0,
  class: "inline-grid grid-cols-2 gap-x-4 gap-y-2 w-full"
}, ln = { class: "text-right" }, an = { class: "text-right" }, sn = { class: "text-right" }, on = {
  key: 1,
  class: "text-xs italic text-gray-600"
}, In = {
  __name: "DebugMemory",
  setup(e) {
    const n = (f) => `${(f / 1024 / 1024).toFixed(2)} MB`, { isSupported: r, memory: t } = Ee();
    return (f, u) => l(r) && l(t) ? (o(), m("div", nn, [
      l(t) ? (o(), m(Y, { key: 0 }, [
        u[0] || (u[0] = s("div", null, "Used", -1)),
        s("div", ln, z(n(l(t).usedJSHeapSize)), 1),
        u[1] || (u[1] = s("div", null, "Allocated", -1)),
        s("div", an, z(n(l(t).totalJSHeapSize)), 1),
        u[2] || (u[2] = s("div", null, "Limit", -1)),
        s("div", sn, z(n(l(t).jsHeapSizeLimit)), 1)
      ], 64)) : H("", !0)
    ])) : (o(), m("div", on, "Performance memory API not supported"));
  }
};
export {
  mn as Alert,
  Cn as Blink,
  yn as Button,
  gn as ComboBox,
  $n as CommandPalette,
  kn as ContextualMenu,
  Vn as DebugBreakpoint,
  In as DebugMemory,
  Bn as GeneratedAvatar,
  vn as HoverableElement,
  Tt as Modal,
  hn as Prompt,
  xn as PromptIcon,
  wn as PromptTitle,
  _n as Scrollable,
  pt as SpinnerIcon,
  Sn as TeleportIf,
  bn as Toggle,
  Ln as UniqueId,
  qn as WhenMounted,
  An as isMaxBreakpoint,
  Mn as isMinBreakpoint,
  Wt as stringToColor,
  Yt as useCurrentBreakpoint
};
