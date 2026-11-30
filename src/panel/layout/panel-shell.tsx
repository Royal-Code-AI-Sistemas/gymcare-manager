import type { ReactNode } from 'react'
import { ShellProvider } from './shell'
import { Sidebar, type NavGroup, type NavItem } from './sidebar'
import { Topbar, type Crumb, type TopbarProps } from './topbar'
import { cn } from '../../lib/utils'

/*
| O shell do painel — a moldura do /inicio aplicada ao back-office.
|
| A MOLDURA E A MESMA do aluno, e de proposito: menu lateral branco flutuante, conteudo sobre
| #F6F6F6, respiro de 36px nas laterais no desktop e barra inferior no mobile. O painel e a mesma
| tela do produto, nao um sistema a parte com a sua propria cara.
|
| A TIPOGRAFIA BASE (14px/1.4) fica aqui e nao no <body>: o painel divide a folha de estilo com a
| landing e com a area do aluno, que tem a sua.
|
| A LARGURA TAMBEM. As telas usavam quatro larguras diferentes e o conteudo saltava ao navegar.
| O design usa uma; tela que precisa de coluna estreita estreita por dentro, com max-w proprio.
*/
export function PanelShell({
  navGroups,
  activeHref,
  trilha,
  busca,
  avisos,
  brandTitulo,
  brandSubtitulo,
  marca,
  user,
  footer,
  onNavigate,
  onPerfil,
  children,
}: {
  navGroups: ReadonlyArray<NavGroup>
  activeHref: string
  trilha?: ReadonlyArray<Crumb>
  busca?: TopbarProps['busca']
  avisos?: number
  brandTitulo?: string
  brandSubtitulo?: string
  marca?: ReactNode
  user?: { name: string; role: string } | null
  footer?: ReactNode
  onNavigate?: (item: NavItem) => void
  onPerfil?: () => void
  children: ReactNode
}) {
  // Barra inferior do mobile: os quatro primeiros destinos, como no /inicio.
  const barra = navGroups.flatMap((g) => g.items).slice(0, 4)

  return (
    <ShellProvider>
      <div className="min-h-dvh bg-gc-fundo text-sm leading-[1.4] text-gc-texto">
        <div className="lg:flex lg:items-start lg:gap-9 lg:px-10 lg:py-9">
          <Sidebar
            navGroups={navGroups}
            activeHref={activeHref}
            brandTitulo={brandTitulo}
            brandSubtitulo={brandSubtitulo}
            marca={marca}
            user={user}
            footer={footer}
            onNavigate={onNavigate}
          />

          <div className="min-w-0 flex-1">
            <div className="px-4 pt-5 lg:px-0 lg:pt-0">
              <Topbar
                trilha={trilha}
                busca={busca}
                avisos={avisos}
                usuario={user}
                onPerfil={onPerfil}
              />
              <main className="pb-24 lg:pb-10">{children}</main>
            </div>
          </div>
        </div>

        {/* Barra inferior (mobile) */}
        <nav
          aria-label="Navegação principal"
          className="fixed inset-x-0 bottom-0 z-30 grid border-t border-gc-borda bg-white px-1 pt-1.5 pb-3 lg:hidden"
          style={{ gridTemplateColumns: `repeat(${barra.length}, minmax(0, 1fr))` }}
        >
          {barra.map((item) => {
            const on = activeHref === item.href || activeHref.startsWith(`${item.href}/`)
            const Icone = item.icone
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={on ? 'page' : undefined}
                onClick={(e) => {
                  if (!onNavigate) return
                  e.preventDefault()
                  onNavigate(item)
                }}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[11px] transition',
                  on ? 'font-bold text-gc-roxo' : 'font-semibold text-gc-texto-suave',
                )}
              >
                {Icone && <Icone className="size-6" />}
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>
    </ShellProvider>
  )
}
