export type Trend = "up" | "down" | "flat";

export interface Kpi {
  id: string;
  label: string;
  value: number;
  deltaPct: number;
  trend: Trend;
  /** positive delta is good (revenue) vs bad (cost) */
  goodWhenUp: boolean;
  spark: number[];
  prefixCurrency?: boolean;
  suffix?: string;
  accent: "profit" | "revenue" | "cost" | "expense" | "cashflow";
  hint: string;
}

export interface MonthPoint {
  month: string;
  receita: number;
  custo: number;
  despesa: number;
  lucro: number;
}

export interface DayPoint {
  date: string;
  faturamento: number;
  meta: number;
}

export interface CashflowPoint {
  month: string;
  entrada: number;
  saida: number;
  saldo: number;
}

export interface AnnualPoint {
  month: string;
  "2024": number;
  "2025": number;
  "2026": number;
}

export interface GoalPoint {
  month: string;
  meta: number;
  realizado: number;
}

export interface CategorySlice {
  name: string;
  value: number;
  color: string;
}

export type InvoiceStatus = "Recebido" | "Pendente" | "Atrasado";

export interface Invoice {
  id: string;
  number: string;
  client: string;
  company: string;
  amount: number;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  method: "Pix" | "Boleto" | "Cartão" | "Transferência";
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  totalBilled: number;
  invoices: number;
  status: "Ativo" | "Novo" | "Inativo";
  trend: number;
}

export interface Payment {
  id: string;
  client: string;
  amount: number;
  method: Invoice["method"];
  status: InvoiceStatus;
  minutesAgo: number;
}

export type NotificationType = "payment" | "alert" | "insight" | "system" | "goal";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  minutesAgo: number;
  read: boolean;
}

export interface Insight {
  id: string;
  title: string;
  body: string;
  tag: string;
  tone: "positive" | "watch" | "neutral";
  confidence: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  detail: string;
  amount?: number;
  type: "in" | "out" | "milestone";
  daysAgo: number;
}

export interface CalendarEvent {
  day: number;
  label: string;
  amount: number;
  kind: "in" | "out";
}
