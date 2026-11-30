export type Aba<T extends string> = {
    valor: T;
    label: string;
};
export declare function Tabs<T extends string>({ abas, ativa, onChange, className, 'aria-label': ariaLabel, }: {
    abas: ReadonlyArray<Aba<T>>;
    ativa: T;
    onChange: (v: T) => void;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
