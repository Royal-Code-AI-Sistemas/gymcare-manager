import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { ProgressBar } from './progress-bar'

/*
| O número de destaque.
|
| E o tile lavanda do "Seu ritmo" do /inicio: fundo #F5F4FE, número grande em roxo, rótulo em
| roxo acinzentado embaixo. Nao tem icone porque o design nao tem — o que identifica o numero e
| o rotulo, e icone em cima de numero pequeno so rouba area.
|
| A variante `roxo` (cartao cheio) existe para o KPI que o gestor deve olhar primeiro, como o
| card de Score do aluno. Uma por grid: dois cartoes roxos nao destacam nada.
*/
export function StatCard({
  rotulo,
  valor,
  sub,
  tom = 'lavanda',
  barra,
  className,
}: {
  rotulo: string
  valor: ReactNode
  sub?: ReactNode
  /** `azul` e apelido de `roxo` (nome usado pelo painel de conteudo). */
  tom?: 'lavanda' | 'roxo' | 'branco' | 'azul'
  /** Progresso 0–100 desenhado abaixo do numero. */
  barra?: number
  className?: string
}) {
  const cheio = tom === 'roxo' || tom === 'azul'
  return (
    <div
      className={cn(
        'rounded-2xl p-4',
        tom === 'lavanda' && 'bg-gc-lavanda',
        tom === 'branco' && 'border border-gc-borda bg-white',
        cheio && 'bg-gc-roxo text-white',
        className,
      )}
    >
      <div
        className={cn(
          'text-xs leading-[1.4]',
          cheio ? 'text-[#EEE5FA]' : 'text-gc-texto-suave',
        )}
      >
        {rotulo}
      </div>
      <div
        className={cn(
          'pt-1 text-2xl leading-[1.2] font-bold',
          cheio ? 'text-white' : 'text-gc-roxo',
        )}
      >
        {valor}
      </div>
      {barra !== undefined && (
        <ProgressBar
          valor={barra}
          tom={cheio ? 'lima' : 'roxo'}
          altura={5}
          className={cn('mt-2', cheio && 'bg-white')}
        />
      )}
      {sub && (
        <div className={cn('text-xs', cheio ? 'text-[#EEE5FA]' : 'text-gc-texto-fraco')}>{sub}</div>
      )}
    </div>
  )
}
