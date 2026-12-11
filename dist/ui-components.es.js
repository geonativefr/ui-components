import { openBlock as s, createElementBlock as m, createElementVNode as a, normalizeClass as _, createBlock as S, unref as l, renderSlot as p, createVNode as k, createCommentVNode as j, ref as H, computed as T, resolveDynamicComponent as pe, withCtx as y, toDisplayString as P, useSlots as Be, toRefs as X, reactive as me, watch as I, onMounted as ce, nextTick as ne, withKeys as _e, createTextVNode as ye, Fragment as ee, renderList as le, mergeProps as U, withDirectives as ge, vShow as Se, createSlots as $e, normalizeProps as G, guardReactiveProps as Q, useAttrs as Fe, withModifiers as fe, Transition as je, normalizeStyle as He, Teleport as Re } from "vue";
import { get as i, templateRef as ae, onClickOutside as Le, set as v, syncRef as te, refThrottled as ze, asyncComputed as Pe, whenever as ke, useMounted as Ze, useMediaQuery as be, refAutoReset as Ke, useMemory as Ee } from "@vueuse/core";
import { Combobox as ve, ComboboxLabel as qe, ComboboxInput as he, ComboboxOptions as xe, ComboboxOption as we, Switch as De, TransitionRoot as Me, Dialog as Ae, TransitionChild as de, DialogPanel as Ve, DialogTitle as Ue, Menu as Ne, MenuButton as Ge, MenuItems as Qe } from "@headlessui/vue";
import { vElementHover as We } from "@vueuse/components";
import Je from "md5";
import { v4 as Xe } from "uuid";
function Ye(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Ie(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Oe(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M11.47 4.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1-1.06 1.06L12 6.31 8.78 9.53a.75.75 0 0 1-1.06-1.06l3.75-3.75Zm-3.75 9.75a.75.75 0 0 1 1.06 0L12 17.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 0 1 0-1.06Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function et(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function tt(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function nt(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function lt(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function at(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function se(e, n) {
  return s(), m("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true",
    "data-slot": "icon"
  }, [
    a("path", {
      "fill-rule": "evenodd",
      d: "M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z",
      "clip-rule": "evenodd"
    })
  ]);
}
const st = { class: "flex" }, ot = {
  class: /* @__PURE__ */ _(["flex-shrink-0"])
}, rt = { class: "ml-3" }, it = ["innerHTML"], ut = {
  key: 0,
  class: "ml-auto pl-3"
}, dt = { class: "-mx-1.5 -my-1.5" }, yn = {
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
    const r = e, t = (c) => c === r.type;
    return (c, u) => (s(), m("div", {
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
      a("div", st, [
        a("div", ot, [
          t("success") ? (s(), S(l(Ye), {
            key: 0,
            class: _(["h-5 w-5 text-green-400"]),
            "aria-hidden": "true"
          })) : t("warning") ? (s(), S(l(tt), {
            key: 1,
            class: _(["h-5 w-5 text-yellow-400"]),
            "aria-hidden": "true"
          })) : t("danger") ? (s(), S(l(at), {
            key: 2,
            class: _(["h-5 w-5 text-red-400"]),
            "aria-hidden": "true"
          })) : (s(), S(l(nt), {
            key: 3,
            class: _(["h-5 w-5", { "text-gray-400": t("default"), "text-primary-400": t("info") }]),
            "aria-hidden": "true"
          }, null, 8, ["class"]))
        ]),
        a("div", rt, [
          p(c.$slots, "default", {}, () => [
            a("p", {
              class: "font-medium text-gray-800",
              innerHTML: e.message
            }, null, 8, it)
          ])
        ]),
        e.dismissable ? (s(), m("div", ut, [
          a("div", dt, [
            a("button", {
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
              onClick: u[0] || (u[0] = (d) => c.$emit("close"))
            }, [
              u[1] || (u[1] = a("span", { class: "sr-only" }, "Dismiss", -1)),
              k(l(se), {
                class: "h-5 w-5",
                "aria-hidden": "true"
              })
            ], 2)
          ])
        ])) : j("", !0)
      ])
    ], 2));
  }
}, Te = (e, n) => {
  const r = e.__vccOpts || e;
  for (const [t, c] of n)
    r[t] = c;
  return r;
}, ct = {}, ft = {
  class: "animate-spin",
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24"
};
function pt(e, n) {
  return s(), m("svg", ft, [...n[0] || (n[0] = [
    a("circle", {
      class: "opacity-25",
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      "stroke-width": "4"
    }, null, -1),
    a("path", {
      class: "opacity-75",
      fill: "currentColor",
      d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    }, null, -1)
  ])]);
}
const mt = /* @__PURE__ */ Te(ct, [["render", pt]]), yt = { key: 2 }, gn = {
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
    const n = e, r = H(["group", "disabled:opacity-80", "disabled:cursor-default"]), t = T(() => n.noFlex ? [] : ["inline-flex", "items-center", "justify-center", "gap-2"]), c = T(() => n.noPadding ? [] : ["py-2", "px-4"]), u = T(() => n.noBorder ? [] : ["border"]), d = T(() => n.noShadow ? [] : ["shadow-sm"]), F = T(() => n.noRound ? [] : ["rounded-md"]), b = T(() => n.noRing ? [] : ["focus:outline-none", "focus:ring-2", "focus:ring-offset-2"]), $ = T(() => [n.iconRight ? "-mr-1 order-last" : "-ml-1", "h-4 w-4 empty:hidden"]), L = T(() => {
      const x = {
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
        for (const O of Object.keys(x)) {
          const M = x[O];
          for (const R in M)
            M[R] = M[R].replaceAll("enabled:", "");
        }
      return x[n.theme] ?? x.default;
    }), D = T(() => [
      ...i(r),
      ...i(t),
      ...i(c),
      ...i(u),
      ...i(d),
      ...i(F),
      ...i(b),
      ...i(L)
    ]), E = T(() => n.loadingText ?? "Please wait..."), B = T(() => n.as === "button" ? n.type ?? "button" : void 0);
    return (x, O) => (s(), S(pe(e.as), {
      disabled: e.disabled || e.loading,
      type: B.value,
      class: _(D.value)
    }, {
      default: y(() => [
        e.loading ? (s(), S(mt, {
          key: 0,
          class: _($.value)
        }, null, 8, ["class"])) : (s(), m("span", {
          key: 1,
          class: _($.value)
        }, [
          p(x.$slots, "icon")
        ], 2)),
        e.loading ? (s(), m("span", yt, P(E.value), 1)) : p(x.$slots, "default", {}, void 0, void 0, 3)
      ]),
      _: 3
    }, 8, ["disabled", "type", "class"]));
  }
}, Ce = {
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
  return (typeof document < "u" && document.documentElement.lang || typeof navigator < "u" && navigator.language || "en").toLowerCase().startsWith("fr") ? Ce.fr : Ce.en;
}
const gt = { class: "relative" }, bt = { class: "inline-block w-full rounded-md shadow-sm" }, vt = { class: "relative w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-2 pr-10 text-left transition duration-150 ease-in-out focus-within:border-primary-500 focus-within:outline-none focus-within:ring-1 focus-within:ring-primary-500 sm:text-sm sm:leading-5" }, ht = { class: "block flex flex-wrap gap-2" }, xt = { class: "flex items-center gap-1 rounded bg-primary-600 text-white px-2 py-0.5" }, wt = ["aria-label", "onClick"], $t = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, kt = ["aria-label"], Ct = ["aria-label"], Bt = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, _t = {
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
    const r = n, t = e, c = Be(), u = () => c.label || !t.label ? t.label || t.inputLabel : void 0, d = H(!1), F = () => v(d, !i(d)), { items: b, excludeSelected: $, modelValue: L, query: D } = X(t), E = t.stringify ?? ((f) => (f == null ? void 0 : f.name) ?? f ?? ""), B = t.uniqueKey ?? ((f) => (f == null ? void 0 : f.id) ?? f), x = me([]), O = H(i(D)), M = H([]), R = T(
      () => x.filter((f) => i(M).map(B).includes(B(f)))
    ), z = t.filter ?? (async (f, q) => i(q).filter((C) => E(C).toLowerCase().includes(f.toLowerCase()))), Y = T(
      () => i(b).filter((f) => !i(M).map(B).includes(B(f)))
    ), g = H(i(b)), h = ae("input"), A = () => v(d, !0), K = () => v(d, !1), Z = () => i(h).$el.focus();
    function N(f) {
      f.value === "" && i(O) !== "" && (f.value = i(O));
    }
    async function W() {
      v(M, []), v(O, ""), await ne(), Z(), r("clear");
    }
    async function re(f) {
      v(
        M,
        i(M).filter((q) => B(q) !== B(f))
      ), await ne(), Z();
    }
    const ie = ae("container");
    return Le(ie, () => K()), I(
      b,
      (f) => {
        f.forEach((q) => {
          x.findIndex((C) => B(C) === B(q)) === -1 && x.push(q);
        });
      },
      { immediate: !0 }
    ), I(L, (f) => v(M, f), { immediate: !0 }), I(M, (f) => r("update:modelValue", f)), I(M, () => v(O, "")), I(O, (f) => r("update:query", f)), I(O, async (f) => {
      const q = await z(i(f), i($) ? i(Y) : i(b));
      v(g, i(q) ?? []);
    }), I(D, (f) => v(O, f != null ? `${f}` : "")), te(b, g, { direction: "ltr" }), I(O, (f) => i(h).$el.value = f), I(M, () => t.autoHide && K()), I(O, () => A()), ce(() => ne().then(() => i(h).$el.value = i(O))), ce(() => t.autofocus && Z()), (f, q) => (s(), m("div", {
      ref_key: "container",
      ref: ie,
      onKeydown: _e(K, ["esc"]),
      onKeyup: q[4] || (q[4] = ({ code: C }) => ["ArrowUp", "ArrowDown"].includes(C) && A())
    }, [
      k(l(ve), {
        as: "div",
        modelValue: M.value,
        "onUpdate:modelValue": q[3] || (q[3] = (C) => M.value = C),
        multiple: ""
      }, {
        default: y(() => [
          p(f.$slots, "label", {}, () => [
            e.label ? (s(), S(l(qe), {
              key: 0,
              class: "block text-sm font-medium leading-5 text-gray-700 empty:hidden"
            }, {
              default: y(() => [
                ye(P(e.label), 1)
              ]),
              _: 1
            })) : j("", !0)
          ]),
          a("div", gt, [
            a("span", bt, [
              a("div", vt, [
                a("span", ht, [
                  M.value.length === 0 ? (s(), m("span", {
                    key: 0,
                    class: "p-0.5 cursor-pointer empty:hidden",
                    onClick: Z
                  }, [
                    p(f.$slots, "empty-state")
                  ])) : j("", !0),
                  e.hideTags ? j("", !0) : (s(!0), m(ee, { key: 1 }, le(R.value, (C) => (s(), m("span", {
                    key: l(B)(C)
                  }, [
                    p(f.$slots, "selected-items", U({ ref_for: !0 }, { item: C, stringify: l(E), remove: re }), () => [
                      a("span", xt, [
                        a("span", null, P(l(E)(C)), 1),
                        a("button", {
                          type: "button",
                          "aria-label": `${e.removeLabel} ${l(E)(C)}`,
                          onClick: (o) => re(C)
                        }, [
                          k(l(se), {
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          })
                        ], 8, wt)
                      ])
                    ])
                  ]))), 128)),
                  k(l(he), U({
                    ref_key: "input",
                    ref: h,
                    autocomplete: "off",
                    "aria-label": u()
                  }, e.inputAttrs, {
                    class: "reset border-none p-0 focus:ring-0 grow",
                    onFocus: A,
                    onBlur: q[0] || (q[0] = (C) => N(C.target)),
                    onChange: q[1] || (q[1] = (C) => O.value = C.target.value)
                  }), null, 16, ["aria-label"])
                ]),
                a("div", $t, [
                  e.clearable && M.value.length !== 0 ? (s(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": e.clearLabel,
                    onClick: W
                  }, [
                    k(l(se), {
                      class: "h-5 w-5 text-gray-300",
                      "aria-hidden": "true"
                    })
                  ], 8, kt)) : j("", !0),
                  a("button", {
                    type: "button",
                    "aria-label": e.openLabel,
                    onClick: F
                  }, [
                    k(l(Oe), {
                      class: "h-5 w-5 text-gray-400",
                      "aria-hidden": "true"
                    })
                  ], 8, Ct)
                ])
              ])
            ]),
            ge(a("div", Bt, [
              g.value.length > 0 ? (s(), S(l(xe), {
                key: 0,
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (s(!0), m(ee, null, le(g.value, (C) => (s(), S(l(we), {
                    key: l(B)(C),
                    value: l(B)(C),
                    disabled: e.disabled.includes(l(B)(C)),
                    onClick: q[2] || (q[2] = () => e.autoHide && K())
                  }, {
                    default: y(({ active: o, selected: w }) => [
                      p(f.$slots, "default", U({ ref_for: !0 }, { item: C, active: o, selected: w, stringify: l(E) }), () => [
                        a("li", {
                          class: _(["relative cursor-default select-none py-2 pl-3 pr-9 focus:outline-none", o ? "bg-primary-600 text-white" : "text-gray-900"])
                        }, [
                          a("span", {
                            class: _(["block", { truncate: !o, "font-semibold": w, "font-normal": !w }])
                          }, P(l(E)(C)), 3),
                          w ? (s(), m("span", {
                            key: 0,
                            class: _(["absolute inset-y-0 right-0 flex items-center pr-4", { "text-white": o, "text-primary-600": !o }])
                          }, [
                            k(l(Ie), { class: "h-5 w-5" })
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
              [Se, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, St = { class: "relative" }, Lt = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, qt = ["aria-label"], Mt = ["aria-label"], At = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, Vt = {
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
    const r = n, t = e, c = Be(), u = () => c.label || !t.label ? t.label || t.inputLabel : void 0, d = H(!1), F = () => v(d, !i(d)), { items: b, excludeSelected: $, modelValue: L, query: D } = X(t), E = t.stringify ?? ((o) => (o == null ? void 0 : o.name) ?? o ?? void 0), B = (o) => {
      try {
        const w = E(o);
        if (w == null)
          throw Error("Cannot stringify nullish value");
        return `${w}`;
      } catch (w) {
        return console.debug("Unable to stringify item", o, w), "";
      }
    }, x = t.uniqueKey ?? ((o) => (o == null ? void 0 : o.id) ?? o), O = me([]);
    function M(o) {
      return O.find((w) => x(w) === o) || null;
    }
    const R = H(i(D)), z = H(), Y = t.filter ?? (async (o, w) => i(w).filter((V) => B(V).toLowerCase().includes(o.toLowerCase()))), g = T(() => i(b).filter((o) => x(o) !== x(i(L)))), h = H(i(b)), A = (o) => o != null ? B(o) : i(R), K = ae("input"), Z = () => v(d, !0), N = () => v(d, !1), W = () => i(K).$el.focus();
    function re(o) {
      o.value === "" && i(R) !== "" && (o.value = i(R));
    }
    function ie(o) {
      v(R, o), Z();
    }
    async function f() {
      v(z, null), v(R, ""), await ne(), W(), Z(), r("clear");
    }
    const q = (o) => i(z) != null && x(o) === x(i(z)), C = ae("container");
    return Le(C, () => N()), I(
      b,
      (o) => {
        o.forEach((w) => {
          O.findIndex((V) => x(V) === x(w)) === -1 && O.push(w);
        });
      },
      { immediate: !0 }
    ), I(
      O,
      async () => {
        i(z) == null && t.modelValue != null && (v(z, M(x(t.modelValue))), await ne(), N());
      },
      { immediate: !0 }
    ), I(L, (o) => v(z, M(o)), { immediate: !0 }), I(z, (o) => {
      x(o) !== x(t.modelValue) && r("update:modelValue", x(o));
    }), I(z, (o) => {
      o == null ? v(R, "") : v(R, B(o));
    }), I(R, (o) => r("update:query", o)), I(R, async (o) => {
      const w = i(z) != null && o === B(i(z)) ? "" : o, V = await Y(w, i($) ? i(g) : i(b));
      v(h, i(V) ?? []);
    }), I(D, (o) => v(R, o != null ? `${o}` : "")), I(z, (o) => (t.autoHide || o != null) && N()), te(b, h, { direction: "ltr" }), ce(() => t.autofocus && W()), (o, w) => (s(), m("div", {
      ref_key: "container",
      ref: C,
      onKeydown: _e(N, ["esc"]),
      onKeyup: w[4] || (w[4] = ({ code: V }) => ["ArrowUp", "ArrowDown"].includes(V) && Z())
    }, [
      k(l(ve), {
        as: "div",
        modelValue: z.value,
        "onUpdate:modelValue": w[3] || (w[3] = (V) => z.value = V)
      }, {
        default: y(() => [
          p(o.$slots, "label", {}, () => [
            e.label ? (s(), S(l(qe), {
              key: 0,
              class: "block text-sm font-medium text-gray-700 mb-1 empty:hidden"
            }, {
              default: y(() => [
                ye(P(e.label), 1)
              ]),
              _: 1
            })) : j("", !0)
          ]),
          a("div", St, [
            k(l(he), U({
              ref_key: "input",
              ref: K,
              "display-value": A,
              autocomplete: "off",
              "aria-label": u()
            }, e.inputAttrs, {
              class: "w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:outline-none focus:ring-1 sm:text-sm",
              onFocus: Z,
              onClick: Z,
              onBlur: w[0] || (w[0] = (V) => re(V.target)),
              onChange: w[1] || (w[1] = (V) => ie(V.target.value))
            }), null, 16, ["aria-label"]),
            a("div", Lt, [
              e.clearable && l(L) != null ? (s(), m("button", {
                key: 0,
                type: "button",
                "aria-label": e.clearLabel,
                onClick: f
              }, [
                k(l(se), {
                  name: "x",
                  class: "h-5 w-5 text-gray-300",
                  "aria-hidden": "true"
                })
              ], 8, qt)) : j("", !0),
              a("button", {
                type: "button",
                "aria-label": e.openLabel,
                onClick: F
              }, [
                k(l(Oe), {
                  class: "h-5 w-5 text-gray-400",
                  "aria-hidden": "true"
                })
              ], 8, Mt)
            ]),
            ge(a("div", At, [
              k(l(xe), {
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (s(!0), m(ee, null, le(h.value, (V) => (s(), S(l(we), {
                    key: l(x)(V),
                    value: V,
                    disabled: e.disabled.includes(l(x)(V)),
                    onClick: w[2] || (w[2] = () => e.autoHide && N())
                  }, {
                    default: y(({ active: ue }) => [
                      p(o.$slots, "default", U({ ref_for: !0 }, { item: V, active: ue, selected: q(V), stringify: B }), () => [
                        a("li", {
                          class: _([
                            "relative cursor-pointer select-none py-2 pl-3 pr-9",
                            ue ? "bg-indigo-600 text-white" : "text-gray-900"
                          ])
                        }, [
                          a("span", {
                            class: _(["block", !ue && "truncate", q(V) && "font-semibold"])
                          }, P(B(V)), 3),
                          q(V) ? (s(), m("span", {
                            key: 0,
                            class: _([
                              "absolute inset-y-0 right-0 flex items-center pr-4",
                              ue ? "text-white" : "text-indigo-600"
                            ])
                          }, [
                            k(l(Ie), {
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
              [Se, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, bn = {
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
    return (n, r) => Array.isArray(e.modelValue) ? (s(), S(_t, U({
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
    }, n.$attrs), $e({
      "selected-items": y(({ item: t, stringify: c, remove: u }) => [
        p(n.$slots, "selected-items", G(Q({ item: t, stringify: c, remove: u })))
      ]),
      default: y(({ item: t, active: c, selected: u, stringify: d }) => [
        p(n.$slots, "default", G(Q({ item: t, active: c, selected: u, stringify: d })))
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
    ]), 1040, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"])) : (s(), S(Vt, U({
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
    }, n.$attrs), $e({
      default: y(({ item: t, active: c, selected: u, stringify: d }) => [
        p(n.$slots, "default", G(Q({ item: t, active: c, selected: u, stringify: d })))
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
}, It = {
  key: 0,
  class: "h-3 w-3 text-gray-400",
  fill: "none",
  viewBox: "0 0 12 12"
}, Ot = {
  key: 0,
  class: "h-3 w-3 text-green-600",
  fill: "currentColor",
  viewBox: "0 0 12 12"
}, vn = {
  __name: "Toggle",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: n }) {
    const r = e, t = n, { modelValue: c } = X(r), u = H(l(c));
    function d($) {
      u.value = $, t("update:modelValue", $), t("change", $);
    }
    I(c, () => u.value = c.value);
    const F = Fe(), b = T(() => Object.keys(l(F)).includes("disabled") && l(F).disabled !== !1);
    return ($, L) => (s(), S(l(De), {
      modelValue: u.value,
      "onUpdate:modelValue": [
        L[0] || (L[0] = (D) => u.value = D),
        d
      ],
      class: _([
        u.value && !b.value ? "bg-green-600" : "bg-gray-200",
        b.value ? "cursor-not-allowed" : "",
        "relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      ])
    }, {
      default: y(() => [
        L[3] || (L[3] = a("span", { class: "sr-only" }, "Use setting", -1)),
        a("span", {
          class: _([
            u.value ? "translate-x-5" : "translate-x-0",
            "pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"
          ])
        }, [
          a("span", {
            class: _([
              u.value ? "opacity-0 ease-out duration-100" : "opacity-100 ease-in duration-200",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            b.value ? j("", !0) : (s(), m("svg", It, [...L[1] || (L[1] = [
              a("path", {
                d: "M4 8l2-2m0 0l2-2M6 6L4 4m2 2l2 2",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, null, -1)
            ])]))
          ], 2),
          a("span", {
            class: _([
              u.value ? "opacity-100 ease-in duration-200" : "opacity-0 ease-out duration-100",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            b.value ? j("", !0) : (s(), m("svg", Ot, [...L[2] || (L[2] = [
              a("path", { d: "M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" }, null, -1)
            ])]))
          ], 2)
        ], 2)
      ]),
      _: 1
    }, 8, ["modelValue", "class"]));
  }
}, hn = {
  __name: "HoverableElement",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    const n = H(!1);
    function r(t) {
      n.value = t;
    }
    return (t, c) => ge((s(), S(pe(e.as), null, {
      default: y(() => [
        p(t.$slots, "default", { isHovered: n.value })
      ]),
      _: 3
    })), [
      [l(We), r]
    ]);
  }
}, Tt = { class: "flex items-center justify-center min-h-full p-4 text-center sm:p-0" }, Ft = {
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
    const r = n, t = e, { open: c } = X(t), u = H(t.open);
    function d() {
      r("close");
    }
    return te(c, u, { direction: "ltr" }), (F, b) => (s(), S(l(Me), {
      as: "template",
      show: u.value
    }, {
      default: y(() => [
        k(l(Ae), {
          as: "div",
          class: "relative z-10",
          onClose: d
        }, {
          default: y(() => [
            k(l(de), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...b[1] || (b[1] = [
                a("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            a("div", {
              class: "fixed z-10 inset-0 overflow-y-auto",
              onSubmit: b[0] || (b[0] = fe((...$) => F.submit && F.submit(...$), ["prevent"]))
            }, [
              a("div", Tt, [
                k(l(de), {
                  as: "template",
                  enter: "ease-out duration-300",
                  "enter-from": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                  "enter-to": "opacity-100 translate-y-0 sm:scale-100",
                  leave: "ease-in duration-200",
                  "leave-from": "opacity-100 translate-y-0 sm:scale-100",
                  "leave-to": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                }, {
                  default: y(() => [
                    k(l(Ve), {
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
                        e.hideCloseIcon ? j("", !0) : (s(), m("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-0 right-0 p-3 focus:outline-none",
                          onClick: d
                        }, [
                          k(l(se), { class: "h-5 w-5 text-gray-800 hover:text-black" })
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
}, jt = { class: "mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:grid-flow-row-dense empty:hidden" }, Ht = {
  type: "submit",
  class: "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
}, Rt = {
  type: "reset",
  class: "w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
}, xn = {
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
    const r = n, t = e, { open: c } = X(t), u = H(t.open), d = ae("FormHTMLElement");
    async function F() {
      await (t.onSubmit ?? ((L) => r("submit", { form: i(L), visible: u })))({ form: i(d), visible: u }), t.hideOnSubmit && v(u, !1);
    }
    async function b() {
      await (t.onReset ?? ((L) => r("reset", { form: i(L), visible: u })))({ form: i(d), visible: u }), t.hideOnReset && v(u, !1);
    }
    return te(c, u, { direction: "ltr" }), ($, L) => (s(), S(Ft, { open: u.value }, {
      default: y(() => [
        a("form", {
          ref_key: "FormHTMLElement",
          ref: d,
          onSubmit: fe(F, ["prevent"]),
          onReset: fe(b, ["prevent"])
        }, [
          a("div", null, [
            p($.$slots, "default", { form: l(d) })
          ]),
          p($.$slots, "footer", {}, () => [
            a("footer", jt, [
              p($.$slots, "buttons", {}, () => [
                a("button", Ht, P(e.submitButtonText), 1),
                a("button", Rt, P(e.resetButtonText), 1)
              ])
            ])
          ])
        ], 544)
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, zt = {}, Pt = {
  class: "mx-auto flex items-center justify-center h-12 w-12 mb-3 sm:mb-5",
  "aria-hidden": "true"
};
function Zt(e, n) {
  return s(), m("div", Pt, [
    p(e.$slots, "default")
  ]);
}
const wn = /* @__PURE__ */ Te(zt, [["render", Zt]]), $n = {
  __name: "PromptTitle",
  props: {
    tag: {
      type: String,
      default: "h3"
    }
  },
  setup(e) {
    return (n, r) => (s(), S(l(Ue), {
      as: e.tag,
      class: "mb-2 text-center text-lg leading-6 font-medium text-gray-900"
    }, {
      default: y(() => [
        p(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["as"]));
  }
}, Kt = { class: "fixed inset-0 z-10 overflow-y-auto p-12 sm:p-6 md:p-20" }, Et = { class: "relative" }, Dt = { class: "border-t border-gray-100 py-4 px-6 text-center text-sm italic text-gray-500 sm:px-14" }, Ut = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, Nt = {
  key: 0,
  class: "bg-gray-100 py-2.5 px-4 text-xs font-semibold text-gray-900"
}, Gt = { class: "mt-2 text-sm text-gray-800" }, Qt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, kn = {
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
    const r = n, t = e, { open: c, query: u } = X(t), d = H(i(u)), F = ze(d, t.delayBetweenRequests), b = H(!0), $ = H(!1);
    te(c, b, { direction: "ltr" }), te(u, d, { direction: "ltr" });
    const L = async (g, h, A) => g === "" && t.prompt ? [] : h.filter((K) => A(K).toLowerCase().includes(g.toLowerCase())), D = t.filter ?? L, E = async function(g, h, A) {
      v($, !0);
      try {
        return await D(g, h, A);
      } finally {
        v($, !1);
      }
    }, B = Pe(() => E(i(F), t.items, x), t.items), x = t.stringify ?? ((g) => g == null ? void 0 : g.name), O = t.groupGetter ?? (() => {
    }), M = T(
      () => B.value.reduce((g, h) => {
        let A = O(h);
        return { ...g, [A]: [...g[A] || [], h] };
      }, {})
    );
    function R(g) {
      v(d, g);
    }
    I(F, (g) => r("update:query", g));
    function z(g) {
      r("pick", g), Y();
    }
    function Y() {
      r("close"), r("update:open", !1), v(b, !1);
    }
    return (g, h) => (s(), S(l(Me), {
      show: b.value,
      as: "template",
      onAfterLeave: h[2] || (h[2] = (A) => d.value = ""),
      appear: ""
    }, {
      default: y(() => [
        k(l(Ae), {
          as: "div",
          class: "relative z-10",
          onClose: h[1] || (h[1] = (A) => Y())
        }, {
          default: y(() => [
            k(l(de), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...h[3] || (h[3] = [
                a("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            a("div", Kt, [
              k(l(de), {
                as: "template",
                enter: "ease-out duration-300",
                "enter-from": "opacity-0 scale-95",
                "enter-to": "opacity-100 scale-100",
                leave: "ease-in duration-200",
                "leave-from": "opacity-100 scale-100",
                "leave-to": "opacity-0 scale-95"
              }, {
                default: y(() => [
                  k(l(Ve), { class: "mx-auto max-w-xl transform overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all" }, {
                    default: y(() => [
                      k(l(ve), { "onUpdate:modelValue": z }, {
                        default: y(() => [
                          a("div", Et, [
                            p(g.$slots, "search-icon", {}, () => [
                              k(l(lt), { class: "pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" })
                            ]),
                            p(g.$slots, "input", G(Q({ query: d.value })), () => [
                              k(l(he), {
                                class: "h-12 w-full border-0 bg-transparent pl-11 pr-4 text-gray-800 placeholder-gray-400 focus:ring-0 sm:text-sm",
                                style: { "box-shadow": "none" },
                                placeholder: e.placeholder,
                                onChange: h[0] || (h[0] = (A) => R(A.target.value))
                              }, null, 8, ["placeholder"])
                            ])
                          ]),
                          e.enableLoader && $.value ? p(g.$slots, "loader", G(Q({ query: d.value, isLoading: $.value })), () => [
                            a("div", Dt, [
                              p(g.$slots, "loader-inner", {}, () => [
                                h[4] || (h[4] = ye("Loading, please wait...", -1))
                              ])
                            ])
                          ], void 0, 0) : e.prompt && d.value === "" ? p(g.$slots, "prompt", G(Q({ query: d.value, isLoading: $.value })), () => [
                            a("div", Ut, [
                              p(g.$slots, "prompt-inner")
                            ])
                          ], void 0, 1) : !e.prompt || l(B).length > 0 ? (s(), S(l(xe), {
                            key: 2,
                            static: "",
                            class: "max-h-80 scroll-pt-11 scroll-pb-2 space-y-2 overflow-y-auto pb-2 empty:hidden"
                          }, {
                            default: y(() => [
                              (s(!0), m(ee, null, le(Object.entries(M.value), ([A, K]) => (s(), m("li", { key: A }, [
                                p(g.$slots, "group", U({ ref_for: !0 }, { group: A, items: K, query: d.value }), () => [
                                  A !== "undefined" ? (s(), m("h2", Nt, P(A), 1)) : j("", !0)
                                ]),
                                a("ul", Gt, [
                                  (s(!0), m(ee, null, le(K, (Z, N) => (s(), S(l(we), {
                                    key: Z.id,
                                    value: Z,
                                    as: "template"
                                  }, {
                                    default: y(({ active: W }) => [
                                      p(g.$slots, "default", U({ ref_for: !0 }, { group: A, item: Z, items: K, index: N, active: W, stringify: l(x), query: d.value }), () => [
                                        a("li", {
                                          class: _(["cursor-pointer select-none px-4 py-2", W && "bg-indigo-600 text-white"])
                                        }, P(l(x)(Z)), 3)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["value"]))), 128))
                                ])
                              ]))), 128))
                            ]),
                            _: 3
                          })) : d.value !== "" && l(B).length === 0 ? p(g.$slots, "empty-state", G(Q({ query: d.value, isLoading: $.value })), () => [
                            a("div", Qt, [
                              p(g.$slots, "empty-state-inner", {}, () => [
                                h[5] || (h[5] = a("p", { class: "mt-4 font-semibold text-gray-900" }, "No results found", -1)),
                                h[6] || (h[6] = a("p", { class: "mt-2 text-gray-500" }, "We couldn’t find anything with that term. Please try again.", -1))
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
}, Wt = { class: "sr-only" }, Cn = {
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
    const n = e, r = T(() => {
      const t = ["size-7"];
      return n.disabled && t.push("opacity-60", "cursor-not-allowed"), n.iconClasses ?? t;
    });
    return (t, c) => (s(), S(l(Ne), {
      as: "div",
      class: "relative flex justify-end items-center"
    }, {
      default: y(() => [
        k(l(Ge), {
          disabled: e.disabled,
          class: "w-8 h-8 inline-flex items-center justify-center text-gray-400 rounded-full hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        }, {
          default: y(() => [
            a("span", Wt, P(e.srOnly), 1),
            p(t.$slots, "icon", G(Q({ iconClasses: r.value })), () => [
              k(l(et), {
                class: _(r.value)
              }, null, 8, ["class"])
            ])
          ]),
          _: 3
        }, 8, ["disabled"]),
        k(je, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: y(() => [
            e.disabled ? j("", !0) : (s(), S(l(Qe), {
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
}, Bn = {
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
    const n = e, r = T(() => n.condition === !0), t = T(() => n.condition === !1), c = H(!1), u = () => c.value = !c.value, d = H(), F = () => {
      clearInterval(i(d)), i(r) && v(d, setInterval(u, n.interval));
    }, b = () => {
      clearInterval(i(d)), v(c, !1);
    };
    return ke(r, F, { immediate: !0 }), ke(t, b, { immediate: !0 }), ($, L) => (s(), m("span", {
      class: _([c.value ? "invisible" : "visible"])
    }, [
      p($.$slots, "default")
    ], 2));
  }
}, Jt = (e) => {
  let n = 0;
  for (let t = 0; t < e.length; t++)
    n = e.charCodeAt(t) + ((n << 5) - n);
  let r = "#";
  for (let t = 0; t < 3; t++) {
    let c = n >> t * 8 & 255;
    r += ("00" + c.toString(16)).substr(-2);
  }
  return r;
}, Xt = { class: "text-xs font-medium leading-none text-white" }, _n = {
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
    const n = e, { id: r } = X(n), t = T(() => Jt(Je(r.value.toLowerCase())));
    return (c, u) => (s(), m("span", {
      class: "inline-flex items-center justify-center rounded-full p-4",
      style: He({ backgroundColor: t.value })
    }, [
      a("span", Xt, P(e.text), 1)
    ], 4));
  }
}, Yt = { class: "absolute inset-0 overflow-auto" }, Sn = {
  __name: "Scrollable",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    return (n, r) => (s(), S(pe(e.as), { class: "relative" }, {
      default: y(() => [
        a("div", Yt, [
          p(n.$slots, "default")
        ])
      ]),
      _: 3
    }));
  }
}, Ln = {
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
    return (n, r) => e.condition ? (s(), S(Re, U({
      key: 0,
      to: e.to
    }, n.$attrs), [
      p(n.$slots, "default")
    ], 16, ["to"])) : p(n.$slots, "default", {}, void 0, void 0, 1);
  }
}, qn = {
  __name: "UniqueId",
  setup(e) {
    const n = Xe();
    return (r, t) => p(r.$slots, "default", { id: l(n) });
  }
}, Mn = {
  __name: "WhenMounted",
  setup(e) {
    const n = Ze();
    return (r, t) => l(n) ? p(r.$slots, "default", {}, void 0, void 0, 0) : j("", !0);
  }
}, oe = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
}, An = (e) => {
  const n = oe[e] || 0;
  return be(`(min-width: ${n}px)`);
}, Vn = (e) => {
  const n = oe[e] || oe.sm;
  return be(`(max-width: ${n - 1}px)`);
}, en = () => {
  const e = me({});
  for (const n in oe) {
    const r = oe[n];
    e[n] = be(`(min-width: ${r}px)`);
  }
  return T(() => {
    const n = Object.entries(e).filter(([r, t]) => t);
    return Object.keys(Object.fromEntries(n))[n.length - 1];
  });
}, tn = {
  key: 0,
  class: "absolute inset-0 h-screen w-screen bg-white bg-opacity-75 text-black z-500 flex items-center overflow-hidden"
}, nn = { class: "mx-auto text-5xl uppercase" }, In = {
  __name: "DebugBreakpoint",
  setup(e) {
    const n = Ke(!1, 200), r = en();
    return I(r, () => v(n, !0)), (t, c) => l(n) ? (s(), m("div", tn, [
      a("div", nn, P(l(r)), 1)
    ])) : j("", !0);
  }
}, ln = {
  key: 0,
  class: "inline-grid grid-cols-2 gap-x-4 gap-y-2 w-full"
}, an = { class: "text-right" }, sn = { class: "text-right" }, on = { class: "text-right" }, rn = {
  key: 1,
  class: "text-xs italic text-gray-600"
}, On = {
  __name: "DebugMemory",
  setup(e) {
    const n = (c) => `${(c / 1024 / 1024).toFixed(2)} MB`, { isSupported: r, memory: t } = Ee();
    return (c, u) => l(r) && l(t) ? (s(), m("div", ln, [
      l(t) ? (s(), m(ee, { key: 0 }, [
        u[0] || (u[0] = a("div", null, "Used", -1)),
        a("div", an, P(n(l(t).usedJSHeapSize)), 1),
        u[1] || (u[1] = a("div", null, "Allocated", -1)),
        a("div", sn, P(n(l(t).totalJSHeapSize)), 1),
        u[2] || (u[2] = a("div", null, "Limit", -1)),
        a("div", on, P(n(l(t).jsHeapSizeLimit)), 1)
      ], 64)) : j("", !0)
    ])) : (s(), m("div", rn, "Performance memory API not supported"));
  }
};
export {
  yn as Alert,
  Bn as Blink,
  gn as Button,
  bn as ComboBox,
  kn as CommandPalette,
  Cn as ContextualMenu,
  In as DebugBreakpoint,
  On as DebugMemory,
  _n as GeneratedAvatar,
  hn as HoverableElement,
  Ft as Modal,
  xn as Prompt,
  wn as PromptIcon,
  $n as PromptTitle,
  Sn as Scrollable,
  mt as SpinnerIcon,
  Ln as TeleportIf,
  vn as Toggle,
  qn as UniqueId,
  Mn as WhenMounted,
  Vn as isMaxBreakpoint,
  An as isMinBreakpoint,
  Jt as stringToColor,
  en as useCurrentBreakpoint
};
