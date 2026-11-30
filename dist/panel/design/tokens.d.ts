export declare const cor: {
    /** acao principal — o roxo do aluno */
    readonly roxo: "#5E28AE";
    /** hover da acao */
    readonly roxoEscuro: "#4B1B91";
    readonly roxoClaro: "#7A4CC4";
    /** destaque; NUNCA texto sobre branco (1.16:1) */
    readonly lima: "#C3F526";
    readonly limaInk: "#14210A";
    /** fundo da pagina */
    readonly fundo: "#F6F6F6";
    /** preenchimento de destaque: chip, tile, item ativo */
    readonly lavanda: "#F5F4FE";
    /** trilho, borda de tile */
    readonly lavanda2: "#DFD8FC";
    /** borda de card e campo */
    readonly borda: "#E7DFF0";
    /** divisor interno */
    readonly bordaSuave: "#EEE8F4";
    /** titulo */
    readonly ink: "#101014";
    /** corpo */
    readonly texto: "#5D5D5D";
    /** rotulo e apoio (escada de roxo acinzentado) */
    readonly textoMedio: "#6B5B86";
    readonly textoSuave: "#756583";
    readonly textoFraco: "#81748E";
    readonly textoFraco2: "#867B91";
    /** trilho neutro */
    readonly cinza: "#EEE8F4";
    /** status */
    readonly verde: "#06E785";
    readonly verdeInk: "#00301B";
    /** familia da conquista */
    readonly conquista: "#8142E5";
    readonly conquistaBg: "#FAF7FF";
    readonly conquistaLinha: "#E3D5FA";
    /** erro de sistema */
    readonly erro: "#B42318";
    readonly erroBg: "#FDE2E1";
    readonly erroLinha: "#F8C9C6";
    /** aviso */
    readonly alertaBg: "#FFF3C4";
    readonly alertaLinha: "#F0C94A";
    readonly alertaInk: "#6B4E00";
};
export type Cor = (typeof cor)[keyof typeof cor];
