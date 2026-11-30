import type { ReactNode } from 'react'

/*
| Cabecalho de tela — o do /inicio: eyebrow roxo em caixa alta, h1 grande em preto, subtitulo em
| roxo acinzentado e as acoes a direita.
|
| O eyebrow e opcional e existe porque o design o usa para dizer ONDE a pessoa esta ("SE
| ESPECIALIZE E VÁ ALÉM", "MINHA TRILHA"). Nao e decoracao: numa tela de painel ele substitui
| metade dos paragrafos de introducao.
|
| O <h1> e OBRIGATORIO: tela de editor tende a nao ter nenhum e o "titulo" vira um <input> sem
| borda — um campo de texto nao diz a ninguem que pagina e esta.
|
| O subtitulo tem max-w 52em de proposito: linha de leitura, nao largura do conteiner.
*/
export function PageHeader({
  titulo,
  sobretitulo,
  descricao,
  acoes,
  children,
}: {
  titulo: ReactNode
  /** Eyebrow roxo em caixa alta, acima do titulo. */
  sobretitulo?: ReactNode
  descricao?: ReactNode
  acoes?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          {sobretitulo && (
            <p className="text-sm leading-[1.4] font-bold text-gc-roxo uppercase">{sobretitulo}</p>
          )}
          <h1 className="mt-2 text-[2rem] leading-[1.2] font-bold text-gc-ink lg:text-[2.25rem]">
            {titulo}
          </h1>
          {descricao && (
            <p className="mt-2 max-w-[52em] text-sm leading-[1.4] text-gc-texto-suave">{descricao}</p>
          )}
        </div>
        {acoes && <div className="flex items-center gap-2.5">{acoes}</div>}
      </div>
      {children}
    </div>
  )
}
