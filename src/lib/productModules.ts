import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bell,
  Boxes,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  FileBarChart2,
  Gauge,
  LayoutDashboard,
  PackageCheck,
  Search,
  Settings,
  ShoppingCart,
  TrendingUp,
  UsersRound,
  WalletCards,
} from "lucide-react";

export type ProductTone = "blue" | "green" | "orange" | "purple" | "red";

export type ProductMetric = {
  label: string;
  value: string;
  note: string;
  tone: ProductTone;
  icon: LucideIcon;
};

export type ProductRow = {
  primary: string;
  secondary: string;
  meta: string;
  status: string;
  tone: ProductTone;
};

export type ProductModule = {
  key: string;
  label: string;
  title: string;
  description: string;
  action: string;
  icon: LucideIcon;
  metrics: ProductMetric[];
  tableTitle: string;
  rows: ProductRow[];
  panelTitle: string;
  panelPrimary: string;
  panelSecondary: string;
  panelStats: string[];
  quickActions: string[];
};

export const productModules: ProductModule[] = [
  {
    key: "dashboard",
    label: "Dashboard",
    title: "Dashboard",
    description: "Veja o resumo da operação hoje.",
    action: "Novo pedido",
    icon: LayoutDashboard,
    metrics: [
      { label: "Pedidos ativos", value: "128", note: "+18% vs ontem", tone: "blue", icon: ShoppingCart },
      { label: "Em produção", value: "24", note: "5 iniciados hoje", tone: "purple", icon: Settings },
      { label: "Estoque baixo", value: "7", note: "materiais", tone: "orange", icon: Bell },
      { label: "Lucro do mês", value: "R$ 18.450", note: "+22% vs mês anterior", tone: "green", icon: DollarSign },
    ],
    tableTitle: "Últimos pedidos",
    rows: [
      { primary: "#PED-10234", secondary: "Acme Corp.", meta: "R$ 2.450,00", status: "Orçamento", tone: "blue" },
      { primary: "#PED-10233", secondary: "Beta Indústria", meta: "R$ 4.980,00", status: "Aprovado", tone: "green" },
      { primary: "#PED-10232", secondary: "Loja Criativa", meta: "R$ 4.320,00", status: "Em produção", tone: "blue" },
      { primary: "#PED-10231", secondary: "Studio Design", meta: "R$ 1.875,00", status: "Pronto", tone: "purple" },
    ],
    panelTitle: "Atenção necessária",
    panelPrimary: "7 materiais com estoque baixo",
    panelSecondary: "5 pedidos vencem hoje",
    panelStats: ["Produção 24", "Pronto 6", "Entregue 18"],
    quickActions: ["Novo pedido", "Novo cliente", "Criar orçamento", "Registrar pagamento"],
  },
  {
    key: "clientes",
    label: "Clientes",
    title: "Clientes",
    description: "Gerencie clientes, contatos e histórico de pedidos.",
    action: "Novo cliente",
    icon: UsersRound,
    metrics: [
      { label: "Total de clientes", value: "248", note: "base cadastrada", tone: "blue", icon: UsersRound },
      { label: "Clientes ativos", value: "198", note: "com pedidos recentes", tone: "green", icon: CheckCircle2 },
      { label: "Novos este mês", value: "14", note: "novos contatos", tone: "purple", icon: Building2 },
      { label: "Recorrência", value: "76%", note: "clientes recorrentes", tone: "blue", icon: TrendingUp },
    ],
    tableTitle: "Lista de clientes",
    rows: [
      { primary: "Acme Corp.", secondary: "João Martins", meta: "12 pedidos", status: "VIP", tone: "purple" },
      { primary: "Beta Indústria", secondary: "Mariana Costa", meta: "8 pedidos", status: "Ativo", tone: "green" },
      { primary: "Loja Criativa", secondary: "Carla Menezes", meta: "15 pedidos", status: "Ativo", tone: "green" },
      { primary: "Studio Design", secondary: "Rafael Lima", meta: "6 pedidos", status: "Novo", tone: "blue" },
    ],
    panelTitle: "Perfil do cliente",
    panelPrimary: "Acme Corp.",
    panelSecondary: "Cliente desde 10/01/2023",
    panelStats: ["R$ 24.800", "12 pedidos", "Última 12/05"],
    quickActions: ["Novo cliente", "Registrar contato", "Criar pedido", "Exportar lista"],
  },
  {
    key: "pedidos",
    label: "Pedidos",
    title: "Pedidos",
    description: "Acompanhe status, prazos e valores em cada etapa.",
    action: "Novo pedido",
    icon: ShoppingCart,
    metrics: [
      { label: "Pedidos hoje", value: "24", note: "+12% vs ontem", tone: "blue", icon: ClipboardList },
      { label: "Em andamento", value: "8", note: "prioridade média", tone: "orange", icon: CalendarClock },
      { label: "Finalizados", value: "16", note: "+18% vs ontem", tone: "green", icon: CheckCircle2 },
      { label: "Ticket médio", value: "R$ 847", note: "por pedido", tone: "purple", icon: WalletCards },
    ],
    tableTitle: "Lista de pedidos",
    rows: [
      { primary: "#PED-00024", secondary: "Mercado Bom Preço", meta: "R$ 1.250,00", status: "Em produção", tone: "blue" },
      { primary: "#PED-00023", secondary: "Padaria Tradição", meta: "R$ 560,00", status: "Em entrega", tone: "orange" },
      { primary: "#PED-00022", secondary: "Supermercado Central", meta: "R$ 890,00", status: "Aguardando", tone: "purple" },
      { primary: "#PED-00021", secondary: "Loja Economia", meta: "R$ 320,00", status: "Finalizado", tone: "green" },
    ],
    panelTitle: "Status dos pedidos",
    panelPrimary: "24 pedidos no fluxo",
    panelSecondary: "Produção, entrega e financeiro sincronizados",
    panelStats: ["33% produção", "25% entrega", "25% finalizado"],
    quickActions: ["Novo pedido", "Atualizar status", "Relatórios", "Exportar dados"],
  },
  {
    key: "producao",
    label: "Produção",
    title: "Produção",
    description: "Acompanhe o fluxo produtivo e os pedidos em andamento.",
    action: "Nova ordem",
    icon: Boxes,
    metrics: [
      { label: "Ordens em produção", value: "24", note: "em andamento", tone: "blue", icon: Boxes },
      { label: "A iniciar", value: "12", note: "fila da semana", tone: "blue", icon: CalendarClock },
      { label: "Atrasadas", value: "5", note: "precisam atenção", tone: "red", icon: Bell },
      { label: "Concluídas hoje", value: "8", note: "entregues", tone: "green", icon: CheckCircle2 },
    ],
    tableTitle: "Kanban de produção",
    rows: [
      { primary: "A iniciar", secondary: "#PED-10234 Sacola personalizada", meta: "12 ordens", status: "Urgente", tone: "red" },
      { primary: "Em corte", secondary: "#PED-10233 Mochila personalizada", meta: "5 ordens", status: "Hoje", tone: "orange" },
      { primary: "Em montagem", secondary: "#PED-10241 Sacola personalizada", meta: "4 ordens", status: "Normal", tone: "blue" },
      { primary: "Pronto", secondary: "#PED-10231 Mochila personalizada", meta: "3 ordens", status: "Normal", tone: "green" },
    ],
    panelTitle: "Resumo da produção",
    panelPrimary: "78% da capacidade do dia",
    panelSecondary: "624h de 800h planejadas",
    panelStats: ["8 finalizadas", "3,2 dias", "91% eficiência"],
    quickActions: ["Nova ordem", "Repriorizar", "Ver atrasos", "Confirmar arte"],
  },
  {
    key: "estoque",
    label: "Estoque",
    title: "Estoque",
    description: "Controle materiais, entradas, saídas e alertas de estoque.",
    action: "Novo material",
    icon: PackageCheck,
    metrics: [
      { label: "Itens cadastrados", value: "186", note: "materiais", tone: "blue", icon: PackageCheck },
      { label: "Estoque baixo", value: "7", note: "itens críticos", tone: "orange", icon: Bell },
      { label: "Entradas no mês", value: "42", note: "movimentações", tone: "green", icon: TrendingUp },
      { label: "Valor em estoque", value: "R$ 84.600", note: "saldo estimado", tone: "purple", icon: DollarSign },
    ],
    tableTitle: "Lista de materiais",
    rows: [
      { primary: "TNT branco", secondary: "Tecidos", meta: "12 m / mín. 50", status: "Crítico", tone: "red" },
      { primary: "Alça preta", secondary: "Acessórios", meta: "35 un / mín. 80", status: "Baixo", tone: "orange" },
      { primary: "Tinta azul", secondary: "Tintas", meta: "8 L / mín. 10", status: "Atenção", tone: "orange" },
      { primary: "Plástico PP", secondary: "Plásticos", meta: "65 kg / mín. 40", status: "Normal", tone: "green" },
    ],
    panelTitle: "Resumo do item",
    panelPrimary: "TNT branco",
    panelSecondary: "Categoria: Tecidos",
    panelStats: ["12 m atual", "50 m mínimo", "10/05 entrada"],
    quickActions: ["Novo material", "Registrar entrada", "Registrar saída", "Exportar lista"],
  },
  {
    key: "financeiro",
    label: "Financeiro",
    title: "Financeiro",
    description: "Acompanhe entradas, saídas, fluxo de caixa e contas.",
    action: "Novo lançamento",
    icon: WalletCards,
    metrics: [
      { label: "Saldo atual", value: "R$ 48.250", note: "caixa atual", tone: "purple", icon: DollarSign },
      { label: "Entradas no mês", value: "R$ 72.890", note: "+18,5%", tone: "green", icon: TrendingUp },
      { label: "Saídas no mês", value: "R$ 54.440", note: "vs mês anterior", tone: "orange", icon: WalletCards },
      { label: "A receber", value: "R$ 18.600", note: "contas abertas", tone: "blue", icon: FileBarChart2 },
    ],
    tableTitle: "Transações recentes",
    rows: [
      { primary: "Recebimento de cliente", secondary: "Pedido #PED-10234", meta: "R$ 6.800,00", status: "Recebido", tone: "green" },
      { primary: "Compra de matéria-prima", secondary: "NF 5521", meta: "R$ 2.450,00", status: "Pendente", tone: "orange" },
      { primary: "Frete", secondary: "Transportadora Rápido", meta: "R$ 320,00", status: "Pago", tone: "green" },
      { primary: "Pagamento fornecedor", secondary: "Metalúrgica Ltda", meta: "R$ 3.850,00", status: "Pago", tone: "green" },
    ],
    panelTitle: "Resumo financeiro",
    panelPrimary: "R$ 18.450 de lucro estimado",
    panelSecondary: "Margem operacional em 25%",
    panelStats: ["R$ 6.200 hoje", "R$ 3.150 pagos", "R$ 4.850 vence"],
    quickActions: ["Registrar entrada", "Registrar saída", "Nova cobrança", "Exportar relatório"],
  },
  {
    key: "relatorios",
    label: "Relatórios",
    title: "Relatórios",
    description: "Consolide resultados e indicadores para decidir com clareza.",
    action: "Novo relatório",
    icon: BarChart3,
    metrics: [
      { label: "Receita do mês", value: "R$ 72.890", note: "resultado consolidado", tone: "blue", icon: DollarSign },
      { label: "Pedidos concluídos", value: "86", note: "+12,4%", tone: "green", icon: ShoppingCart },
      { label: "Ticket médio", value: "R$ 847", note: "por venda", tone: "purple", icon: WalletCards },
      { label: "Margem estimada", value: "25%", note: "mês atual", tone: "orange", icon: Gauge },
    ],
    tableTitle: "Desempenho por módulo",
    rows: [
      { primary: "Pedidos", secondary: "186 pedidos", meta: "+12,4%", status: "Cresceu", tone: "green" },
      { primary: "Produção", secondary: "128 ordens", meta: "+8,7%", status: "Estável", tone: "blue" },
      { primary: "Estoque", secondary: "324 itens", meta: "-6,3%", status: "Atenção", tone: "orange" },
      { primary: "Financeiro", secondary: "R$ 72.890", meta: "+18,5%", status: "Cresceu", tone: "green" },
    ],
    panelTitle: "Alertas do período",
    panelPrimary: "Estoque crítico impactou 3 pedidos",
    panelSecondary: "Receita cresceu 18,5%",
    panelStats: ["4 módulos", "PDF pronto", "Envio agendado"],
    quickActions: ["Gerar relatório", "Exportar PDF", "Exportar planilha", "Agendar envio"],
  },
  {
    key: "configuracoes",
    label: "Configurações",
    title: "Configurações",
    description: "Personalize usuários, notificações e dados da empresa.",
    action: "Salvar alterações",
    icon: Settings,
    metrics: [
      { label: "Usuários ativos", value: "3", note: "permissões definidas", tone: "green", icon: UsersRound },
      { label: "Notificações", value: "5", note: "regras ativas", tone: "blue", icon: Bell },
      { label: "Integrações", value: "3", note: "conectadas", tone: "green", icon: Search },
      { label: "Segurança", value: "2FA", note: "habilitado", tone: "purple", icon: Settings },
    ],
    tableTitle: "Preferências do sistema",
    rows: [
      { primary: "Tema", secondary: "Claro", meta: "Interface padrão", status: "Ativo", tone: "green" },
      { primary: "Idioma", secondary: "Português (BR)", meta: "Brasil", status: "Ativo", tone: "green" },
      { primary: "Moeda", secondary: "Real (R$)", meta: "Financeiro", status: "Ativo", tone: "green" },
      { primary: "API externa", secondary: "Integração futura", meta: "Planejado", status: "Pendente", tone: "orange" },
    ],
    panelTitle: "Usuários e permissões",
    panelPrimary: "João Silva",
    panelSecondary: "Admin com acesso ativo",
    panelStats: ["Financeiro", "Produção", "Vendas"],
    quickActions: ["Gerenciar usuários", "Backup do sistema", "Exportar dados", "Ver logs"],
  },
];

export const productFlow = [
  { label: "Pedido criado", moduleKey: "pedidos" },
  { label: "Produção atualizada", moduleKey: "producao" },
  { label: "Estoque reservado", moduleKey: "estoque" },
  { label: "Financeiro atualizado", moduleKey: "financeiro" },
  { label: "Indicadores consolidados", moduleKey: "relatorios" },
];
