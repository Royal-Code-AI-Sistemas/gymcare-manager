import { cn } from '../../lib/utils'

/*
| Barra de progresso — trilho lavanda, preenchimento roxo.
|
| `valor` e 0–100 e e GRAMPEADO aqui: progresso vem de contagem do servidor (concluidas /
| total), e uma matricula com aula removida ja produziu 110% — que vazava o trilho.
|
| As duas alturas sao as do design: 5–6px na barra fina que acompanha um numero, 10px na que
| sozinha comunica andamento.
*/
export function ProgressBar({
  valor,
  tom = 'roxo',
  altura = 6,
  className,
}: {
  valor: number
  /** `azul` e apelido de `roxo`. */
  tom?: 'roxo' | 'lima' | 'verde' | 'azul'
  altura?: 5 | 6 | 10
  className?: string
}) {
  const pct = Math.max(0, Math.min(100, valor))
  const cor =
    tom === 'lima' ? 'bg-gc-lima' : tom === 'verde' ? 'bg-gc-verde' : 'bg-gc-roxo'
  return (
    <div
      className={cn(
        'overflow-hidden rounded-md bg-gc-cinza',
        altura === 10 ? 'h-2.5' : altura === 5 ? 'h-[5px]' : 'h-1.5',
        className,
      )}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={cn('h-full rounded-md', cor)} style={{ width: `${pct}%` }} />
    </div>
  )
}
