import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { useId } from 'react'
import { cn } from '../../lib/utils'

/*
| Campo de formulario — borda lavanda, foco roxo, raio 14.
|
| O raio NAO e o `rounded-full` do campo de busca do /inicio: busca e pilula porque e uma linha
| unica de acao; formulario e caixa para ler o que se digitou, e pilula em textarea de 4 linhas
| vira desenho errado.
|
| O ERRO NAO E SO TEXTO VERMELHO: a borda fica vermelha e a mensagem vai abaixo em 12px/700.
| Vermelho de sistema e reservado para falha de carregamento (ErrorState); erro de campo e
| "falta preencher", que e o estado normal de um formulario sendo preenchido.
*/
const BASE = 'w-full rounded-[14px] border bg-white px-4 py-3 text-sm text-gc-ink gc-focus-roxo placeholder:text-gc-texto-fraco'

function Envelope({
  id,
  label,
  erro,
  dica,
  children,
}: {
  id: string
  label?: ReactNode
  erro?: string
  dica?: ReactNode
  children: ReactNode
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-bold text-gc-ink">
          {label}
        </label>
      )}
      {children}
      {erro && <div className="mt-1.5 text-xs font-bold text-gc-erro">{erro}</div>}
      {!erro && dica && <div className="mt-1.5 text-xs text-gc-texto-suave">{dica}</div>}
    </div>
  )
}

type Comuns = { label?: ReactNode; erro?: string; dica?: ReactNode }

export function Field({
  label,
  erro,
  dica,
  className,
  ...props
}: Comuns & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Envelope id={id} label={label} erro={erro} dica={dica}>
      <input
        id={id}
        aria-invalid={!!erro}
        className={cn(BASE, erro ? 'border-gc-erro' : 'border-gc-borda', className)}
        {...props}
      />
    </Envelope>
  )
}

export function TextareaField({
  label,
  erro,
  dica,
  className,
  ...props
}: Comuns & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Envelope id={id} label={label} erro={erro} dica={dica}>
      <textarea
        id={id}
        aria-invalid={!!erro}
        className={cn(BASE, 'resize-y', erro ? 'border-gc-erro' : 'border-gc-borda', className)}
        {...props}
      />
    </Envelope>
  )
}

export function SelectField({
  label,
  erro,
  dica,
  className,
  children,
  ...props
}: Comuns & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Envelope id={id} label={label} erro={erro} dica={dica}>
      <select
        id={id}
        aria-invalid={!!erro}
        className={cn(BASE, erro ? 'border-gc-erro' : 'border-gc-borda', className)}
        {...props}
      >
        {children}
      </select>
    </Envelope>
  )
}

/*
| Campo de BUSCA — a pilula do topo do /inicio. Separado do `Field` porque e outra peca: raio
| cheio, icone a esquerda e nenhum rotulo (o placeholder e o rotulo).
*/
export function SearchField({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="search"
      className={cn(
        'h-11 w-full rounded-full border border-gc-borda bg-white px-5 text-sm text-gc-ink',
        'gc-focus-roxo placeholder:text-gc-texto-fraco',
        className,
      )}
      {...props}
    />
  )
}
