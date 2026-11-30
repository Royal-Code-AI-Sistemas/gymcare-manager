/** Blocos lavanda pulsando com a altura da linha real — nao um "Carregando…" que desloca o layout. */
export declare function LoadingState({ linhas }: {
    linhas?: number;
}): import("react").JSX.Element;
export declare function ErrorState({ titulo, descricao, detalhe, onRetry, }: {
    titulo?: string;
    descricao?: string;
    /** Mensagem crua do GraphQL/rede. Vai para o console, nunca para a tela. */
    detalhe?: string;
    onRetry?: () => void;
}): import("react").JSX.Element;
