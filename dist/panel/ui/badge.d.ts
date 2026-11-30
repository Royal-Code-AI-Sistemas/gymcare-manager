import { ReactNode } from 'react';
export type TomBadge = 'roxo' | 'lime' | 'verde' | 'cinza' | 'conquista' | 'azul' | 'preto';
export declare function Badge({ tom, children, className, }: {
    tom: TomBadge;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
