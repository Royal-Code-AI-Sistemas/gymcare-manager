import { useEffect, type ReactNode } from 'react'
import { X } from '../layout/icons'
import { cn } from '../../lib/utils'

/*
| Modal de formulario.
|
| O `useConfirm` cobre a pergunta destrutiva (com kicker, impacto e verbo); este cobre o
| FORMULARIO — "novo parceiro", "editar cupom". Sao coisas diferentes: confirmacao e uma decisao
| de um botao, formulario e uma tarefa com varios campos, e misturar as duas faria a confirmacao
| ganhar campos que nao sao dela.
|
| Fecha com Escape e com clique fora — as duas coisas que todo mundo tenta antes de procurar o X.
| O corpo rola sozinho (`max-h`), porque formulario longo em tela de 768px nao cabe inteiro.
*/
export function Modal({
  aberto,
  onFechar,
  titulo,
  descricao,
  children,
  rodape,
  largura = 'md',
}: {
  aberto: boolean
  onFechar: () => void
  titulo: ReactNode
  descricao?: ReactNode
  children: ReactNode
  rodape?: ReactNode
  largura?: 'sm' | 'md' | 'lg'
}) {
  useEffect(() => {
    if (!aberto) return
    function aoTeclar(e: KeyboardEvent) {
      if (e.key === 'Escape') onFechar()
    }
    document.addEventListener('keydown', aoTeclar)
    // Trava o scroll do fundo enquanto o modal esta aberto.
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', aoTeclar)
      document.body.style.overflow = anterior
    }
  }, [aberto, onFechar])

  if (!aberto) return null

  const larguras = { sm: 'max-w-[440px]', md: 'max-w-[560px]', lg: 'max-w-[760px]' } as const

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgb(16_16_20/0.55)] p-4"
      onClick={onFechar}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={typeof titulo === 'string' ? titulo : undefined}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-[22px] bg-white shadow-2xl',
          larguras[largura],
        )}
      >
        <div className="flex items-start gap-4 border-b border-gc-borda-suave px-6 py-5">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg leading-[1.3] font-bold text-gc-ink">{titulo}</h2>
            {descricao && (
              <p className="mt-1 text-sm leading-[1.4] text-gc-texto-suave">{descricao}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar"
            className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full text-gc-texto-suave transition hover:bg-gc-lavanda hover:text-gc-roxo"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {rodape && (
          <div className="flex justify-end gap-2.5 border-t border-gc-borda-suave bg-gc-fundo px-6 py-4">
            {rodape}
          </div>
        )}
      </div>
    </div>
  )
}
