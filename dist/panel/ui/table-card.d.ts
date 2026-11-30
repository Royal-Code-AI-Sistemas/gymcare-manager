import { ReactNode } from 'react';
export declare function TableCard({ titulo, total, busca, acao, children, }: {
    titulo: ReactNode;
    total?: number;
    busca?: {
        valor: string;
        onChange: (v: string) => void;
        placeholder?: string;
    };
    /** Acao a direita do titulo (ex.: "Recarregar", "Novo"). */
    acao?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
