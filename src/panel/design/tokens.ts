/*
| A paleta do painel — a MESMA da area do aluno.
|
| Fonte: as telas do /inicio, /cursos e /perfil do Academy (Figma "Minha Trilha", nov/2026),
| amostradas e conferidas contra `resources/css/app.css` (bloco `[data-lp]`).
|
| Na primeira versao deste arquivo os valores eram os do painel de conteudo (/cms): lima sobre
| preto, cinza de borda, texto em preto. Estava errado — o painel de conteudo e uma tela interna
| antiga, e o design do produto e o que o aluno ve.
|
| Os mesmos valores existem como utility do Tailwind (`bg-gc-roxo`, `text-gc-texto-suave`) pelo
| bloco @theme de src/styles/panel.css. Use a utility no JSX; use este objeto so onde a cor
| precisa ser valor de JS (canvas, SVG, grafico).
|
| DUAS FONTES, UM VALOR: quem altera um lado altera o outro.
*/
export const cor = {
  /** acao principal — o roxo do aluno */
  roxo: '#5E28AE',
  /** hover da acao */
  roxoEscuro: '#4B1B91',
  roxoClaro: '#7A4CC4',
  /** destaque; NUNCA texto sobre branco (1.16:1) */
  lima: '#C3F526',
  limaInk: '#14210A',
  /** fundo da pagina */
  fundo: '#F6F6F6',
  /** preenchimento de destaque: chip, tile, item ativo */
  lavanda: '#F5F4FE',
  /** trilho, borda de tile */
  lavanda2: '#DFD8FC',
  /** borda de card e campo */
  borda: '#E7DFF0',
  /** divisor interno */
  bordaSuave: '#EEE8F4',
  /** titulo */
  ink: '#101014',
  /** corpo */
  texto: '#5D5D5D',
  /** rotulo e apoio (escada de roxo acinzentado) */
  textoMedio: '#6B5B86',
  textoSuave: '#756583',
  textoFraco: '#81748E',
  textoFraco2: '#867B91',
  /** trilho neutro */
  cinza: '#EEE8F4',
  /** status */
  verde: '#06E785',
  verdeInk: '#00301B',
  /** familia da conquista */
  conquista: '#8142E5',
  conquistaBg: '#FAF7FF',
  conquistaLinha: '#E3D5FA',
  /** erro de sistema */
  erro: '#B42318',
  erroBg: '#FDE2E1',
  erroLinha: '#F8C9C6',
  /** aviso */
  alertaBg: '#FFF3C4',
  alertaLinha: '#F0C94A',
  alertaInk: '#6B4E00',
} as const

export type Cor = (typeof cor)[keyof typeof cor]
