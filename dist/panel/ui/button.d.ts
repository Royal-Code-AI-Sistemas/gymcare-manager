import { ButtonHTMLAttributes, ReactNode } from 'react';
export type VarianteBotao = 'primario' | 'secundario' | 'escuro' | 'destrutivo' | 'fantasma' | 'lime' | 'blue' | 'white' | 'outlineDark' | 'dangerInvert';
declare const TAMANHO: {
    readonly sm: "h-9 px-4 text-[13px]";
    readonly md: "h-11 px-5 text-sm";
    readonly lg: "h-12 px-6 text-[15px]";
};
type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variante?: VarianteBotao;
    tamanho?: keyof typeof TAMANHO;
    children: ReactNode;
};
export declare function Button({ variante, tamanho, className, disabled, ...props }: Props): import("react").JSX.Element;
export {};
