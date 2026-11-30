import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

type ToastContextValue = (message: string) => void

const ToastContext = createContext<ToastContextValue | null>(null)

/*
| Barra flutuante no rodape com bolinha verde. Some sozinha depois de alguns segundos.
|
| BRANCA, nao preta: o painel nao tem superficie escura nenhuma — o preto do produto e a pilula
| de CTA do heroi, e um toast preto numa tela clara e a coisa mais pesada da pagina.
|
| E o retorno de toda acao que nao muda de tela: salvar, publicar, enviar. Sem ele a acao
| "funciona em silencio" e a pessoa clica duas vezes.
*/
export function ToastProvider({ children }: { children: ReactNode }) {
  const [mensagem, setMensagem] = useState<string | null>(null)

  const mostrar = useCallback<ToastContextValue>((msg) => {
    setMensagem(msg)
    setTimeout(() => setMensagem(null), 2600)
  }, [])

  return (
    <ToastContext.Provider value={mostrar}>
      {children}
      {mensagem && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center">
          <div className="flex items-center gap-2.5 rounded-full border border-gc-borda bg-white px-4 py-2.5 text-[13px] font-bold text-gc-ink shadow-[0_8px_24px_rgb(94_41_176/0.16)]">
            <span className="size-2 flex-none rounded-full bg-gc-verde" />
            {mensagem}
          </div>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast precisa de <ToastProvider> no topo da árvore')
  return ctx
}
