import {
  LayoutDashboard,
  Receipt,
  Users,
  Wallet,
  TrendingUp,
  CalendarDays,
  PieChart,
  Settings,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    title: "Visão geral",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Fluxo de caixa", href: "/fluxo-de-caixa", icon: Wallet },
      { label: "Faturamento", href: "/faturamento", icon: TrendingUp },
    ],
  },
  {
    title: "Operação",
    items: [
      { label: "Faturas", href: "/faturas", icon: Receipt, badge: "16" },
      { label: "Clientes", href: "/clientes", icon: Users },
      { label: "Categorias", href: "/categorias", icon: PieChart },
      { label: "Calendário", href: "/calendario", icon: CalendarDays },
    ],
  },
];

export const navFooter: NavItem[] = [
  { label: "Configurações", href: "/configuracoes", icon: Settings },
  { label: "Suporte", href: "/suporte", icon: LifeBuoy },
];
