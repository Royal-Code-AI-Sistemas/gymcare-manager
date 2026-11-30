import type { ReactNode } from 'react'
import { Card } from './card'
import { Field } from './field'

/*
| O card que embrulha uma listagem: titulo + contagem, campo de busca e a tabela.
|
| Existe porque a MESMA anatomia aparecia em toda tela de lista — card sem padding, cabecalho com
| "N alunos", busca a direita e a DataTable embaixo — e cada tela resolvia o cabecalho de um
| jeito (12px aqui, 14px ali; busca com 280px numa e 340px na outra). A repeticao nao era o
| problema; a divergencia era.
|
| A busca continua sendo da TELA: aqui so entram `valor` e `onChange`, porque quem sabe o que
| filtrar e quem tem os dados. Um `searchKeys` generico dentro da tabela faria a tabela conhecer
| o formato de cada dominio.
*/
export function TableCard({
  titulo,
  total,
  busca,
  acao,
  children,
}: {
  titulo: ReactNode
  total?: number
  busca?: { valor: string; onChange: (v: string) => void; placeholder?: string }
  /** Acao a direita do titulo (ex.: "Recarregar", "Novo"). */
  acao?: ReactNode
  children: ReactNode
}) {
  return (
    <Card padding={false}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gc-borda px-5 py-4">
        <div className="flex items-center gap-2.5 text-sm font-bold text-gc-ink">
          {titulo}
          {total !== undefined && (
            <span className="rounded-full bg-gc-lavanda px-2.5 py-1 text-[11px] font-bold text-gc-roxo">
              {total}
            </span>
          )}
        </div>
        <div className="flex w-full items-center gap-2.5 sm:w-auto">
          {busca && (
            <div className="w-full sm:w-[320px]">
              <Field
                placeholder={busca.placeholder ?? 'Buscar…'}
                value={busca.valor}
                onChange={(e) => busca.onChange(e.target.value)}
                aria-label={busca.placeholder ?? 'Buscar'}
              />
            </div>
          )}
          {acao}
        </div>
      </div>
      {children}
    </Card>
  )
}
