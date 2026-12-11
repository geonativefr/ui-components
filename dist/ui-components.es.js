import { openBlock as s, createElementBlock as m, createElementVNode as a, normalizeClass as C, createBlock as B, unref as l, renderSlot as p, createVNode as $, createCommentVNode as F, ref as j, computed as O, resolveDynamicComponent as ye, withCtx as y, toDisplayString as P, useSlots as Se, toRefs as te, reactive as ge, watch as A, onMounted as pe, nextTick as se, withKeys as Le, createTextVNode as be, Fragment as ne, renderList as oe, mergeProps as G, withDirectives as ve, vShow as qe, createSlots as Ce, normalizeProps as J, guardReactiveProps as X, useAttrs as He, withModifiers as me, Transition as Re, normalizeStyle as ze, Teleport as Pe } from "vue";
import { get as r, templateRef as re, onClickOutside as Me, set as b, syncRef as le, refThrottled as Ze, asyncComputed as Ke, whenever as Be, useMounted as Ee, useMediaQuery as he, refAutoReset as De, useMemory as Ue } from "@vueuse/core";
import { Combobox as xe, ComboboxLabel as Ae, ComboboxInput as we, ComboboxOptions as $e, ComboboxOption as ke, Switch as Ne, TransitionRoot as Ve, Dialog as Ie, TransitionChild as fe, DialogPanel as Oe, DialogTitle as Ge, Menu as Qe, MenuButton as We, MenuItems as Je } from "@headlessui/vue";
import { vElementHover as Xe } from "@vueuse/components";
import Ye from "md5";
import { v4 as et } from "uuid";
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
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function Te(e, n) {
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
function Fe(e, n) {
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
      d: "M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z",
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
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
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
      d: "M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z",
      "clip-rule": "evenodd"
    })
  ]);
}
function st(e, n) {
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
function ot(e, n) {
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
function ie(e, n) {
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
const rt = { class: "flex" }, it = {
  class: /* @__PURE__ */ C(["flex-shrink-0"])
}, ut = { class: "ml-3" }, dt = ["innerHTML"], ct = {
  key: 0,
  class: "ml-auto pl-3"
}, ft = { class: "-mx-1.5 -my-1.5" }, bn = {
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
    const o = e, t = (c) => c === o.type;
    return (c, i) => (s(), m("div", {
      class: C([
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
      a("div", rt, [
        a("div", it, [
          t("success") ? (s(), B(l(tt), {
            key: 0,
            class: C(["h-5 w-5 text-green-400"]),
            "aria-hidden": "true"
          })) : t("warning") ? (s(), B(l(lt), {
            key: 1,
            class: C(["h-5 w-5 text-yellow-400"]),
            "aria-hidden": "true"
          })) : t("danger") ? (s(), B(l(ot), {
            key: 2,
            class: C(["h-5 w-5 text-red-400"]),
            "aria-hidden": "true"
          })) : (s(), B(l(at), {
            key: 3,
            class: C(["h-5 w-5", { "text-gray-400": t("default"), "text-primary-400": t("info") }]),
            "aria-hidden": "true"
          }, null, 8, ["class"]))
        ]),
        a("div", ut, [
          p(c.$slots, "default", {}, () => [
            a("p", {
              class: "font-medium text-gray-800",
              innerHTML: e.message
            }, null, 8, dt)
          ])
        ]),
        e.dismissable ? (s(), m("div", ct, [
          a("div", ft, [
            a("button", {
              type: "button",
              class: C([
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
              onClick: i[0] || (i[0] = (d) => c.$emit("close"))
            }, [
              i[1] || (i[1] = a("span", { class: "sr-only" }, "Dismiss", -1)),
              $(l(ie), {
                class: "h-5 w-5",
                "aria-hidden": "true"
              })
            ], 2)
          ])
        ])) : F("", !0)
      ])
    ], 2));
  }
}, je = (e, n) => {
  const o = e.__vccOpts || e;
  for (const [t, c] of n)
    o[t] = c;
  return o;
}, pt = {}, mt = {
  class: "animate-spin",
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24"
};
function yt(e, n) {
  return s(), m("svg", mt, [...n[0] || (n[0] = [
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
const gt = /* @__PURE__ */ je(pt, [["render", yt]]), bt = { key: 2 }, vn = {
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
    const n = e, o = j(["group", "disabled:opacity-80", "disabled:cursor-default"]), t = O(() => n.noFlex ? [] : ["inline-flex", "items-center", "justify-center", "gap-2"]), c = O(() => n.noPadding ? [] : ["py-2", "px-4"]), i = O(() => n.noBorder ? [] : ["border"]), d = O(() => n.noShadow ? [] : ["shadow-sm"]), T = O(() => n.noRound ? [] : ["rounded-md"]), v = O(() => n.noRing ? [] : ["focus:outline-none", "focus:ring-2", "focus:ring-offset-2"]), x = O(() => [n.iconRight ? "-mr-1 order-last" : "-ml-1", "h-4 w-4 empty:hidden"]), _ = O(() => {
      const h = {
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
        for (const V of Object.keys(h)) {
          const q = h[V];
          for (const z in q)
            q[z] = q[z].replaceAll("enabled:", "");
        }
      return h[n.theme] ?? h.default;
    }), D = O(() => [
      ...r(o),
      ...r(t),
      ...r(c),
      ...r(i),
      ...r(d),
      ...r(T),
      ...r(v),
      ...r(_)
    ]), Z = O(() => n.loadingText ?? "Please wait..."), S = O(() => n.as === "button" ? n.type ?? "button" : void 0);
    return (h, V) => (s(), B(ye(e.as), {
      disabled: e.disabled || e.loading,
      type: S.value,
      class: C(D.value)
    }, {
      default: y(() => [
        e.loading ? (s(), B(gt, {
          key: 0,
          class: C(x.value)
        }, null, 8, ["class"])) : (s(), m("span", {
          key: 1,
          class: C(x.value)
        }, [
          p(h.$slots, "icon")
        ], 2)),
        e.loading ? (s(), m("span", bt, P(Z.value), 1)) : p(h.$slots, "default", {}, void 0, void 0, 3)
      ]),
      _: 3
    }, 8, ["disabled", "type", "class"]));
  }
}, _e = {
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
function ee() {
  return (typeof document < "u" && document.documentElement.lang || typeof navigator < "u" && navigator.language || "en").toLowerCase().startsWith("fr") ? _e.fr : _e.en;
}
const vt = { class: "relative" }, ht = { class: "inline-block w-full rounded-md shadow-sm" }, xt = { class: "relative w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-2 pr-10 text-left transition duration-150 ease-in-out focus-within:border-primary-500 focus-within:outline-none focus-within:ring-1 focus-within:ring-primary-500 sm:text-sm sm:leading-5" }, wt = { class: "block flex flex-wrap gap-2" }, $t = { class: "flex items-center gap-1 rounded bg-primary-600 text-white px-2 py-0.5" }, kt = ["aria-label", "onClick"], Ct = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, Bt = ["aria-label"], _t = ["aria-label"], St = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, Lt = {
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
      default: () => ee().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => ee().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears all selected choices.
      default: () => ee().clear
    },
    removeLabel: {
      type: String,
      // Accessible name of the button that removes a selected choice, followed by the choice.
      default: () => ee().remove
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const o = n, t = e, c = Se(), i = () => c.label || !t.label ? t.label || t.inputLabel : void 0, d = j(!1), T = () => b(d, !r(d)), { items: v, excludeSelected: x, modelValue: _, query: D } = te(t), Z = t.stringify ?? ((f) => (f == null ? void 0 : f.name) ?? f ?? ""), S = t.uniqueKey ?? ((f) => (f == null ? void 0 : f.id) ?? f), h = ge([]), V = j(r(D)), q = j([]), z = O(
      () => h.filter((f) => r(q).map(S).includes(S(f)))
    ), W = t.filter ?? (async (f, I) => r(I).filter((k) => Z(k).toLowerCase().includes(f.toLowerCase()))), R = O(
      () => r(v).filter((f) => !r(q).map(S).includes(S(f)))
    ), g = j(r(v)), w = re("input"), L = () => b(d, !0), K = () => b(d, !1), E = () => r(w).$el.focus();
    function Q(f) {
      f.value === "" && r(V) !== "" && (f.value = r(V));
    }
    async function U() {
      b(q, []), b(V, ""), await se(), E(), o("clear");
    }
    async function ae(f) {
      b(
        q,
        r(q).filter((I) => S(I) !== S(f))
      ), await se(), E();
    }
    const de = re("container");
    return Me(de, () => K()), A(
      v,
      (f) => {
        f.forEach((I) => {
          h.findIndex((k) => S(k) === S(I)) === -1 && h.push(I);
        });
      },
      { immediate: !0 }
    ), A(_, (f) => b(q, f), { immediate: !0 }), A(q, (f) => o("update:modelValue", f)), A(q, () => b(V, "")), A(V, (f) => o("update:query", f)), A(V, async (f) => {
      const I = await W(r(f), r(x) ? r(R) : r(v));
      b(g, r(I) ?? []);
    }), A(D, (f) => b(V, f != null ? `${f}` : "")), le(v, g, { direction: "ltr" }), A(V, (f) => r(w).$el.value = f), A(q, () => t.autoHide && K()), A(V, () => L()), pe(() => se().then(() => r(w).$el.value = r(V))), pe(() => t.autofocus && E()), (f, I) => (s(), m("div", {
      ref_key: "container",
      ref: de,
      onKeydown: Le(K, ["esc"]),
      onKeyup: I[4] || (I[4] = ({ code: k }) => ["ArrowUp", "ArrowDown"].includes(k) && L())
    }, [
      $(l(xe), {
        as: "div",
        modelValue: q.value,
        "onUpdate:modelValue": I[3] || (I[3] = (k) => q.value = k),
        multiple: ""
      }, {
        default: y(() => [
          p(f.$slots, "label", {}, () => [
            e.label ? (s(), B(l(Ae), {
              key: 0,
              class: "block text-sm font-medium leading-5 text-gray-700 empty:hidden"
            }, {
              default: y(() => [
                be(P(e.label), 1)
              ]),
              _: 1
            })) : F("", !0)
          ]),
          a("div", vt, [
            a("span", ht, [
              a("div", xt, [
                a("span", wt, [
                  q.value.length === 0 ? (s(), m("span", {
                    key: 0,
                    class: "p-0.5 cursor-pointer empty:hidden",
                    onClick: E
                  }, [
                    p(f.$slots, "empty-state")
                  ])) : F("", !0),
                  e.hideTags ? F("", !0) : (s(!0), m(ne, { key: 1 }, oe(z.value, (k) => (s(), m("span", {
                    key: l(S)(k)
                  }, [
                    p(f.$slots, "selected-items", G({ ref_for: !0 }, { item: k, stringify: l(Z), remove: ae }), () => [
                      a("span", $t, [
                        a("span", null, P(l(Z)(k)), 1),
                        a("button", {
                          type: "button",
                          "aria-label": `${e.removeLabel} ${l(Z)(k)}`,
                          onClick: (N) => ae(k)
                        }, [
                          $(l(ie), {
                            class: "h-4 w-4",
                            "aria-hidden": "true"
                          })
                        ], 8, kt)
                      ])
                    ])
                  ]))), 128)),
                  $(l(we), G({
                    ref_key: "input",
                    ref: w,
                    autocomplete: "off",
                    "aria-label": i()
                  }, e.inputAttrs, {
                    class: "reset border-none p-0 focus:ring-0 grow",
                    onFocus: L,
                    onBlur: I[0] || (I[0] = (k) => Q(k.target)),
                    onChange: I[1] || (I[1] = (k) => V.value = k.target.value)
                  }), null, 16, ["aria-label"])
                ]),
                a("div", Ct, [
                  e.clearable && q.value.length !== 0 ? (s(), m("button", {
                    key: 0,
                    type: "button",
                    "aria-label": e.clearLabel,
                    onClick: U
                  }, [
                    $(l(ie), {
                      class: "h-5 w-5 text-gray-300",
                      "aria-hidden": "true"
                    })
                  ], 8, Bt)) : F("", !0),
                  a("button", {
                    type: "button",
                    "aria-label": e.openLabel,
                    onClick: T
                  }, [
                    $(l(Fe), {
                      class: "h-5 w-5 text-gray-400",
                      "aria-hidden": "true"
                    })
                  ], 8, _t)
                ])
              ])
            ]),
            ve(a("div", St, [
              g.value.length > 0 ? (s(), B(l($e), {
                key: 0,
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (s(!0), m(ne, null, oe(g.value, (k) => (s(), B(l(ke), {
                    key: l(S)(k),
                    value: l(S)(k),
                    disabled: e.disabled.includes(l(S)(k)),
                    onClick: I[2] || (I[2] = () => e.autoHide && K())
                  }, {
                    default: y(({ active: N, selected: Y }) => [
                      p(f.$slots, "default", G({ ref_for: !0 }, { item: k, active: N, selected: Y, stringify: l(Z) }), () => [
                        a("li", {
                          class: C(["relative cursor-default select-none py-2 pl-3 pr-9 focus:outline-none", N ? "bg-primary-600 text-white" : "text-gray-900"])
                        }, [
                          a("span", {
                            class: C(["block", { truncate: !N, "font-semibold": Y, "font-normal": !Y }])
                          }, P(l(Z)(k)), 3),
                          Y ? (s(), m("span", {
                            key: 0,
                            class: C(["absolute inset-y-0 right-0 flex items-center pr-4", { "text-white": N, "text-primary-600": !N }])
                          }, [
                            $(l(Te), { class: "h-5 w-5" })
                          ], 2)) : F("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])) : F("", !0)
            ], 512), [
              [qe, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["modelValue"])
    ], 544));
  }
}, qt = { class: "relative" }, Mt = { class: "absolute inset-y-0 right-0 flex items-center rounded-r-md px-2 focus:outline-none" }, At = ["aria-label"], Vt = ["aria-label"], It = { class: "absolute mt-1 w-full rounded-md bg-white shadow-lg z-10" }, Ot = {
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
      default: () => ee().input
    },
    openLabel: {
      type: String,
      // Accessible name of the button that opens the choices.
      default: () => ee().open
    },
    clearLabel: {
      type: String,
      // Accessible name of the button that clears the selected choice.
      default: () => ee().clear
    }
  },
  emits: ["update:modelValue", "update:query", "clear"],
  setup(e, { emit: n }) {
    const o = n, t = e, c = Se(), i = () => c.label || !t.label ? t.label || t.inputLabel : void 0, d = j(!1), T = () => b(d, !r(d)), { items: v, excludeSelected: x, modelValue: _, query: D } = te(t), Z = t.stringify ?? ((u) => (u == null ? void 0 : u.name) ?? u ?? void 0), S = (u) => {
      try {
        const M = Z(u);
        if (M == null)
          throw Error("Cannot stringify nullish value");
        return `${M}`;
      } catch (M) {
        return console.debug("Unable to stringify item", u, M), "";
      }
    }, h = t.uniqueKey ?? ((u) => (u == null ? void 0 : u.id) ?? u), V = ge([]);
    function q(u) {
      return V.find((M) => h(M) === u) || null;
    }
    const z = j(r(D)), W = j(""), R = j(), g = t.filter ?? (async (u, M) => r(M).filter((H) => S(H).toLowerCase().includes(u.toLowerCase()))), w = O(() => r(v).filter((u) => h(u) !== h(r(_)))), L = j(r(v)), K = (u) => u != null ? S(u) : r(z), E = re("input"), Q = () => b(d, !0), U = () => {
      b(d, !1), b(W, "");
    }, ae = () => r(E).$el.focus();
    function de(u) {
      u.value === "" && r(z) !== "" && (u.value = r(z));
    }
    function f(u) {
      b(z, u), b(W, u), Q();
    }
    function I(u) {
      b(R, u), U();
    }
    async function k() {
      b(R, null), b(z, ""), b(W, ""), await se(), ae(), Q(), o("clear");
    }
    const N = (u) => r(R) != null && h(u) === h(r(R)), Y = re("container");
    return Me(Y, () => U()), A(
      v,
      (u) => {
        u.forEach((M) => {
          V.findIndex((H) => h(H) === h(M)) === -1 && V.push(M);
        });
      },
      { immediate: !0 }
    ), A(
      V,
      async () => {
        r(R) == null && t.modelValue != null && (b(R, q(h(t.modelValue))), await se(), U());
      },
      { immediate: !0 }
    ), A(_, (u) => b(R, q(u)), { immediate: !0 }), A(R, (u) => {
      h(u) !== h(t.modelValue) && o("update:modelValue", h(u));
    }), A(R, (u) => {
      u == null ? b(z, "") : b(z, S(u));
    }), A(z, (u) => o("update:query", u)), A([W, R], async ([u]) => {
      const M = await g(u, r(x) ? r(w) : r(v));
      b(L, r(M) ?? []);
    }), A(D, (u) => b(z, u != null ? `${u}` : "")), A(R, () => t.autoHide && U()), le(v, L, { direction: "ltr" }), pe(() => t.autofocus && ae()), (u, M) => (s(), m("div", {
      ref_key: "container",
      ref: Y,
      onKeydown: Le(U, ["esc"]),
      onKeyup: M[3] || (M[3] = ({ code: H }) => ["ArrowUp", "ArrowDown"].includes(H) && Q())
    }, [
      $(l(xe), {
        as: "div",
        "model-value": R.value,
        "onUpdate:modelValue": I
      }, {
        default: y(() => [
          p(u.$slots, "label", {}, () => [
            e.label ? (s(), B(l(Ae), {
              key: 0,
              class: "block text-sm font-medium text-gray-700 mb-1 empty:hidden"
            }, {
              default: y(() => [
                be(P(e.label), 1)
              ]),
              _: 1
            })) : F("", !0)
          ]),
          a("div", qt, [
            $(l(we), G({
              ref_key: "input",
              ref: E,
              "display-value": K,
              autocomplete: "off",
              "aria-label": i()
            }, e.inputAttrs, {
              class: "w-full rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 shadow-sm focus:outline-none focus:ring-1 sm:text-sm",
              onFocus: Q,
              onClick: Q,
              onBlur: M[0] || (M[0] = (H) => de(H.target)),
              onChange: M[1] || (M[1] = (H) => f(H.target.value))
            }), null, 16, ["aria-label"]),
            a("div", Mt, [
              e.clearable && l(_) != null ? (s(), m("button", {
                key: 0,
                type: "button",
                "aria-label": e.clearLabel,
                onClick: k
              }, [
                $(l(ie), {
                  name: "x",
                  class: "h-5 w-5 text-gray-300",
                  "aria-hidden": "true"
                })
              ], 8, At)) : F("", !0),
              a("button", {
                type: "button",
                "aria-label": e.openLabel,
                onClick: T
              }, [
                $(l(Fe), {
                  class: "h-5 w-5 text-gray-400",
                  "aria-hidden": "true"
                })
              ], 8, Vt)
            ]),
            ve(a("div", It, [
              $(l($e), {
                static: !e.autoHide,
                class: "shadow-xs max-h-60 overflow-auto rounded-md py-1 text-base leading-6 focus:outline-none sm:text-sm sm:leading-5"
              }, {
                default: y(() => [
                  (s(!0), m(ne, null, oe(L.value, (H) => (s(), B(l(ke), {
                    key: l(h)(H),
                    value: H,
                    disabled: e.disabled.includes(l(h)(H)),
                    onClick: M[2] || (M[2] = () => e.autoHide && U())
                  }, {
                    default: y(({ active: ce }) => [
                      p(u.$slots, "default", G({ ref_for: !0 }, { item: H, active: ce, selected: N(H), stringify: S }), () => [
                        a("li", {
                          class: C([
                            "relative cursor-pointer select-none py-2 pl-3 pr-9",
                            ce ? "bg-indigo-600 text-white" : "text-gray-900"
                          ])
                        }, [
                          a("span", {
                            class: C(["block", !ce && "truncate", N(H) && "font-semibold"])
                          }, P(S(H)), 3),
                          N(H) ? (s(), m("span", {
                            key: 0,
                            class: C([
                              "absolute inset-y-0 right-0 flex items-center pr-4",
                              ce ? "text-white" : "text-indigo-600"
                            ])
                          }, [
                            $(l(Te), {
                              class: "h-5 w-5",
                              "aria-hidden": "true"
                            })
                          ], 2)) : F("", !0)
                        ], 2)
                      ])
                    ]),
                    _: 2
                  }, 1032, ["value", "disabled"]))), 128))
                ]),
                _: 3
              }, 8, ["static"])
            ], 512), [
              [qe, d.value]
            ])
          ])
        ]),
        _: 3
      }, 8, ["model-value"])
    ], 544));
  }
}, hn = {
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
    return (n, o) => Array.isArray(e.modelValue) ? (s(), B(Lt, G({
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
    }, n.$attrs), Ce({
      "selected-items": y(({ item: t, stringify: c, remove: i }) => [
        p(n.$slots, "selected-items", J(X({ item: t, stringify: c, remove: i })))
      ]),
      default: y(({ item: t, active: c, selected: i, stringify: d }) => [
        p(n.$slots, "default", J(X({ item: t, active: c, selected: i, stringify: d })))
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
    ]), 1040, ["items", "model-value", "stringify", "unique-key", "filter", "input-attrs", "exclude-selected", "clearable", "label"])) : (s(), B(Ot, G({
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
    }, n.$attrs), Ce({
      default: y(({ item: t, active: c, selected: i, stringify: d }) => [
        p(n.$slots, "default", J(X({ item: t, active: c, selected: i, stringify: d })))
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
}, Tt = {
  key: 0,
  class: "h-3 w-3 text-gray-400",
  fill: "none",
  viewBox: "0 0 12 12"
}, Ft = {
  key: 0,
  class: "h-3 w-3 text-green-600",
  fill: "currentColor",
  viewBox: "0 0 12 12"
}, xn = {
  __name: "Toggle",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: n }) {
    const o = e, t = n, { modelValue: c } = te(o), i = j(l(c));
    function d(x) {
      i.value = x, t("update:modelValue", x), t("change", x);
    }
    A(c, () => i.value = c.value);
    const T = He(), v = O(() => Object.keys(l(T)).includes("disabled") && l(T).disabled !== !1);
    return (x, _) => (s(), B(l(Ne), {
      modelValue: i.value,
      "onUpdate:modelValue": [
        _[0] || (_[0] = (D) => i.value = D),
        d
      ],
      class: C([
        i.value && !v.value ? "bg-green-600" : "bg-gray-200",
        v.value ? "cursor-not-allowed" : "",
        "relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
      ])
    }, {
      default: y(() => [
        _[3] || (_[3] = a("span", { class: "sr-only" }, "Use setting", -1)),
        a("span", {
          class: C([
            i.value ? "translate-x-5" : "translate-x-0",
            "pointer-events-none relative inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"
          ])
        }, [
          a("span", {
            class: C([
              i.value ? "opacity-0 ease-out duration-100" : "opacity-100 ease-in duration-200",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            v.value ? F("", !0) : (s(), m("svg", Tt, [..._[1] || (_[1] = [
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
            class: C([
              i.value ? "opacity-100 ease-in duration-200" : "opacity-0 ease-out duration-100",
              "absolute inset-0 h-full w-full flex items-center justify-center transition-opacity"
            ]),
            "aria-hidden": "true"
          }, [
            v.value ? F("", !0) : (s(), m("svg", Ft, [..._[2] || (_[2] = [
              a("path", { d: "M3.707 5.293a1 1 0 00-1.414 1.414l1.414-1.414zM5 8l-.707.707a1 1 0 001.414 0L5 8zm4.707-3.293a1 1 0 00-1.414-1.414l1.414 1.414zm-7.414 2l2 2 1.414-1.414-2-2-1.414 1.414zm3.414 2l4-4-1.414-1.414-4 4 1.414 1.414z" }, null, -1)
            ])]))
          ], 2)
        ], 2)
      ]),
      _: 1
    }, 8, ["modelValue", "class"]));
  }
}, wn = {
  __name: "HoverableElement",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    const n = j(!1);
    function o(t) {
      n.value = t;
    }
    return (t, c) => ve((s(), B(ye(e.as), null, {
      default: y(() => [
        p(t.$slots, "default", { isHovered: n.value })
      ]),
      _: 3
    })), [
      [l(Xe), o]
    ]);
  }
}, jt = { class: "flex items-center justify-center min-h-full p-4 text-center sm:p-0" }, Ht = {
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
    const o = n, t = e, { open: c } = te(t), i = j(t.open);
    function d() {
      o("close");
    }
    return le(c, i, { direction: "ltr" }), (T, v) => (s(), B(l(Ve), {
      as: "template",
      show: i.value
    }, {
      default: y(() => [
        $(l(Ie), {
          as: "div",
          class: "relative z-10",
          onClose: d
        }, {
          default: y(() => [
            $(l(fe), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...v[1] || (v[1] = [
                a("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            a("div", {
              class: "fixed z-10 inset-0 overflow-y-auto",
              onSubmit: v[0] || (v[0] = me((...x) => T.submit && T.submit(...x), ["prevent"]))
            }, [
              a("div", jt, [
                $(l(fe), {
                  as: "template",
                  enter: "ease-out duration-300",
                  "enter-from": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                  "enter-to": "opacity-100 translate-y-0 sm:scale-100",
                  leave: "ease-in duration-200",
                  "leave-from": "opacity-100 translate-y-0 sm:scale-100",
                  "leave-to": "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                }, {
                  default: y(() => [
                    $(l(Oe), {
                      class: C([
                        e.hideCloseIcon ? "pt-5" : "pt-8",
                        "relative bg-white rounded-lg",
                        "px-4 pb-4",
                        "text-left overflow-hidden shadow-xl",
                        "transform transition-all",
                        "max-w-lg w-full"
                      ])
                    }, {
                      default: y(() => [
                        e.hideCloseIcon ? F("", !0) : (s(), m("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-0 right-0 p-3 focus:outline-none",
                          onClick: d
                        }, [
                          $(l(ie), { class: "h-5 w-5 text-gray-800 hover:text-black" })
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
}, Rt = { class: "mt-5 sm:mt-6 grid sm:grid-cols-2 gap-3 sm:grid-flow-row-dense empty:hidden" }, zt = {
  type: "submit",
  class: "w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:col-start-2 sm:text-sm"
}, Pt = {
  type: "reset",
  class: "w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:col-start-1 sm:text-sm"
}, $n = {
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
    const o = n, t = e, { open: c } = te(t), i = j(t.open), d = re("FormHTMLElement");
    async function T() {
      await (t.onSubmit ?? ((_) => o("submit", { form: r(_), visible: i })))({ form: r(d), visible: i }), t.hideOnSubmit && b(i, !1);
    }
    async function v() {
      await (t.onReset ?? ((_) => o("reset", { form: r(_), visible: i })))({ form: r(d), visible: i }), t.hideOnReset && b(i, !1);
    }
    return le(c, i, { direction: "ltr" }), (x, _) => (s(), B(Ht, { open: i.value }, {
      default: y(() => [
        a("form", {
          ref_key: "FormHTMLElement",
          ref: d,
          onSubmit: me(T, ["prevent"]),
          onReset: me(v, ["prevent"])
        }, [
          a("div", null, [
            p(x.$slots, "default", { form: l(d) })
          ]),
          p(x.$slots, "footer", {}, () => [
            a("footer", Rt, [
              p(x.$slots, "buttons", {}, () => [
                a("button", zt, P(e.submitButtonText), 1),
                a("button", Pt, P(e.resetButtonText), 1)
              ])
            ])
          ])
        ], 544)
      ]),
      _: 3
    }, 8, ["open"]));
  }
}, Zt = {}, Kt = {
  class: "mx-auto flex items-center justify-center h-12 w-12 mb-3 sm:mb-5",
  "aria-hidden": "true"
};
function Et(e, n) {
  return s(), m("div", Kt, [
    p(e.$slots, "default")
  ]);
}
const kn = /* @__PURE__ */ je(Zt, [["render", Et]]), Cn = {
  __name: "PromptTitle",
  props: {
    tag: {
      type: String,
      default: "h3"
    }
  },
  setup(e) {
    return (n, o) => (s(), B(l(Ge), {
      as: e.tag,
      class: "mb-2 text-center text-lg leading-6 font-medium text-gray-900"
    }, {
      default: y(() => [
        p(n.$slots, "default")
      ]),
      _: 3
    }, 8, ["as"]));
  }
}, Dt = { class: "fixed inset-0 z-10 overflow-y-auto p-12 sm:p-6 md:p-20" }, Ut = { class: "relative" }, Nt = { class: "border-t border-gray-100 py-4 px-6 text-center text-sm italic text-gray-500 sm:px-14" }, Gt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, Qt = {
  key: 0,
  class: "bg-gray-100 py-2.5 px-4 text-xs font-semibold text-gray-900"
}, Wt = { class: "mt-2 text-sm text-gray-800" }, Jt = { class: "border-t border-gray-100 py-14 px-6 text-center text-sm sm:px-14" }, Bn = {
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
    const o = n, t = e, { open: c, query: i } = te(t), d = j(r(i)), T = Ze(d, t.delayBetweenRequests), v = j(!0), x = j(!1);
    le(c, v, { direction: "ltr" }), le(i, d, { direction: "ltr" });
    const _ = async (g, w, L) => g === "" && t.prompt ? [] : w.filter((K) => L(K).toLowerCase().includes(g.toLowerCase())), D = t.filter ?? _, Z = async function(g, w, L) {
      b(x, !0);
      try {
        return await D(g, w, L);
      } finally {
        b(x, !1);
      }
    }, S = Ke(() => Z(r(T), t.items, h), t.items), h = t.stringify ?? ((g) => g == null ? void 0 : g.name), V = t.groupGetter ?? (() => {
    }), q = O(
      () => S.value.reduce((g, w) => {
        let L = V(w);
        return { ...g, [L]: [...g[L] || [], w] };
      }, {})
    );
    function z(g) {
      b(d, g);
    }
    A(T, (g) => o("update:query", g));
    function W(g) {
      o("pick", g), R();
    }
    function R() {
      o("close"), o("update:open", !1), b(v, !1);
    }
    return (g, w) => (s(), B(l(Ve), {
      show: v.value,
      as: "template",
      onAfterLeave: w[2] || (w[2] = (L) => d.value = ""),
      appear: ""
    }, {
      default: y(() => [
        $(l(Ie), {
          as: "div",
          class: "relative z-10",
          onClose: w[1] || (w[1] = (L) => R())
        }, {
          default: y(() => [
            $(l(fe), {
              as: "template",
              enter: "ease-out duration-300",
              "enter-from": "opacity-0",
              "enter-to": "opacity-100",
              leave: "ease-in duration-200",
              "leave-from": "opacity-100",
              "leave-to": "opacity-0"
            }, {
              default: y(() => [...w[3] || (w[3] = [
                a("div", { class: "fixed inset-0 bg-gray-500 bg-opacity-25 transition-opacity" }, null, -1)
              ])]),
              _: 1
            }),
            a("div", Dt, [
              $(l(fe), {
                as: "template",
                enter: "ease-out duration-300",
                "enter-from": "opacity-0 scale-95",
                "enter-to": "opacity-100 scale-100",
                leave: "ease-in duration-200",
                "leave-from": "opacity-100 scale-100",
                "leave-to": "opacity-0 scale-95"
              }, {
                default: y(() => [
                  $(l(Oe), { class: "mx-auto max-w-xl transform overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition-all" }, {
                    default: y(() => [
                      $(l(xe), { "onUpdate:modelValue": W }, {
                        default: y(() => [
                          a("div", Ut, [
                            p(g.$slots, "search-icon", {}, () => [
                              $(l(st), { class: "pointer-events-none absolute top-3.5 left-4 h-5 w-5 text-gray-400" })
                            ]),
                            p(g.$slots, "input", J(X({ query: d.value })), () => [
                              $(l(we), {
                                class: "h-12 w-full border-0 bg-transparent pl-11 pr-4 text-gray-800 placeholder-gray-400 focus:ring-0 sm:text-sm",
                                style: { "box-shadow": "none" },
                                placeholder: e.placeholder,
                                onChange: w[0] || (w[0] = (L) => z(L.target.value))
                              }, null, 8, ["placeholder"])
                            ])
                          ]),
                          e.enableLoader && x.value ? p(g.$slots, "loader", J(X({ query: d.value, isLoading: x.value })), () => [
                            a("div", Nt, [
                              p(g.$slots, "loader-inner", {}, () => [
                                w[4] || (w[4] = be("Loading, please wait...", -1))
                              ])
                            ])
                          ], void 0, 0) : e.prompt && d.value === "" ? p(g.$slots, "prompt", J(X({ query: d.value, isLoading: x.value })), () => [
                            a("div", Gt, [
                              p(g.$slots, "prompt-inner")
                            ])
                          ], void 0, 1) : !e.prompt || l(S).length > 0 ? (s(), B(l($e), {
                            key: 2,
                            static: "",
                            class: "max-h-80 scroll-pt-11 scroll-pb-2 space-y-2 overflow-y-auto pb-2 empty:hidden"
                          }, {
                            default: y(() => [
                              (s(!0), m(ne, null, oe(Object.entries(q.value), ([L, K]) => (s(), m("li", { key: L }, [
                                p(g.$slots, "group", G({ ref_for: !0 }, { group: L, items: K, query: d.value }), () => [
                                  L !== "undefined" ? (s(), m("h2", Qt, P(L), 1)) : F("", !0)
                                ]),
                                a("ul", Wt, [
                                  (s(!0), m(ne, null, oe(K, (E, Q) => (s(), B(l(ke), {
                                    key: E.id,
                                    value: E,
                                    as: "template"
                                  }, {
                                    default: y(({ active: U }) => [
                                      p(g.$slots, "default", G({ ref_for: !0 }, { group: L, item: E, items: K, index: Q, active: U, stringify: l(h), query: d.value }), () => [
                                        a("li", {
                                          class: C(["cursor-pointer select-none px-4 py-2", U && "bg-indigo-600 text-white"])
                                        }, P(l(h)(E)), 3)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["value"]))), 128))
                                ])
                              ]))), 128))
                            ]),
                            _: 3
                          })) : d.value !== "" && l(S).length === 0 ? p(g.$slots, "empty-state", J(X({ query: d.value, isLoading: x.value })), () => [
                            a("div", Jt, [
                              p(g.$slots, "empty-state-inner", {}, () => [
                                w[5] || (w[5] = a("p", { class: "mt-4 font-semibold text-gray-900" }, "No results found", -1)),
                                w[6] || (w[6] = a("p", { class: "mt-2 text-gray-500" }, "We couldn’t find anything with that term. Please try again.", -1))
                              ])
                            ])
                          ], void 0, 3) : F("", !0)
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
}, Xt = { class: "sr-only" }, _n = {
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
    const n = e, o = O(() => {
      const t = ["size-7"];
      return n.disabled && t.push("opacity-60", "cursor-not-allowed"), n.iconClasses ?? t;
    });
    return (t, c) => (s(), B(l(Qe), {
      as: "div",
      class: "relative flex justify-end items-center"
    }, {
      default: y(() => [
        $(l(We), {
          disabled: e.disabled,
          class: "w-8 h-8 inline-flex items-center justify-center text-gray-400 rounded-full hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        }, {
          default: y(() => [
            a("span", Xt, P(e.srOnly), 1),
            p(t.$slots, "icon", J(X({ iconClasses: o.value })), () => [
              $(l(nt), {
                class: C(o.value)
              }, null, 8, ["class"])
            ])
          ]),
          _: 3
        }, 8, ["disabled"]),
        $(Re, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: y(() => [
            e.disabled ? F("", !0) : (s(), B(l(Je), {
              key: 0,
              class: C([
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
}, Sn = {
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
    const n = e, o = O(() => n.condition === !0), t = O(() => n.condition === !1), c = j(!1), i = () => c.value = !c.value, d = j(), T = () => {
      clearInterval(r(d)), r(o) && b(d, setInterval(i, n.interval));
    }, v = () => {
      clearInterval(r(d)), b(c, !1);
    };
    return Be(o, T, { immediate: !0 }), Be(t, v, { immediate: !0 }), (x, _) => (s(), m("span", {
      class: C([c.value ? "invisible" : "visible"])
    }, [
      p(x.$slots, "default")
    ], 2));
  }
}, Yt = (e) => {
  let n = 0;
  for (let t = 0; t < e.length; t++)
    n = e.charCodeAt(t) + ((n << 5) - n);
  let o = "#";
  for (let t = 0; t < 3; t++) {
    let c = n >> t * 8 & 255;
    o += ("00" + c.toString(16)).substr(-2);
  }
  return o;
}, en = { class: "text-xs font-medium leading-none text-white" }, Ln = {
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
    const n = e, { id: o } = te(n), t = O(() => Yt(Ye(o.value.toLowerCase())));
    return (c, i) => (s(), m("span", {
      class: "inline-flex items-center justify-center rounded-full p-4",
      style: ze({ backgroundColor: t.value })
    }, [
      a("span", en, P(e.text), 1)
    ], 4));
  }
}, tn = { class: "absolute inset-0 overflow-auto" }, qn = {
  __name: "Scrollable",
  props: {
    as: {
      type: String,
      default: "div"
    }
  },
  setup(e) {
    return (n, o) => (s(), B(ye(e.as), { class: "relative" }, {
      default: y(() => [
        a("div", tn, [
          p(n.$slots, "default")
        ])
      ]),
      _: 3
    }));
  }
}, Mn = {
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
    return (n, o) => e.condition ? (s(), B(Pe, G({
      key: 0,
      to: e.to
    }, n.$attrs), [
      p(n.$slots, "default")
    ], 16, ["to"])) : p(n.$slots, "default", {}, void 0, void 0, 1);
  }
}, An = {
  __name: "UniqueId",
  setup(e) {
    const n = et();
    return (o, t) => p(o.$slots, "default", { id: l(n) });
  }
}, Vn = {
  __name: "WhenMounted",
  setup(e) {
    const n = Ee();
    return (o, t) => l(n) ? p(o.$slots, "default", {}, void 0, void 0, 0) : F("", !0);
  }
}, ue = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
}, In = (e) => {
  const n = ue[e] || 0;
  return he(`(min-width: ${n}px)`);
}, On = (e) => {
  const n = ue[e] || ue.sm;
  return he(`(max-width: ${n - 1}px)`);
}, nn = () => {
  const e = ge({});
  for (const n in ue) {
    const o = ue[n];
    e[n] = he(`(min-width: ${o}px)`);
  }
  return O(() => {
    const n = Object.entries(e).filter(([o, t]) => t);
    return Object.keys(Object.fromEntries(n))[n.length - 1];
  });
}, ln = {
  key: 0,
  class: "absolute inset-0 h-screen w-screen bg-white bg-opacity-75 text-black z-500 flex items-center overflow-hidden"
}, an = { class: "mx-auto text-5xl uppercase" }, Tn = {
  __name: "DebugBreakpoint",
  setup(e) {
    const n = De(!1, 200), o = nn();
    return A(o, () => b(n, !0)), (t, c) => l(n) ? (s(), m("div", ln, [
      a("div", an, P(l(o)), 1)
    ])) : F("", !0);
  }
}, sn = {
  key: 0,
  class: "inline-grid grid-cols-2 gap-x-4 gap-y-2 w-full"
}, on = { class: "text-right" }, rn = { class: "text-right" }, un = { class: "text-right" }, dn = {
  key: 1,
  class: "text-xs italic text-gray-600"
}, Fn = {
  __name: "DebugMemory",
  setup(e) {
    const n = (c) => `${(c / 1024 / 1024).toFixed(2)} MB`, { isSupported: o, memory: t } = Ue();
    return (c, i) => l(o) && l(t) ? (s(), m("div", sn, [
      l(t) ? (s(), m(ne, { key: 0 }, [
        i[0] || (i[0] = a("div", null, "Used", -1)),
        a("div", on, P(n(l(t).usedJSHeapSize)), 1),
        i[1] || (i[1] = a("div", null, "Allocated", -1)),
        a("div", rn, P(n(l(t).totalJSHeapSize)), 1),
        i[2] || (i[2] = a("div", null, "Limit", -1)),
        a("div", un, P(n(l(t).jsHeapSizeLimit)), 1)
      ], 64)) : F("", !0)
    ])) : (s(), m("div", dn, "Performance memory API not supported"));
  }
};
export {
  bn as Alert,
  Sn as Blink,
  vn as Button,
  hn as ComboBox,
  Bn as CommandPalette,
  _n as ContextualMenu,
  Tn as DebugBreakpoint,
  Fn as DebugMemory,
  Ln as GeneratedAvatar,
  wn as HoverableElement,
  Ht as Modal,
  $n as Prompt,
  kn as PromptIcon,
  Cn as PromptTitle,
  qn as Scrollable,
  gt as SpinnerIcon,
  Mn as TeleportIf,
  xn as Toggle,
  An as UniqueId,
  Vn as WhenMounted,
  On as isMaxBreakpoint,
  In as isMinBreakpoint,
  Yt as stringToColor,
  nn as useCurrentBreakpoint
};
