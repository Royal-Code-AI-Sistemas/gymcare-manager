import { ReactNode } from 'react';
import { NavGroup, NavItem } from './sidebar';
import { Crumb, TopbarProps } from './topbar';
export declare function PanelShell({ navGroups, activeHref, trilha, busca, avisos, brandTitulo, brandSubtitulo, marca, user, footer, onNavigate, onPerfil, children, }: {
    navGroups: ReadonlyArray<NavGroup>;
    activeHref: string;
    trilha?: ReadonlyArray<Crumb>;
    busca?: TopbarProps['busca'];
    avisos?: number;
    brandTitulo?: string;
    brandSubtitulo?: string;
    marca?: ReactNode;
    user?: {
        name: string;
        role: string;
    } | null;
    footer?: ReactNode;
    onNavigate?: (item: NavItem) => void;
    onPerfil?: () => void;
    children: ReactNode;
}): import("react").JSX.Element;
