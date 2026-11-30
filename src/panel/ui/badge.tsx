import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| Pilula de status — 10px, 700, tracking .06em, caixa alta.
|
| A forma e a mesma em todo o painel; o que varia e o par fundo/tinta. Antes cada tela reescrevia
| `text-[10px] font-black tracking-[0.1em]` a mao, e e assim que uma delas acaba com 11px sem
| ninguem notar.
|
| O MAPA DE TOM NAO DECIDE POR STATUS DE DOMINIO de proposito: quem traduz
| `published`/`review`/`draft` em tom e o dominio. Aqui e so a forma.
*/
export type TomBadge =
  | 'roxo'
  | 'lime'
  | 'verde'
  | 'cinza'
  | 'conquista'
  /* apelidos da versao anterior */
  | 'azul'
  | 'preto'

const TOM: Record<TomBadge, string> = {
  roxo: 'bg-gc-lavanda text-gc-roxo',
  lime: 'bg-gc-lima text-gc-lima-ink',
  verde: 'bg-gc-verde text-gc-verde-ink',
  cinza: 'bg-gc-cinza text-gc-texto-medio',
  conquista: 'bg-gc-roxo-conquista-bg text-gc-roxo-conquista border border-gc-roxo-conquista-linha',
  /* apelidos — `preto` nao pinta de preto: o painel nao tem pilula escura, e quem pediu "preto"
     queria o tom mais forte da paleta, que e o roxo. */
  azul: 'bg-gc-lavanda text-gc-roxo',
  preto: 'bg-gc-roxo text-white',
}

export function Badge({
  tom,
  children,
  className,
}: {
  tom: TomBadge
  children: ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.06em] uppercase',
        TOM[tom],
        className,
      )}
    >
      {children}
    </span>
  )
}
