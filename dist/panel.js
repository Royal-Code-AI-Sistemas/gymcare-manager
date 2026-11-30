import { a as e, i as t, n, o as r, r as i, t as a } from "./x-C3F4d3vt.js";
import { Fragment as o, createContext as s, useCallback as c, useContext as l, useEffect as u, useId as d, useMemo as f, useRef as p, useState as m } from "react";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { createPortal as v } from "react-dom";
var y = e("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]), b = e("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), x = e("log-out", [
	["path", {
		d: "m16 17 5-5-5-5",
		key: "1bji2h"
	}],
	["path", {
		d: "M21 12H9",
		key: "dn1m92"
	}],
	["path", {
		d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
		key: "1uf3rs"
	}]
]), ee = {
	primario: "gc-btn-primary bg-gc-roxo text-white font-bold",
	secundario: "gc-btn-white border border-gc-borda bg-white text-gc-ink font-bold",
	escuro: "gc-btn-dark bg-gc-ink text-white font-bold",
	destrutivo: "gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold",
	fantasma: "bg-transparent text-gc-texto-medio font-bold hover:bg-gc-lavanda",
	lime: "gc-btn-primary bg-gc-roxo text-white font-bold",
	blue: "gc-btn-primary bg-gc-roxo text-white font-bold",
	white: "gc-btn-white border border-gc-borda bg-white text-gc-ink font-bold",
	outlineDark: "gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold",
	dangerInvert: "gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold"
}, te = "bg-gc-cinza! text-gc-texto-fraco! border-transparent! cursor-not-allowed", S = {
	sm: "h-9 px-4 text-[13px]",
	md: "h-11 px-5 text-sm",
	lg: "h-12 px-6 text-[15px]"
};
function C({ variante: e = "secundario", tamanho: t = "md", className: n, disabled: i, ...a }) {
	return /* @__PURE__ */ g("button", {
		type: "button",
		disabled: i,
		className: r("inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition", "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gc-roxo", S[t], ee[e], i && te, n),
		...a
	});
}
//#endregion
//#region src/panel/ui/badge.tsx
var ne = {
	roxo: "bg-gc-lavanda text-gc-roxo",
	lime: "bg-gc-lima text-gc-lima-ink",
	verde: "bg-gc-verde text-gc-verde-ink",
	cinza: "bg-gc-cinza text-gc-texto-medio",
	conquista: "bg-gc-roxo-conquista-bg text-gc-roxo-conquista border border-gc-roxo-conquista-linha",
	azul: "bg-gc-lavanda text-gc-roxo",
	preto: "bg-gc-roxo text-white"
};
function re({ tom: e, children: t, className: n }) {
	return /* @__PURE__ */ g("span", {
		className: r("inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] uppercase", ne[e], n),
		children: t
	});
}
//#endregion
//#region src/panel/ui/card.tsx
function w({ children: e, className: t, padding: n = !0, hover: i = !1, as: a = "div" }) {
	return /* @__PURE__ */ g(a, {
		className: r("rounded-[22px] border border-gc-borda bg-white", n && "p-5", i && "transition hover:gc-sombra-hover", t),
		children: e
	});
}
function T({ titulo: e, acao: t, className: n }) {
	return /* @__PURE__ */ _("div", {
		className: r("mb-4 flex items-center justify-between gap-3", n),
		children: [/* @__PURE__ */ g("h3", {
			className: "text-lg leading-[1.4] font-bold text-gc-ink",
			children: e
		}), t]
	});
}
function E({ children: e, className: t }) {
	return /* @__PURE__ */ g("h2", {
		className: r("text-sm leading-[1.4] font-bold tracking-[0.02em] text-gc-roxo uppercase", t),
		children: e
	});
}
//#endregion
//#region src/panel/ui/progress-bar.tsx
function D({ valor: e, tom: t = "roxo", altura: n = 6, className: i }) {
	let a = Math.max(0, Math.min(100, e)), o = t === "lima" ? "bg-gc-lima" : t === "verde" ? "bg-gc-verde" : "bg-gc-roxo";
	return /* @__PURE__ */ g("div", {
		className: r("overflow-hidden rounded-md bg-gc-cinza", n === 10 ? "h-2.5" : n === 5 ? "h-[5px]" : "h-1.5", i),
		role: "progressbar",
		"aria-valuenow": a,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		children: /* @__PURE__ */ g("div", {
			className: r("h-full rounded-md", o),
			style: { width: `${a}%` }
		})
	});
}
//#endregion
//#region src/panel/ui/stat-card.tsx
function ie({ rotulo: e, valor: t, sub: n, tom: i = "lavanda", barra: a, className: o }) {
	let s = i === "roxo" || i === "azul";
	return /* @__PURE__ */ _("div", {
		className: r("rounded-2xl p-4", i === "lavanda" && "bg-gc-lavanda", i === "branco" && "border border-gc-borda bg-white", s && "bg-gc-roxo text-white", o),
		children: [
			/* @__PURE__ */ g("div", {
				className: r("text-xs leading-[1.4]", s ? "text-[#EEE5FA]" : "text-gc-texto-suave"),
				children: e
			}),
			/* @__PURE__ */ g("div", {
				className: r("pt-1 text-2xl leading-[1.2] font-bold", s ? "text-white" : "text-gc-roxo"),
				children: t
			}),
			a !== void 0 && /* @__PURE__ */ g(D, {
				valor: a,
				tom: s ? "lima" : "roxo",
				altura: 5,
				className: r("mt-2", s && "bg-white")
			}),
			n && /* @__PURE__ */ g("div", {
				className: r("text-xs", s ? "text-[#EEE5FA]" : "text-gc-texto-fraco"),
				children: n
			})
		]
	});
}
//#endregion
//#region src/panel/ui/toggle.tsx
function O({ ligado: e, onChange: t, tamanho: n = "md", "aria-label": i, disabled: a }) {
	let o = n === "lg";
	return /* @__PURE__ */ g("button", {
		type: "button",
		role: "switch",
		"aria-checked": e,
		"aria-label": i,
		disabled: a,
		onClick: () => t(!e),
		className: r("relative flex-none rounded-full transition-colors", o ? "h-[26px] w-11" : "h-[22px] w-[38px]", e ? "bg-gc-roxo" : "bg-gc-lavanda-2", a ? "cursor-not-allowed opacity-60" : "cursor-pointer"),
		children: /* @__PURE__ */ g("span", { className: r("absolute top-[3px] block rounded-full bg-white transition-all", o ? "size-5" : "size-4", e ? "right-[3px]" : "left-[3px]") })
	});
}
function ae({ titulo: e, descricao: t, ligado: n, onChange: r, disabled: i }) {
	return /* @__PURE__ */ _("div", {
		className: "flex items-start justify-between gap-4 py-2.5",
		children: [/* @__PURE__ */ _("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ g("div", {
				className: "text-[13px] font-bold text-gc-ink",
				children: e
			}), /* @__PURE__ */ g("p", {
				className: "mt-0.5 text-xs text-gc-texto-suave",
				children: t
			})]
		}), /* @__PURE__ */ g(O, {
			ligado: n,
			onChange: r,
			tamanho: "lg",
			disabled: i,
			"aria-label": e
		})]
	});
}
//#endregion
//#region src/panel/ui/chip.tsx
function oe({ children: e, variante: t = "solido", onClick: n, className: i }) {
	let a = "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold", o = t === "adicionar" ? "border border-dashed border-gc-linha-500 text-gc-texto-suave" : "bg-gc-lavanda text-gc-roxo";
	return n ? /* @__PURE__ */ g("button", {
		type: "button",
		onClick: n,
		className: r(a, o, "cursor-pointer transition hover:bg-gc-lavanda-2", i),
		children: e
	}) : /* @__PURE__ */ g("span", {
		className: r(a, o, i),
		children: e
	});
}
//#endregion
//#region src/panel/ui/empty-state.tsx
function se({ titulo: e, descricao: t, acao: n, ilustracao: r }) {
	return /* @__PURE__ */ _(w, {
		padding: !1,
		className: "px-6 py-14 text-center",
		children: [
			r !== !1 && /* @__PURE__ */ g("div", {
				className: "mx-auto mb-5 flex h-[150px] w-[180px] items-center justify-center rounded-2xl border border-dashed border-gc-lavanda-2 bg-gc-lavanda p-3.5",
				children: r ?? /* @__PURE__ */ _("span", {
					className: "font-mono text-[11px] leading-relaxed text-gc-texto-fraco",
					children: [
						"ilustração da marca",
						/* @__PURE__ */ g("br", {}),
						"180×150"
					]
				})
			}),
			/* @__PURE__ */ g("h3", {
				className: "mb-2 text-lg font-bold text-gc-ink",
				children: e
			}),
			/* @__PURE__ */ g("p", {
				className: "mx-auto max-w-[34em] text-sm leading-[1.4] text-gc-texto-suave",
				children: t
			}),
			n && /* @__PURE__ */ g("div", {
				className: "mt-5 flex justify-center gap-2.5",
				children: n
			})
		]
	});
}
//#endregion
//#region src/panel/ui/data-table.tsx
function k({ colunas: e, template: t, children: n, className: i, "aria-label": a }) {
	return /* @__PURE__ */ _("div", {
		role: "table",
		"aria-label": a,
		className: r("overflow-hidden rounded-[22px] border border-gc-borda bg-white", i),
		children: [/* @__PURE__ */ g("div", {
			role: "row",
			className: "grid gap-4 border-b border-gc-borda-suave bg-gc-fundo-tabela px-5 py-3 text-[10px] font-bold tracking-[0.08em] text-gc-texto-fraco uppercase",
			style: { gridTemplateColumns: t },
			children: e.map((e) => /* @__PURE__ */ g("div", {
				role: "columnheader",
				className: e.className,
				children: e.titulo
			}, e.chave))
		}), /* @__PURE__ */ g("div", {
			style: { "--gc-cols": t },
			children: n
		})]
	});
}
function A({ children: e, href: t, onClick: n, className: i }) {
	let a = r("gc-row grid items-center gap-4 border-b border-gc-borda-suave px-5 py-4 text-sm last:border-b-0", (t || n) && "cursor-pointer", i), o = { gridTemplateColumns: "var(--gc-cols)" };
	return t ? /* @__PURE__ */ g("a", {
		role: "row",
		href: t,
		className: a,
		style: o,
		children: e
	}) : /* @__PURE__ */ g("div", {
		role: "row",
		onClick: n,
		className: a,
		style: o,
		children: e
	});
}
function j({ children: e, className: t }) {
	return /* @__PURE__ */ g("div", {
		role: "cell",
		className: r("min-w-0", t),
		children: e
	});
}
//#endregion
//#region src/panel/ui/field.tsx
var M = "w-full rounded-[14px] border bg-white px-4 py-3 text-sm text-gc-ink gc-focus-roxo placeholder:text-gc-texto-fraco";
function N({ id: e, label: t, erro: n, dica: r, children: i }) {
	return /* @__PURE__ */ _("div", { children: [
		t && /* @__PURE__ */ g("label", {
			htmlFor: e,
			className: "mb-1.5 block text-[13px] font-bold text-gc-ink",
			children: t
		}),
		i,
		n && /* @__PURE__ */ g("div", {
			className: "mt-1.5 text-xs font-bold text-gc-erro",
			children: n
		}),
		!n && r && /* @__PURE__ */ g("div", {
			className: "mt-1.5 text-xs text-gc-texto-suave",
			children: r
		})
	] });
}
function P({ label: e, erro: t, dica: n, className: i, ...a }) {
	let o = d();
	return /* @__PURE__ */ g(N, {
		id: o,
		label: e,
		erro: t,
		dica: n,
		children: /* @__PURE__ */ g("input", {
			id: o,
			"aria-invalid": !!t,
			className: r(M, t ? "border-gc-erro" : "border-gc-borda", i),
			...a
		})
	});
}
function F({ label: e, erro: t, dica: n, className: i, ...a }) {
	let o = d();
	return /* @__PURE__ */ g(N, {
		id: o,
		label: e,
		erro: t,
		dica: n,
		children: /* @__PURE__ */ g("textarea", {
			id: o,
			"aria-invalid": !!t,
			className: r(M, "resize-y", t ? "border-gc-erro" : "border-gc-borda", i),
			...a
		})
	});
}
function I({ label: e, erro: t, dica: n, className: i, children: a, ...o }) {
	let s = d();
	return /* @__PURE__ */ g(N, {
		id: s,
		label: e,
		erro: t,
		dica: n,
		children: /* @__PURE__ */ g("select", {
			id: s,
			"aria-invalid": !!t,
			className: r(M, t ? "border-gc-erro" : "border-gc-borda", i),
			...o,
			children: a
		})
	});
}
function L({ className: e, ...t }) {
	return /* @__PURE__ */ g("input", {
		type: "search",
		className: r("h-11 w-full rounded-full border border-gc-borda bg-white px-5 text-sm text-gc-ink", "gc-focus-roxo placeholder:text-gc-texto-fraco", e),
		...t
	});
}
//#endregion
//#region src/panel/ui/table-card.tsx
function R({ titulo: e, total: t, busca: n, acao: r, children: i }) {
	return /* @__PURE__ */ _(w, {
		padding: !1,
		children: [/* @__PURE__ */ _("div", {
			className: "flex flex-wrap items-center justify-between gap-3 border-b border-gc-borda px-5 py-4",
			children: [/* @__PURE__ */ _("div", {
				className: "flex items-center gap-2.5 text-sm font-bold text-gc-ink",
				children: [e, t !== void 0 && /* @__PURE__ */ g("span", {
					className: "rounded-full bg-gc-lavanda px-2.5 py-1 text-[11px] font-bold text-gc-roxo",
					children: t
				})]
			}), /* @__PURE__ */ _("div", {
				className: "flex w-full items-center gap-2.5 sm:w-auto",
				children: [n && /* @__PURE__ */ g("div", {
					className: "w-full sm:w-[320px]",
					children: /* @__PURE__ */ g(P, {
						placeholder: n.placeholder ?? "Buscar…",
						value: n.valor,
						onChange: (e) => n.onChange(e.target.value),
						"aria-label": n.placeholder ?? "Buscar"
					})
				}), r]
			})]
		}), i]
	});
}
//#endregion
//#region src/panel/layout/icons.tsx
function z({ className: e }) {
	return /* @__PURE__ */ g("svg", {
		className: e,
		viewBox: "0 0 100 100",
		fill: "currentColor",
		"aria-hidden": "true",
		children: /* @__PURE__ */ g("path", { d: "M63.57 0 L23.96 5.13 L0 36.43 L5.13 76.04 L36.43 100 L76.04 94.87 L100 63.57 L98.04 47.68 L56.48 53.06 L56.23 54.28 L56.97 58.68 L62.59 59.66 L63.57 60.15 L64.79 61.61 L64.55 62.35 L60.15 66.26 L56.72 67.97 L53.06 68.95 L46.94 68.95 L41.56 67.24 L38.14 65.04 L34.96 61.86 L33.01 58.92 L31.54 55.26 L30.81 51.34 L31.05 46.70 L32.52 42.05 L34.96 38.14 L38.14 34.96 L41.08 33.01 L44.74 31.54 L48.66 30.81 L51.34 30.81 L55.26 31.54 L58.92 33.01 L61.86 34.96 L65.04 38.14 L66.99 41.08 L67.97 43.52 L97.07 39.85 L94.87 23.96 Z" })
	});
}
//#endregion
//#region src/panel/ui/modal.tsx
function B({ aberto: e, onFechar: t, titulo: n, descricao: i, children: o, rodape: s, largura: c = "md" }) {
	return u(() => {
		if (!e) return;
		function n(e) {
			e.key === "Escape" && t();
		}
		document.addEventListener("keydown", n);
		let r = document.body.style.overflow;
		return document.body.style.overflow = "hidden", () => {
			document.removeEventListener("keydown", n), document.body.style.overflow = r;
		};
	}, [e, t]), e ? /* @__PURE__ */ g("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[rgb(16_16_20/0.55)] p-4",
		onClick: t,
		children: /* @__PURE__ */ _("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": typeof n == "string" ? n : void 0,
			onClick: (e) => e.stopPropagation(),
			className: r("flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-[22px] bg-white shadow-2xl", {
				sm: "max-w-[440px]",
				md: "max-w-[560px]",
				lg: "max-w-[760px]"
			}[c]),
			children: [
				/* @__PURE__ */ _("div", {
					className: "flex items-start gap-4 border-b border-gc-borda-suave px-6 py-5",
					children: [/* @__PURE__ */ _("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ g("h2", {
							className: "text-lg leading-[1.3] font-bold text-gc-ink",
							children: n
						}), i && /* @__PURE__ */ g("p", {
							className: "mt-1 text-sm leading-[1.4] text-gc-texto-suave",
							children: i
						})]
					}), /* @__PURE__ */ g("button", {
						type: "button",
						onClick: t,
						"aria-label": "Fechar",
						className: "flex size-8 flex-none cursor-pointer items-center justify-center rounded-full text-gc-texto-suave transition hover:bg-gc-lavanda hover:text-gc-roxo",
						children: /* @__PURE__ */ g(a, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ g("div", {
					className: "min-h-0 flex-1 overflow-y-auto px-6 py-5",
					children: o
				}),
				s && /* @__PURE__ */ g("div", {
					className: "flex justify-end gap-2.5 border-t border-gc-borda-suave bg-gc-fundo px-6 py-4",
					children: s
				})
			]
		})
	}) : null;
}
//#endregion
//#region src/panel/ui/tabs.tsx
function V({ abas: e, ativa: t, onChange: n, className: i, "aria-label": a }) {
	return /* @__PURE__ */ g("div", {
		role: "tablist",
		"aria-label": a,
		className: r("flex w-fit flex-wrap gap-1 rounded-full bg-gc-lavanda p-1", i),
		children: e.map((e) => {
			let i = e.valor === t;
			return /* @__PURE__ */ g("button", {
				type: "button",
				role: "tab",
				"aria-selected": i,
				onClick: () => n(e.valor),
				className: r("cursor-pointer rounded-full px-4 py-2 text-[13px] transition", i ? "bg-white font-bold text-gc-roxo shadow-sm" : "font-medium text-gc-texto-medio hover:text-gc-roxo"),
				children: e.label
			}, e.valor);
		})
	});
}
//#endregion
//#region src/panel/ui/page-header.tsx
function H({ titulo: e, sobretitulo: t, descricao: n, acoes: r, children: i }) {
	return /* @__PURE__ */ _("div", {
		className: "mb-6",
		children: [/* @__PURE__ */ _("div", {
			className: "flex flex-wrap items-end justify-between gap-6",
			children: [/* @__PURE__ */ _("div", {
				className: "min-w-0",
				children: [
					t && /* @__PURE__ */ g("p", {
						className: "text-sm leading-[1.4] font-bold text-gc-roxo uppercase",
						children: t
					}),
					/* @__PURE__ */ g("h1", {
						className: "mt-2 text-[2rem] leading-[1.2] font-bold text-gc-ink lg:text-[2.25rem]",
						children: e
					}),
					n && /* @__PURE__ */ g("p", {
						className: "mt-2 max-w-[52em] text-sm leading-[1.4] text-gc-texto-suave",
						children: n
					})
				]
			}), r && /* @__PURE__ */ g("div", {
				className: "flex items-center gap-2.5",
				children: r
			})]
		}), i]
	});
}
//#endregion
//#region src/panel/ui/callout.tsx
var U = {
	lavanda: "bg-gc-lavanda text-gc-texto-medio",
	roxo: "bg-gc-roxo text-white",
	escuro: "bg-gc-roxo text-white"
}, W = {
	lavanda: "text-gc-roxo",
	roxo: "text-gc-lima",
	escuro: "text-gc-lima"
}, G = {
	azul: "lavanda",
	preto: "escuro"
};
function K({ kicker: e, tom: t = "lavanda", children: n, className: i }) {
	let a = G[t] ?? t;
	return /* @__PURE__ */ _("div", {
		className: r("rounded-[22px] p-5", U[a], i),
		children: [/* @__PURE__ */ g("div", {
			className: r("text-[10px] font-bold tracking-[0.1em] uppercase", W[a]),
			children: e
		}), /* @__PURE__ */ g("div", {
			className: "mt-2 text-[13px] leading-[1.5]",
			children: n
		})]
	});
}
function ce({ children: e }) {
	return /* @__PURE__ */ g("span", {
		className: "bg-gc-lima px-[5px] font-bold text-gc-lima-ink",
		children: e
	});
}
//#endregion
//#region src/panel/ui/states.tsx
function le({ linhas: e = 4 }) {
	return /* @__PURE__ */ _("div", {
		className: "flex flex-col gap-2",
		"aria-busy": "true",
		"aria-live": "polite",
		children: [/* @__PURE__ */ g("span", {
			className: "sr-only",
			children: "Carregando…"
		}), Array.from({ length: e }, (e, t) => /* @__PURE__ */ g("div", { className: "h-14 animate-[gcpulse_1.2s_ease-in-out_infinite] rounded-2xl bg-gc-lavanda" }, t))]
	});
}
function ue({ titulo: e = "Não foi possível carregar", descricao: t = "A conexão com o servidor falhou. Nada do seu trabalho foi perdido.", detalhe: n, onRetry: r }) {
	return n && console.error("[panel]", n), /* @__PURE__ */ _(w, {
		className: "text-center",
		children: [
			/* @__PURE__ */ g("h3", {
				className: "text-lg font-bold text-gc-erro",
				children: e
			}),
			/* @__PURE__ */ g("p", {
				className: "mx-auto mt-2 max-w-[34em] text-sm leading-[1.4] text-gc-texto-suave",
				children: t
			}),
			r && /* @__PURE__ */ g(C, {
				variante: "secundario",
				tamanho: "sm",
				onClick: r,
				className: "mt-4",
				children: "Tentar de novo"
			})
		]
	});
}
//#endregion
//#region src/panel/layout/shell.tsx
var q = s(null);
function J({ children: e }) {
	let [t, n] = m(), [r, i] = m(), [a, o] = m(null), s = f(() => ({
		folha: t,
		setFolha: n,
		salvo: r,
		setSalvo: i,
		slotAcoes: a,
		setSlotAcoes: o
	}), [
		t,
		r,
		a
	]);
	return /* @__PURE__ */ g(q.Provider, {
		value: s,
		children: e
	});
}
function Y() {
	let e = l(q);
	if (!e) throw Error("useShell precisa de <PanelShell> no topo da árvore");
	return e;
}
function de(e) {
	let { setFolha: t } = Y();
	u(() => (t(e), () => t(void 0)), [e, t]);
}
function fe(e) {
	let { setSalvo: t } = Y();
	u(() => (t(e), () => t(void 0)), [e, t]);
}
function pe({ children: e }) {
	let { slotAcoes: t } = Y();
	return t ? v(e, t) : null;
}
//#endregion
//#region src/panel/layout/sidebar.tsx
function X({ navGroups: e, activeHref: n, brandTitulo: i = "GYMCARE", brandSubtitulo: a, marca: o, user: s, footer: c, onNavigate: l, recolhivel: d = !0 }) {
	let [f, p] = m(!1);
	u(() => {
		p(localStorage.getItem("gc-menu-fechado") === "1");
	}, []);
	function v() {
		p((e) => (localStorage.setItem("gc-menu-fechado", e ? "0" : "1"), !e));
	}
	let y = e.flatMap((e) => e.items.map((e) => e.href)).sort((e, t) => t.length - e.length).find((e) => n === e || n.startsWith(`${e}/`));
	return /* @__PURE__ */ _("div", {
		className: "sticky top-9 hidden h-[calc(100dvh-4.5rem)] flex-none items-start lg:flex",
		children: [/* @__PURE__ */ _("nav", {
			"aria-label": "Navegação principal",
			className: r("flex h-full flex-col overflow-y-auto rounded-2xl bg-white py-6 gc-sombra-card transition-[width,padding] duration-300", f ? "w-20 px-3" : "w-[17.5rem] px-6"),
			children: [
				/* @__PURE__ */ g("div", {
					className: r("mb-8 flex items-center", f && "justify-center"),
					children: o ?? /* @__PURE__ */ _("span", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ g(z, { className: "size-8 flex-none text-gc-roxo" }), !f && /* @__PURE__ */ _("span", {
							className: "leading-tight",
							children: [/* @__PURE__ */ g("span", {
								className: "block text-[15px] font-bold tracking-[0.02em] text-gc-ink",
								children: i
							}), a && /* @__PURE__ */ g("span", {
								className: "block text-[11px] font-medium text-gc-texto-fraco",
								children: a
							})]
						})]
					})
				}),
				e.map((e, t) => /* @__PURE__ */ _("div", {
					className: "w-full",
					children: [
						e.title && !f && /* @__PURE__ */ g("div", {
							className: "px-4 pt-3 pb-2 text-[10px] font-bold tracking-[0.1em] text-gc-texto-fraco uppercase",
							children: e.title
						}),
						e.title && f && /* @__PURE__ */ g("div", { className: "my-3 border-t border-gc-borda-suave" }),
						/* @__PURE__ */ g("ul", {
							className: "flex flex-col gap-1",
							children: e.items.map((e) => {
								let t = e.href === y, n = e.icone;
								return /* @__PURE__ */ g("li", { children: /* @__PURE__ */ _("a", {
									href: e.href,
									"aria-current": t ? "page" : void 0,
									title: f ? e.label : void 0,
									onClick: (t) => {
										l && (t.preventDefault(), l(e));
									},
									className: r("gc-nav-item flex min-h-11 items-center gap-3 rounded-full px-4 text-sm leading-[1.4] transition", f && "justify-center px-0", t ? "bg-gc-lavanda font-bold text-gc-roxo" : "font-medium text-gc-texto"),
									children: [n && /* @__PURE__ */ g(n, { className: r("size-[22px] flex-none", t && "text-gc-roxo") }), !f && /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ g("span", {
										className: "min-w-0 flex-1 truncate",
										children: e.label
									}), e.badge !== void 0 && e.badge > 0 && /* @__PURE__ */ g("span", {
										className: "rounded-full bg-gc-roxo px-2 py-0.5 text-[10px] font-bold text-white",
										children: e.badge
									})] })]
								}) }, e.href);
							})
						})
					]
				}, e.title ?? t)),
				/* @__PURE__ */ g("div", {
					className: "mt-auto pt-6",
					children: c ?? /* @__PURE__ */ _("div", {
						className: r("flex items-center gap-2.5 border-t border-gc-borda-suave pt-4", f && "justify-center"),
						children: [/* @__PURE__ */ g("div", {
							className: "flex size-9 flex-none items-center justify-center rounded-full bg-gc-lavanda text-[12px] font-bold text-gc-roxo",
							children: s ? me(s.name) : "·"
						}), !f && /* @__PURE__ */ _("div", {
							className: "min-w-0 leading-tight",
							children: [/* @__PURE__ */ g("div", {
								className: "truncate text-sm font-bold text-gc-ink",
								children: s?.name
							}), /* @__PURE__ */ g("div", {
								className: "text-xs text-gc-texto-fraco",
								children: he(s?.role)
							})]
						})]
					})
				})
			]
		}), d && /* @__PURE__ */ g("button", {
			type: "button",
			onClick: v,
			"aria-label": f ? "Abrir o menu" : "Recolher o menu",
			className: "sticky top-[4.6rem] -ml-3.5 mt-[4.6rem] flex size-7 flex-none cursor-pointer items-center justify-center rounded-full border border-gc-borda bg-white text-gc-texto shadow-sm transition hover:text-gc-roxo focus-visible:outline-2 focus-visible:outline-gc-roxo",
			children: /* @__PURE__ */ g(t, { className: r("size-3.5 transition", f && "rotate-180") })
		})]
	});
}
function me(e) {
	return e.split(" ").map((e) => e[0]).slice(0, 2).join("");
}
function he(e) {
	return e ? e[0].toUpperCase() + e.slice(1) : "";
}
//#endregion
//#region src/panel/layout/topbar.tsx
function Z({ trilha: e = [], busca: t, avisos: r, usuario: i, onPerfil: a }) {
	let { folha: s, salvo: c, setSlotAcoes: l } = Y(), u = s ? [...e, { label: s }] : [...e];
	return /* @__PURE__ */ _("header", {
		className: "mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-center lg:gap-6",
		children: [t ? /* @__PURE__ */ _("label", {
			className: "flex h-14 w-full max-w-[44rem] items-center gap-3 rounded-full border border-gc-borda bg-white px-6 focus-within:border-gc-roxo lg:h-16",
			children: [
				/* @__PURE__ */ g(n, { className: "size-5 flex-none text-gc-texto-fraco" }),
				/* @__PURE__ */ g("span", {
					className: "sr-only",
					children: t.placeholder ?? "Buscar"
				}),
				/* @__PURE__ */ g("input", {
					type: "search",
					value: t.valor,
					onChange: (e) => t.onChange(e.target.value),
					placeholder: t.placeholder ?? "Buscar",
					className: "h-full min-w-0 flex-1 bg-transparent text-[0.95rem] text-gc-ink outline-none placeholder:text-gc-texto-fraco"
				})
			]
		}) : /* @__PURE__ */ g("nav", {
			"aria-label": "Você está em",
			className: "min-w-0 flex-1 text-sm font-medium text-gc-texto-suave",
			children: u.map((e, t) => {
				let n = t === u.length - 1;
				return /* @__PURE__ */ _(o, { children: [t > 0 && /* @__PURE__ */ g("span", {
					className: "mx-2 text-gc-lavanda-2",
					children: "·"
				}), /* @__PURE__ */ g("span", {
					className: "whitespace-nowrap",
					children: e.to && !n ? /* @__PURE__ */ g("a", {
						href: e.to,
						className: "hover:text-gc-roxo",
						children: e.label
					}) : /* @__PURE__ */ g("span", {
						"aria-current": n ? "page" : void 0,
						className: n ? "font-bold text-gc-ink" : void 0,
						children: e.label
					})
				})] }, `${e.label}-${t}`);
			})
		}), /* @__PURE__ */ _("div", {
			className: "flex flex-none items-center gap-3 lg:ml-auto",
			children: [
				c && /* @__PURE__ */ _("div", {
					className: "flex flex-none items-center gap-1.5 rounded-full border border-gc-borda bg-white px-3 py-1.5 text-xs text-gc-texto",
					children: [/* @__PURE__ */ g("span", { className: "inline-block size-[7px] rounded-full bg-gc-verde" }), /* @__PURE__ */ g("span", { children: c })]
				}),
				/* @__PURE__ */ g("div", {
					ref: l,
					className: "flex flex-none items-center gap-2.5"
				}),
				/* @__PURE__ */ g("span", {
					className: "hidden size-10 cursor-default items-center justify-center rounded-[20px] border border-gc-borda bg-white text-gc-texto-suave sm:flex",
					title: "Ajuda",
					children: /* @__PURE__ */ g(b, { className: "size-5" })
				}),
				/* @__PURE__ */ _("span", {
					className: "relative flex size-10 cursor-default items-center justify-center rounded-[20px] border border-gc-borda bg-white text-gc-texto-suave",
					title: "Avisos",
					children: [/* @__PURE__ */ g(y, { className: "size-5" }), r !== void 0 && r > 0 && /* @__PURE__ */ g("span", {
						className: "absolute -top-1 -right-1 flex size-4.5 items-center justify-center rounded-full bg-gc-roxo text-[10px] font-bold text-white",
						children: r
					})]
				}),
				/* @__PURE__ */ _("button", {
					type: "button",
					onClick: a,
					className: "flex cursor-pointer items-center gap-2 rounded-full pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gc-roxo",
					children: [/* @__PURE__ */ g("span", {
						className: "flex size-11 flex-none items-center justify-center rounded-full bg-gc-lavanda text-[13px] font-bold text-gc-roxo",
						children: i ? ge(i.name) : "·"
					}), /* @__PURE__ */ _("span", {
						className: "hidden leading-tight sm:block",
						children: [/* @__PURE__ */ g("span", {
							className: "block max-w-[11rem] truncate text-sm font-bold text-gc-ink",
							children: i?.name
						}), /* @__PURE__ */ g("span", {
							className: "block pt-[3px] text-sm text-gc-texto-fraco",
							children: "Meu perfil"
						})]
					})]
				})
			]
		})]
	});
}
function ge(e) {
	return e.split(" ").map((e) => e[0]).slice(0, 2).join("");
}
//#endregion
//#region src/panel/layout/panel-shell.tsx
function _e({ navGroups: e, activeHref: t, trilha: n, busca: i, avisos: a, brandTitulo: o, brandSubtitulo: s, marca: c, user: l, footer: u, onNavigate: d, onPerfil: f, children: p }) {
	let m = e.flatMap((e) => e.items).slice(0, 4);
	return /* @__PURE__ */ g(J, { children: /* @__PURE__ */ _("div", {
		className: "min-h-dvh bg-gc-fundo text-sm leading-[1.4] text-gc-texto",
		children: [/* @__PURE__ */ _("div", {
			className: "lg:flex lg:items-start lg:gap-9 lg:px-10 lg:py-9",
			children: [/* @__PURE__ */ g(X, {
				navGroups: e,
				activeHref: t,
				brandTitulo: o,
				brandSubtitulo: s,
				marca: c,
				user: l,
				footer: u,
				onNavigate: d
			}), /* @__PURE__ */ g("div", {
				className: "min-w-0 flex-1",
				children: /* @__PURE__ */ _("div", {
					className: "px-4 pt-5 lg:px-0 lg:pt-0",
					children: [/* @__PURE__ */ g(Z, {
						trilha: n,
						busca: i,
						avisos: a,
						usuario: l,
						onPerfil: f
					}), /* @__PURE__ */ g("main", {
						className: "pb-24 lg:pb-10",
						children: p
					})]
				})
			})]
		}), /* @__PURE__ */ g("nav", {
			"aria-label": "Navegação principal",
			className: "fixed inset-x-0 bottom-0 z-30 grid border-t border-gc-borda bg-white px-1 pt-1.5 pb-3 lg:hidden",
			style: { gridTemplateColumns: `repeat(${m.length}, minmax(0, 1fr))` },
			children: m.map((e) => {
				let n = t === e.href || t.startsWith(`${e.href}/`), i = e.icone;
				return /* @__PURE__ */ _("a", {
					href: e.href,
					"aria-current": n ? "page" : void 0,
					onClick: (t) => {
						d && (t.preventDefault(), d(e));
					},
					className: r("flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] transition", n ? "font-bold text-gc-roxo" : "font-semibold text-gc-texto-suave"),
					children: [i && /* @__PURE__ */ g(i, { className: "size-6" }), e.label]
				}, e.href);
			})
		})]
	}) });
}
//#endregion
//#region src/panel/hooks/toast.tsx
var Q = s(null);
function ve({ children: e }) {
	let [t, n] = m(null), r = c((e) => {
		n(e), setTimeout(() => n(null), 2600);
	}, []);
	return /* @__PURE__ */ _(Q.Provider, {
		value: r,
		children: [e, t && /* @__PURE__ */ g("div", {
			className: "pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center",
			children: /* @__PURE__ */ _("div", {
				className: "flex items-center gap-2.5 rounded-full border border-gc-borda bg-white px-4 py-2.5 text-[13px] font-bold text-gc-ink shadow-[0_8px_24px_rgb(94_41_176/0.16)]",
				children: [/* @__PURE__ */ g("span", { className: "size-2 flex-none rounded-full bg-gc-verde" }), t]
			})
		})]
	});
}
function ye() {
	let e = l(Q);
	if (!e) throw Error("useToast precisa de <ToastProvider> no topo da árvore");
	return e;
}
//#endregion
//#region src/panel/hooks/confirm.tsx
var $ = s(null);
function be({ children: e }) {
	let [t, n] = m(null), r = p(void 0), i = c((e) => (n(e), new Promise((e) => {
		r.current = e;
	})), []);
	function a(e) {
		n(null), r.current?.(e);
	}
	return /* @__PURE__ */ _($.Provider, {
		value: i,
		children: [e, t && /* @__PURE__ */ g("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": t.title,
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6",
			children: /* @__PURE__ */ _("div", {
				className: "w-full max-w-[520px] overflow-hidden rounded-[22px] bg-white shadow-2xl",
				children: [
					/* @__PURE__ */ _("div", {
						className: "bg-gc-lavanda px-6 py-5",
						children: [/* @__PURE__ */ g("div", {
							className: "text-[10px] font-bold tracking-[0.1em] text-gc-roxo uppercase",
							children: t.kicker
						}), /* @__PURE__ */ g("h3", {
							className: "mt-1.5 text-xl font-bold text-gc-ink",
							children: t.title
						})]
					}),
					/* @__PURE__ */ _("div", {
						className: "p-6 text-sm text-gc-texto",
						children: [/* @__PURE__ */ g("p", {
							className: "mb-3.5",
							children: t.message
						}), /* @__PURE__ */ g("div", {
							className: "rounded-[10px] border border-gc-linha bg-gc-fundo-suave p-3.5 text-[13px]",
							children: t.hint
						})]
					}),
					/* @__PURE__ */ _("div", {
						className: "flex justify-end gap-2.5 border-t border-gc-linha px-6 py-4",
						children: [/* @__PURE__ */ g(C, {
							variante: "white",
							tamanho: "sm",
							onClick: () => a(!1),
							children: "Cancelar"
						}), /* @__PURE__ */ g("button", {
							type: "button",
							onClick: () => a(!0),
							className: "cursor-pointer rounded-full border border-gc-borda bg-white px-5 py-2 text-[13px] font-bold text-gc-ink transition hover:border-gc-ink hover:bg-gc-ink hover:text-gc-lima",
							children: t.confirmLabel
						})]
					})
				]
			})
		})]
	});
}
function xe() {
	let e = l($);
	if (!e) throw Error("useConfirm precisa de <ConfirmProvider> no topo da árvore");
	return e;
}
//#endregion
//#region src/panel/hooks/useDataset.ts
function Se(e) {
	let t = document.getElementById(e)?.dataset.user;
	if (!t) return null;
	try {
		return JSON.parse(t);
	} catch {
		return null;
	}
}
function Ce(e, t) {
	let n = document.getElementById(e)?.dataset.features;
	if (!n) return t;
	try {
		return {
			...t,
			...JSON.parse(n)
		};
	} catch {
		return t;
	}
}
//#endregion
//#region src/panel/design/tokens.ts
var we = {
	roxo: "#5E28AE",
	roxoEscuro: "#4B1B91",
	roxoClaro: "#7A4CC4",
	lima: "#C3F526",
	limaInk: "#14210A",
	fundo: "#F6F6F6",
	lavanda: "#F5F4FE",
	lavanda2: "#DFD8FC",
	borda: "#E7DFF0",
	bordaSuave: "#EEE8F4",
	ink: "#101014",
	texto: "#5D5D5D",
	textoMedio: "#6B5B86",
	textoSuave: "#756583",
	textoFraco: "#81748E",
	textoFraco2: "#867B91",
	cinza: "#EEE8F4",
	verde: "#06E785",
	verdeInk: "#00301B",
	conquista: "#8142E5",
	conquistaBg: "#FAF7FF",
	conquistaLinha: "#E3D5FA",
	erro: "#B42318",
	erroBg: "#FDE2E1",
	erroLinha: "#F8C9C6",
	alertaBg: "#FFF3C4",
	alertaLinha: "#F0C94A",
	alertaInk: "#6B4E00"
};
//#endregion
export { pe as AcoesDaTela, re as Badge, y as Bell, C as Button, K as Callout, w as Card, T as CardHeader, j as Cell, t as ChevronLeft, i as ChevronRight, oe as Chip, b as CircleHelp, be as ConfirmProvider, k as DataTable, ce as Destaque, se as EmptyState, ue as ErrorState, P as Field, z as GymcareGlyph, le as LoadingState, x as LogOut, B as Modal, H as PageHeader, _e as PanelShell, D as ProgressBar, A as Row, n as Search, L as SearchField, E as SectionLabel, I as SelectField, J as ShellProvider, X as Sidebar, ie as StatCard, R as TableCard, V as Tabs, F as TextareaField, ve as ToastProvider, O as Toggle, ae as ToggleRow, Z as Topbar, a as X, r as cn, we as cor, Ce as readDatasetFeatures, Se as readDatasetUser, xe as useConfirm, de as useCrumbFolha, fe as useSeloSalvo, Y as useShell, ye as useToast };

//# sourceMappingURL=panel.js.map