import {
  CalendarEvent,
  Client,
  Insight,
  Invoice,
  Notification,
  Payment,
  TimelineEvent,
} from "@/lib/types";

/* ------------------------------ Invoices -------------------------------- */

export const invoices: Invoice[] = [
  { id: "i1", number: "NEX-2041", client: "Helena Costa", company: "Aurora Labs", amount: 184_500, status: "Recebido", issueDate: "02 Mai", dueDate: "12 Mai", method: "Pix" },
  { id: "i2", number: "NEX-2042", client: "Rafael Moreira", company: "Vertex Capital", amount: 96_200, status: "Pendente", issueDate: "04 Mai", dueDate: "19 Mai", method: "Boleto" },
  { id: "i3", number: "NEX-2043", client: "Camila Duarte", company: "Lumen Studio", amount: 42_800, status: "Atrasado", issueDate: "28 Abr", dueDate: "08 Mai", method: "Cartão" },
  { id: "i4", number: "NEX-2044", client: "Bruno Tavares", company: "Northwind", amount: 318_000, status: "Recebido", issueDate: "06 Mai", dueDate: "16 Mai", method: "Transferência" },
  { id: "i5", number: "NEX-2045", client: "Letícia Andrade", company: "Quantum BR", amount: 73_400, status: "Pendente", issueDate: "07 Mai", dueDate: "22 Mai", method: "Pix" },
  { id: "i6", number: "NEX-2046", client: "Diego Ramires", company: "Helix Tech", amount: 129_900, status: "Recebido", issueDate: "08 Mai", dueDate: "18 Mai", method: "Boleto" },
  { id: "i7", number: "NEX-2047", client: "Mariana Lopes", company: "Solaris", amount: 58_600, status: "Atrasado", issueDate: "21 Abr", dueDate: "02 Mai", method: "Cartão" },
  { id: "i8", number: "NEX-2048", client: "Felipe Nunes", company: "Orbital Data", amount: 244_300, status: "Recebido", issueDate: "09 Mai", dueDate: "19 Mai", method: "Transferência" },
  { id: "i9", number: "NEX-2049", client: "Patrícia Gomes", company: "Meridian", amount: 88_750, status: "Pendente", issueDate: "10 Mai", dueDate: "25 Mai", method: "Pix" },
  { id: "i10", number: "NEX-2050", client: "André Carvalho", company: "Nimbus Cloud", amount: 162_000, status: "Recebido", issueDate: "11 Mai", dueDate: "21 Mai", method: "Boleto" },
  { id: "i11", number: "NEX-2051", client: "Sofia Ribeiro", company: "Cobalt Group", amount: 37_900, status: "Pendente", issueDate: "12 Mai", dueDate: "27 Mai", method: "Cartão" },
  { id: "i12", number: "NEX-2052", client: "Gustavo Pinto", company: "Atlas Ventures", amount: 421_600, status: "Recebido", issueDate: "12 Mai", dueDate: "22 Mai", method: "Transferência" },
  { id: "i13", number: "NEX-2053", client: "Isabela Freitas", company: "Pulse Media", amount: 64_200, status: "Atrasado", issueDate: "18 Abr", dueDate: "30 Abr", method: "Pix" },
  { id: "i14", number: "NEX-2054", client: "Thiago Barros", company: "Granite Co.", amount: 109_400, status: "Pendente", issueDate: "13 Mai", dueDate: "28 Mai", method: "Boleto" },
  { id: "i15", number: "NEX-2055", client: "Renata Alves", company: "Skyline Inc", amount: 276_800, status: "Recebido", issueDate: "14 Mai", dueDate: "24 Mai", method: "Transferência" },
  { id: "i16", number: "NEX-2056", client: "Marcelo Reis", company: "Fusion Labs", amount: 51_300, status: "Pendente", issueDate: "15 Mai", dueDate: "30 Mai", method: "Cartão" },
];

export const invoiceTotals = {
  recebido: invoices.filter((i) => i.status === "Recebido").reduce((a, b) => a + b.amount, 0),
  pendente: invoices.filter((i) => i.status === "Pendente").reduce((a, b) => a + b.amount, 0),
  atrasado: invoices.filter((i) => i.status === "Atrasado").reduce((a, b) => a + b.amount, 0),
};

/* ------------------------------- Clients -------------------------------- */

export const clients: Client[] = [
  { id: "c1", name: "Bruno Tavares", company: "Northwind", email: "bruno@northwind.io", totalBilled: 1_842_000, invoices: 24, status: "Ativo", trend: 12.4 },
  { id: "c2", name: "Gustavo Pinto", company: "Atlas Ventures", email: "g.pinto@atlasvc.com", totalBilled: 1_610_500, invoices: 18, status: "Ativo", trend: 8.1 },
  { id: "c3", name: "Felipe Nunes", company: "Orbital Data", email: "felipe@orbital.ai", totalBilled: 1_204_900, invoices: 16, status: "Ativo", trend: 4.6 },
  { id: "c4", name: "Renata Alves", company: "Skyline Inc", email: "renata@skyline.co", totalBilled: 988_400, invoices: 13, status: "Ativo", trend: -2.3 },
  { id: "c5", name: "Helena Costa", company: "Aurora Labs", email: "helena@auroralabs.dev", totalBilled: 742_100, invoices: 11, status: "Novo", trend: 31.7 },
  { id: "c6", name: "André Carvalho", company: "Nimbus Cloud", email: "andre@nimbus.cloud", totalBilled: 651_300, invoices: 9, status: "Ativo", trend: 6.2 },
  { id: "c7", name: "Mariana Lopes", company: "Solaris", email: "mariana@solaris.energy", totalBilled: 410_800, invoices: 7, status: "Inativo", trend: -9.5 },
  { id: "c8", name: "Letícia Andrade", company: "Quantum BR", email: "leticia@quantum.br", totalBilled: 388_200, invoices: 6, status: "Novo", trend: 22.0 },
];

/* ----------------------------- Recent pays ------------------------------ */

export const payments: Payment[] = [
  { id: "p1", client: "Atlas Ventures", amount: 421_600, method: "Transferência", status: "Recebido", minutesAgo: 4 },
  { id: "p2", client: "Northwind", amount: 318_000, method: "Pix", status: "Recebido", minutesAgo: 26 },
  { id: "p3", client: "Skyline Inc", amount: 276_800, method: "Transferência", status: "Recebido", minutesAgo: 73 },
  { id: "p4", client: "Orbital Data", amount: 244_300, method: "Boleto", status: "Recebido", minutesAgo: 154 },
  { id: "p5", client: "Aurora Labs", amount: 184_500, method: "Pix", status: "Recebido", minutesAgo: 320 },
  { id: "p6", client: "Nimbus Cloud", amount: 162_000, method: "Boleto", status: "Pendente", minutesAgo: 540 },
  { id: "p7", client: "Helix Tech", amount: 129_900, method: "Pix", status: "Recebido", minutesAgo: 880 },
];

/* ---------------------------- Notifications ----------------------------- */

export const notifications: Notification[] = [
  { id: "n1", type: "payment", title: "Pagamento recebido", description: "Atlas Ventures pagou a fatura NEX-2052 · R$ 421.600", minutesAgo: 4, read: false },
  { id: "n2", type: "insight", title: "Insight do NEXUS AI", description: "Sua margem líquida cresceu 2,4 p.p. no trimestre.", minutesAgo: 38, read: false },
  { id: "n3", type: "alert", title: "Fatura atrasada", description: "Lumen Studio · NEX-2043 venceu há 4 dias.", minutesAgo: 120, read: false },
  { id: "n4", type: "goal", title: "Meta do mês em 96%", description: "Faltam R$ 94 mil para bater a meta de maio.", minutesAgo: 240, read: true },
  { id: "n5", type: "payment", title: "Pagamento recebido", description: "Northwind pagou a fatura NEX-2044 · R$ 318.000", minutesAgo: 410, read: true },
  { id: "n6", type: "system", title: "Relatório mensal pronto", description: "O fechamento de abril foi consolidado.", minutesAgo: 1440, read: true },
];

/* ------------------------------ AI Insights ----------------------------- */

export const insights: Insight[] = [
  {
    id: "ai1",
    title: "Receita acelerando acima da média",
    body: "A receita dos últimos 3 meses cresce 9,2% a.m., contra 5,4% no semestre anterior. Consultoria e SaaS puxam o avanço.",
    tag: "Crescimento",
    tone: "positive",
    confidence: 94,
  },
  {
    id: "ai2",
    title: "R$ 165 mil em risco de inadimplência",
    body: "3 faturas atrasadas concentram-se em clientes do segmento mídia. Recomendo régua de cobrança automática em 48h.",
    tag: "Risco",
    tone: "watch",
    confidence: 88,
  },
  {
    id: "ai3",
    title: "Custos de Cloud podem cair 11%",
    body: "Há ociosidade recorrente em infraestrutura nos fins de semana. Reserva programada economizaria ~R$ 235 mil/ano.",
    tag: "Eficiência",
    tone: "positive",
    confidence: 81,
  },
  {
    id: "ai4",
    title: "Concentração de receita em 3 contas",
    body: "62% do faturamento vem de Atlas, Northwind e Orbital. Diversificar a base reduz a volatilidade do fluxo de caixa.",
    tag: "Estratégia",
    tone: "neutral",
    confidence: 76,
  },
];

/* ------------------------------- Timeline ------------------------------- */

export const timeline: TimelineEvent[] = [
  { id: "t1", title: "Recebimento Atlas Ventures", detail: "Fatura NEX-2052 liquidada via transferência", amount: 421_600, type: "in", daysAgo: 0 },
  { id: "t2", title: "Folha de pagamento", detail: "Ciclo mensal · 142 colaboradores", amount: -498_000, type: "out", daysAgo: 1 },
  { id: "t3", title: "Meta de receita batida", detail: "Maio atingiu 102% do objetivo trimestral", type: "milestone", daysAgo: 2 },
  { id: "t4", title: "Recebimento Northwind", detail: "Fatura NEX-2044 via Pix", amount: 318_000, type: "in", daysAgo: 3 },
  { id: "t5", title: "Pagamento de impostos", detail: "DARF competência abril", amount: -241_000, type: "out", daysAgo: 4 },
  { id: "t6", title: "Novo contrato fechado", detail: "Quantum BR · ARR estimado R$ 1,2 mi", type: "milestone", daysAgo: 6 },
  { id: "t7", title: "Recebimento Orbital Data", detail: "Fatura NEX-2048 via transferência", amount: 244_300, type: "in", daysAgo: 7 },
];

/* ------------------------------- Calendar ------------------------------- */

export const calendarEvents: CalendarEvent[] = [
  { day: 3, label: "Folha", amount: -498_000, kind: "out" },
  { day: 5, label: "Aurora Labs", amount: 184_500, kind: "in" },
  { day: 8, label: "Helix Tech", amount: 129_900, kind: "in" },
  { day: 10, label: "Impostos", amount: -241_000, kind: "out" },
  { day: 12, label: "Atlas Ventures", amount: 421_600, kind: "in" },
  { day: 15, label: "Cloud / Infra", amount: -178_000, kind: "out" },
  { day: 16, label: "Northwind", amount: 318_000, kind: "in" },
  { day: 19, label: "Orbital Data", amount: 244_300, kind: "in" },
  { day: 22, label: "Skyline Inc", amount: 276_800, kind: "in" },
  { day: 24, label: "Marketing", amount: -96_000, kind: "out" },
  { day: 27, label: "Cobalt Group", amount: 37_900, kind: "in" },
  { day: 28, label: "Fornecedores", amount: -134_500, kind: "out" },
];

export const navMeta = {
  daysInMonth: 31,
  firstWeekday: 3, // month starts on a Wednesday (0=Dom)
  monthName: "Maio 2026",
};
