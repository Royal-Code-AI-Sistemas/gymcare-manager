import { cn } from '../../lib/utils'

/*
| Interruptor. E <button> e nao <div> porque as implementacoes antigas eram div: sem foco por
| teclado e sem papel de switch para leitor de tela.
|
| Ligado e o roxo de acao — o verde do design e status (publicado), nao "chave ligada".
*/
export function Toggle({
  ligado,
  onChange,
  tamanho = 'md',
  'aria-label': ariaLabel,
  disabled,
}: {
  ligado: boolean
  onChange: (v: boolean) => void
  tamanho?: 'md' | 'lg'
  'aria-label': string
  disabled?: boolean
}) {
  const lg = tamanho === 'lg'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!ligado)}
      className={cn(
        'relative flex-none rounded-full transition-colors',
        lg ? 'h-[26px] w-11' : 'h-[22px] w-[38px]',
        ligado ? 'bg-gc-roxo' : 'bg-gc-lavanda-2',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
      )}
    >
      <span
        className={cn(
          'absolute top-[3px] block rounded-full bg-white transition-all',
          lg ? 'size-5' : 'size-4',
          ligado ? 'right-[3px]' : 'left-[3px]',
        )}
      />
    </button>
  )
}

/*
| Linha de configuracao: rotulo + explicacao a esquerda, interruptor a direita.
|
| A explicacao nao e opcional por acidente: toda chave liga uma regra de negocio, e o design
| escreve o efeito embaixo do rotulo em vez de esperar que "Sequencial" se explique sozinho.
*/
export function ToggleRow({
  titulo,
  descricao,
  ligado,
  onChange,
  disabled,
}: {
  titulo: string
  descricao: string
  ligado: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-bold text-gc-ink">{titulo}</div>
        <p className="mt-0.5 text-xs text-gc-texto-suave">{descricao}</p>
      </div>
      <Toggle ligado={ligado} onChange={onChange} tamanho="lg" disabled={disabled} aria-label={titulo} />
    </div>
  )
}
