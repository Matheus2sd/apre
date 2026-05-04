import {
  BarChart3,
  Blocks,
  CalendarDays,
  ChartNoAxesCombined,
  ClipboardList,
  Database,
  Eye,
  Factory,
  Fingerprint,
  FolderKanban,
  Hand,
  Landmark,
  Link2,
  MessageCircle,
  MousePointer2,
  PackageCheck,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  UsersRound,
  Waypoints,
} from "lucide-react";

export const navItems = [
  { label: "Problema", href: "#problema" },
  { label: "Solução", href: "#transformacao" },
  { label: "Produto", href: "#produto" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Sobre", href: "#sobre" },
];

export const networkModules = [
  { label: "Dados", icon: Database },
  { label: "Pedidos", icon: ShoppingBag },
  { label: "Equipes", icon: UsersRound },
  { label: "Indicadores", icon: BarChart3 },
  { label: "Mensagens", icon: MessageCircle },
];

export const problemCards = [
  {
    title: "Informações espalhadas",
    text: "Dados em planilhas, conversas e sistemas desconectados dificultam o acesso e a confiabilidade.",
    icon: Blocks,
  },
  {
    title: "Processos manuais",
    text: "Tarefas repetitivas tomam tempo do time e aumentam o risco de falhas.",
    icon: Hand,
  },
  {
    title: "Falta de visibilidade",
    text: "Sem indicadores e contexto, fica difícil entender o que realmente está acontecendo.",
    icon: Eye,
  },
  {
    title: "Crescimento desorganizado",
    text: "Sem estrutura e padronização, o crescimento gera mais ruído e menos resultado.",
    icon: ChartNoAxesCombined,
  },
];

export const transformationSteps = [
  {
    title: "Informações espalhadas",
    text: "Dados, pedidos, equipes e indicadores vivem separados em planilhas, mensagens e controles diferentes.",
  },
  {
    title: "Processos desconectados",
    text: "Cada área segue um fluxo próprio, com pouca previsibilidade e muito contexto perdido entre etapas.",
  },
  {
    title: "Organização progressiva",
    text: "A simple reúne o que é essencial em uma estrutura única, visual e mais fácil de acompanhar.",
  },
  {
    title: "Conexão dos elementos",
    text: "Módulos, dados e pessoas passam a conversar entre si, reduzindo ruído operacional.",
  },
  {
    title: "Clareza para crescer",
    text: "A gestão ganha visão centralizada, controle e uma base preparada para evoluir com a empresa.",
  },
];

export const conceptBlocks = [
  {
    title: "Organizar",
    text: "Estruture dados e processos de forma lógica e flexível.",
    icon: FolderKanban,
  },
  {
    title: "Conectar",
    text: "Integre áreas, pessoas e ferramentas em um só fluxo.",
    icon: Link2,
  },
  {
    title: "Acompanhar",
    text: "Monitore resultados em tempo real com indicadores claros.",
    icon: BarChart3,
  },
  {
    title: "Evoluir",
    text: "Ajuste, aprimore e escale conforme sua operação cresce.",
    icon: Rocket,
  },
];

export const erpModules = [
  { title: "Dashboard", metric: "Visão geral", icon: BarChart3 },
  { title: "Pedidos", metric: "42 em fluxo", icon: ShoppingBag },
  { title: "Clientes", metric: "Base ativa", icon: UsersRound },
  { title: "Produção", metric: "Etapas claras", icon: Factory },
  { title: "Estoque", metric: "Reposição", icon: PackageCheck },
  { title: "Financeiro", metric: "Controle", icon: Landmark },
  { title: "Relatórios", metric: "Indicadores", icon: ClipboardList },
  { title: "Equipes", metric: "Responsáveis", icon: UsersRound },
];

export const productSignals = [
  "Pedidos",
  "Clientes",
  "Produção",
  "Estoque",
  "Financeiro",
  "Relatórios",
  "Equipes",
  "Indicadores",
];

export const benefits = [
  {
    title: "Visão centralizada",
    text: "Tudo o que importa do seu negócio em um só lugar, atualizado e confiável.",
    icon: Eye,
  },
  {
    title: "Rotina mais organizada",
    text: "Processos estruturados que reduzem retrabalho e aumentam a produtividade.",
    icon: CalendarDays,
  },
  {
    title: "Decisões com contexto",
    text: "Indicadores e análises que trazem clareza para decidir com segurança.",
    icon: Target,
  },
  {
    title: "Experiência mais simples",
    text: "Uma interface moderna e intuitiva que seu time aprende rápido.",
    icon: MousePointer2,
  },
  {
    title: "Crescimento com estrutura",
    text: "Escalabilidade com governança para sustentar o crescimento com eficiência.",
    icon: ChartNoAxesCombined,
  },
];

export const differentials = [
  {
    title: "Design como parte da solução",
    text: "Interface limpa e moderna que reduz a complexidade e aumenta a eficiência.",
    icon: Fingerprint,
  },
  {
    title: "Simplicidade escalável",
    text: "Comece pequeno e expanda com módulos que acompanham seu crescimento.",
    icon: Rocket,
  },
  {
    title: "Clareza operacional",
    text: "Informações estruturadas que eliminam ruídos e trazem foco ao que importa.",
    icon: Target,
  },
  {
    title: "Tecnologia com propósito",
    text: "Arquitetura segura, integrada e preparada para o futuro do seu negócio.",
    icon: ShieldCheck,
  },
  {
    title: "Marca moderna",
    text: "Uma experiência consistente que reforça profissionalismo e confiança.",
    icon: Sparkles,
  },
];

export const aboutBlocks = [
  {
    title: "Nossa essência",
    text: "Simplificar o que ficou complexo.",
    icon: Sparkles,
  },
  {
    title: "Nossa visão",
    text: "Criar soluções empresariais mais claras, humanas e visuais.",
    icon: Eye,
  },
  {
    title: "Nosso compromisso",
    text: "Entregar tecnologia que ajude empresas a crescer com controle.",
    icon: Waypoints,
  },
];
