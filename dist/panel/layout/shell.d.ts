import { ReactNode } from 'react';
type ShellValue = {
    /** Nome da entidade aberta, acrescentado ao fim do crumb. */
    folha?: string;
    setFolha: (v?: string) => void;
    /** Texto do selo verde. So as telas que salvam sozinhas o preenchem. */
    salvo?: string;
    setSalvo: (v?: string) => void;
    /** No do topo onde as acoes da tela sao portadas. */
    slotAcoes: HTMLElement | null;
    setSlotAcoes: (el: HTMLElement | null) => void;
};
export declare function ShellProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
declare function useShell(): ShellValue;
export { useShell };
export declare function useCrumbFolha(nome?: string): void;
export declare function useSeloSalvo(texto?: string): void;
/** Os botoes da tela, renderizados dentro do topo global. */
export declare function AcoesDaTela({ children }: {
    children: ReactNode;
}): import('react').ReactPortal | null;
