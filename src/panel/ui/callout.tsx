import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| Bloco de aviso.
|
|   lavanda  dica dentro da tela (o "SEU RITMO" do dashboard)
|   roxo     bloco cheio, para o aviso que e o assunto da secao (o card de Score)
|   escuro   pendencia/nota de rodape
|
| Os tres tem a mesma anatomia — eyebrow em caixa alta + corpo — e so trocam o par fundo/tinta.
| Separa-los faria a proxima variante virar um quarto componente.
*/
const TONS = {
  lavanda: 'bg-gc-lavanda text-gc-texto-medio',
  roxo: 'bg-gc-roxo text-white',
  /* `escuro` continua no tipo como apelido, mas pinta de roxo: bloco preto nao existe no
     design do aluno. */
  escuro: 'bg-gc-roxo text-white',
} as const

const EYEBROW = {
  lavanda: 'text-gc-roxo',
  roxo: 'text-gc-lima',
  escuro: 'text-gc-lima',
} as const

/* Os tons do painel de conteudo (`azul`, `preto`) continuam validos como apelido. */
type TomCallout = keyof typeof TONS | 'azul' | 'preto'

const APELIDO: Record<string, keyof typeof TONS> = { azul: 'lavanda', preto: 'escuro' }

export function Callout({
  kicker,
  tom = 'lavanda',
  children,
  className,
}: {
  kicker: string
  tom?: TomCallout
  children: ReactNode
  className?: string
}) {
  const t = (APELIDO[tom] ?? tom) as keyof typeof TONS
  return (
    <div className={cn('rounded-[22px] p-5', TONS[t], className)}>
      <div className={cn('text-[10px] font-bold tracking-[0.1em] uppercase', EYEBROW[t])}>
        {kicker}
      </div>
      <div className="mt-2 text-[13px] leading-[1.5]">{children}</div>
    </div>
  )
}

/** Marca-texto lima. So sobre fundo escuro — sobre branco o lima da 1.16:1. */
export function Destaque({ children }: { children: ReactNode }) {
  return <span className="bg-gc-lima px-[5px] font-bold text-gc-lima-ink">{children}</span>
}
