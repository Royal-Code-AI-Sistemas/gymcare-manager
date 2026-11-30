import { ComponentType, ReactNode } from 'react';
export type NavItem = {
    label: string;
    href: string;
    /** Icone lucide. Sem icone o item mostra so o texto (e nao colapsa bem — prefira sempre passar). */
    icone?: ComponentType<{
        className?: string;
    }>;
    /** Contador a direita (ex.: duvidas sem resposta). Zero nao desenha nada. */
    badge?: number;
};
export type NavGroup = {
    title?: string;
    items: NavItem[];
};
export declare function Sidebar({ navGroups, activeHref, brandTitulo, brandSubtitulo, marca, user, footer, onNavigate, recolhivel, }: {
    navGroups: ReadonlyArray<NavGroup>;
    activeHref: string;
    brandTitulo?: string;
    brandSubtitulo?: string;
    /** Substitui o glifo da marca no topo (ex.: wordmark proprio). */
    marca?: ReactNode;
    user?: {
        name: string;
        role: string;
    } | null;
    /** Substitui o rodape inteiro (avatar + nome). */
    footer?: ReactNode;
    onNavigate?: (item: NavItem) => void;
    recolhivel?: boolean;
}): import("react").JSX.Element;
