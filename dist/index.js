import { a as e, i as t, n, o as r, r as i, s as a, t as o } from "./x-C3F4d3vt.js";
import * as s from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
import { Slot as d } from "@radix-ui/react-slot";
import * as f from "@radix-ui/react-dialog";
import * as p from "@radix-ui/react-dropdown-menu";
import * as m from "@radix-ui/react-label";
import * as h from "@radix-ui/react-select";
import * as g from "@radix-ui/react-separator";
import * as _ from "@radix-ui/react-tabs";
import * as v from "@radix-ui/react-tooltip";
//#region node_modules/class-variance-authority/dist/index.mjs
var y = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, b = a, x = (e, t) => (n) => {
	if (t?.variants == null) return b(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = y(t) || y(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return b(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, S = x("relative w-full rounded-lg border px-4 py-3 text-sm [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground [&>svg~*]:pl-7", {
	variants: { variant: {
		default: "bg-background text-foreground",
		destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
		success: "border-success/50 text-foreground [&>svg]:text-success dark:border-success [&>svg]:text-success",
		warning: "border-warning/50 text-foreground [&>svg]:text-warning dark:border-warning [&>svg]:text-warning"
	} },
	defaultVariants: { variant: "default" }
}), C = s.forwardRef(({ className: e, variant: t, ...n }, i) => /* @__PURE__ */ l("div", {
	ref: i,
	role: "alert",
	className: r(S({ variant: t }), e),
	...n
}));
C.displayName = "Alert";
var ee = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("h5", {
	ref: n,
	className: r("mb-1 font-medium leading-none tracking-tight", e),
	...t
}));
ee.displayName = "AlertTitle";
var te = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("text-sm [&_p]:leading-relaxed", e),
	...t
}));
te.displayName = "AlertDescription";
//#endregion
//#region src/ui/badge.tsx
var ne = x("inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-black transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
	variants: { variant: {
		default: "bg-[#EDEFF1] text-[#3D4145]",
		secondary: "bg-[#EDEFF1] text-[#3D4145]",
		destructive: "bg-[#FDE2E1] text-[#B42318]",
		outline: "border border-[#D7DBDE] text-[#3D4145]",
		success: "bg-[#06E785] text-[#00301B]",
		warning: "bg-[#FFF3C4] text-[#6B4E00]",
		error: "bg-[#FDE2E1] text-[#B42318]",
		info: "bg-[#DFEBF8] text-[#27568C]",
		primary: "bg-[#3168A9] text-white"
	} },
	defaultVariants: { variant: "default" }
});
function re({ className: e, variant: t, ...n }) {
	return /* @__PURE__ */ l("div", {
		className: r(ne({ variant: t }), e),
		...n
	});
}
//#endregion
//#region src/ui/button.tsx
var ie = x("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[13px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "border border-[#D7DBDE] bg-white text-[#111] hover:bg-[#F4F5F6]",
			lime: "bg-[#D5FE4C] font-black text-black hover:bg-[#c6f231]",
			primary: "bg-[#3168A9] text-white hover:bg-[#27568C]",
			outline: "border border-black bg-transparent text-black hover:bg-black hover:text-white",
			destructive: "bg-[#FDE2E1] text-[#B42318] hover:bg-[#F8C9C6]",
			secondary: "bg-[#EDEFF1] text-[#3D4145] hover:bg-[#E4E6E8]",
			ghost: "bg-transparent text-[#3D4145] hover:bg-[#EDEFF1]",
			dark: "bg-black text-[#D5FE4C] hover:bg-[#1C1C1C]",
			link: "text-[#3168A9] underline-offset-4 hover:underline"
		},
		size: {
			default: "px-3.5 py-2",
			sm: "px-2.5 py-1.5",
			lg: "px-4.5 py-3 font-black",
			icon: "size-9 p-0"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function w({ className: e, variant: t, size: n, asChild: i = !1, ...a }) {
	return /* @__PURE__ */ l(i ? d : "button", {
		className: r(ie({
			variant: t,
			size: n,
			className: e
		})),
		...a
	});
}
//#endregion
//#region src/ui/card.tsx
var T = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("rounded-xl border bg-card text-card-foreground", e),
	...t
}));
T.displayName = "Card";
var E = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("flex flex-col space-y-1.5 p-5", e),
	...t
}));
E.displayName = "CardHeader";
var D = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("font-semibold leading-none tracking-tight", e),
	...t
}));
D.displayName = "CardTitle";
var ae = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("text-sm text-muted-foreground", e),
	...t
}));
ae.displayName = "CardDescription";
var O = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("p-6 pt-0", e),
	...t
}));
O.displayName = "CardContent";
var k = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	ref: n,
	className: r("flex items-center p-6 pt-0", e),
	...t
}));
k.displayName = "CardFooter";
var oe = e("arrow-down-right", [["path", {
	d: "m7 7 10 10",
	key: "1fmybs"
}], ["path", {
	d: "M17 7v10H7",
	key: "6fjiku"
}]]), se = e("arrow-up-right", [["path", {
	d: "M7 7h10v10",
	key: "1tivn9"
}], ["path", {
	d: "M7 17 17 7",
	key: "1vkiza"
}]]), ce = e("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), A = e("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]), le = e("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), ue = e("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]), de = e("inbox", [["polyline", {
	points: "22 12 16 12 14 15 10 15 8 12 2 12",
	key: "o97t9d"
}], ["path", {
	d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",
	key: "oot6mr"
}]]), fe = e("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]), pe = e("menu", [
	["path", {
		d: "M4 5h16",
		key: "1tepv9"
	}],
	["path", {
		d: "M4 12h16",
		key: "1lakjw"
	}],
	["path", {
		d: "M4 19h16",
		key: "1djgab"
	}]
]), me = f.Root, he = f.Trigger, j = f.Portal, ge = f.Close, M = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Overlay, {
	ref: n,
	className: r("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", e),
	...t
}));
M.displayName = f.Overlay.displayName;
var N = s.forwardRef(({ className: e, children: t, ...n }, i) => /* @__PURE__ */ u(j, { children: [/* @__PURE__ */ l(M, {}), /* @__PURE__ */ u(f.Content, {
	ref: i,
	className: r("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-[#E4E6E8] bg-card p-6 duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] sm:rounded-xl", e),
	...n,
	children: [t, /* @__PURE__ */ u(f.Close, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ l(o, { className: "h-4 w-4" }), /* @__PURE__ */ l("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
N.displayName = f.Content.displayName;
var P = ({ className: e, ...t }) => /* @__PURE__ */ l("div", {
	className: r("flex flex-col space-y-1.5 text-center sm:text-left", e),
	...t
});
P.displayName = "DialogHeader";
var F = ({ className: e, ...t }) => /* @__PURE__ */ l("div", {
	className: r("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e),
	...t
});
F.displayName = "DialogFooter";
var I = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Title, {
	ref: n,
	className: r("text-lg font-semibold leading-none tracking-tight", e),
	...t
}));
I.displayName = f.Title.displayName;
var L = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Description, {
	ref: n,
	className: r("text-sm text-muted-foreground", e),
	...t
}));
L.displayName = f.Description.displayName;
//#endregion
//#region src/ui/dropdown-menu.tsx
var _e = p.Root, ve = p.Trigger, ye = p.Group, be = p.Portal, xe = p.Sub, Se = p.RadioGroup, R = s.forwardRef(({ className: e, inset: t, children: n, ...a }, o) => /* @__PURE__ */ u(p.SubTrigger, {
	ref: o,
	className: r("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", t && "pl-8", e),
	...a,
	children: [n, /* @__PURE__ */ l(i, { className: "ml-auto" })]
}));
R.displayName = p.SubTrigger.displayName;
var z = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(p.SubContent, {
	ref: n,
	className: r("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
	...t
}));
z.displayName = p.SubContent.displayName;
var B = s.forwardRef(({ className: e, sideOffset: t = 4, ...n }, i) => /* @__PURE__ */ l(p.Portal, { children: /* @__PURE__ */ l(p.Content, {
	ref: i,
	sideOffset: t,
	className: r("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
	...n
}) }));
B.displayName = p.Content.displayName;
var V = s.forwardRef(({ className: e, inset: t, ...n }, i) => /* @__PURE__ */ l(p.Item, {
	ref: i,
	className: r("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", t && "pl-8", e),
	...n
}));
V.displayName = p.Item.displayName;
var H = s.forwardRef(({ className: e, children: t, checked: n, ...i }, a) => /* @__PURE__ */ u(p.CheckboxItem, {
	ref: a,
	className: r("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	checked: n,
	...i,
	children: [/* @__PURE__ */ l("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ l(p.ItemIndicator, { children: /* @__PURE__ */ l(ce, { className: "h-4 w-4" }) })
	}), t]
}));
H.displayName = p.CheckboxItem.displayName;
var U = s.forwardRef(({ className: e, children: t, ...n }, i) => /* @__PURE__ */ u(p.RadioItem, {
	ref: i,
	className: r("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	...n,
	children: [/* @__PURE__ */ l("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ l(p.ItemIndicator, { children: /* @__PURE__ */ l(ue, { className: "h-2 w-2 fill-current" }) })
	}), t]
}));
U.displayName = p.RadioItem.displayName;
var W = s.forwardRef(({ className: e, inset: t, ...n }, i) => /* @__PURE__ */ l(p.Label, {
	ref: i,
	className: r("px-2 py-1.5 text-sm font-semibold", t && "pl-8", e),
	...n
}));
W.displayName = p.Label.displayName;
var G = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(p.Separator, {
	ref: n,
	className: r("-mx-1 my-1 h-px bg-muted", e),
	...t
}));
G.displayName = p.Separator.displayName;
var K = ({ className: e, ...t }) => /* @__PURE__ */ l("span", {
	className: r("ml-auto text-xs tracking-widest opacity-60", e),
	...t
});
K.displayName = "DropdownMenuShortcut";
//#endregion
//#region src/ui/input.tsx
var q = s.forwardRef(({ className: e, type: t, ...n }, i) => /* @__PURE__ */ l("input", {
	type: t,
	className: r("flex w-full rounded-lg border border-[#D7DBDE] bg-white px-3 py-2 text-[13px] text-[#111] transition-colors placeholder:text-[#8A9096] file:border-0 file:bg-transparent file:text-sm file:font-medium focus:border-[#3168A9] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50", e),
	ref: i,
	...n
}));
q.displayName = "Input";
//#endregion
//#region src/ui/label.tsx
var Ce = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(m.Root, {
	ref: n,
	className: r("text-[11px] font-bold leading-none tracking-[0.12em] text-[#6B7075] peer-disabled:cursor-not-allowed peer-disabled:opacity-70", e),
	...t
}));
Ce.displayName = m.Root.displayName;
//#endregion
//#region src/ui/select.tsx
var we = h.Root, Te = h.Group, Ee = h.Value, De = s.forwardRef(({ className: e, children: t, ...n }, i) => /* @__PURE__ */ u(h.Trigger, {
	ref: i,
	className: r("flex w-full items-center justify-between whitespace-nowrap rounded-lg border border-[#D7DBDE] bg-white px-3 py-2 text-[13px] text-[#111] ring-offset-background placeholder:text-[#8A9096] focus:border-[#3168A9] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", e),
	...n,
	children: [t, /* @__PURE__ */ l(h.Icon, {
		asChild: !0,
		children: /* @__PURE__ */ l(A, { className: "h-4 w-4 opacity-50" })
	})]
}));
De.displayName = h.Trigger.displayName;
var J = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(h.ScrollUpButton, {
	ref: n,
	className: r("flex cursor-default items-center justify-center py-1", e),
	...t,
	children: /* @__PURE__ */ l(le, { className: "h-4 w-4" })
}));
J.displayName = h.ScrollUpButton.displayName;
var Y = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(h.ScrollDownButton, {
	ref: n,
	className: r("flex cursor-default items-center justify-center py-1", e),
	...t,
	children: /* @__PURE__ */ l(A, { className: "h-4 w-4" })
}));
Y.displayName = h.ScrollDownButton.displayName;
var Oe = s.forwardRef(({ className: e, children: t, position: n = "popper", ...i }, a) => /* @__PURE__ */ l(h.Portal, { children: /* @__PURE__ */ u(h.Content, {
	ref: a,
	className: r("relative z-50 max-h-96 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
	position: n,
	...i,
	children: [
		/* @__PURE__ */ l(J, {}),
		/* @__PURE__ */ l(h.Viewport, {
			className: r("p-1", n === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children: t
		}),
		/* @__PURE__ */ l(Y, {})
	]
}) }));
Oe.displayName = h.Content.displayName;
var ke = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(h.Label, {
	ref: n,
	className: r("px-2 py-1.5 text-sm font-semibold", e),
	...t
}));
ke.displayName = h.Label.displayName;
var Ae = s.forwardRef(({ className: e, children: t, ...n }, i) => /* @__PURE__ */ u(h.Item, {
	ref: i,
	className: r("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", e),
	...n,
	children: [/* @__PURE__ */ l("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ l(h.ItemIndicator, { children: /* @__PURE__ */ l(ce, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ l(h.ItemText, { children: t })]
}));
Ae.displayName = h.Item.displayName;
var je = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(h.Separator, {
	ref: n,
	className: r("-mx-1 my-1 h-px bg-muted", e),
	...t
}));
je.displayName = h.Separator.displayName;
//#endregion
//#region src/ui/separator.tsx
var Me = s.forwardRef(({ className: e, orientation: t = "horizontal", decorative: n = !0, ...i }, a) => /* @__PURE__ */ l(g.Root, {
	ref: a,
	decorative: n,
	orientation: t,
	className: r("shrink-0 bg-border", t === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", e),
	...i
}));
Me.displayName = g.Root.displayName;
//#endregion
//#region src/ui/sheet.tsx
var Ne = f.Root, Pe = f.Trigger, Fe = f.Close, Ie = f.Portal, X = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Overlay, {
	className: r("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0", e),
	...t,
	ref: n
}));
X.displayName = f.Overlay.displayName;
var Le = x("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
}), Z = s.forwardRef(({ side: e = "right", className: t, children: n, ...i }, a) => /* @__PURE__ */ u(Ie, { children: [/* @__PURE__ */ l(X, {}), /* @__PURE__ */ u(f.Content, {
	ref: a,
	className: r(Le({ side: e }), t),
	...i,
	children: [n, /* @__PURE__ */ u(f.Close, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ l(o, { className: "h-4 w-4" }), /* @__PURE__ */ l("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
Z.displayName = f.Content.displayName;
var Re = ({ className: e, ...t }) => /* @__PURE__ */ l("div", {
	className: r("flex flex-col space-y-2 text-center sm:text-left", e),
	...t
});
Re.displayName = "SheetHeader";
var ze = ({ className: e, ...t }) => /* @__PURE__ */ l("div", {
	className: r("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", e),
	...t
});
ze.displayName = "SheetFooter";
var Q = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Title, {
	ref: n,
	className: r("text-lg font-semibold text-foreground", e),
	...t
}));
Q.displayName = f.Title.displayName;
var Be = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(f.Description, {
	ref: n,
	className: r("text-sm text-muted-foreground", e),
	...t
}));
Be.displayName = f.Description.displayName;
//#endregion
//#region src/ui/skeleton.tsx
function Ve({ className: e, ...t }) {
	return /* @__PURE__ */ l("div", {
		className: r("animate-pulse rounded-md bg-muted", e),
		...t
	});
}
//#endregion
//#region src/ui/table.tsx
var He = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("div", {
	className: "relative w-full overflow-auto",
	children: /* @__PURE__ */ l("table", {
		ref: n,
		className: r("w-full caption-bottom text-sm", e),
		...t
	})
}));
He.displayName = "Table";
var Ue = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("thead", {
	ref: n,
	className: r("[&_tr]:border-b", e),
	...t
}));
Ue.displayName = "TableHeader";
var We = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("tbody", {
	ref: n,
	className: r("[&_tr:last-child]:border-0", e),
	...t
}));
We.displayName = "TableBody";
var Ge = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("tfoot", {
	ref: n,
	className: r("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", e),
	...t
}));
Ge.displayName = "TableFooter";
var Ke = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("tr", {
	ref: n,
	className: r("border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted", e),
	...t
}));
Ke.displayName = "TableRow";
var qe = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("th", {
	ref: n,
	className: r("h-10 px-2 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0", e),
	...t
}));
qe.displayName = "TableHead";
var Je = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("td", {
	ref: n,
	className: r("p-2 align-middle [&:has([role=checkbox])]:pr-0", e),
	...t
}));
Je.displayName = "TableCell";
var Ye = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l("caption", {
	ref: n,
	className: r("mt-4 text-sm text-muted-foreground", e),
	...t
}));
Ye.displayName = "TableCaption";
//#endregion
//#region src/ui/tabs.tsx
var Xe = _.Root, Ze = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(_.List, {
	ref: n,
	className: r("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", e),
	...t
}));
Ze.displayName = _.List.displayName;
var Qe = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(_.Trigger, {
	ref: n,
	className: r("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", e),
	...t
}));
Qe.displayName = _.Trigger.displayName;
var $e = s.forwardRef(({ className: e, ...t }, n) => /* @__PURE__ */ l(_.Content, {
	ref: n,
	className: r("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", e),
	...t
}));
$e.displayName = _.Content.displayName;
//#endregion
//#region src/ui/tooltip.tsx
var et = v.Provider, tt = v.Root, nt = v.Trigger, rt = s.forwardRef(({ className: e, sideOffset: t = 4, ...n }, i) => /* @__PURE__ */ l(v.Portal, { children: /* @__PURE__ */ l(v.Content, {
	ref: i,
	sideOffset: t,
	className: r("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
	...n
}) }));
rt.displayName = v.Content.displayName;
//#endregion
//#region src/ui/gymcare-mark.tsx
function it({ className: e }) {
	return /* @__PURE__ */ l("svg", {
		className: e,
		viewBox: "0 0 100 100",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ l("path", { d: "M63.57 0 L23.96 5.13 L0 36.43 L5.13 76.04 L36.43 100 L76.04 94.87 L100 63.57 L98.04 47.68 L56.48 53.06 L56.23 54.28 L56.97 58.68 L62.59 59.66 L63.57 60.15 L64.79 61.61 L64.55 62.35 L60.15 66.26 L56.72 67.97 L53.06 68.95 L46.94 68.95 L41.56 67.24 L38.14 65.04 L34.96 61.86 L33.01 58.92 L31.54 55.26 L30.81 51.34 L31.05 46.70 L32.52 42.05 L34.96 38.14 L38.14 34.96 L41.08 33.01 L44.74 31.54 L48.66 30.81 L51.34 30.81 L55.26 31.54 L58.92 33.01 L61.86 34.96 L65.04 38.14 L66.99 41.08 L67.97 43.52 L97.07 39.85 L94.87 23.96 Z" })
	});
}
//#endregion
//#region src/layout/sidebar.tsx
function $({ groups: e, activeHref: t, onNavigate: n, brandTitle: i = "GYMCARE", brandSubtitle: a = "ACADEMY · PANEL", header: o, footer: s, className: c }) {
	return /* @__PURE__ */ u("div", {
		className: r("flex h-full flex-col bg-black text-white", c),
		children: [
			/* @__PURE__ */ u("div", {
				className: "flex items-center gap-3 px-6 pb-6 pt-7",
				children: [/* @__PURE__ */ l(it, { className: "size-7.5 flex-none text-white" }), /* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("div", {
					className: "text-[15px] font-black tracking-[0.14em]",
					children: i
				}), /* @__PURE__ */ l("div", {
					className: "text-[11px] font-bold tracking-[0.1em] text-[#D5FE4C]",
					children: a
				})] })]
			}),
			o,
			/* @__PURE__ */ l("nav", {
				className: "flex flex-1 flex-col gap-0.5 overflow-y-auto px-3 pb-6",
				children: e.map((e) => /* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("div", {
					className: "px-3 pb-2 pt-3.5 text-[10px] font-bold tracking-[0.14em] text-[#6C7075]",
					children: e.title
				}), e.items.map((e) => {
					let i = e.active || t != null && e.href === t, a = e.href ? "a" : "button", o = e.icon;
					return /* @__PURE__ */ u(a, {
						href: e.href,
						onClick: () => n?.(e),
						className: r("flex w-full items-center justify-between rounded-lg px-3 py-2.25 text-left text-[14px] font-bold", e.indent ? "pl-6 font-normal" : "", i ? "bg-[#1C1C1C] text-[#D5FE4C]" : "text-[#9AA0A6] hover:bg-[#151515] hover:text-white"),
						children: [/* @__PURE__ */ u("span", {
							className: "flex min-w-0 items-center gap-2",
							children: [o ? /* @__PURE__ */ l(o, { className: "size-4 flex-none" }) : null, /* @__PURE__ */ l("span", {
								className: "truncate",
								children: e.label
							})]
						}), e.badge ? /* @__PURE__ */ l("span", {
							className: "rounded-full bg-[#D5FE4C] px-2 py-0.5 text-[10px] font-black text-black",
							children: e.badge
						}) : null]
					}, e.label);
				})] }, e.title))
			}),
			s
		]
	});
}
//#endregion
//#region src/layout/app-shell.tsx
function at({ groups: e, activeHref: t, onNavigate: n, brandTitle: i, brandSubtitle: a, topbar: o, children: s, sidebarHeader: c, sidebarFooter: d, onMenuClick: f, className: p }) {
	let m = /* @__PURE__ */ l($, {
		groups: e,
		activeHref: t,
		onNavigate: n,
		brandTitle: i,
		brandSubtitle: a,
		header: c,
		footer: d
	});
	return /* @__PURE__ */ u("div", {
		className: r("flex min-h-dvh bg-[#F4F5F6] dark:bg-[#0b1220]", p),
		children: [/* @__PURE__ */ l("aside", {
			className: "sticky top-0 hidden h-dvh w-[252px] flex-none md:block",
			children: m
		}), /* @__PURE__ */ u("div", {
			className: "flex min-w-0 flex-1 flex-col",
			children: [/* @__PURE__ */ u("header", {
				className: "sticky top-0 z-30 flex items-center gap-4 border-b border-[#E4E6E8] bg-[#F4F5F6]/92 px-6 py-4 backdrop-blur dark:border-[#334155] dark:bg-[#0b1220]/92 md:px-8",
				children: [/* @__PURE__ */ u(Ne, { children: [/* @__PURE__ */ l(Pe, {
					asChild: !0,
					children: /* @__PURE__ */ l(w, {
						variant: "ghost",
						size: "icon",
						onClick: f,
						"aria-label": "Abrir menu",
						className: "text-[#3D4145] hover:text-black md:hidden",
						children: /* @__PURE__ */ l(pe, { className: "size-5" })
					})
				}), /* @__PURE__ */ u(Z, {
					side: "left",
					className: "w-[252px] bg-black p-0",
					children: [/* @__PURE__ */ l(Q, {
						className: "sr-only",
						children: "Menu"
					}), m]
				})] }), /* @__PURE__ */ l("div", {
					className: "min-w-0 flex-1",
					children: o
				})]
			}), /* @__PURE__ */ l("main", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ l("div", {
					className: "p-8",
					children: s
				})
			})]
		})]
	});
}
//#endregion
//#region src/layout/page-header.tsx
function ot({ title: e, description: t, actions: n, breadcrumbs: i, className: a }) {
	return /* @__PURE__ */ u("div", {
		className: r("flex flex-col gap-2", a),
		children: [i && i.length > 0 ? /* @__PURE__ */ l("nav", {
			className: "flex items-center gap-1 text-sm text-muted-foreground",
			children: i.map((e, t) => {
				let n = t === i.length - 1;
				return /* @__PURE__ */ u(s.Fragment, { children: [t > 0 ? /* @__PURE__ */ l("span", { children: "/" }) : null, e.href && !n ? /* @__PURE__ */ l("a", {
					href: e.href,
					className: "transition-colors hover:text-foreground",
					children: e.label
				}) : /* @__PURE__ */ l("span", {
					className: n ? "font-medium text-foreground" : void 0,
					children: e.label
				})] }, e.label);
			})
		}) : null, /* @__PURE__ */ u("div", {
			className: "flex flex-wrap items-start justify-between gap-4",
			children: [/* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("h1", {
				className: "text-xl font-black tracking-tight",
				children: e
			}), t ? /* @__PURE__ */ l("p", {
				className: "mt-1 text-[13px] text-[#5F6469]",
				children: t
			}) : null] }), n ? /* @__PURE__ */ l("div", {
				className: "flex items-center gap-2",
				children: n
			}) : null]
		})]
	});
}
//#endregion
//#region src/layout/topbar.tsx
function st({ crumb: e, saved: t, actions: n, className: i }) {
	return /* @__PURE__ */ u("div", {
		className: r("flex min-w-0 items-center gap-5", i),
		children: [
			/* @__PURE__ */ l("div", {
				style: {
					flex: 1,
					minWidth: 0,
					fontSize: 13,
					fontWeight: 700
				},
				className: "text-[#5F6469] dark:text-[#9AA0A6]",
				children: e
			}),
			t ? /* @__PURE__ */ u("div", {
				className: "flex items-center gap-1.5 rounded-full border border-[#E4E6E8] bg-white px-3 py-1.5 text-xs font-medium text-[#3D4145] dark:border-[#334155] dark:bg-[#1e293b] dark:text-[#cbd5e1]",
				children: [/* @__PURE__ */ l("span", { className: "size-1.5 rounded-full bg-[#06E785]" }), t]
			}) : null,
			n ? /* @__PURE__ */ l("div", {
				className: "flex items-center gap-2",
				children: n
			}) : null
		]
	});
}
//#endregion
//#region src/dashboard/activity-feed.tsx
function ct({ items: e, className: t }) {
	return e.length === 0 ? /* @__PURE__ */ l("p", {
		className: "py-6 text-center text-[13px] text-[#8A9096]",
		children: "Nenhuma atividade recente ainda."
	}) : /* @__PURE__ */ l("ul", {
		className: r("flex flex-col", t),
		children: e.map((e, t) => /* @__PURE__ */ u("li", {
			className: "flex items-start gap-3 border-b border-[#F0F1F2] py-3 last:border-b-0",
			children: [/* @__PURE__ */ l("span", {
				className: "mt-1.5 size-2 flex-none rounded-full",
				style: { backgroundColor: e.cor },
				"aria-hidden": !0
			}), /* @__PURE__ */ u("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ u("p", {
					className: "text-[13px] leading-snug text-[#3D4145]",
					children: [
						/* @__PURE__ */ l("span", {
							className: "font-bold",
							children: e.quem
						}),
						" ",
						/* @__PURE__ */ l("span", {
							className: "text-[#5F6469]",
							children: e.oque
						})
					]
				}), /* @__PURE__ */ l("p", {
					className: "mt-0.5 text-[11px] text-[#8A9096]",
					children: e.quando
				})]
			})]
		}, `${e.quem}-${e.quando}-${t}`))
	});
}
//#endregion
//#region src/dashboard/bar-chart.tsx
function lt({ data: e, colors: t = ["#3168A9"], height: n = 180, className: i }) {
	let a = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ l("div", {
		className: r("w-full", i),
		children: /* @__PURE__ */ l("div", {
			className: "flex items-end justify-between gap-2",
			style: { height: n },
			children: e.map((e, n) => /* @__PURE__ */ u("div", {
				className: "flex h-full flex-1 flex-col items-center justify-end gap-2",
				children: [/* @__PURE__ */ l("div", {
					className: "flex w-full flex-1 items-end",
					children: /* @__PURE__ */ l("div", {
						className: "w-full rounded-t-md transition-all duration-500",
						style: {
							height: `${Math.max(e.value / a * 100, 2)}%`,
							backgroundColor: t[n % t.length]
						},
						title: `${e.label}: ${e.value}`
					})
				}), /* @__PURE__ */ l("span", {
					className: "text-[11px] font-bold text-[#6B7075]",
					children: e.label
				})]
			}, e.label))
		})
	});
}
//#endregion
//#region src/dashboard/pagination.tsx
function ut(e, t) {
	if (t <= 7) return Array.from({ length: t }, (e, t) => t + 1);
	let n = [1];
	e > 3 && n.push("...");
	let r = Math.max(2, e - 1), i = Math.min(t - 1, e + 1);
	for (let e = r; e <= i; e++) n.push(e);
	return e < t - 2 && n.push("..."), n.push(t), n;
}
function dt({ page: e, totalPages: n, onChange: a, className: o }) {
	if (n <= 1) return null;
	let s = ut(e, n);
	return /* @__PURE__ */ u("div", {
		className: r("flex items-center justify-between gap-2", o),
		children: [
			/* @__PURE__ */ l(w, {
				variant: "outline",
				size: "icon",
				disabled: e <= 1,
				onClick: () => a(e - 1),
				"aria-label": "Página anterior",
				children: /* @__PURE__ */ l(t, {})
			}),
			/* @__PURE__ */ l("div", {
				className: "flex items-center gap-1",
				children: s.map((t, n) => t === "..." ? /* @__PURE__ */ l("span", {
					className: "px-1 text-sm text-muted-foreground",
					children: "..."
				}, `ellipsis-${n}`) : /* @__PURE__ */ l("button", {
					onClick: () => a(t),
					className: r("size-9 rounded-lg border border-[#D7DBDE] text-[13px] font-bold transition-colors", t === e ? "border-black bg-black text-white" : "bg-white hover:bg-[#EDEFF1]"),
					children: t
				}, t))
			}),
			/* @__PURE__ */ l(w, {
				variant: "outline",
				size: "icon",
				disabled: e >= n,
				onClick: () => a(e + 1),
				"aria-label": "Próxima página",
				children: /* @__PURE__ */ l(i, {})
			})
		]
	});
}
//#endregion
//#region src/dashboard/empty-state.tsx
function ft({ icon: e = de, title: t, description: n, action: i, className: a }) {
	return /* @__PURE__ */ u("div", {
		className: r("flex flex-col items-center justify-center gap-3 py-12 text-center", a),
		children: [
			/* @__PURE__ */ l("div", {
				className: "h-12 w-12 rounded-full bg-[#EDEFF1] p-3 text-[#8A9096]",
				children: /* @__PURE__ */ l(e, { className: "h-full w-full" })
			}),
			/* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("p", {
				className: "text-[15px] font-bold",
				children: t
			}), n && /* @__PURE__ */ l("p", {
				className: "mx-auto mt-1 max-w-sm text-[13px] text-[#5F6469]",
				children: n
			})] }),
			i && /* @__PURE__ */ l("div", {
				className: "mt-1",
				children: i
			})
		]
	});
}
//#endregion
//#region src/dashboard/data-table.tsx
var pt = {
	left: "text-left",
	center: "text-center",
	right: "text-right"
};
function mt({ columns: e, data: t, searchable: i = !1, searchKeys: a, searchPlaceholder: o = "Buscar...", pageSize: d = 10, onRowClick: f, emptyState: p, className: m }) {
	let [h, g] = s.useState(""), [_, v] = s.useState(1), y = s.useMemo(() => {
		let e = h.trim().toLowerCase();
		return e ? t.filter((t) => a && a.length > 0 ? a.some((n) => String(t[n] ?? "").toLowerCase().includes(e)) : JSON.stringify(t).toLowerCase().includes(e)) : t;
	}, [
		t,
		h,
		a
	]), b = Math.max(1, Math.ceil(y.length / d)), x = Math.min(_, b), S = s.useMemo(() => {
		let e = (x - 1) * d;
		return y.slice(e, e + d);
	}, [
		y,
		x,
		d
	]), C = s.useCallback((e) => {
		v(Math.min(Math.max(1, e), b));
	}, [b]);
	return /* @__PURE__ */ u("div", {
		className: r("", m),
		children: [i && /* @__PURE__ */ u("div", {
			className: "relative mb-4",
			children: [/* @__PURE__ */ l(n, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ l(q, {
				value: h,
				onChange: (e) => {
					g(e.target.value), v(1);
				},
				placeholder: o,
				className: "pl-9"
			})]
		}), y.length === 0 ? p ?? /* @__PURE__ */ l(ft, {
			title: "Nenhum resultado",
			description: "Tente ajustar a busca ou o filtro aplicado."
		}) : /* @__PURE__ */ u(c, { children: [/* @__PURE__ */ l("div", {
			className: "overflow-x-auto",
			children: /* @__PURE__ */ u("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", {
					className: "border-b bg-[#F7F8F9] text-left text-xs text-[#6B7075]",
					children: e.map((e) => /* @__PURE__ */ l("th", {
						className: r("px-4 py-2.5 font-medium", pt[e.align ?? "left"], e.className),
						children: e.header
					}, e.key))
				}) }), /* @__PURE__ */ l("tbody", { children: S.map((t, n) => /* @__PURE__ */ l("tr", {
					onClick: f ? () => f(t) : void 0,
					className: r("border-b border-[#F0F1F2] last:border-b-0 hover:bg-[#FAFBFB]", f && "cursor-pointer"),
					children: e.map((e) => /* @__PURE__ */ l("td", {
						className: r("px-4 py-2.5", pt[e.align ?? "left"], e.className),
						children: e.accessor ? e.accessor(t) : String(t[e.key] ?? "")
					}, e.key))
				}, n)) })]
			})
		}), b > 1 && /* @__PURE__ */ l("div", {
			className: "mt-4",
			children: /* @__PURE__ */ l(dt, {
				page: x,
				totalPages: b,
				onChange: C
			})
		})] })]
	});
}
//#endregion
//#region src/dashboard/donut-chart.tsx
function ht({ data: e, size: t = 168, thickness: n = 24, className: i }) {
	let a = e.reduce((e, t) => e + t.value, 0), o = (t - n) / 2, s = 2 * Math.PI * o, c = t / 2, d = 0;
	return /* @__PURE__ */ u("div", {
		className: r("flex items-center gap-6", i),
		children: [/* @__PURE__ */ u("div", {
			className: "relative flex-none",
			style: {
				width: t,
				height: t
			},
			children: [/* @__PURE__ */ u("svg", {
				width: t,
				height: t,
				viewBox: `0 0 ${t} ${t}`,
				children: [/* @__PURE__ */ l("circle", {
					cx: c,
					cy: c,
					r: o,
					fill: "none",
					stroke: "#EDEFF1",
					strokeWidth: n
				}), a > 0 && e.map((e) => {
					let t = e.value / a * s, r = d;
					return d += t, /* @__PURE__ */ l("circle", {
						cx: c,
						cy: c,
						r: o,
						fill: "none",
						stroke: e.color,
						strokeWidth: n,
						strokeDasharray: `${t} ${s - t}`,
						strokeDashoffset: -r,
						transform: `rotate(-90 ${c} ${c})`
					}, e.label);
				})]
			}), /* @__PURE__ */ u("div", {
				className: "absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ l("span", {
					className: "text-2xl font-black",
					children: a
				}), /* @__PURE__ */ l("span", {
					className: "text-[11px] font-bold text-[#6B7075]",
					children: "total"
				})]
			})]
		}), /* @__PURE__ */ l("div", {
			className: "flex flex-col gap-2",
			children: e.map((e) => /* @__PURE__ */ u("div", {
				className: "flex items-center gap-2",
				children: [
					/* @__PURE__ */ l("span", {
						className: "size-2.5 rounded-sm",
						style: { backgroundColor: e.color }
					}),
					/* @__PURE__ */ l("span", {
						className: "text-[13px] font-bold text-[#3D4145]",
						children: e.label
					}),
					/* @__PURE__ */ l("span", {
						className: "text-[13px] font-bold text-[#6B7075]",
						children: e.value
					})
				]
			}, e.label))
		})]
	});
}
//#endregion
//#region src/dashboard/hero-panel.tsx
function gt({ title: e, lime: t, description: n, stats: i, actions: a, className: o }) {
	return /* @__PURE__ */ u("div", {
		className: r("rounded-2xl bg-black p-8 text-white md:p-9", o),
		children: [/* @__PURE__ */ u("div", {
			className: "flex flex-wrap items-end justify-between gap-6",
			children: [/* @__PURE__ */ u("div", {
				className: "max-w-xl",
				children: [/* @__PURE__ */ u("h2", {
					className: "text-2xl font-black leading-tight md:text-[28px]",
					children: [e, t ? /* @__PURE__ */ u(c, { children: [" ", /* @__PURE__ */ l("span", {
						className: "bg-[#D5FE4C] px-1.5 text-black",
						children: t
					})] }) : null]
				}), n ? /* @__PURE__ */ l("p", {
					className: "mt-3 text-[13px] leading-relaxed text-[#9AA0A6]",
					children: n
				}) : null]
			}), a ? /* @__PURE__ */ l("div", {
				className: "flex items-center gap-2",
				children: a
			}) : null]
		}), /* @__PURE__ */ l("div", {
			className: "mt-8 grid grid-cols-2 gap-6 border-t border-[#1C1C1C] pt-6 md:grid-cols-4",
			children: i.map((e) => /* @__PURE__ */ u("div", { children: [/* @__PURE__ */ l("div", {
				className: "text-3xl font-black tracking-tight text-[#D5FE4C]",
				children: e.value
			}), /* @__PURE__ */ l("div", {
				className: "mt-1 text-[11px] font-bold tracking-[0.08em] text-[#8A9096]",
				children: e.label
			})] }, e.label))
		})]
	});
}
//#endregion
//#region src/dashboard/line-chart.tsx
function _t({ data: e, color: t = "#3168A9", height: n = 180, className: i }) {
	if (e.length < 2) return null;
	let a = Math.max(...e.map((e) => e.value), 1), o = 100 / (e.length - 1), s = e.map((e, t) => `${(t * o).toFixed(2)},${(100 - e.value / a * 100).toFixed(2)}`).join(" ");
	return /* @__PURE__ */ u("div", {
		className: r("w-full", i),
		children: [/* @__PURE__ */ u("div", {
			className: "relative w-full",
			style: { height: n },
			children: [/* @__PURE__ */ u("svg", {
				viewBox: "0 0 100 100",
				preserveAspectRatio: "none",
				className: "absolute inset-0 h-full w-full overflow-visible",
				children: [/* @__PURE__ */ l("path", {
					d: `M0,100 L${s.split(" ").map((e) => e.replace(",", ",")).join(" L")} L100,100 Z`,
					fill: t,
					opacity: "0.12"
				}), /* @__PURE__ */ l("polyline", {
					points: s,
					fill: "none",
					stroke: t,
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					vectorEffect: "non-scaling-stroke"
				})]
			}), e.map((e, n) => /* @__PURE__ */ l("span", {
				className: "absolute -translate-x-1/2 -translate-y-1/2",
				style: {
					left: `${(n * o).toFixed(2)}%`,
					top: `${(100 - e.value / a * 100).toFixed(2)}%`
				},
				title: `${e.label}: ${e.value}`,
				children: /* @__PURE__ */ l("span", {
					className: "block size-2 rounded-full border-2 border-white",
					style: { backgroundColor: t }
				})
			}, e.label))]
		}), /* @__PURE__ */ l("div", {
			className: "mt-2 flex justify-between",
			children: e.map((e) => /* @__PURE__ */ l("span", {
				className: "text-[11px] font-bold text-[#6B7075]",
				children: e.label
			}, e.label))
		})]
	});
}
//#endregion
//#region src/dashboard/mock-map.tsx
var vt = [
	{
		name: "São Paulo",
		x: 52,
		y: 62,
		value: 42
	},
	{
		name: "Rio de Janeiro",
		x: 64,
		y: 66,
		value: 18
	},
	{
		name: "Belo Horizonte",
		x: 56,
		y: 50,
		value: 12
	},
	{
		name: "Curitiba",
		x: 44,
		y: 72,
		value: 8
	},
	{
		name: "Porto Alegre",
		x: 40,
		y: 84,
		value: 6
	},
	{
		name: "Salvador",
		x: 68,
		y: 38,
		value: 5
	},
	{
		name: "Recife",
		x: 76,
		y: 26,
		value: 4
	},
	{
		name: "Fortaleza",
		x: 72,
		y: 16,
		value: 3
	},
	{
		name: "Manaus",
		x: 24,
		y: 18,
		value: 2
	},
	{
		name: "Brasília",
		x: 46,
		y: 40,
		value: 10
	}
];
function yt({ points: e = vt, height: t = 260, className: n }) {
	let i = Math.max(...e.map((e) => e.value), 1);
	return /* @__PURE__ */ u("div", {
		className: r("relative w-full overflow-hidden rounded-xl border border-[#E4E6E8] bg-[#F0F6FC]", n),
		style: { height: t },
		children: [/* @__PURE__ */ u("svg", {
			className: "absolute inset-0 h-full w-full",
			"aria-hidden": !0,
			children: [
				/* @__PURE__ */ l("defs", { children: /* @__PURE__ */ l("pattern", {
					id: "mockmap-dots",
					width: "22",
					height: "22",
					patternUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ l("circle", {
						cx: "2",
						cy: "2",
						r: "1.4",
						fill: "#C9DCEF"
					})
				}) }),
				/* @__PURE__ */ l("rect", {
					width: "100%",
					height: "100%",
					fill: "url(#mockmap-dots)"
				}),
				/* @__PURE__ */ l("path", {
					d: "M10,200 C160,180 300,60 520,90",
					fill: "none",
					stroke: "#C9DCEF",
					strokeWidth: "2",
					strokeDasharray: "6 8"
				}),
				/* @__PURE__ */ l("path", {
					d: "M30,40 C180,70 320,220 500,180",
					fill: "none",
					stroke: "#C9DCEF",
					strokeWidth: "2",
					strokeDasharray: "6 8"
				})
			]
		}), e.map((e) => {
			let t = 10 + e.value / i * 22;
			return /* @__PURE__ */ l("div", {
				className: "group absolute -translate-x-1/2 -translate-y-full",
				style: {
					left: `${e.x}%`,
					top: `${e.y}%`
				},
				children: /* @__PURE__ */ u("div", {
					className: "flex flex-col items-center",
					children: [/* @__PURE__ */ u("span", {
						className: "whitespace-nowrap rounded bg-black px-1.5 py-0.5 text-[10px] font-bold text-[#D5FE4C] opacity-0 transition-opacity group-hover:opacity-100",
						children: [
							e.name,
							" · ",
							e.value
						]
					}), /* @__PURE__ */ l(fe, {
						className: "text-[#3168A9] drop-shadow-sm",
						style: {
							width: t,
							height: t
						},
						fill: "#3168A9",
						stroke: "#fff"
					})]
				})
			}, e.name);
		})]
	});
}
//#endregion
//#region src/dashboard/stat-card.tsx
var bt = {
	blue: "bg-[#3168A9]/10 text-[#3168A9]",
	lime: "bg-[#D5FE4C] text-[#14210A]",
	purple: "bg-[#8142E5]/10 text-[#8142E5]",
	green: "bg-[#06E785]/15 text-[#047857]",
	amber: "bg-[#D97706]/10 text-[#D97706]"
};
function xt({ title: e, value: t, icon: n, tone: i = "blue", trend: a, description: o, footer: s, className: c }) {
	return /* @__PURE__ */ u(T, {
		className: r("", c),
		children: [
			/* @__PURE__ */ u(E, {
				className: "flex flex-row items-center justify-between space-y-0",
				children: [/* @__PURE__ */ l(D, {
					className: "text-[13px] font-bold text-[#6B7075]",
					children: e
				}), n && /* @__PURE__ */ l("div", {
					className: r("rounded-lg p-2", bt[i]),
					children: /* @__PURE__ */ l(n, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ u(O, { children: [/* @__PURE__ */ u("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ l("span", {
					className: "text-3xl font-black tracking-tight",
					children: t
				}), a && /* @__PURE__ */ u("span", {
					className: r("inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium", a.positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"),
					children: [a.positive ? /* @__PURE__ */ l(se, { className: "h-3 w-3" }) : /* @__PURE__ */ l(oe, { className: "h-3 w-3" }), a.value]
				})]
			}), o && /* @__PURE__ */ l("p", {
				className: "mt-1 text-[13px] text-[#5F6469]",
				children: o
			})] }),
			s && /* @__PURE__ */ l(k, {
				className: "border-t px-6 py-4 text-sm text-muted-foreground",
				children: s
			})
		]
	});
}
//#endregion
//#region src/dashboard/status-badge.tsx
var St = {
	success: "bg-[#06E785] text-[#00301B]",
	warning: "bg-[#FFF3C4] text-[#6B4E00]",
	error: "bg-[#FDE2E1] text-[#B42318]",
	info: "bg-[#DFEBF8] text-[#27568C]",
	neutral: "bg-[#EDEFF1] text-[#3D4145]"
};
function Ct({ label: e, tone: t = "neutral", dot: n = !1, className: i }) {
	return /* @__PURE__ */ u("span", {
		className: r("inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-black", St[t], i),
		children: [n && /* @__PURE__ */ l("span", { className: "h-1.5 w-1.5 rounded-full bg-current" }), e]
	});
}
//#endregion
export { ct as ActivityFeed, C as Alert, te as AlertDescription, ee as AlertTitle, at as AppShell, re as Badge, lt as BarChart, w as Button, T as Card, O as CardContent, ae as CardDescription, k as CardFooter, E as CardHeader, D as CardTitle, mt as DataTable, me as Dialog, ge as DialogClose, N as DialogContent, L as DialogDescription, F as DialogFooter, P as DialogHeader, M as DialogOverlay, j as DialogPortal, I as DialogTitle, he as DialogTrigger, ht as DonutChart, _e as DropdownMenu, H as DropdownMenuCheckboxItem, B as DropdownMenuContent, ye as DropdownMenuGroup, V as DropdownMenuItem, W as DropdownMenuLabel, be as DropdownMenuPortal, Se as DropdownMenuRadioGroup, U as DropdownMenuRadioItem, G as DropdownMenuSeparator, K as DropdownMenuShortcut, xe as DropdownMenuSub, z as DropdownMenuSubContent, R as DropdownMenuSubTrigger, ve as DropdownMenuTrigger, ft as EmptyState, it as GymcareMark, gt as HeroPanel, q as Input, Ce as Label, _t as LineChart, yt as MockMap, ot as PageHeader, dt as Pagination, we as Select, Oe as SelectContent, Te as SelectGroup, Ae as SelectItem, ke as SelectLabel, Y as SelectScrollDownButton, J as SelectScrollUpButton, je as SelectSeparator, De as SelectTrigger, Ee as SelectValue, Me as Separator, Ne as Sheet, Fe as SheetClose, Z as SheetContent, Be as SheetDescription, ze as SheetFooter, Re as SheetHeader, X as SheetOverlay, Ie as SheetPortal, Q as SheetTitle, Pe as SheetTrigger, $ as Sidebar, Ve as Skeleton, xt as StatCard, Ct as StatusBadge, He as Table, We as TableBody, Ye as TableCaption, Je as TableCell, Ge as TableFooter, qe as TableHead, Ue as TableHeader, Ke as TableRow, Xe as Tabs, $e as TabsContent, Ze as TabsList, Qe as TabsTrigger, tt as Tooltip, rt as TooltipContent, et as TooltipProvider, nt as TooltipTrigger, st as Topbar, ne as badgeVariants, ie as buttonVariants, r as cn };

//# sourceMappingURL=index.js.map