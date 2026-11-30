import { Fragment } from 'react'
import { Bell, CircleHelp, Search } from './icons'
import { useShell } from './shell'

/*
| O topo do painel — a mesma peca do /inicio: busca em pilula a esquerda, icones de ajuda e sino,
| e o avatar com o nome a direita. O crumb entra no lugar da busca quando a tela nao tem busca.
|
| Vive no PanelShell e e renderizado UMA vez. As telas contribuem pelo shell context — nenhuma
| importa este arquivo.
|
| O crumb vem por PROP (`trilha`) e nao de `useMatches`: o design system nao tem acoplamento com o
| roteador de quem o consome. Quem sabe a rota e o painel; o `useCrumbFolha` continua servindo
| para a tela contribuir com o nome da entidade aberta.
*/
export type Crumb = { label: string; to?: string }

export type TopbarProps = {
  trilha?: ReadonlyArray<Crumb>
  busca?: { placeholder?: string; valor: string; onChange: (v: string) => void }
  /** Numero de avisos no sino. */
  avisos?: number
  usuario?: { name: string; role: string } | null
  onPerfil?: () => void
}

export function Topbar({ trilha = [], busca, avisos, usuario, onPerfil }: TopbarProps) {
  const { folha, salvo, setSlotAcoes } = useShell()
  const caminho: Crumb[] = folha ? [...trilha, { label: folha }] : [...trilha]

  return (
    <header className="mb-6 flex flex-col gap-4 lg:mb-8 lg:flex-row lg:items-center lg:gap-6">
      {busca ? (
        <label className="flex h-14 w-full max-w-[44rem] items-center gap-3 rounded-full border border-gc-borda bg-white px-6 focus-within:border-gc-roxo lg:h-16">
          <Search className="size-5 flex-none text-gc-texto-fraco" />
          <span className="sr-only">{busca.placeholder ?? 'Buscar'}</span>
          <input
            type="search"
            value={busca.valor}
            onChange={(e) => busca.onChange(e.target.value)}
            placeholder={busca.placeholder ?? 'Buscar'}
            className="h-full min-w-0 flex-1 bg-transparent text-[0.95rem] text-gc-ink outline-none placeholder:text-gc-texto-fraco"
          />
        </label>
      ) : (
        <nav
          aria-label="Você está em"
          className="min-w-0 flex-1 text-sm font-medium text-gc-texto-suave"
        >
          {caminho.map((c, i) => {
            const ultimo = i === caminho.length - 1
            return (
              <Fragment key={`${c.label}-${i}`}>
                {i > 0 && <span className="mx-2 text-gc-lavanda-2">·</span>}
                <span className="whitespace-nowrap">
                  {c.to && !ultimo ? (
                    <a href={c.to} className="hover:text-gc-roxo">
                      {c.label}
                    </a>
                  ) : (
                    <span
                      aria-current={ultimo ? 'page' : undefined}
                      className={ultimo ? 'font-bold text-gc-ink' : undefined}
                    >
                      {c.label}
                    </span>
                  )}
                </span>
              </Fragment>
            )
          })}
        </nav>
      )}

      <div className="flex flex-none items-center gap-3 lg:ml-auto">
        {salvo && (
          <div className="flex flex-none items-center gap-1.5 rounded-full border border-gc-borda bg-white px-3 py-1.5 text-xs text-gc-texto">
            <span className="inline-block size-[7px] rounded-full bg-gc-verde" />
            <span>{salvo}</span>
          </div>
        )}

        {/* Slot das acoes da tela: as telas portam seus botoes para ca. */}
        <div ref={setSlotAcoes} className="flex flex-none items-center gap-2.5" />

        <span
          className="hidden size-10 cursor-default items-center justify-center rounded-[20px] border border-gc-borda bg-white text-gc-texto-suave sm:flex"
          title="Ajuda"
        >
          <CircleHelp className="size-5" />
        </span>

        <span
          className="relative flex size-10 cursor-default items-center justify-center rounded-[20px] border border-gc-borda bg-white text-gc-texto-suave"
          title="Avisos"
        >
          <Bell className="size-5" />
          {avisos !== undefined && avisos > 0 && (
            <span className="absolute -top-1 -right-1 flex size-4.5 items-center justify-center rounded-full bg-gc-roxo text-[10px] font-bold text-white">
              {avisos}
            </span>
          )}
        </span>

        <button
          type="button"
          onClick={onPerfil}
          className="flex cursor-pointer items-center gap-2 rounded-full pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gc-roxo"
        >
          <span className="flex size-11 flex-none items-center justify-center rounded-full bg-gc-lavanda text-[13px] font-bold text-gc-roxo">
            {usuario ? iniciais(usuario.name) : '·'}
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block max-w-[11rem] truncate text-sm font-bold text-gc-ink">
              {usuario?.name}
            </span>
            <span className="block pt-[3px] text-sm text-gc-texto-fraco">Meu perfil</span>
          </span>
        </button>
      </div>
    </header>
  )
}

function iniciais(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}
