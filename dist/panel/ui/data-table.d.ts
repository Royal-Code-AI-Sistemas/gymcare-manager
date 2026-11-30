import { ReactNode } from 'react';
export type Coluna = {
    chave: string;
    titulo: ReactNode;
    className?: string;
};
export declare function DataTable({ colunas, template, children, className, 'aria-label': ariaLabel, }: {
    colunas: ReadonlyArray<Coluna>;
    /** grid-template-columns, ex.: '2.2fr 1fr 1.2fr 1.4fr .8fr 120px' */
    template: string;
    children: ReactNode;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
export declare function Row({ children, href, onClick, className, }: {
    children: ReactNode;
    /** Torna a linha inteira clicavel. Renderiza <a> — o meio-clique abre em nova aba. */
    href?: string;
    onClick?: () => void;
    className?: string;
}): import("react").JSX.Element;
export declare function Cell({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
