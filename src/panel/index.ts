/*
| O painel — o design system oficial dos paineis web da Gymcare.
|
| Este entrypoint existe separado do principal (@gymcare/ui) por uma razao de CONTRATO: as
| primitivas daqui sao as do design do produto (Claude Design, projeto 89b40826) e tem API e
| nomes proprios — `Button variante="lime"` e `PageHeader titulo=`, nao `variant=` e `title=`.
| O entrypoint raiz carrega as primitivas genericas anteriores, que continuam valendo para
| graficos, tabelas de dados e sobreposicoes; separar os dois evita quebrar quem ja consome.
|
| Regra de ouro das telas: uma acao principal (lima) por tela, o resto e azul (salvar) ou
| branco (secundario). O lima e 10% do sistema 60/20/10 — dois botoes limao na mesma tela
| anulam o destaque dos dois.
*/
export * from './ui'
export * from './layout'
export * from './hooks'
export { cor } from './design/tokens'
export type { Cor } from './design/tokens'
export { cn } from '../lib/utils'
