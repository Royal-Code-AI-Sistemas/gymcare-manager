import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/*
| O canal entre uma TELA e o topo do painel — que e do LAYOUT, nao da tela.
|
| Quando cada tela importava o proprio cabecalho, o resultado foram duas dezenas de cabecalhos
| ligeiramente diferentes e dezenas de crumbs escritos a mao, com quatro separadores distintos e
| rotulos que divergiam do menu. Subir o topo para o layout resolve isso, mas cria o problema
| oposto: a tela ainda precisa contribuir com o nome da entidade aberta, o selo de "salvo" e os
| seus botoes de acao.
|
| SAO DOIS MECANISMOS DIFERENTES, de proposito:
|
| - Texto (folha do crumb, selo) vai por estado. E string: comparavel, estavel entre renders, e
|   setar o mesmo valor duas vezes nao re-renderiza.
| - Botoes vao por PORTAL. Guardar JSX em estado re-renderizaria o layout a cada render da tela,
|   porque o elemento e novo toda vez — e o laco so apareceria em producao, sob interacao.
*/
type ShellValue = {
  /** Nome da entidade aberta, acrescentado ao fim do crumb. */
  folha?: string
  setFolha: (v?: string) => void
  /** Texto do selo verde. So as telas que salvam sozinhas o preenchem. */
  salvo?: string
  setSalvo: (v?: string) => void
  /** No do topo onde as acoes da tela sao portadas. */
  slotAcoes: HTMLElement | null
  setSlotAcoes: (el: HTMLElement | null) => void
}

const ShellContext = createContext<ShellValue | null>(null)

export function ShellProvider({ children }: { children: ReactNode }) {
  const [folha, setFolha] = useState<string | undefined>()
  const [salvo, setSalvo] = useState<string | undefined>()
  const [slotAcoes, setSlotAcoes] = useState<HTMLElement | null>(null)

  const valor = useMemo(
    () => ({ folha, setFolha, salvo, setSalvo, slotAcoes, setSlotAcoes }),
    [folha, salvo, slotAcoes],
  )

  return <ShellContext.Provider value={valor}>{children}</ShellContext.Provider>
}

function useShell(): ShellValue {
  const ctx = useContext(ShellContext)
  if (!ctx) throw new Error('useShell precisa de <PanelShell> no topo da árvore')
  return ctx
}

export { useShell }

/*
| Acrescenta o nome da entidade ao fim do crumb.
|
| `undefined` enquanto a query nao voltou e o comportamento certo: o crumb mostra so os
| ancestrais ("Alunos") em vez de piscar um titulo vazio no cabecalho.
*/
export function useCrumbFolha(nome?: string) {
  const { setFolha } = useShell()
  useEffect(() => {
    setFolha(nome)
    return () => setFolha(undefined)
  }, [nome, setFolha])
}

/*
| Liga o selo "Salvo automaticamente".
|
| So chame numa tela que REALMENTE salva sozinha. Anunciar "salvo" onde o editor ainda precisa
| clicar e a pior mentira que um painel pode contar — a pessoa fecha a aba confiando no selo.
*/
export function useSeloSalvo(texto?: string) {
  const { setSalvo } = useShell()
  useEffect(() => {
    setSalvo(texto)
    return () => setSalvo(undefined)
  }, [texto, setSalvo])
}

/** Os botoes da tela, renderizados dentro do topo global. */
export function AcoesDaTela({ children }: { children: ReactNode }) {
  const { slotAcoes } = useShell()
  if (!slotAcoes) return null
  return createPortal(children, slotAcoes)
}
