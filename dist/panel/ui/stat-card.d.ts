import { ReactNode } from 'react';
export declare function StatCard({ rotulo, valor, sub, tom, barra, className, }: {
    rotulo: string;
    valor: ReactNode;
    sub?: ReactNode;
    /** `azul` e apelido de `roxo` (nome usado pelo painel de conteudo). */
    tom?: 'lavanda' | 'roxo' | 'branco' | 'azul';
    /** Progresso 0–100 desenhado abaixo do numero. */
    barra?: number;
    className?: string;
}): import("react").JSX.Element;
