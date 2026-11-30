import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| Pilula de skill/categoria — lavanda com texto roxo, ou tracejada para "+ adicionar".
|
| A variante `adicionar` e o que diz que a lista e editavel: sem ela o usuario le os chips como
| rotulo, nao como campo.
*/
export function Chip({
  children,
  variante = 'solido',
  onClick,
  className,
}: {
  children: ReactNode
  variante?: 'solido' | 'adicionar'
  onClick?: () => void
  className?: string
}) {
  const base = 'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold'
  const estilo =
    variante === 'adicionar'
      ? 'border border-dashed border-gc-linha-500 text-gc-texto-suave'
      : 'bg-gc-lavanda text-gc-roxo'

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(base, estilo, 'cursor-pointer transition hover:bg-gc-lavanda-2', className)}
      >
        {children}
      </button>
    )
  }
  return <span className={cn(base, estilo, className)}>{children}</span>
}
