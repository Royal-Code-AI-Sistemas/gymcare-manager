export type Crumb = {
    label: string;
    to?: string;
};
export type TopbarProps = {
    trilha?: ReadonlyArray<Crumb>;
    busca?: {
        placeholder?: string;
        valor: string;
        onChange: (v: string) => void;
    };
    /** Numero de avisos no sino. */
    avisos?: number;
    usuario?: {
        name: string;
        role: string;
    } | null;
    onPerfil?: () => void;
};
export declare function Topbar({ trilha, busca, avisos, usuario, onPerfil }: TopbarProps): import("react").JSX.Element;
