import { ReactNode } from 'react';
export declare function EmptyState({ titulo, descricao, acao, ilustracao, }: {
    titulo: string;
    descricao: ReactNode;
    acao?: ReactNode;
    /** `false` colapsa o slot — para o vazio dentro de card pequeno. */
    ilustracao?: ReactNode | false;
}): import("react").JSX.Element;
