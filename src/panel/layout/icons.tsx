/*
| Icones usados PELO SHELL, nao um catalogo.
|
| O painel e a area do aluno usam lucide (a lib ja depende dele) — aqui so ficam os que o shell
| precisa e o glifo da marca, que e SVG proprio e nao existe em biblioteca nenhuma. Reexportar
| lucide inteiro pelo painel faria cada tela importar de dois lugares.
*/
export { Bell, Search, CircleHelp, ChevronLeft, ChevronRight, LogOut, X } from 'lucide-react'

/** Glifo oficial da marca — contorno extraido do PNG oficial (design/logo/simbolo.png). */
export function GymcareGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
      <path d="M63.57 0 L23.96 5.13 L0 36.43 L5.13 76.04 L36.43 100 L76.04 94.87 L100 63.57 L98.04 47.68 L56.48 53.06 L56.23 54.28 L56.97 58.68 L62.59 59.66 L63.57 60.15 L64.79 61.61 L64.55 62.35 L60.15 66.26 L56.72 67.97 L53.06 68.95 L46.94 68.95 L41.56 67.24 L38.14 65.04 L34.96 61.86 L33.01 58.92 L31.54 55.26 L30.81 51.34 L31.05 46.70 L32.52 42.05 L34.96 38.14 L38.14 34.96 L41.08 33.01 L44.74 31.54 L48.66 30.81 L51.34 30.81 L55.26 31.54 L58.92 33.01 L61.86 34.96 L65.04 38.14 L66.99 41.08 L67.97 43.52 L97.07 39.85 L94.87 23.96 Z" />
    </svg>
  )
}
