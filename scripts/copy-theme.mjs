/*
| Copia a folha de TEMA para o dist.
|
| O `styles.css` que a lib publica e um build FECHADO do Tailwind: contem as utilities que o
| codigo da lib usa e mais nada. Isso serve para quem so consome componentes prontos, mas quebra
| quem escreve `bg-gc-azul` na PROPRIA tela — a classe nao existe no CSS publicado, e o texto sai
| sem cor (foi exatamente o que aconteceu com as telas do CMS).
|
| `theme.css` e o mesmo arquivo fonte, sem build: quem consome importa no @import do seu Tailwind
| e passa a gerar as utilities que o SEU codigo usa, com os tokens da lib. Uma paleta, dois modos
| de consumo.
*/
import { copyFileSync } from 'node:fs'

copyFileSync('src/styles/panel.css', 'dist/theme.css')
console.log('copy-theme: dist/theme.css')
