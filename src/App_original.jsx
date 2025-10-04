import { useState, useEffect, useMemo } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Sparkles, 
  Zap, 
  Target, 
  TrendingUp, 
  Users, 
  Rocket,
  CheckCircle2,
  ArrowRight,
  Brain,
  Building2,
  FileText,
  ClipboardCheck,
  Database,
  Lightbulb,
  Shield,
  DollarSign,
  Calendar,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
  Globe,
  Store,
  Leaf,
  Clock,
  BarChart3,
  Calculator,
  Edit3,
  Save,
  RotateCcw,
  Wrench,
  TrendingDown,
  Repeat,
  Star,
  Cloud,
  Percent,
  Copy,
  Layers,
  Activity
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Area,
  AreaChart,
  ComposedChart,
  ReferenceLine
} from 'recharts'
import './App.css'

// Dados para os gráficos
// Dados de Fluxo de Caixa Mensal vs Acumulado
const cashFlowData = [
  { month: 'M1', mensal: -15000, acumulado: -15000 },
  { month: 'M2', mensal: -15000, acumulado: -30000 },
  { month: 'M3', mensal: -15000, acumulado: -45000 },
  { month: 'M4', mensal: -15000, acumulado: -60000 },
  { month: 'M5', mensal: -15000, acumulado: -75000 },
  { month: 'M6', mensal: 50000, acumulado: -25000 },
  { month: 'M7', mensal: 80000, acumulado: 55000 },
  { month: 'M8', mensal: 120000, acumulado: 175000 },
  { month: 'M9', mensal: 180000, acumulado: 355000 },
  { month: 'M10', mensal: 250000, acumulado: 605000 },
  { month: 'M11', mensal: 320000, acumulado: 925000 },
  { month: 'M12', mensal: 400000, acumulado: 1325000 },
  { month: 'M13', mensal: 500000, acumulado: 1825000 },
  { month: 'M14', mensal: 650000, acumulado: 2475000 },
  { month: 'M15', mensal: 800000, acumulado: 3275000 },
  { month: 'M16', mensal: 1000000, acumulado: 4275000 },
  { month: 'M17', mensal: 1200000, acumulado: 5475000 },
  { month: 'M18', mensal: 1500000, acumulado: 6975000 },
  { month: 'M19', mensal: 1800000, acumulado: 8775000 },
  { month: 'M20', mensal: 2200000, acumulado: 10975000 },
  { month: 'M21', mensal: 2600000, acumulado: 13575000 },
  { month: 'M22', mensal: 3000000, acumulado: 16575000 },
  { month: 'M23', mensal: 3500000, acumulado: 20075000 },
  { month: 'M24', mensal: 4000000, acumulado: 24075000 },
]

const growthProjection = [
  { year: 'Ano 1', receita: 3800000, lucro: 1800000, clientes: 120 },
  { year: 'Ano 2', receita: 82000000, lucro: 45000000, clientes: 800 },
]

const valuationData = [
  { year: 'Ano 1', valuation: 19000000, arr: 1500000 },
  { year: 'Ano 2', valuation: 410000000, arr: 32000000 },
]

const investmentData = [
  { name: 'Infraestrutura Cloud + IA', value: 28800, color: '#06b6d4' },
  { name: 'Marketing', value: 12000, color: '#10b981' },
  { name: 'Capital de Giro', value: 15000, color: '#f59e0b' },
  { name: 'Desenvolvimento', value: 8000, color: '#8b5cf6' },
]

// Breakdown detalhado de cada categoria de custo
const costBreakdown = {
  development: {
    title: "Desenvolvimento",
    description: "Custos relacionados ao desenvolvimento de software e produtos",
    items: [
      { name: "Ferramentas de Desenvolvimento", percentage: 40, description: "IDEs, licenças, plugins premium" },
      { name: "Infraestrutura de Desenvolvimento", percentage: 30, description: "Servidores de teste, CI/CD" },
      { name: "Design e UX", percentage: 20, description: "Designers, prototipagem, testes de usabilidade" },
      { name: "Gestão de Projeto", percentage: 10, description: "PM, Scrum Master, metodologias ágeis" }
    ]
  },
  infrastructure: {
    title: "Infraestrutura Cloud + IA",
    description: "Custos fixos de hospedagem, servidores e plataformas de IA",
    items: [
      { name: "Cloud Computing (AWS/Azure)", percentage: 40, description: "Servidores, storage, CDN" },
      { name: "Banco de Dados", percentage: 20, description: "PostgreSQL, Redis, backup automatizado" },
      { name: "Monitoramento e Logs", percentage: 15, description: "Datadog, New Relic, Sentry" },
      { name: "Ferramentas de IA (R$ 2.000/mês)", percentage: 25, description: "Gemini, Cursor, ChatGPT, Vercel, Notion, GitHub" }
    ]
  },
  marketing: {
    title: "Marketing",
    description: "Custos fixos de aquisição de clientes e brand awareness",
    items: [
      { name: "Google Ads e SEO", percentage: 30, description: "Campanhas pagas, otimização orgânica" },
      { name: "LinkedIn e Redes Sociais", percentage: 25, description: "Campanhas B2B, conteúdo patrocinado" },
      { name: "Eventos e Conferências", percentage: 20, description: "Feiras, webinars, networking" },
      { name: "Content Marketing", percentage: 15, description: "Blog, vídeos, materiais educativos" },
      { name: "Email Marketing e CRM", percentage: 10, description: "Mailchimp, HubSpot, automação" }
    ]
  },
  personnel: {
    title: "Pessoal",
    description: "Custos fixos com equipe técnica de desenvolvimento",
    items: [
      { name: "Tech Lead PJ (R$ 5.000/mês)", percentage: 50, description: "Liderança técnica e arquitetura" },
      { name: "Backend Developer PJ (R$ 5.000/mês)", percentage: 50, description: "Desenvolvimento de APIs e infraestrutura" },
      { name: "Frontend Developer PJ (R$ 5.000/mês)", percentage: 0, description: "Interface e experiência do usuário (M7+)" }
    ]
  }
}

// Detalhamento de custos mensais para 24 meses
// Estrutura da equipe: M1-M6: Tech Lead + Backend Dev | M7+: Tech Lead + Backend + Frontend Dev
// Custos fixos mensais para 24 meses - SEM RELAÇÃO COM VENDAS
// Estrutura da equipe: M1-M6: Tech Lead (R$5k) + Backend Dev (R$5k) | M7+: + Frontend Dev (R$5k)
const monthlyCostsData = [
  // Mês 1-6: Desenvolvimento e setup (2 pessoas)
  { month: 1, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  { month: 2, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  { month: 3, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  { month: 4, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  { month: 5, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  { month: 6, development: 0, infrastructure: 3000, marketing: 2000, personnel: 10000, total: 15000 },
  
  // Mês 7-12: Operação inicial (3 pessoas)
  { month: 7, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 8, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 9, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 10, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 11, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 12, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  
  // Mês 13-18: Custos fixos mantidos (3 pessoas)
  { month: 13, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 14, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 15, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 16, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 17, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 18, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  
  // Mês 19-24: Custos fixos mantidos (3 pessoas)
  { month: 19, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 20, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 21, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 22, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 23, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
  { month: 24, development: 0, infrastructure: 3000, marketing: 2000, personnel: 15000, total: 20000 },
]

const iconMap = {
  FileText,
  ClipboardCheck,
  CheckCircle2,
  Brain,
  Database,
  Building2,
  Shield,
  DollarSign,
  Lightbulb,
  Globe,
  TrendingUp,
  Store,
  Users,
  Leaf
}

const packages = [
  {
    id: 1,
    title: 'Plataforma de Orçamento Automático com IA',
    description: 'Geração instantânea de orçamentos técnicos com base em dados do projeto.',
    price: 9800,
    monthlyRecurring: 199,
    icon: 'FileText',
    color: 'from-blue-500 to-cyan-500',
    impact: 8.5,
    returnOnInvestment: 9,
    investmentComplexity: 6,
    detailedDescription: 'Sistema que gera orçamentos técnicos detalhados automaticamente, usando IA para calcular quantitativos, custos de materiais e mão de obra baseado em projetos similares e banco de dados atualizado.',
    benefits: [
      'Redução de 75% no tempo de elaboração de orçamentos',
      'Precisão de 95% nos valores estimados',
      'Atualização automática de preços de mercado',
      'Geração de múltiplos cenários em segundos'
    ],
    implementationTime: {
      firstClient: { weeks: 4, days: 30 },
      replication: { weeks: 0.5, days: 3 }
    }
  },
  {
    id: 2,
    title: 'Compatibilização Inteligente de Projetos',
    description: 'Detecta conflitos entre disciplinas de projeto com correções automáticas.',
    price: 12500,
    monthlyRecurring: 249,
    icon: 'ClipboardCheck',
    color: 'from-purple-500 to-pink-500',
    impact: 9.5,
    returnOnInvestment: 9.5,
    investmentComplexity: 8,
    detailedDescription: 'Sistema de IA que analisa projetos de múltiplas disciplinas e identifica automaticamente interferências e conflitos, sugerindo correções.',
    benefits: [
      'Redução de 90% em retrabalho',
      'Identificação de 98% dos conflitos',
      'Economia de 40 horas/mês',
      'Redução de custos em obra de até 15%'
    ],
    implementationTime: {
      firstClient: { weeks: 6, days: 44 },
      replication: { weeks: 1, days: 5 }
    }
  },
  {
    id: 3,
    title: 'Painel de Gestão de Aprovações',
    description: 'Acompanha processos com prefeituras com alertas e documentação integrada.',
    price: 7400,
    monthlyRecurring: 179,
    icon: 'CheckCircle2',
    color: 'from-green-500 to-emerald-500',
    impact: 7.5,
    returnOnInvestment: 8,
    investmentComplexity: 5,
    detailedDescription: 'Plataforma centralizada para gestão de aprovações em órgãos públicos, com acompanhamento em tempo real e alertas de prazos.',
    benefits: [
      'Redução de 50% no tempo de aprovação',
      'Zero perda de prazos',
      'Documentação sempre organizada',
      'Histórico completo de processos'
    ],
    implementationTime: {
      firstClient: { weeks: 3, days: 21 },
      replication: { weeks: 0.3, days: 2 }
    }
  },
  {
    id: 4,
    title: 'Gerador de Briefing com IA',
    description: 'Coleta de preferências do cliente em conversa guiada, gera briefing técnico.',
    price: 6900,
    monthlyRecurring: 169,
    icon: 'Brain',
    color: 'from-orange-500 to-red-500',
    impact: 8,
    returnOnInvestment: 7.5,
    investmentComplexity: 5,
    detailedDescription: 'Assistente de IA que conduz entrevistas estruturadas com clientes e gera briefings técnicos completos automaticamente.',
    benefits: [
      'Redução de 70% no tempo de briefing',
      'Captura de 100% das necessidades',
      'Briefings padronizados e completos',
      'Cliente mais engajado no processo'
    ],
    implementationTime: {
      firstClient: { weeks: 3, days: 23 },
      replication: { weeks: 0.5, days: 3 }
    }
  },
  {
    id: 5,
    title: 'Banco de Detalhamentos Técnicos',
    description: 'Biblioteca de detalhes técnicos com pesquisa inteligente.',
    price: 5200,
    monthlyRecurring: 149,
    icon: 'Database',
    color: 'from-indigo-500 to-blue-500',
    impact: 7,
    returnOnInvestment: 7,
    investmentComplexity: 4,
    detailedDescription: 'Biblioteca digital com milhares de detalhes técnicos organizados e pesquisáveis por IA.',
    benefits: [
      'Acesso a 5.000+ detalhes técnicos',
      'Busca inteligente por contexto',
      'Economia de 20 horas/mês',
      'Padronização de entregas'
    ],
    implementationTime: {
      firstClient: { weeks: 2, days: 15 },
      replication: { weeks: 0.2, days: 1 }
    }
  },
  {
    id: 6,
    title: 'Acompanhamento de Obras com Checklist',
    description: 'App para controle de execução com fotos, prazos e alertas.',
    price: 4800,
    monthlyRecurring: 139,
    icon: 'Building2',
    color: 'from-teal-500 to-cyan-500',
    impact: 7.5,
    returnOnInvestment: 7,
    investmentComplexity: 5,
    detailedDescription: 'Aplicativo mobile para gestão de obras com checklists, fotos e relatórios automáticos.',
    benefits: [
      'Redução de 60% em não conformidades',
      'Documentação fotográfica completa',
      'Alertas de prazos em tempo real',
      'Relatórios automáticos'
    ],
    implementationTime: {
      firstClient: { weeks: 4, days: 28 },
      replication: { weeks: 0.5, days: 3 }
    }
  },
  {
    id: 7,
    title: 'Assistente de Normas Técnicas com IA',
    description: 'Bot que interpreta normas da ABNT e fornece trechos aplicáveis.',
    price: 3900,
    monthlyRecurring: 129,
    icon: 'Shield',
    color: 'from-yellow-500 to-orange-500',
    impact: 6.5,
    returnOnInvestment: 6.5,
    investmentComplexity: 6,
    detailedDescription: 'Chatbot especializado que interpreta normas técnicas e fornece orientações precisas.',
    benefits: [
      'Acesso instantâneo a normas ABNT',
      'Interpretação contextualizada',
      'Redução de 80% em consultas',
      'Sempre atualizado'
    ],
    implementationTime: {
      firstClient: { weeks: 5, days: 35 },
      replication: { weeks: 0.3, days: 2 }
    }
  },
  {
    id: 8,
    title: 'Gerador de Propostas Comerciais',
    description: 'Criação automática de propostas com ajustes de preço por tipo de serviço.',
    price: 3500,
    monthlyRecurring: 119,
    icon: 'DollarSign',
    color: 'from-pink-500 to-rose-500',
    impact: 7,
    returnOnInvestment: 7.5,
    investmentComplexity: 4,
    detailedDescription: 'Sistema que gera propostas comerciais profissionais automaticamente com precificação inteligente.',
    benefits: [
      'Redução de 85% no tempo de proposta',
      'Precificação otimizada',
      'Templates profissionais',
      'Taxa de conversão 30% maior'
    ],
    implementationTime: {
      firstClient: { weeks: 2, days: 14 },
      replication: { weeks: 0.2, days: 1 }
    }
  },
  {
    id: 9,
    title: 'Gestor de Arquivos com Controle de Versão',
    description: 'Armazenamento seguro com histórico e permissões.',
    price: 6200,
    monthlyRecurring: 159,
    icon: 'Database',
    color: 'from-violet-500 to-purple-500',
    impact: 7.5,
    returnOnInvestment: 7,
    investmentComplexity: 5,
    detailedDescription: 'Sistema de gestão documental com versionamento automático e controle de acesso.',
    benefits: [
      'Zero perda de arquivos',
      'Histórico completo de versões',
      'Controle granular de permissões',
      'Backup automático'
    ],
    implementationTime: {
      firstClient: { weeks: 3, days: 21 },
      replication: { weeks: 0.3, days: 2 }
    }
  },
  {
    id: 10,
    title: 'Simulador 3D de Iluminação Natural',
    description: 'Análise solar no projeto com relatórios visuais.',
    price: 4200,
    monthlyRecurring: 139,
    icon: 'Lightbulb',
    color: 'from-amber-500 to-yellow-500',
    impact: 6.5,
    returnOnInvestment: 6,
    investmentComplexity: 7,
    detailedDescription: 'Ferramenta de simulação de iluminação natural com análise solar e relatórios visuais.',
    benefits: [
      'Otimização de iluminação natural',
      'Redução de custos energéticos',
      'Relatórios visuais impactantes',
      'Conformidade com normas'
    ],
    implementationTime: {
      firstClient: { weeks: 5, days: 35 },
      replication: { weeks: 1, days: 5 }
    }
  },
  // NOVOS PACOTES SAAS
  {
    id: 11,
    title: 'Portal do Cliente com IA',
    description: 'Plataforma web para clientes acompanharem projetos em tempo real com chatbot IA.',
    price: 8500,
    monthlyRecurring: 299,
    icon: 'Globe',
    color: 'from-cyan-500 to-blue-500',
    impact: 9,
    returnOnInvestment: 8.5,
    investmentComplexity: 7,
    detailedDescription: 'Portal web completo onde clientes podem acompanhar o andamento dos projetos em tempo real, visualizar documentos e interagir com chatbot IA 24/7.',
    benefits: [
      'Redução de 60% em ligações e e-mails',
      'Aumento de 45% na satisfação do cliente',
      'Transparência total no andamento',
      'Chatbot responde 80% das dúvidas automaticamente'
    ],
    implementationTime: {
      firstClient: { weeks: 6, days: 44 },
      replication: { weeks: 1, days: 5 }
    }
  },
  {
    id: 12,
    title: 'IA de Análise de Viabilidade',
    description: 'Sistema que analisa viabilidade técnica e financeira de projetos em minutos.',
    price: 11200,
    monthlyRecurring: 399,
    icon: 'TrendingUp',
    color: 'from-emerald-500 to-teal-500',
    impact: 9.5,
    returnOnInvestment: 9,
    investmentComplexity: 8,
    detailedDescription: 'Sistema de IA que analisa automaticamente a viabilidade técnica, legal e financeira de novos projetos.',
    benefits: [
      'Redução de 80% no tempo de análise',
      'Identificação de 95% dos riscos',
      'Aumento de 40% na taxa de aprovação',
      'Economia de 30 horas/mês'
    ],
    implementationTime: {
      firstClient: { weeks: 8, days: 56 },
      replication: { weeks: 2, days: 10 }
    }
  },
  {
    id: 13,
    title: 'Marketplace de Fornecedores',
    description: 'Plataforma que conecta escritórios com fornecedores qualificados via IA.',
    price: 9800,
    monthlyRecurring: 349,
    icon: 'Store',
    color: 'from-violet-500 to-purple-500',
    impact: 8,
    returnOnInvestment: 8,
    investmentComplexity: 7,
    detailedDescription: 'Marketplace inteligente que conecta escritórios com fornecedores pré-qualificados usando IA para recomendar os melhores.',
    benefits: [
      'Redução de 50% no tempo de cotação',
      'Economia média de 25% em materiais',
      'Acesso a 500+ fornecedores',
      'Sistema de avaliação e reputação'
    ],
    implementationTime: {
      firstClient: { weeks: 7, days: 49 },
      replication: { weeks: 0.5, days: 3 }
    }
  },
  {
    id: 14,
    title: 'Sistema de Gestão de Equipe com IA',
    description: 'Plataforma de gestão de pessoas com alocação inteligente e análise de performance.',
    price: 7900,
    monthlyRecurring: 279,
    icon: 'Users',
    color: 'from-orange-500 to-red-500',
    impact: 8.5,
    returnOnInvestment: 7.5,
    investmentComplexity: 6,
    detailedDescription: 'Sistema completo de gestão de equipe que usa IA para alocar pessoas nos projetos certos e analisar performance.',
    benefits: [
      'Aumento de 35% na produtividade',
      'Redução de 40% em conflitos de alocação',
      'Identificação precoce de burnout',
      'Sugestões de desenvolvimento personalizadas'
    ],
    implementationTime: {
      firstClient: { weeks: 5, days: 38 },
      replication: { weeks: 1, days: 5 }
    }
  },
  {
    id: 15,
    title: 'IA de Sustentabilidade e Certificações',
    description: 'Sistema que analisa e otimiza projetos para certificações ambientais (LEED, AQUA).',
    price: 10500,
    monthlyRecurring: 379,
    icon: 'Leaf',
    color: 'from-green-500 to-lime-500',
    impact: 9,
    returnOnInvestment: 8.5,
    investmentComplexity: 8,
    detailedDescription: 'Sistema de IA especializado em sustentabilidade que analisa projetos e sugere melhorias para certificações ambientais.',
    benefits: [
      'Aumento de 70% na taxa de certificação',
      'Redução de 60% no tempo de documentação',
      'Identificação de 50+ oportunidades',
      'Economia de até 30% em custos operacionais'
    ],
    implementationTime: {
      firstClient: { weeks: 9, days: 63 },
      replication: { weeks: 1.5, days: 7 }
    }
  },
]

const roadmap = [
  {
    phase: 'Fase 1',
    period: 'Meses 1-3',
    title: 'MVP e Validação',
    items: [
      'Desenvolvimento dos 3 primeiros pacotes prioritários',
      'Testes e validação com Pinheiro Martinez',
      'Ajustes e refinamentos'
    ]
  },
  {
    phase: 'Fase 2',
    period: 'Meses 4-6',
    title: 'Expansão de Produtos',
    items: [
      'Desenvolvimento dos pacotes 4-7',
      'Onboarding dos primeiros 2 clientes pagantes',
      'Criação de materiais de marketing'
    ]
  },
  {
    phase: 'Fase 3',
    period: 'Meses 7-9',
    title: 'Escala Inicial',
    items: [
      'Desenvolvimento dos pacotes 8-10',
      'Expansão para 4-6 clientes',
      'Otimização de processos de onboarding'
    ]
  },
  {
    phase: 'Fase 4',
    period: 'Meses 10-12',
    title: 'Consolidação',
    items: [
      'Refinamento de todas as soluções',
      'Expansão para 10+ clientes',
      'Preparação para modelo SaaS recorrente'
    ]
  },
]

// Componente de Logo com cores diferentes
const ArchIntelLogo = ({ className = "text-2xl" }) => (
  <span className={`font-bold ${className}`}>
    <span className="text-cyan-400">A</span>
    <span className="text-white">rch</span>
    <span className="text-cyan-400">I</span>
    <span className="text-white">ntel</span>
  </span>
)

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [expandedPackage, setExpandedPackage] = useState(null)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  // Estados do simulador
  const [simulatorPeriod, setSimulatorPeriod] = useState('semester') // semester, year
  const [simulatorData, setSimulatorData] = useState({})
  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false)
  
  // Estados do tooltip de custos
  const [hoveredCost, setHoveredCost] = useState(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'partnership', 'roadmap', 'packages', 'detailed-costs', 'sales-simulator', 'projections', 'valuation']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const togglePackage = (packageId) => {
    setExpandedPackage(expandedPackage === packageId ? null : packageId)
  }

  // Funções do simulador
  const initializeSimulatorData = () => {
    const initialData = {}
    for (let month = 1; month <= 24; month++) {
      initialData[month] = {}
      packages.forEach(pkg => {
        // Break-even point no mês 6 - VENDAS AUMENTADAS 10x
        if (month <= 5) {
          initialData[month][pkg.id] = 0
        } else if (month === 6) {
          // Break-even no mês 6 - vendas suficientes para cobrir custos
          initialData[month][pkg.id] = (Math.floor(Math.random() * 3) + 1) * 10
        } else if (month <= 12) {
          initialData[month][pkg.id] = (Math.floor(Math.random() * 4) + 2) * 10
        } else {
          initialData[month][pkg.id] = (Math.floor(Math.random() * 6) + 4) * 10
        }
      })
    }
    return initialData
  }

  // Inicializar dados do simulador se vazio
  useEffect(() => {
    if (Object.keys(simulatorData).length === 0) {
      setSimulatorData(initializeSimulatorData())
    }
  }, [simulatorData])

  // Funções para atualizar dados do simulador
  const updateSimulatorData = (month, packageId, value) => {
    setSimulatorData(prev => ({
      ...prev,
      [month]: {
        ...prev[month],
        [packageId]: Math.max(0, parseInt(value) || 0)
      }
    }))
  }

  const resetSimulatorData = () => {
    setSimulatorData(initializeSimulatorData())
  }

  const getPeriodLabel = (period) => {
    switch (simulatorPeriod) {
      case 'semester':
        return `Semestre ${Math.ceil(period / 6)}`
      case 'year':
        return `Ano ${Math.ceil(period / 12)}`
      default:
        return `Período ${period}`
    }
  }

  const getPeriods = () => {
    switch (simulatorPeriod) {
      case 'semester':
        return Array.from({ length: 4 }, (_, i) => (i + 1) * 6)
      case 'year':
        return Array.from({ length: 2 }, (_, i) => (i + 1) * 12)
      default:
        return Array.from({ length: 4 }, (_, i) => (i + 1) * 6)
    }
  }

  const totalPackageValue = packages.reduce((sum, pkg) => sum + pkg.price, 0)
  const totalMRR = packages.reduce((sum, pkg) => sum + pkg.monthlyRecurring, 0)

  // Dados dinâmicos baseados no simulador
  const dynamicRevenueData = useMemo(() => {
    return Array.from({ length: 24 }, (_, index) => {
      const month = index + 1
      let totalRevenue = 0
      let totalClients = 0
      
      packages.forEach(pkg => {
        const clients = simulatorData[month]?.[pkg.id] || 0
        totalClients += clients
        totalRevenue += clients * pkg.monthlyRecurring
      })
      
      return {
        month: `M${month}`,
        value: totalRevenue,
        clients: totalClients,
        label: `${totalClients} clientes`
      }
    })
  }, [simulatorData])

  const dynamicCostsData = useMemo(() => {
    return Array.from({ length: 24 }, (_, index) => {
      const month = index + 1
      const baseCosts = monthlyCostsData[index] || { total: 0 }
      
      // Custos fixos - SEM escalamento baseado em clientes
      return {
        month: `M${month}`,
        development: baseCosts.development || 0,
        infrastructure: baseCosts.infrastructure || 0,
        marketing: baseCosts.marketing || 0,
        personnel: baseCosts.personnel || 0,
        total: baseCosts.total || 0
      }
    })
  }, [])

  const profitLossData = useMemo(() => {
    let cumulativeRevenue = 0
    let cumulativeCosts = 0
    
    return Array.from({ length: 24 }, (_, index) => {
      const month = index + 1
      const revenue = dynamicRevenueData[index]?.value || 0
      const costs = dynamicCostsData[index]?.total || 0
      const profit = revenue - costs
      
      cumulativeRevenue += revenue
      cumulativeCosts += costs
      
      return {
        month: `M${month}`,
        receita: revenue,
        despesa: costs,
        lucro: profit,
        receitaAcumulada: cumulativeRevenue,
        despesaAcumulada: cumulativeCosts,
        lucroAcumulado: cumulativeRevenue - cumulativeCosts,
        isProfit: profit >= 0
      }
    })
  }, [dynamicRevenueData, dynamicCostsData])

  // Funções do tooltip de custos
  const handleCostHover = (event, costType, costValue) => {
    const rect = event.target.getBoundingClientRect()
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10
    })
    setHoveredCost({ type: costType, value: costValue })
  }

  const handleCostLeave = () => {
    setHoveredCost(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Cost Breakdown Tooltip */}
      {hoveredCost && (
        <div 
          className="fixed z-[100] bg-slate-900 border border-cyan-500/30 rounded-lg shadow-2xl p-6 max-w-md backdrop-blur-lg"
          style={{
            left: `${tooltipPosition.x - 200}px`,
            top: `${tooltipPosition.y - 20}px`,
            transform: 'translateY(-100%)'
          }}
        >
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white mb-2">
              {costBreakdown[hoveredCost.type].title}
            </h3>
            <p className="text-gray-300 text-sm mb-4">
              {costBreakdown[hoveredCost.type].description}
            </p>
            <div className="bg-cyan-500/20 rounded-lg p-3 mb-4">
              <p className="text-cyan-400 font-semibold">
                Valor: R$ {hoveredCost.value.toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Breakdown Detalhado:</h4>
            {costBreakdown[hoveredCost.type].items.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <div className="flex-1">
                  <p className="text-gray-200 font-medium">{item.name}</p>
                  <p className="text-gray-400 text-xs">{item.description}</p>
                </div>
                <div className="text-right ml-4">
                  <p className="text-cyan-400 font-bold">{item.percentage}%</p>
                  <p className="text-gray-400 text-xs">
                    R$ {((hoveredCost.value * item.percentage) / 100).toLocaleString('pt-BR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Arrow pointing down */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
            <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-cyan-500/30"></div>
          </div>
        </div>
      )}
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Sparkles className="w-8 h-8 text-cyan-400" />
              <ArchIntelLogo />
            </motion.div>
            
            <div className="hidden md:flex items-center gap-6">
              {['Parceria', 'Soluções', 'Roadmap', 'Simulador', 'Custos', 'Fluxo de Caixa', 'Valuation'].map((item, index) => {
                const sectionId = ['partnership', 'packages', 'roadmap', 'sales-simulator', 'detailed-costs', 'projections', 'valuation'][index]
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className={`text-sm font-medium transition-colors hover:text-cyan-400 ${
                      activeSection === sectionId ? 'text-cyan-400' : 'text-gray-300'
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>

          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]" />
        
        {/* Video Hero */}
        <div className="relative w-full h-screen">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
          >
            <source src="/intro.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Text Content Below Video */}
        <motion.div 
          className="relative bg-slate-950 py-16"
          style={{ opacity, scale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 text-center"
          >
            <h1 className="text-7xl md:text-9xl font-black mb-8 font-['Inter',sans-serif] tracking-tight">
              <span className="block text-6xl md:text-8xl text-white drop-shadow-2xl">Revolucionando a Arquitetura</span>
              <span className="block text-6xl md:text-8xl mt-6 text-white drop-shadow-2xl">com Inteligência Artificial</span>
            </h1>
            
            <p className="text-3xl md:text-4xl text-gray-200 mb-8 max-w-4xl mx-auto font-semibold leading-relaxed">
              Transformando Escritórios de Arquitetura com Tecnologia de Ponta
            </p>
            
            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Desperte o potencial do seu escritório com soluções de IA revolucionárias. Automação inteligente, produtividade exponencial e precisão absoluta em cada projeto.
            </p>

            <motion.div
              className="flex justify-center"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ChevronDown className="w-8 h-8 text-cyan-400" />
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6">
              A História da <ArchIntelLogo className="text-5xl inline" />
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Nascida da experiência prática de <span className="text-cyan-400 font-semibold">Rafael Gandarela</span>, 
              empresário à frente da <span className="text-blue-400 font-semibold">Unike Automação</span> desde 2013, 
              empresa de engenharia especializada em automação residencial para clientes de alto padrão.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Target,
                title: 'Origem Real',
                description: 'Soluções nascidas de necessidades reais, desenvolvidas para resolver problemas reais, acumulados em 12 anos de experiência no mercado.'
              },
              {
                icon: Zap,
                title: 'Foco em Resultados',
                description: 'Automação, produtividade e redução de erros. Processos otimizados que economizam tempo e recursos.'
              },
              {
                icon: Users,
                title: 'Modulares e Acessíveis',
                description: 'Soluções adaptáveis para qualquer porte de escritório, com custos reduzidos e alta qualidade.'
              },
              {
                icon: Cloud,
                title: 'Modelo de Negócio SAAS',
                description: 'Software as a Service proporciona mais estabilidade ao negócio e aumenta significativamente o valuation da empresa.'
              },
              {
                icon: TrendingUp,
                title: 'Potencial para Investimentos',
                description: 'Estrutura preparada para futuras rodadas de investimento, com modelo escalável e receita recorrente.'
              },
              {
                icon: Percent,
                title: 'Alta Margem de Contribuição',
                description: 'Custos de desenvolvimento baixos comparados ao valor agregado, resultando em margens atrativas.'
              },
              {
                icon: Copy,
                title: 'Baixo Custo de Replicação',
                description: 'Soluções digitais com custo marginal quase zero para replicar, permitindo escalabilidade exponencial.'
              },
              {
                icon: Layers,
                title: 'Arquitetura Modular',
                description: 'Sistema flexível que permite customizações específicas sem comprometer a base tecnológica.'
              },
              {
                icon: Activity,
                title: 'Análise Preditiva',
                description: 'Inteligência artificial para prever tendências e otimizar processos arquitetônicos em tempo real.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 h-full backdrop-blur">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                      <item.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section id="partnership" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Proposta de Parceria
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              Um convite especial para <span className="text-cyan-400 font-semibold">Adamo Pinheiro</span> e{' '}
              <span className="text-blue-400 font-semibold">Patricia Martinez</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-400/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-3xl text-white text-center">
                  Por que Pinheiro Martinez?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto leading-relaxed">
                  O escritório <span className="text-cyan-400 font-semibold">Pinheiro Martinez</span> é reconhecido 
                  como um dos mais organizados e com maior padrão de qualidade em Salvador. A parceria com a Unike 
                  já demonstrou alinhamento de valores e excelência operacional. Adamo e Patricia são parceiros 
                  estratégicos ideais para validar soluções, co-criar produtos e servir como case de sucesso.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Navigation Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="relative w-full h-auto max-w-4xl mx-auto rounded-xl overflow-hidden shadow-2xl border-2 border-cyan-500/30">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-auto"
              >
                <source src="/navegando.mp4" type="video/mp4" />
                Seu navegador não suporta vídeos.
              </video>
            </div>
          </motion.div>

          {/* Por que ArchIntel Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-400/30 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-3xl text-white text-center">
                  Por que ArchIntel?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg text-gray-300 text-center max-w-4xl mx-auto leading-relaxed">
                  Navegamos em um <span className="text-cyan-400 font-bold">oceano azul</span> de oportunidades, 
                  onde a inovação encontra a arquitetura sem concorrência direta. Somos pioneiros em um mercado 
                  inexplorado, oferecendo <span className="text-blue-400 font-semibold">soluções únicas</span> que 
                  agregam valor excepcional a cada cliente. Enquanto outros competem em mercados saturados, 
                  criamos nosso próprio espaço de excelência, garantindo vantagem competitiva sustentável e 
                  crescimento exponencial.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Option A */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="bg-slate-900/50 border-cyan-500/30 hover:border-cyan-500/50 transition-all duration-300 h-full backdrop-blur">
                <CardHeader>
                  <Badge className="mb-4 w-fit bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                    Opção A
                  </Badge>
                  <CardTitle className="text-3xl text-white mb-2">
                    Parceria Estratégica
                  </CardTitle>
                  <CardDescription className="text-gray-300 text-lg">
                    Sem investimento financeiro
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-5xl font-bold text-cyan-400 mb-2">15%</p>
                    <p className="text-gray-400">Equity da <ArchIntelLogo className="text-base inline" /></p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Validação de soluções e feedback contínuo</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Acesso prioritário a todas as ferramentas</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Participação ativa no desenvolvimento</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Mentoria e suporte especializado</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-cyan-500/20">
                    <p className="text-sm text-gray-400 text-center">
                      Ideal para validação e crescimento conjunto
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Option B */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="bg-slate-900/50 border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 h-full backdrop-blur">
                <CardHeader>
                  <Badge className="mb-4 w-fit bg-blue-500/20 text-blue-300 border-blue-400/30">
                    Opção B
                  </Badge>
                  <CardTitle className="text-3xl text-white mb-2">
                    Investimento Estratégico
                  </CardTitle>
                  <CardDescription className="text-gray-300 text-lg">
                    Com participação financeira
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-5xl font-bold text-blue-400 mb-2">30%</p>
                    <p className="text-gray-400">Equity da <ArchIntelLogo className="text-base inline" /></p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Tudo da Opção A, mais:</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Investimento inicial de R$ 200.000</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Participação nos lucros</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                      <p className="text-gray-300">Voz ativa na estratégia</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-blue-500/20">
                    <p className="text-sm text-gray-400 text-center">
                      Ideal para crescimento acelerado
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Governance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Estrutura de Governança</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-white mb-2">Rafael Gandarela</p>
                    <p className="text-gray-400">CEO e Sócio Majoritário</p>
                    <p className="text-2xl font-bold text-cyan-400 mt-2">55% ou 70%</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-white mb-2">Adamo e Patricia</p>
                    <p className="text-gray-400">Sócios Estratégicos</p>
                    <p className="text-2xl font-bold text-blue-400 mt-2">30% ou 15%</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <p className="text-lg font-semibold text-white mb-2">Equipe Técnica</p>
                    <p className="text-gray-400">Stock Options</p>
                    <p className="text-2xl font-bold text-green-400 mt-2">15%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section id="roadmap" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Roadmap de Desenvolvimento
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Planejamento estratégico para os primeiros 12 meses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roadmap.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="bg-slate-900/50 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 h-full backdrop-blur">
                  <CardHeader>
                    <Badge className="mb-4 w-fit bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                      {phase.phase}
                    </Badge>
                    <CardTitle className="text-xl text-white mb-2">{phase.title}</CardTitle>
                    <CardDescription className="text-gray-400">{phase.period}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {phase.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                          <span className="text-gray-300 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Pacotes de Soluções SaaS
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-4">
              15 soluções completas desenvolvidas com IA de ponta para transformar seu escritório
            </p>
            <div className="flex justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-cyan-400" />
                <span className="text-gray-400">MRR Total: <span className="text-cyan-400 font-bold">R$ {totalMRR.toLocaleString('pt-BR')}</span>/mês</span>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {packages.map((pkg, index) => {
              const IconComponent = iconMap[pkg.icon]
              const isExpanded = expandedPackage === pkg.id
              
              // Dados para o gráfico de radar
              const radarData = [
                { subject: 'Impacto', value: pkg.impact, fullMark: 10 },
                { subject: 'ROI', value: pkg.returnOnInvestment, fullMark: 10 },
                { subject: 'Complexidade', value: 10 - pkg.investmentComplexity, fullMark: 10 },
              ]

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.03 }}
                  className="relative"
                >
                  <Card className="bg-slate-900/50 border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur group cursor-pointer h-full"
                    onClick={() => togglePackage(pkg.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${pkg.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                        </div>
                        {pkg.id > 10 && (
                          <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                            Novo
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl text-white mb-2">{pkg.title}</CardTitle>
                      <CardDescription className="text-gray-300">{pkg.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold text-cyan-400">
                            R$ {pkg.price.toLocaleString('pt-BR')}
                          </span>
                          <span className="text-sm text-gray-400">implantação</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-gray-400">+</span>
                          <span className="text-xl font-semibold text-blue-400">
                            R$ {pkg.monthlyRecurring}
                          </span>
                          <span className="text-gray-400">/mês</span>
                        </div>

                        <Button 
                          variant="ghost" 
                          className="w-full text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
                          onClick={(e) => {
                            e.stopPropagation()
                            togglePackage(pkg.id)
                          }}
                        >
                          {isExpanded ? (
                            <>Ver menos <ChevronUp className="ml-2 w-4 h-4" /></>
                          ) : (
                            <>Ver detalhes <ChevronDown className="ml-2 w-4 h-4" /></>
                          )}
                        </Button>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="mt-6 space-y-6 border-t border-cyan-500/20 pt-6"
                          >
                            {/* Descrição Detalhada */}
                            <div>
                              <h4 className="text-lg font-semibold text-white mb-3">Sobre a Solução</h4>
                              <p className="text-gray-300 text-sm leading-relaxed">{pkg.detailedDescription}</p>
                            </div>

                            {/* Gráfico de Radar */}
                            <div>
                              <h4 className="text-lg font-semibold text-white mb-3">Análise de Métricas</h4>
                              <ResponsiveContainer width="100%" height={200}>
                                <RadarChart data={radarData}>
                                  <PolarGrid stroke="#334155" />
                                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                  <PolarRadiusAxis angle={90} domain={[0, 10]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                                  <Radar name="Métricas" dataKey="value" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} />
                                </RadarChart>
                              </ResponsiveContainer>
                              <div className="grid grid-cols-3 gap-2 mt-4 text-xs">
                                <div className="text-center">
                                  <p className="text-gray-400">Impacto</p>
                                  <p className="text-cyan-400 font-bold">{pkg.impact}/10</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-gray-400">ROI</p>
                                  <p className="text-blue-400 font-bold">{pkg.returnOnInvestment}/10</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-gray-400">Facilidade</p>
                                  <p className="text-green-400 font-bold">{(10 - pkg.investmentComplexity).toFixed(1)}/10</p>
                                </div>
                              </div>
                            </div>

                            {/* Benefícios */}
                            <div>
                              <h4 className="text-lg font-semibold text-white mb-3">Principais Benefícios</h4>
                              <ul className="space-y-2">
                                {pkg.benefits.map((benefit, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-sm">
                                    <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-300">{benefit}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Tempo de Implantação */}
                            <div>
                              <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-cyan-400" />
                                Tempo de Implantação
                              </h4>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/20">
                                  <p className="text-xs text-gray-400 mb-1">Primeiro Cliente</p>
                                  <p className="text-2xl font-bold text-cyan-400">{pkg.implementationTime.firstClient.weeks} sem</p>
                                  <p className="text-xs text-gray-400 mt-1">({pkg.implementationTime.firstClient.days} dias úteis)</p>
                                </div>
                                <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                                  <p className="text-xs text-gray-400 mb-1">Replicação</p>
                                  <p className="text-2xl font-bold text-blue-400">{pkg.implementationTime.replication.weeks} sem</p>
                                  <p className="text-xs text-gray-400 mt-1">({pkg.implementationTime.replication.days} dias úteis)</p>
                                </div>
                              </div>
                              <p className="text-xs text-gray-400 mt-3">
                                💡 Após o primeiro cliente, a replicação é {Math.round((1 - pkg.implementationTime.replication.weeks / pkg.implementationTime.firstClient.weeks) * 100)}% mais rápida
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-400/30 inline-block backdrop-blur">
              <CardContent className="py-6 px-12">
                <p className="text-2xl font-bold text-white mb-2">Valor Total dos Pacotes</p>
                <p className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4">
                  R$ {totalPackageValue.toLocaleString('pt-BR')}
                </p>
                <p className="text-sm text-gray-300">
                  Receita Recorrente Mensal (MRR): <span className="text-cyan-400 font-bold">R$ {totalMRR.toLocaleString('pt-BR')}</span>
                </p>
                <p className="text-sm text-gray-300">
                  Receita Recorrente Anual (ARR): <span className="text-blue-400 font-bold">R$ {(totalMRR * 12).toLocaleString('pt-BR')}</span>
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>



      {/* Detailed Costs Section */}
      <section id="detailed-costs" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Detalhamento de Custos Mensais
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Análise detalhada dos custos operacionais mês a mês com break-even no 6º mês
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-cyan-400" />
                  Custos por Categoria
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Desenvolvimento, Infraestrutura, Marketing e Pessoal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={dynamicCostsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #06b6d4' }}
                    />
                    <Legend />
                    <ReferenceLine x="M6" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" label={{ value: "Break Even", position: "topRight", fill: "#ef4444" }} />
                    <Bar dataKey="development" stackId="a" fill="#3b82f6" name="Desenvolvimento" />
                    <Bar dataKey="infrastructure" stackId="a" fill="#06b6d4" name="Infraestrutura" />
                    <Bar dataKey="marketing" stackId="a" fill="#10b981" name="Marketing" />
                    <Bar dataKey="personnel" stackId="a" fill="#f59e0b" name="Pessoal" />
                    <Line type="monotone" dataKey="total" stroke="#ef4444" strokeWidth={3} name="Total" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  Demonstração de Resultados (P&L)
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Receitas vs Despesas com indicador de break-even
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <ComposedChart data={profitLossData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      formatter={(value, name) => [
                        `R$ ${value.toLocaleString('pt-BR')}`, 
                        name === 'receita' ? 'Receita' : 
                        name === 'despesa' ? 'Despesa' : 
                        name === 'lucro' ? 'Lucro' : name
                      ]}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #06b6d4' }}
                    />
                    <Legend />
                    <ReferenceLine x="M6" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" label={{ value: "Break Even", position: "topRight", fill: "#ef4444" }} />
                    <Bar dataKey="receita" fill="#10b981" name="Receita" />
                    <Bar dataKey="despesa" fill="#ef4444" name="Despesa" />
                    <Line type="monotone" dataKey="lucro" stroke="#f59e0b" strokeWidth={3} name="Lucro" />
                  </ComposedChart>
                </ResponsiveContainer>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
                    <p className="text-sm text-gray-400 mb-1">Break-Even Point</p>
                    <p className="text-2xl font-bold text-green-400">Mês 6</p>
                    <p className="text-xs text-gray-400 mt-1">Primeiro mês lucrativo</p>
                  </div>
                  <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/20">
                    <p className="text-sm text-gray-400 mb-1">Custo Total 24 Meses</p>
                    <p className="text-2xl font-bold text-cyan-400">
                      R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0).toLocaleString('pt-BR')}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Custos operacionais</p>
                  </div>
                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                    <p className="text-sm text-gray-400 mb-1">Lucro Acumulado M24</p>
                    <p className="text-2xl font-bold text-blue-400">
                      R$ {profitLossData[23]?.lucroAcumulado?.toLocaleString('pt-BR') || '0'}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">Projeção final</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Cost Spreadsheet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12"
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <Database className="w-6 h-6 text-cyan-400" />
                  Planilha de Custos Detalhados
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Breakdown completo dos custos operacionais mês a mês
                </CardDescription>
                <div className="mt-4 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <p className="text-sm text-blue-300">
                    <strong>Estrutura da Equipe:</strong> M1-M6: Tech Lead + Backend Dev (2 pessoas) | M7+: Tech Lead + Backend + Frontend Dev (3 pessoas)
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-cyan-500/20">
                        <th className="text-left py-3 px-4 text-cyan-400 font-semibold">Mês</th>
                        <th className="text-right py-3 px-4 text-cyan-400 font-semibold">Desenvolvimento</th>
                        <th className="text-right py-3 px-4 text-cyan-400 font-semibold">Infraestrutura</th>
                        <th className="text-right py-3 px-4 text-cyan-400 font-semibold">Marketing</th>
                        <th className="text-right py-3 px-4 text-cyan-400 font-semibold">Pessoal</th>
                        <th className="text-right py-3 px-4 text-cyan-400 font-semibold">Total</th>
                        <th className="text-center py-3 px-4 text-cyan-400 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {monthlyCostsData.map((cost, index) => (
                        <tr 
                          key={cost.month} 
                          className={`border-b border-slate-700/30 hover:bg-slate-800/30 ${
                            cost.month === 6 ? 'bg-green-500/10' : ''
                          }`}
                        >
                          <td className="py-3 px-4 text-white font-medium">
                            Mês {cost.month}
                            {cost.month === 6 && <span className="ml-2 text-xs text-green-400">(Break-Even)</span>}
                          </td>
                          <td 
                            className="py-3 px-4 text-right text-gray-300 cursor-pointer hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-200 relative"
                            onMouseEnter={(e) => handleCostHover(e, 'development', cost.development)}
                            onMouseLeave={handleCostLeave}
                          >
                            R$ {cost.development.toLocaleString('pt-BR')}
                          </td>
                          <td 
                            className="py-3 px-4 text-right text-gray-300 cursor-pointer hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200 relative"
                            onMouseEnter={(e) => handleCostHover(e, 'infrastructure', cost.infrastructure)}
                            onMouseLeave={handleCostLeave}
                          >
                            R$ {cost.infrastructure.toLocaleString('pt-BR')}
                          </td>
                          <td 
                            className="py-3 px-4 text-right text-gray-300 cursor-pointer hover:text-green-400 hover:bg-green-500/10 transition-all duration-200 relative"
                            onMouseEnter={(e) => handleCostHover(e, 'marketing', cost.marketing)}
                            onMouseLeave={handleCostLeave}
                          >
                            R$ {cost.marketing.toLocaleString('pt-BR')}
                          </td>
                          <td 
                            className="py-3 px-4 text-right text-gray-300 cursor-pointer hover:text-yellow-400 hover:bg-yellow-500/10 transition-all duration-200 relative"
                            onMouseEnter={(e) => handleCostHover(e, 'personnel', cost.personnel)}
                            onMouseLeave={handleCostLeave}
                          >
                            R$ {cost.personnel.toLocaleString('pt-BR')}
                          </td>
                          <td className="py-3 px-4 text-right text-white font-semibold">
                            R$ {cost.total.toLocaleString('pt-BR')}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {cost.month <= 5 ? (
                              <Badge className="bg-red-500/20 text-red-300 border-red-400/30">
                                Investimento
                              </Badge>
                            ) : cost.month === 6 ? (
                              <Badge className="bg-green-500/20 text-green-300 border-green-400/30">
                                Break-Even
                              </Badge>
                            ) : (
                              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                                Operação
                              </Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-cyan-500/30 bg-slate-800/50">
                        <td className="py-4 px-4 text-white font-bold">Total 24 Meses</td>
                        <td className="py-4 px-4 text-right text-cyan-400 font-bold">
                          R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.development, 0).toLocaleString('pt-BR')}
                        </td>
                        <td className="py-4 px-4 text-right text-cyan-400 font-bold">
                          R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.infrastructure, 0).toLocaleString('pt-BR')}
                        </td>
                        <td className="py-4 px-4 text-right text-cyan-400 font-bold">
                          R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.marketing, 0).toLocaleString('pt-BR')}
                        </td>
                        <td className="py-4 px-4 text-right text-cyan-400 font-bold">
                          R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.personnel, 0).toLocaleString('pt-BR')}
                        </td>
                        <td className="py-4 px-4 text-right text-cyan-400 font-bold text-lg">
                          R$ {monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0).toLocaleString('pt-BR')}
                        </td>
                        <td className="py-4 px-4 text-center">
                          <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-400/30">
                            Total
                          </Badge>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                
                <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                    <p className="text-sm text-gray-400 mb-1">Desenvolvimento</p>
                    <p className="text-lg font-bold text-blue-400">
                      {((monthlyCostsData.reduce((sum, cost) => sum + cost.development, 0) / 
                         monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0)) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-cyan-500/10 rounded-lg p-4 border border-cyan-500/20">
                    <p className="text-sm text-gray-400 mb-1">Infraestrutura</p>
                    <p className="text-lg font-bold text-cyan-400">
                      {((monthlyCostsData.reduce((sum, cost) => sum + cost.infrastructure, 0) / 
                         monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0)) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
                    <p className="text-sm text-gray-400 mb-1">Marketing</p>
                    <p className="text-lg font-bold text-green-400">
                      {((monthlyCostsData.reduce((sum, cost) => sum + cost.marketing, 0) / 
                         monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0)) * 100).toFixed(1)}%
                    </p>
                  </div>
                  <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
                    <p className="text-sm text-gray-400 mb-1">Pessoal</p>
                    <p className="text-lg font-bold text-yellow-400">
                      {((monthlyCostsData.reduce((sum, cost) => sum + cost.personnel, 0) / 
                         monthlyCostsData.reduce((sum, cost) => sum + cost.total, 0)) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Sales Simulator Section */}
      <section id="sales-simulator" className="py-24 bg-gradient-to-br from-slate-900/50 to-blue-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Simulador de Vendas
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Ajuste as vendas de cada solução e veja o impacto em tempo real nas projeções financeiras
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button
                variant={simulatorPeriod === 'semester' ? 'default' : 'outline'}
                onClick={() => setSimulatorPeriod('semester')}
                className="bg-cyan-500 hover:bg-cyan-600"
              >
                Semestral
              </Button>
              <Button
                variant={simulatorPeriod === 'year' ? 'default' : 'outline'}
                onClick={() => setSimulatorPeriod('year')}
                className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/10"
              >
                Anual
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-2xl text-white flex items-center gap-2">
                    <Calculator className="w-6 h-6 text-cyan-400" />
                    Controles de Vendas
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={resetSimulatorData}
                      className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/10"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="grid grid-cols-1 gap-4">
                    {getPeriods().map((period) => (
                      <motion.div
                        key={period}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-slate-800/50 rounded-lg p-4"
                      >
                        <h4 className="text-lg font-semibold text-white mb-4">{getPeriodLabel(period)}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                          {packages.slice(0, 5).map((pkg) => (
                            <div key={pkg.id} className="space-y-2">
                              <label className="text-sm text-gray-400">{pkg.title}</label>
                              <input
                                type="number"
                                min="0"
                                value={simulatorData[period]?.[pkg.id] || 0}
                                onChange={(e) => updateSimulatorData(period, pkg.id, e.target.value)}
                                className="w-full px-3 py-2 bg-slate-700 border border-cyan-500/30 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                              />
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  Projeção de Receita (Simulador)
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Receita calculada com base nas vendas do simulador
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={dynamicRevenueData}>
                    <defs>
                      <linearGradient id="colorSimulator" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="month" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      formatter={(value) => `R$ ${value.toLocaleString('pt-BR')}`}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #06b6d4' }}
                    />
                    <ReferenceLine x="M6" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" label={{ value: "Break Even", position: "topRight", fill: "#ef4444" }} />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#06b6d4" 
                      fillOpacity={1}
                      fill="url(#colorSimulator)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Cash Flow Section */}
      <section id="projections" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Fluxo de Caixa
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Análise mensal vs acumulado - 24 meses de projeção
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Gráfico 1: Bar Chart - Fluxo Mensal */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-cyan-400" />
                    Fluxo Mensal
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Entrada/Saída por mês
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={cashFlowData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="month" 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <YAxis 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <Tooltip 
                        formatter={(value) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Valor']}
                        contentStyle={{ 
                          backgroundColor: '#1f2937', 
                          border: '1px solid #06b6d4',
                          color: '#e5e7eb'
                        }}
                        labelStyle={{ color: '#e5e7eb' }}
                      />
                      <Bar 
                        dataKey="mensal" 
                        fill="#06b6d4" 
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            {/* Gráfico 2: Line Chart - Acumulado */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-900/50 border-green-500/20 backdrop-blur h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-green-400" />
                    Fluxo Acumulado
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Crescimento total ao longo do tempo
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={cashFlowData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="month" 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <YAxis 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <Tooltip 
                        formatter={(value) => [`R$ ${value.toLocaleString('pt-BR')}`, 'Acumulado']}
                        contentStyle={{ 
                          backgroundColor: '#1f2937', 
                          border: '1px solid #10b981',
                          color: '#e5e7eb'
                        }}
                        labelStyle={{ color: '#e5e7eb' }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="acumulado" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>

            {/* Gráfico 3: Area Chart - Comparação */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-white flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-400" />
                    Comparação
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    Mensal vs Acumulado
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={cashFlowData}>
                      <defs>
                        <linearGradient id="colorMensal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorAcumulado" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis 
                        dataKey="month" 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <YAxis 
                        stroke="#e5e7eb" 
                        fontSize={12}
                        tick={{ fill: '#e5e7eb' }}
                      />
                      <Tooltip 
                        formatter={(value, name) => [
                          `R$ ${value.toLocaleString('pt-BR')}`, 
                          name === 'mensal' ? 'Mensal' : 'Acumulado'
                        ]}
                        contentStyle={{ 
                          backgroundColor: '#1f2937', 
                          border: '1px solid #8b5cf6',
                          color: '#e5e7eb'
                        }}
                        labelStyle={{ color: '#e5e7eb' }}
                      />
                      <Legend 
                        wrapperStyle={{ color: '#e5e7eb' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="mensal" 
                        stackId="1"
                        stroke="#06b6d4" 
                        fill="url(#colorMensal)"
                        name="Mensal"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="acumulado" 
                        stackId="2"
                        stroke="#8b5cf6" 
                        fill="url(#colorAcumulado)"
                        name="Acumulado"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valuation Section */}
      <section id="valuation" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Projeção de Valuation
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Crescimento exponencial do valor da empresa baseado em métricas SaaS
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-slate-900/50 border-cyan-500/20 backdrop-blur mb-8">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center gap-2">
                  <BarChart3 className="w-6 h-6 text-cyan-400" />
                  Evolução do Valuation (Método: Múltiplo de ARR)
                </CardTitle>
                <CardDescription className="text-gray-300">
                  Valuation baseado em 5-10x ARR (Annual Recurring Revenue)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={valuationData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      formatter={(value) => `R$ ${(value / 1000000).toFixed(1)}M`}
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #06b6d4' }}
                    />
                    <Legend />
                    <ReferenceLine x="2024" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" label={{ value: "Break Even", position: "topRight", fill: "#ef4444" }} />
                    <Bar dataKey="valuation" fill="#06b6d4" name="Valuation" radius={[8, 8, 0, 0]} />
                    <Bar dataKey="arr" fill="#3b82f6" name="ARR" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
                  {valuationData.map((data, index) => {
                    const multiple = (data.valuation / data.arr).toFixed(1)
                    return (
                      <div key={index} className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-4 border border-purple-500/20">
                        <p className="text-sm font-semibold text-white mb-3">{data.year}</p>
                        <div className="space-y-2">
                          <div>
                            <p className="text-xs text-gray-400">Valuation</p>
                            <p className="text-xl font-bold text-purple-400">
                              R$ {(data.valuation / 1000000).toFixed(1)}M
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">ARR</p>
                            <p className="text-sm font-semibold text-cyan-400">
                              R$ {(data.arr / 1000).toFixed(0)}k
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-400">Múltiplo</p>
                            <p className="text-sm font-semibold text-blue-400">
                              {multiple}x ARR
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-lg border border-purple-500/20">
                  <h4 className="text-lg font-semibold text-white mb-4">💡 Entendendo o Valuation</h4>
                  <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-300">
                    <div>
                      <p className="font-semibold text-cyan-400 mb-2">Método de Cálculo:</p>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>Ano 1-2: 5-10x ARR (fase inicial)</li>
                        <li>Ano 3-5: 10x ARR (crescimento consolidado)</li>
                        <li>Baseado em benchmarks de SaaS B2B</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold text-purple-400 mb-2">Fatores de Valorização:</p>
                      <ul className="space-y-1 list-disc list-inside">
                        <li>Receita recorrente previsível</li>
                        <li>Baixo churn rate (5-15%)</li>
                        <li>Alto LTV/CAC ratio (4.8-6.9)</li>
                        <li>Margens elevadas (75-80%)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Métricas SaaS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: 'Ano 1',
                metrics: [
                  { label: 'MRR', value: 'R$ 15k', color: 'cyan' },
                  { label: 'ARR', value: 'R$ 180k', color: 'blue' },
                  { label: 'LTV/CAC', value: '4.8x', color: 'green' },
                  { label: 'Margem Bruta', value: '75%', color: 'purple' }
                ]
              },
              {
                title: 'Ano 2',
                metrics: [
                  { label: 'MRR', value: 'R$ 50k', color: 'cyan' },
                  { label: 'ARR', value: 'R$ 600k', color: 'blue' },
                  { label: 'LTV/CAC', value: '6.0x', color: 'green' },
                  { label: 'Margem Bruta', value: '78%', color: 'purple' }
                ]
              },
              {
                title: 'Ano 3',
                metrics: [
                  { label: 'MRR', value: 'R$ 125k', color: 'cyan' },
                  { label: 'ARR', value: 'R$ 1.5M', color: 'blue' },
                  { label: 'LTV/CAC', value: '6.9x', color: 'green' },
                  { label: 'Margem Bruta', value: '80%', color: 'purple' }
                ]
              }
            ].map((yearData, index) => (
              <Card key={index} className="bg-slate-900/50 border-cyan-500/20 backdrop-blur">
                <CardHeader>
                  <CardTitle className="text-xl text-white">{yearData.title}</CardTitle>
                  <CardDescription className="text-gray-400">Métricas SaaS</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {yearData.metrics.map((metric, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <span className="text-sm text-gray-400">{metric.label}</span>
                        <span className={`text-lg font-bold text-${metric.color}-400`}>
                          {metric.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partnership Section */}
      <section id="partnership" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
          </motion.div>
        </div>
      </section>

      {/* Ocean Footer */}
      <section className="relative w-full h-screen overflow-hidden">
        <img 
          src="/archintelagua2.jpg" 
          alt="Oceano Azul" 
          className="w-full h-full object-cover"
        />
        {/* Texto Superior */}
        <div className="absolute top-0 left-0 right-0 h-1/3 flex items-end justify-center pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-2xl mb-2">
              Oceano Azul de
            </h2>
            <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-2xl">
              Oportunidades para Navegar
            </h2>
          </motion.div>
        </div>

        {/* Centro vazio - apenas a foto */}

        {/* Texto Inferior */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 flex items-start justify-center pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto px-4"
          >
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed drop-shadow-lg">
              A <span className="text-cyan-300 font-semibold">ArchIntel</span> representa um oceano azul 
              de possibilidades no mercado de arquitetura, onde a inovação e a tecnologia se encontram 
              para criar soluções únicas e transformadoras.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default App

