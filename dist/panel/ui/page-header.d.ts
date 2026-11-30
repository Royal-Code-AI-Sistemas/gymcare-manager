import { ReactNode } from 'react';
export declare function PageHeader({ titulo, sobretitulo, descricao, acoes, children, }: {
    titulo: ReactNode;
    /** Eyebrow roxo em caixa alta, acima do titulo. */
    sobretitulo?: ReactNode;
    descricao?: ReactNode;
    acoes?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
