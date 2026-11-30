import { ReactNode } from 'react';
export type ConfirmOptions = {
    /** Faixa lima no header preto. Quase sempre "ACAO DESTRUTIVA". */
    kicker: string;
    /** A pergunta, nomeando o objeto: "Excluir esta aula?", nao "Tem certeza?". */
    title: string;
    /** O que vai acontecer, com o nome do que sera removido. */
    message: string;
    /** A quem isso afeta e o que sera recalculado. */
    hint: string;
    /** O verbo da acao: "Excluir aula", nunca "Confirmar". */
    confirmLabel: string;
};
type ConfirmContextValue = (options: ConfirmOptions) => Promise<boolean>;
export declare function ConfirmProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useConfirm(): ConfirmContextValue;
export {};
