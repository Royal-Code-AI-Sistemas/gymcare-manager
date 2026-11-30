import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

/*
| O botao do painel. PILULA, como na area do aluno — o raio cheio e o que faz o botao parecer
| clicavel no design do produto; o raio 8px da primeira versao (copiada do /cms) foi embora com
| ela.
|
| A COR CODIFICA O PAPEL, e cada variante tem um:
|
|   primario   roxo cheio — a acao principal da tela. UMA por tela.
|   secundario branco com borda lavanda — o resto.
|   escuro     pilula preta com circulo lima — o CTA do heroi ("Assistir aula 3").
|   destrutivo branco com borda que vira preto/lima no hover.
|   fantasma   sem fundo, para acao terciaria dentro de linha.
|
| OS NOMES DA PRIMEIRA VERSAO CONTINUAM VALENDO como apelido (lime, blue, white, outlineDark,
| dangerInvert): sao 14 telas do CMS ja escritas com eles, e renomear tudo de uma vez viraria um
| commit de 300 linhas onde um erro de digitacao some no meio. Tela nova usa o nome de papel.
*/
export type VarianteBotao =
  | 'primario'
  | 'secundario'
  | 'escuro'
  | 'destrutivo'
  | 'fantasma'
  /* apelidos da versao anterior */
  | 'lime'
  | 'blue'
  | 'white'
  | 'outlineDark'
  | 'dangerInvert'

const VARIANTE: Record<VarianteBotao, string> = {
  primario: 'gc-btn-primary bg-gc-roxo text-white font-bold',
  secundario: 'gc-btn-white border border-gc-borda bg-white text-gc-ink font-bold',
  escuro: 'gc-btn-dark bg-gc-ink text-white font-bold',
  destrutivo: 'gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold',
  fantasma: 'bg-transparent text-gc-texto-medio font-bold hover:bg-gc-lavanda',
  /* apelidos */
  lime: 'gc-btn-primary bg-gc-roxo text-white font-bold',
  blue: 'gc-btn-primary bg-gc-roxo text-white font-bold',
  white: 'gc-btn-white border border-gc-borda bg-white text-gc-ink font-bold',
  outlineDark: 'gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold',
  dangerInvert: 'gc-btn-danger border border-gc-borda bg-white text-gc-ink font-bold',
}

/* Desabilitado e ESTADO, nao variante: qualquer uma pode estar desabilitada, e todas ficam do
   mesmo jeito (lavanda sobre cinza). Vem depois da variante de proposito. */
const DESABILITADO = 'bg-gc-cinza! text-gc-texto-fraco! border-transparent! cursor-not-allowed'

const TAMANHO = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
} as const

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variante?: VarianteBotao
  tamanho?: keyof typeof TAMANHO
  children: ReactNode
}

export function Button({
  variante = 'secundario',
  tamanho = 'md',
  className,
  disabled,
  ...props
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full transition',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gc-roxo',
        TAMANHO[tamanho],
        VARIANTE[variante],
        disabled && DESABILITADO,
        className,
      )}
      {...props}
    />
  )
}
