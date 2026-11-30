import { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
type Comuns = {
    label?: ReactNode;
    erro?: string;
    dica?: ReactNode;
};
export declare function Field({ label, erro, dica, className, ...props }: Comuns & InputHTMLAttributes<HTMLInputElement>): import("react").JSX.Element;
export declare function TextareaField({ label, erro, dica, className, ...props }: Comuns & TextareaHTMLAttributes<HTMLTextAreaElement>): import("react").JSX.Element;
export declare function SelectField({ label, erro, dica, className, children, ...props }: Comuns & SelectHTMLAttributes<HTMLSelectElement>): import("react").JSX.Element;
export declare function SearchField({ className, ...props }: InputHTMLAttributes<HTMLInputElement>): import("react").JSX.Element;
export {};
