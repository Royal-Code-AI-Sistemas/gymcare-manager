import { ReactNode } from 'react';
type ToastContextValue = (message: string) => void;
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function useToast(): ToastContextValue;
export {};
