import { ReactNode } from 'react';
export declare function Card({ children, className, padding, hover, as: Tag, }: {
    children: ReactNode;
    className?: string;
    padding?: boolean;
    hover?: boolean;
    as?: 'div' | 'section' | 'article';
}): import("react").JSX.Element;
export declare function CardHeader({ titulo, acao, className, }: {
    titulo: ReactNode;
    acao?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function SectionLabel({ children, className }: {
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
