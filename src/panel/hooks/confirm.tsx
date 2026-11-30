import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { Button } from '../ui'

/*
| Modal de confirmacao de marca — substitui o window.confirm() nativo em toda acao destrutiva.
|
| OS QUATRO CAMPOS SAO OBRIGATORIOS, e e o que importa aqui.
|
| Com `title` e `confirmLabel` opcionais havia um atalho que aceitava so a mensagem, e sete dos
| oito call sites caíam nos genericos: tres modais destrutivos diferentes perguntavam "Tem
| certeza?" e ofereciam um botao escrito "Confirmar". O que a pessoa vai apagar nao estava em
| lugar nenhum do modal.
|
| `hint` e o bloco cinza do design e carrega o IMPACTO: "38 tecnicos estao matriculados e 12 ja
| concluiram. O progresso deles sera recalculado." E a informacao que decide a resposta.
*/
export type ConfirmOptions = {
  /** Faixa lima no header preto. Quase sempre "ACAO DESTRUTIVA". */
  kicker: string
  /** A pergunta, nomeando o objeto: "Excluir esta aula?", nao "Tem certeza?". */
  title: string
  /** O que vai acontecer, com o nome do que sera removido. */
  message: string
  /** A quem isso afeta e o que sera recalculado. */
  hint: string
  /** O verbo da acao: "Excluir aula", nunca "Confirmar". */
  confirmLabel: string
}

type ConfirmContextValue = (options: ConfirmOptions) => Promise<boolean>

const ConfirmContext = createContext<ConfirmContextValue | null>(null)

export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [options, setOptions] = useState<ConfirmOptions | null>(null)
  const resolver = useRef<((value: boolean) => void) | undefined>(undefined)

  const confirmar = useCallback<ConfirmContextValue>((opts) => {
    setOptions(opts)
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve
    })
  }, [])

  function responder(valor: boolean) {
    setOptions(null)
    resolver.current?.(valor)
  }

  return (
    <ConfirmContext.Provider value={confirmar}>
      {children}
      {options && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={options.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-6"
        >
          <div className="w-full max-w-[520px] overflow-hidden rounded-[22px] bg-white shadow-2xl">
            {/* Cabecalho lavanda, nao preto: a hierarquia vem do roxo do kicker e do tamanho do
                titulo, nao de um bloco escuro que some quando a tela esta no sol. */}
            <div className="bg-gc-lavanda px-6 py-5">
              <div className="text-[10px] font-bold tracking-[0.1em] text-gc-roxo uppercase">
                {options.kicker}
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-gc-ink">{options.title}</h3>
            </div>
            <div className="p-6 text-sm text-gc-texto">
              <p className="mb-3.5">{options.message}</p>
              <div className="rounded-[10px] border border-gc-linha bg-gc-fundo-suave p-3.5 text-[13px]">
                {options.hint}
              </div>
            </div>
            <div className="flex justify-end gap-2.5 border-t border-gc-linha px-6 py-4">
              <Button variante="white" tamanho="sm" onClick={() => responder(false)}>
                Cancelar
              </Button>
              {/*
                | O botao da acao e o UNICO elemento escuro do modal, e so no hover: o modal
                | inteiro ja e o aviso, e um botao vermelho que diz "ACAO DESTRUTIVA" dentro de
                | um titulo que diz "ACAO DESTRUTIVA" repete o recado em outra cor. O verbo do
                | confirmLabel e o que carrega a decisao.
                */}
              <button
                type="button"
                onClick={() => responder(true)}
                className="cursor-pointer rounded-full border border-gc-borda bg-white px-5 py-2 text-[13px] font-bold text-gc-ink transition hover:border-gc-ink hover:bg-gc-ink hover:text-gc-lima"
              >
                {options.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  )
}

export function useConfirm(): ConfirmContextValue {
  const ctx = useContext(ConfirmContext)
  if (!ctx) throw new Error('useConfirm precisa de <ConfirmProvider> no topo da árvore')
  return ctx
}
