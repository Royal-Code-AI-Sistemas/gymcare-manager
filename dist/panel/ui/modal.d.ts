import { ReactNode } from 'react';
export declare function Modal({ aberto, onFechar, titulo, descricao, children, rodape, largura, }: {
    aberto: boolean;
    onFechar: () => void;
    titulo: ReactNode;
    descricao?: ReactNode;
    children: ReactNode;
    rodape?: ReactNode;
    largura?: 'sm' | 'md' | 'lg';
}): import("react").JSX.Element | null;
