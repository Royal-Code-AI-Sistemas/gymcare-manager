import { cn } from '../../lib/utils'

/*
| Abas em pilula — trilho lavanda, item ativo branco com sombra e texto roxo.
|
| Nao e navegacao de rota: para trocar de PAGINA existem a sidebar e o crumb. Aqui e troca de
| recorte dentro da mesma tela, e por isso o estado vive em quem chama.
*/
export type Aba<T extends string> = { valor: T; label: string }

export function Tabs<T extends string>({
  abas,
  ativa,
  onChange,
  className,
  'aria-label': ariaLabel,
}: {
  abas: ReadonlyArray<Aba<T>>
  ativa: T
  onChange: (v: T) => void
  className?: string
  'aria-label': string
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn('flex w-fit flex-wrap gap-1 rounded-full bg-gc-lavanda p-1', className)}
    >
      {abas.map((a) => {
        const on = a.valor === ativa
        return (
          <button
            key={a.valor}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(a.valor)}
            className={cn(
              'cursor-pointer rounded-full px-4 py-2 text-[13px] transition',
              on
                ? 'bg-white font-bold text-gc-roxo shadow-sm'
                : 'font-medium text-gc-texto-medio hover:text-gc-roxo',
            )}
          >
            {a.label}
          </button>
        )
      })}
    </div>
  )
}
