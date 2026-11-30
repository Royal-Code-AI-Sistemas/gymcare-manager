import { ReactNode } from 'react';
declare const TONS: {
    readonly lavanda: "bg-gc-lavanda text-gc-texto-medio";
    readonly roxo: "bg-gc-roxo text-white";
    readonly escuro: "bg-gc-roxo text-white";
};
type TomCallout = keyof typeof TONS | 'azul' | 'preto';
export declare function Callout({ kicker, tom, children, className, }: {
    kicker: string;
    tom?: TomCallout;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Marca-texto lima. So sobre fundo escuro — sobre branco o lima da 1.16:1. */
export declare function Destaque({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export {};
