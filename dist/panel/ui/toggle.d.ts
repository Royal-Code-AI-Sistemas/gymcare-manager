export declare function Toggle({ ligado, onChange, tamanho, 'aria-label': ariaLabel, disabled, }: {
    ligado: boolean;
    onChange: (v: boolean) => void;
    tamanho?: 'md' | 'lg';
    'aria-label': string;
    disabled?: boolean;
}): import("react").JSX.Element;
export declare function ToggleRow({ titulo, descricao, ligado, onChange, disabled, }: {
    titulo: string;
    descricao: string;
    ligado: boolean;
    onChange: (v: boolean) => void;
    disabled?: boolean;
}): import("react").JSX.Element;
