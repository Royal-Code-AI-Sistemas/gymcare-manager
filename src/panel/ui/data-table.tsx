import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| A tabela do painel.
|
| E GRID e nao <table> porque as colunas do design sao fracionarias (`2.2fr 1fr 1.2fr 1.4fr .8fr
| 120px`) e uma <table> nao as respeita sem `table-layout:fixed` + larguras em %, que e a mesma
| informacao escrita duas vezes. Os papeis ARIA devolvem a semantica que o <table> daria.
|
| `href` na linha faz a linha INTEIRA ser o alvo — o unico padrao que nao exige mira. O hover e
| o lavanda do design (.gc-row).
*/
export type Coluna = { chave: string; titulo: ReactNode; className?: string }

export function DataTable({
  colunas,
  template,
  children,
  className,
  'aria-label': ariaLabel,
}: {
  colunas: ReadonlyArray<Coluna>
  /** grid-template-columns, ex.: '2.2fr 1fr 1.2fr 1.4fr .8fr 120px' */
  template: string
  children: ReactNode
  className?: string
  'aria-label': string
}) {
  return (
    <div
      role="table"
      aria-label={ariaLabel}
      className={cn('overflow-hidden rounded-[22px] border border-gc-borda bg-white', className)}
    >
      <div
        role="row"
        className="grid gap-4 border-b border-gc-borda-suave bg-gc-fundo-tabela px-5 py-3 text-[10px] font-bold tracking-[0.08em] text-gc-texto-fraco uppercase"
        style={{ gridTemplateColumns: template }}
      >
        {colunas.map((c) => (
          <div role="columnheader" key={c.chave} className={c.className}>
            {c.titulo}
          </div>
        ))}
      </div>
      <div style={{ ['--gc-cols' as string]: template }}>{children}</div>
    </div>
  )
}

export function Row({
  children,
  href,
  onClick,
  className,
}: {
  children: ReactNode
  /** Torna a linha inteira clicavel. Renderiza <a> — o meio-clique abre em nova aba. */
  href?: string
  onClick?: () => void
  className?: string
}) {
  const classe = cn(
    'gc-row grid items-center gap-4 border-b border-gc-borda-suave px-5 py-4 text-sm last:border-b-0',
    (href || onClick) && 'cursor-pointer',
    className,
  )
  const estilo = { gridTemplateColumns: 'var(--gc-cols)' }

  if (href) {
    return (
      <a role="row" href={href} className={classe} style={estilo}>
        {children}
      </a>
    )
  }
  return (
    <div role="row" onClick={onClick} className={classe} style={estilo}>
      {children}
    </div>
  )
}

export function Cell({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div role="cell" className={cn('min-w-0', className)}>
      {children}
    </div>
  )
}
