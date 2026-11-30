import type { ReactNode } from 'react'
import { Card } from './card'

/*
| Estado vazio — e o motivo de ele ser primitiva e a `acao`.
|
| O vazio sem saida era o padrao: "Nenhum curso encontrado." com o botao de criar a 700px de
| distancia. Aqui a saida fica junto da mensagem.
|
| A ilustracao e um slot reservado tracejado. Enquanto a arte nao existe, o placeholder e
| honesto: mostra que falta peca, em vez de fingir que o desenho e o vazio.
*/
export function EmptyState({
  titulo,
  descricao,
  acao,
  ilustracao,
}: {
  titulo: string
  descricao: ReactNode
  acao?: ReactNode
  /** `false` colapsa o slot — para o vazio dentro de card pequeno. */
  ilustracao?: ReactNode | false
}) {
  return (
    <Card padding={false} className="px-6 py-14 text-center">
      {ilustracao !== false && (
        <div className="mx-auto mb-5 flex h-[150px] w-[180px] items-center justify-center rounded-2xl border border-dashed border-gc-lavanda-2 bg-gc-lavanda p-3.5">
          {ilustracao ?? (
            <span className="font-mono text-[11px] leading-relaxed text-gc-texto-fraco">
              ilustração da marca
              <br />
              180×150
            </span>
          )}
        </div>
      )}
      <h3 className="mb-2 text-lg font-bold text-gc-ink">{titulo}</h3>
      <p className="mx-auto max-w-[34em] text-sm leading-[1.4] text-gc-texto-suave">{descricao}</p>
      {acao && <div className="mt-5 flex justify-center gap-2.5">{acao}</div>}
    </Card>
  )
}
