import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| O cartao do painel: branco, raio 20–22, borda #E7DFF0 e sombra MACIA.
|
| A borda existe junto da sombra de proposito: no design do aluno o card tem as duas, e a sombra
| sozinha desaparece em fundo claro enquanto a borda sozinha parece colada. `hover` liga a sombra
| de hover (0 8px 24px em roxo / 8%) só em quem é clicável — sombra em card inerte sugere clique
| que não existe.
|
| `padding={false}` é para o card que embrulha tabela: ela encosta na borda.
*/
export function Card({
  children,
  className,
  padding = true,
  hover = false,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  padding?: boolean
  hover?: boolean
  as?: 'div' | 'section' | 'article'
}) {
  return (
    <Tag
      className={cn(
        'rounded-[22px] border border-gc-borda bg-white',
        padding && 'p-5',
        hover && 'transition hover:gc-sombra-hover',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/* Titulo de card (18px/700, como "Seu ritmo. Sua evolução") com acao opcional a direita. */
export function CardHeader({
  titulo,
  acao,
  className,
}: {
  titulo: ReactNode
  acao?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('mb-4 flex items-center justify-between gap-3', className)}>
      <h3 className="text-lg leading-[1.4] font-bold text-gc-ink">{titulo}</h3>
      {acao}
    </div>
  )
}

/* Rotulo de secao em caixa alta roxa — o "SUA TRILHA POR ÁREA" do dashboard. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        'text-sm leading-[1.4] font-bold tracking-[0.02em] text-gc-roxo uppercase',
        className,
      )}
    >
      {children}
    </h2>
  )
}
