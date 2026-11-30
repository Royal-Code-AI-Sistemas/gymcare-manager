import { useEffect, useState, type ComponentType, type ReactNode } from 'react'
import { ChevronLeft, GymcareGlyph } from './icons'
import { cn } from '../../lib/utils'

export type NavItem = {
  label: string
  href: string
  /** Icone lucide. Sem icone o item mostra so o texto (e nao colapsa bem — prefira sempre passar). */
  icone?: ComponentType<{ className?: string }>
  /** Contador a direita (ex.: duvidas sem resposta). Zero nao desenha nada. */
  badge?: number
}

export type NavGroup = { title?: string; items: NavItem[] }

/*
| A sidebar do painel: BRANCA, arredondada, com sombra — a mesma peca do /inicio.
|
| A versao anterior era preta e reta, copiada do painel de conteudo. A do aluno e branca e
| flutuante (`rounded-2xl` + sombra macia), com itens em PILULA e o ativo em lavanda com texto
| roxo. E a mesma coisa que o aluno ve, o que e o ponto: o painel e o mesmo produto.
|
| RECOLHIVEL, e o estado PERSISTE. O menu recolhido e preferencia de quem trabalha o dia inteiro
| em tela de 1366px; perder isso a cada navegacao faria a pessoa recolher de novo toda manha.
|
| O ITEM ATIVO E POR PREFIXO e pelo prefixo MAIS ESPECIFICO: `/admin/alunos/12` mantem "Alunos"
| aceso, e com itens que sao prefixo um do outro o primeiro que casasse acenderia o pai.
*/
export function Sidebar({
  navGroups,
  activeHref,
  brandTitulo = 'GYMCARE',
  brandSubtitulo,
  marca,
  user,
  footer,
  onNavigate,
  recolhivel = true,
}: {
  navGroups: ReadonlyArray<NavGroup>
  activeHref: string
  brandTitulo?: string
  brandSubtitulo?: string
  /** Substitui o glifo da marca no topo (ex.: wordmark proprio). */
  marca?: ReactNode
  user?: { name: string; role: string } | null
  /** Substitui o rodape inteiro (avatar + nome). */
  footer?: ReactNode
  onNavigate?: (item: NavItem) => void
  recolhivel?: boolean
}) {
  const [fechado, setFechado] = useState(false)

  // Preferencia de layout, nao dado de sessao: por isso localStorage e nao cookie.
  useEffect(() => {
    setFechado(localStorage.getItem('gc-menu-fechado') === '1')
  }, [])

  function alternar() {
    setFechado((v) => {
      localStorage.setItem('gc-menu-fechado', v ? '0' : '1')
      return !v
    })
  }

  const hrefs = navGroups
    .flatMap((g) => g.items.map((i) => i.href))
    .sort((a, b) => b.length - a.length)
  const ativo = hrefs.find((h) => activeHref === h || activeHref.startsWith(`${h}/`))

  return (
    <div className="sticky top-9 hidden h-[calc(100dvh-4.5rem)] flex-none items-start lg:flex">
      <nav
        aria-label="Navegação principal"
        className={cn(
          'flex h-full flex-col overflow-y-auto rounded-2xl bg-white py-6 gc-sombra-card transition-[width,padding] duration-300',
          fechado ? 'w-20 px-3' : 'w-[17.5rem] px-6',
        )}
      >
        <div className={cn('mb-8 flex items-center', fechado && 'justify-center')}>
          {marca ?? (
            <span className="flex items-center gap-2.5">
              <GymcareGlyph className="size-8 flex-none text-gc-roxo" />
              {!fechado && (
                <span className="leading-tight">
                  <span className="block text-[15px] font-bold tracking-[0.02em] text-gc-ink">
                    {brandTitulo}
                  </span>
                  {brandSubtitulo && (
                    <span className="block text-[11px] font-medium text-gc-texto-fraco">
                      {brandSubtitulo}
                    </span>
                  )}
                </span>
              )}
            </span>
          )}
        </div>

        {navGroups.map((grupo, gi) => (
          <div key={grupo.title ?? gi} className="w-full">
            {grupo.title && !fechado && (
              <div className="px-4 pt-3 pb-2 text-[10px] font-bold tracking-[0.1em] text-gc-texto-fraco uppercase">
                {grupo.title}
              </div>
            )}
            {grupo.title && fechado && <div className="my-3 border-t border-gc-borda-suave" />}

            <ul className="flex flex-col gap-1">
              {grupo.items.map((item) => {
                const on = item.href === ativo
                const Icone = item.icone
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={on ? 'page' : undefined}
                      title={fechado ? item.label : undefined}
                      onClick={(e) => {
                        if (!onNavigate) return
                        // Sem isto o clique navegaria de verdade e o SPA remontaria a pagina.
                        e.preventDefault()
                        onNavigate(item)
                      }}
                      className={cn(
                        'gc-nav-item flex min-h-11 items-center gap-3 rounded-full px-4 text-sm leading-[1.4] transition',
                        fechado && 'justify-center px-0',
                        on ? 'bg-gc-lavanda font-bold text-gc-roxo' : 'font-medium text-gc-texto',
                      )}
                    >
                      {Icone && <Icone className={cn('size-[22px] flex-none', on && 'text-gc-roxo')} />}
                      {!fechado && (
                        <>
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {item.badge !== undefined && item.badge > 0 && (
                            <span className="rounded-full bg-gc-roxo px-2 py-0.5 text-[10px] font-bold text-white">
                              {item.badge}
                            </span>
                          )}
                        </>
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}

        <div className="mt-auto pt-6">
          {footer ?? (
            <div
              className={cn(
                'flex items-center gap-2.5 border-t border-gc-borda-suave pt-4',
                fechado && 'justify-center',
              )}
            >
              <div className="flex size-9 flex-none items-center justify-center rounded-full bg-gc-lavanda text-[12px] font-bold text-gc-roxo">
                {user ? iniciais(user.name) : '·'}
              </div>
              {!fechado && (
                <div className="min-w-0 leading-tight">
                  <div className="truncate text-sm font-bold text-gc-ink">{user?.name}</div>
                  <div className="text-xs text-gc-texto-fraco">{rotuloPapel(user?.role)}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      {recolhivel && (
        <button
          type="button"
          onClick={alternar}
          aria-label={fechado ? 'Abrir o menu' : 'Recolher o menu'}
          className="sticky top-[4.6rem] -ml-3.5 mt-[4.6rem] flex size-7 flex-none cursor-pointer items-center justify-center rounded-full border border-gc-borda bg-white text-gc-texto shadow-sm transition hover:text-gc-roxo focus-visible:outline-2 focus-visible:outline-gc-roxo"
        >
          <ChevronLeft className={cn('size-3.5 transition', fechado && 'rotate-180')} />
        </button>
      )}
    </div>
  )
}

function iniciais(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
}

/** O papel sozinho nao diz nada a quem abriu o link; o painel diz onde a pessoa esta. */
function rotuloPapel(role?: string): string {
  if (!role) return ''
  return role[0].toUpperCase() + role.slice(1)
}
