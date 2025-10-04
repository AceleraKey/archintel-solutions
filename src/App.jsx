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
  Activity,
  Crown,
  Gem,
  Award,
  Briefcase,
  PieChart,
  LineChart,
  Waves,
  Anchor,
  Ship,
  Compass,
  Map,
  Eye,
  Code,
  Cog,
  Zap as ZapIcon,
  Play,
  Pause
} from 'lucide-react'
import {
  LineChart as RechartsLineChart,
  AreaChart,
  BarChart as RechartsBarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  Bar,
  Line,
  ComposedChart
} from 'recharts'
import './App.css'

// Dados financeiros para gráficos interativos
const financialData = [
  { mes: 'M1', receita: 0, custos: 19900, lucro: -19900, acumuladoReceita: 0, acumuladoCustos: 19900, acumuladoLucro: -19900 },
  { mes: 'M2', receita: 0, custos: 19900, lucro: -19900, acumuladoReceita: 0, acumuladoCustos: 39800, acumuladoLucro: -39800 },
  { mes: 'M3', receita: 0, custos: 19900, lucro: -19900, acumuladoReceita: 0, acumuladoCustos: 59700, acumuladoLucro: -59700 },
  { mes: 'M4', receita: 2691, custos: 19900, lucro: -17209, acumuladoReceita: 2691, acumuladoCustos: 79600, acumuladoLucro: -76909 },
  { mes: 'M5', receita: 8073, custos: 19900, lucro: -11827, acumuladoReceita: 10764, acumuladoCustos: 99500, acumuladoLucro: -88736 },
  { mes: 'M6', receita: 13455, custos: 19900, lucro: -6445, acumuladoReceita: 24219, acumuladoCustos: 119400, acumuladoLucro: -95181 },
  { mes: 'M7', receita: 18837, custos: 25900, lucro: -7063, acumuladoReceita: 43056, acumuladoCustos: 145300, acumuladoLucro: -102244 },
  { mes: 'M8', receita: 24219, custos: 25900, lucro: -1681, acumuladoReceita: 67275, acumuladoCustos: 171200, acumuladoLucro: -103925 },
  { mes: 'M9', receita: 29601, custos: 25900, lucro: 3701, acumuladoReceita: 96876, acumuladoCustos: 197100, acumuladoLucro: -100224 },
  { mes: 'M10', receita: 34983, custos: 25900, lucro: 9083, acumuladoReceita: 131859, acumuladoCustos: 223000, acumuladoLucro: -91141 },
  { mes: 'M11', receita: 40365, custos: 25900, lucro: 14465, acumuladoReceita: 172224, acumuladoCustos: 248900, acumuladoLucro: -76676 },
  { mes: 'M12', receita: 45747, custos: 25900, lucro: 19847, acumuladoReceita: 217971, acumuladoCustos: 274800, acumuladoLucro: -56829 },
  { mes: 'M13', receita: 51129, custos: 25900, lucro: 25229, acumuladoReceita: 269100, acumuladoCustos: 300700, acumuladoLucro: -31600 },
  { mes: 'M14', receita: 56511, custos: 25900, lucro: 30611, acumuladoReceita: 325611, acumuladoCustos: 326600, acumuladoLucro: -989 },
  { mes: 'M15', receita: 61893, custos: 25900, lucro: 35993, acumuladoReceita: 387504, acumuladoCustos: 352500, acumuladoLucro: 35004 },
  { mes: 'M16', receita: 67275, custos: 25900, lucro: 41375, acumuladoReceita: 454779, acumuladoCustos: 378400, acumuladoLucro: 76379 },
  { mes: 'M17', receita: 72657, custos: 25900, lucro: 46757, acumuladoReceita: 527436, acumuladoCustos: 404300, acumuladoLucro: 123136 },
  { mes: 'M18', receita: 78039, custos: 25900, lucro: 52139, acumuladoReceita: 605475, acumuladoCustos: 430200, acumuladoLucro: 175275 },
  { mes: 'M19', receita: 83421, custos: 25900, lucro: 57521, acumuladoReceita: 688896, acumuladoCustos: 456100, acumuladoLucro: 232796 },
  { mes: 'M20', receita: 88803, custos: 25900, lucro: 62903, acumuladoReceita: 777699, acumuladoCustos: 482000, acumuladoLucro: 295699 },
  { mes: 'M21', receita: 94185, custos: 25900, lucro: 68285, acumuladoReceita: 871884, acumuladoCustos: 507900, acumuladoLucro: 363984 },
  { mes: 'M22', receita: 99567, custos: 25900, lucro: 73667, acumuladoReceita: 971451, acumuladoCustos: 533800, acumuladoLucro: 437651 },
  { mes: 'M23', receita: 104949, custos: 25900, lucro: 79049, acumuladoReceita: 1076400, acumuladoCustos: 559700, acumuladoLucro: 516700 },
  { mes: 'M24', receita: 110331, custos: 25900, lucro: 84431, acumuladoReceita: 1186731, acumuladoCustos: 585600, acumuladoLucro: 601131 }
]

// Dados dos 5 pacotes SaaS graduais
const saasPackages = [
  {
    id: 1,
    name: 'Essencial',
    price: 497,
    description: 'Para escritórios pequenos com 1-3 arquitetos',
    features: [
      'Gerador de Propostas Comerciais',
      'Banco de Detalhamentos Técnicos (2.000+)',
      'Gerador de Briefing com IA',
      'Até 50 propostas/mês',
      'Até 3 usuários',
      '10GB armazenamento',
      'Suporte por email'
    ],
    benefits: [
      'Redução de 70% no tempo de propostas',
      'Biblioteca técnica especializada',
      'Briefings padronizados automáticos'
    ],
    color: 'from-blue-500 to-cyan-500',
    icon: FileText,
    popular: false
  },
  {
    id: 2,
    name: 'Profissional',
    price: 897,
    description: 'Para escritórios médios com 4-10 arquitetos',
    features: [
      'Todas as funcionalidades do Essencial',
      'Orçamento Automático com IA',
      'Gestão de Aprovações',
      'Acompanhamento de Obras',
      'Até 150 propostas/mês',
      'Até 10 usuários',
      '50GB armazenamento',
      'Suporte prioritário por chat'
    ],
    benefits: [
      'Redução de 75% no tempo de orçamentos',
      'Zero perda de prazos',
      'Controle completo de obras'
    ],
    color: 'from-purple-500 to-pink-500',
    icon: Building2,
    popular: true
  },
  {
    id: 3,
    name: 'Empresarial',
    price: 1497,
    description: 'Para escritórios grandes com 11-25 arquitetos',
    features: [
      'Todas as funcionalidades anteriores',
      'Compatibilização Inteligente',
      'Assistente de Normas Técnicas',
      'Gestão de Equipe com IA',
      'Controle de Versão Avançado',
      'Simulador 3D de Iluminação',
      'Propostas ilimitadas',
      'Até 25 usuários',
      '200GB armazenamento'
    ],
    benefits: [
      'Redução de 90% em retrabalho',
      'Produtividade 35% maior',
      'Análise energética avançada'
    ],
    color: 'from-green-500 to-emerald-500',
    icon: Brain,
    popular: false
  },
  {
    id: 4,
    name: 'Corporativo',
    price: 2497,
    description: 'Para grandes escritórios com 26-50 profissionais',
    features: [
      'Todas as funcionalidades anteriores',
      'IA de Sustentabilidade (LEED/AQUA)',
      'Marketplace de Fornecedores',
      'Business Intelligence',
      'API completa',
      'Treinamento especializado',
      'Usuários ilimitados',
      '1TB armazenamento',
      'SLA 99.9%',
      'Suporte 24/7'
    ],
    benefits: [
      '70% mais certificações ambientais',
      '25% economia em materiais',
      'Dashboards executivos'
    ],
    color: 'from-orange-500 to-red-500',
    icon: Crown,
    popular: false
  },
  {
    id: 5,
    name: 'Enterprise',
    price: 4997,
    description: 'Para corporações e holdings multinacionais',
    features: [
      'Solução completamente customizada',
      'Multi-tenancy para filiais',
      'Integração com ERPs',
      'Consultoria estratégica mensal',
      'Implementação dedicada',
      'White-label disponível',
      'Sem limites',
      'Customizações ilimitadas',
      'SLA premium',
      'Garantia de ROI'
    ],
    benefits: [
      'Solução sob medida',
      'Integração com sistemas legados',
      'ROI documentado'
    ],
    color: 'from-violet-500 to-purple-500',
    icon: Gem,
    popular: false
  }
]

// Três opções de parceria
const partnershipOptions = [
  {
    id: 1,
    percentage: '10%',
    title: 'Parceria Estratégica',
    subtitle: 'Expertise & Validação',
    description: 'Adamo e Patrícia entram com sua expertise no desenvolvimento, validação contínua e melhorias baseadas na experiência prática do mercado.',
    investment: 'Sem investimento financeiro',
    contributions: [
      'Validação de funcionalidades com clientes reais',
      'Feedback contínuo para melhorias',
      'Testes beta na Pinheiro Martinez',
      'Consultoria estratégica mensal',
      'Acesso à rede de contatos do setor'
    ],
    benefits: [
      'Participação sem risco financeiro',
      'Influência direta no produto',
      'Retorno baseado no crescimento'
    ],
    color: 'from-blue-500 to-cyan-500',
    icon: Lightbulb,
    timeCommitment: '4-6 horas/mês'
  },
  {
    id: 2,
    percentage: '20%',
    title: 'Investimento Estratégico',
    subtitle: 'Capital & Expertise',
    description: 'Combinação de investimento financeiro com expertise técnica, acelerando o desenvolvimento e validação de mercado.',
    investment: 'R$ 112.700',
    contributions: [
      'Capital para 6 meses de operação',
      'Validação com clientes da Pinheiro Martinez',
      'Mentoria estratégica',
      'Rede de contatos e parcerias',
      'Participação em decisões estratégicas'
    ],
    benefits: [
      'Aceleração do time-to-market',
      'Redução de riscos operacionais',
      'ROI projetado de 800% em 24 meses'
    ],
    color: 'from-purple-500 to-pink-500',
    icon: Target,
    timeCommitment: '6-8 horas/mês',
    popular: true
  },
  {
    id: 3,
    percentage: '30%',
    title: 'Parceria Transformadora',
    subtitle: 'Ecossistema Completo',
    description: 'Investimento robusto para criar uma empresa mais sólida e um novo setor de IA na Pinheiro Martinez focado em otimização de processos.',
    investment: 'R$ 280.000',
    contributions: [
      'Equipe completa: Frontend, Backend, Tech Lead',
      'IA Specialist exclusivo para Pinheiro Martinez',
      'Novo setor de otimização com IA',
      'Ferramentas replicáveis para outros setores',
      'Infraestrutura robusta e escalável'
    ],
    benefits: [
      'Transformação digital da Pinheiro Martinez',
      'Criação de vantagem competitiva sustentável',
      'ROI projetado de 1200% em 24 meses',
      'Liderança em inovação no setor'
    ],
    color: 'from-orange-500 to-red-500',
    icon: Rocket,
    timeCommitment: '10-12 horas/mês'
  }
]

// Componente de Logo
const ArchIntelLogo = ({ className = "text-2xl" }) => (
  <span className={`font-bold ${className}`}>
    <span className="text-cyan-400">A</span>
    <span className="text-white">rch</span>
    <span className="text-cyan-400">I</span>
    <span className="text-white">ntel</span>
  </span>
)

// Componente de Tooltip customizado para gráficos
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-cyan-500/50 rounded-lg p-4 shadow-xl backdrop-blur-sm">
        <p className="text-cyan-400 font-semibold mb-2">{`Mês: ${label}`}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {`${entry.name}: R$ ${entry.value.toLocaleString('pt-BR')}`}
          </p>
        ))}
      </div>
    )
  }
  return null
}

// Componente de Player de Vídeo
const VideoPlayer = ({ src, poster, className = "" }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [videoRef, setVideoRef] = useState(null)

  const togglePlay = () => {
    if (videoRef) {
      if (isPlaying) {
        videoRef.pause()
      } else {
        videoRef.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className={`relative group ${className}`}>
      <video
        ref={setVideoRef}
        className="w-full h-full object-cover rounded-lg"
        poster={poster}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        loop
        muted
      >
        <source src={src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300 rounded-lg flex items-center justify-center">
        <button
          onClick={togglePlay}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-4 transition-all duration-300 transform hover:scale-110"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-white" />
          ) : (
            <Play className="w-8 h-8 text-white ml-1" />
          )}
        </button>
      </div>
    </div>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [selectedPackage, setSelectedPackage] = useState(2) // Profissional como padrão
  const [selectedPartnership, setSelectedPartnership] = useState(2) // 20% como padrão
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'oceano-azul', 'opportunity', 'packages', 'financial', 'partnership', 'investment']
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <ArchIntelLogo className="text-xl" />
            </motion.div>
            
            <div className="hidden md:flex items-center gap-8">
              {['Oceano Azul', 'Oportunidade', 'Soluções', 'Financeiro', 'Parceria', 'Investimento'].map((item, index) => {
                const sectionId = ['oceano-azul', 'opportunity', 'packages', 'financial', 'partnership', 'investment'][index]
                return (
                  <button
                    key={item}
                    onClick={() => scrollToSection(sectionId)}
                    className={`text-sm font-medium transition-all duration-300 hover:text-cyan-400 hover:scale-105 ${
                      activeSection === sectionId ? 'text-cyan-400' : 'text-gray-300'
                    }`}
                  >
                    {item}
                  </button>
                )
              })}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                onClick={() => scrollToSection('investment')}
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-6 py-2 rounded-lg shadow-lg"
              >
                Investir Agora
              </Button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden pt-20 min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img 
            src="/hero-oficial.jpg" 
            alt="ArchIntel Hero" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-blue-950/60 to-slate-900/80" />
        </div>
        
        <motion.div 
          className="container mx-auto px-4 text-center relative z-10"
          style={{ opacity, scale }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full px-6 py-3 mb-8"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Waves className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Navegando em Oceano Azul</span>
            </motion.div>

            <h1 className="text-6xl md:text-8xl font-black mb-8 font-['Inter',sans-serif] tracking-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-blue-200 drop-shadow-2xl">
                ArchIntel
              </span>
              <span className="block text-4xl md:text-6xl mt-4 text-gray-300 font-light">
                O Futuro da Arquitetura
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Uma oportunidade única para <span className="text-cyan-400 font-semibold">Adamo e Patrícia</span> liderarem 
              a transformação digital de um mercado completamente inexplorado.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={() => scrollToSection('oceano-azul')}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-2xl text-lg"
                >
                  <Anchor className="w-5 h-5 mr-2" />
                  Explorar Oceano Azul
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={() => scrollToSection('partnership')}
                  variant="outline"
                  size="lg"
                  className="border-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 font-bold px-8 py-4 rounded-xl text-lg"
                >
                  <Ship className="w-5 h-5 mr-2" />
                  Ver Parcerias
                </Button>
              </motion.div>
            </div>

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

      {/* Oceano Azul Section */}
      <section id="oceano-azul" className="py-24 relative">
        <div className="absolute inset-0">
          <img 
            src="/archinteloceanoazul.jpg" 
            alt="Oceano Azul ArchIntel" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 to-blue-950/80" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 font-medium text-sm">ESTRATÉGIA OCEANO AZUL</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Navegando em Águas Inexploradas
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              O mercado de arquitetura no Brasil é um verdadeiro <span className="text-cyan-400 font-semibold">Oceano Azul</span> - 
              um espaço de mercado inexplorado, livre de competição direta, onde a inovação cria demanda 
              ao invés de lutar por participação em mercados saturados.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-8">
                <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <Map className="w-6 h-6 text-cyan-400" />
                    Por que é um Oceano Azul?
                  </h3>
                  <div className="space-y-4">
                    {[
                      {
                        title: 'Zero Concorrência Direta',
                        description: 'Não existe uma plataforma SaaS completa de IA para arquitetura no Brasil.'
                      },
                      {
                        title: 'Mercado Virgem',
                        description: '150.000+ arquitetos ainda usam métodos tradicionais e ferramentas fragmentadas.'
                      },
                      {
                        title: 'Demanda Latente',
                        description: 'Profissionais gastam 60-70% do tempo em tarefas que podem ser automatizadas.'
                      },
                      {
                        title: 'Barreira de Entrada',
                        description: 'Conhecimento técnico específico + IA criam vantagem competitiva sustentável.'
                      }
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className="p-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg mt-1">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                          <p className="text-gray-300 text-sm">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="aspect-video rounded-2xl overflow-hidden">
                <VideoPlayer 
                  src="/screen_1759487175727.mp4"
                  poster="/archinteloceano.jpg"
                  className="w-full h-full"
                />
              </div>
              
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-2xl p-6 border border-cyan-500/30 backdrop-blur-sm">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  Visão Estratégica
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  Enquanto outros mercados lutam por fatias cada vez menores, a ArchIntel tem a oportunidade 
                  de <span className="text-cyan-400 font-semibold">criar um mercado inteiramente novo</span>, 
                  estabelecendo as regras do jogo e construindo uma base de clientes leais desde o início.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Oceano Azul vs Oceano Vermelho */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Oceano Azul vs Oceano Vermelho</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
                  <TrendingDown className="w-5 h-5" />
                  Oceano Vermelho (Concorrência)
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Competir em mercados existentes</li>
                  <li>• Superar a concorrência</li>
                  <li>• Explorar demanda existente</li>
                  <li>• Trade-off valor-custo</li>
                  <li>• Margens decrescentes</li>
                </ul>
              </div>
              
              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-6">
                <h4 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Oceano Azul (ArchIntel)
                </h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Criar mercados inexplorados</li>
                  <li>• Tornar concorrência irrelevante</li>
                  <li>• Criar e capturar nova demanda</li>
                  <li>• Quebrar trade-off valor-custo</li>
                  <li>• Crescimento exponencial</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Opportunity Section */}
      <section id="opportunity" className="py-24 relative">
        <div className="absolute inset-0">
          <img 
            src="/gestaoai.jpg" 
            alt="Gestão com IA" 
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 to-blue-950/80" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-6">
              <Target className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-medium text-sm">OPORTUNIDADE DE MERCADO</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Um Mercado de R$ 2.5 Bilhões Esperando
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              O setor de arquitetura brasileiro apresenta uma oportunidade única de transformação digital, 
              com alto potencial de escala e crescimento exponencial.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: 'Mercado TAM',
                value: 'R$ 2.5B',
                description: 'Total Addressable Market no Brasil',
                icon: Globe,
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Mercado SAM',
                value: 'R$ 800M',
                description: 'Serviceable Addressable Market',
                icon: Target,
                color: 'from-green-500 to-emerald-500'
              },
              {
                title: 'Mercado SOM',
                value: 'R$ 120M',
                description: 'Serviceable Obtainable Market (5 anos)',
                icon: Rocket,
                color: 'from-purple-500 to-pink-500'
              }
            ].map((market, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 h-full backdrop-blur-sm">
                  <CardHeader className="text-center">
                    <div className={`p-4 bg-gradient-to-r ${market.color} rounded-xl opacity-20 group-hover:opacity-30 transition-all duration-300 inline-block mx-auto mb-4`}>
                      <market.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {market.title}
                    </CardTitle>
                    <div className="text-4xl font-bold text-cyan-400 my-2">
                      {market.value}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-300 text-center leading-relaxed">
                      {market.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Potencial de Escala */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-center mb-8 text-white flex items-center justify-center gap-3">
              <TrendingUp className="w-6 h-6 text-green-400" />
              Alto Potencial de Escala
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { label: 'Arquitetos Ativos', value: '150K+', growth: '+8% a.a.' },
                { label: 'Escritórios', value: '40K+', growth: '+12% a.a.' },
                { label: 'Projetos/Ano', value: '2.5M+', growth: '+15% a.a.' },
                { label: 'Ticket Médio', value: 'R$ 897', growth: 'Upsell 25%' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center bg-slate-800/50 rounded-xl p-4"
                >
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-400 mb-2">{stat.label}</div>
                  <div className="text-xs text-green-400 font-semibold">{stat.growth}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
              <Layers className="w-4 h-4 text-purple-400" />
              <span className="text-purple-400 font-medium text-sm">SOLUÇÕES SAAS</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Soluções Escaláveis para Cada Necessidade
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Modelo de negócio SaaS com 5 pacotes progressivos, desenhados para acompanhar 
              a jornada de crescimento de cada escritório.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {saasPackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -10 }}
                className={`group relative ${pkg.popular ? 'lg:scale-105 z-10' : ''}`}
              >
                <Card className={`bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 h-full backdrop-blur-sm relative overflow-hidden ${pkg.popular ? 'border-cyan-500/70 shadow-2xl shadow-cyan-500/20' : ''}`}>
                  {pkg.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-center py-2 text-sm font-bold">
                      MAIS POPULAR
                    </div>
                  )}
                  
                  <CardHeader className={pkg.popular ? 'pt-12' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-3 bg-gradient-to-r ${pkg.color} rounded-xl opacity-20 group-hover:opacity-30 transition-all duration-300`}>
                        <pkg.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-white group-hover:text-cyan-400 transition-colors duration-300">
                          {pkg.name}
                        </CardTitle>
                        <div className="text-3xl font-bold text-cyan-400">
                          R$ {pkg.price.toLocaleString('pt-BR')}
                          <span className="text-sm text-gray-400 font-normal">/mês</span>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-gray-300">
                      {pkg.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-white mb-3">Funcionalidades:</h4>
                      <ul className="space-y-2">
                        {pkg.features.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                        {pkg.features.length > 4 && (
                          <li className="text-sm text-cyan-400 font-medium">
                            +{pkg.features.length - 4} funcionalidades adicionais
                          </li>
                        )}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-3">Principais Benefícios:</h4>
                      <ul className="space-y-2">
                        {pkg.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                            <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button 
                      className={`w-full bg-gradient-to-r ${pkg.color} hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all duration-300 group-hover:shadow-lg`}
                      onClick={() => setSelectedPackage(pkg.id)}
                    >
                      Selecionar Plano
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Section */}
      <section id="financial" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-full px-4 py-2 mb-6">
              <BarChart3 className="w-4 h-4 text-green-400" />
              <span className="text-green-400 font-medium text-sm">ANÁLISE FINANCEIRA</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Projeções Financeiras Interativas
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Análise detalhada do fluxo de caixa, custos e receitas com gráficos interativos 
              que demonstram a viabilidade e potencial de crescimento do negócio.
            </p>
          </motion.div>

          {/* Gráfico de Fluxo de Caixa Interativo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm mb-12"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <LineChart className="w-6 h-6 text-cyan-400" />
              Fluxo de Caixa Mensal vs Acumulado
            </h3>
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={financialData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="mes" stroke="#9CA3AF" />
                  <YAxis yAxisId="mensal" orientation="left" stroke="#9CA3AF" />
                  <YAxis yAxisId="acumulado" orientation="right" stroke="#9CA3AF" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  
                  {/* Dados mensais */}
                  <Bar yAxisId="mensal" dataKey="receita" fill="#3B82F6" name="Receita Mensal" />
                  <Bar yAxisId="mensal" dataKey="custos" fill="#EF4444" name="Custos Mensais" />
                  <Bar yAxisId="mensal" dataKey="lucro" fill="#10B981" name="Lucro Mensal" />
                  
                  {/* Dados acumulados */}
                  <Line yAxisId="acumulado" type="monotone" dataKey="acumuladoLucro" stroke="#F59E0B" strokeWidth={3} name="Lucro Acumulado" />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Break-even projetado para o mês 9, com crescimento acelerado a partir do mês 12. 
              Passe o mouse sobre os pontos para ver detalhes.
            </p>
          </motion.div>

          {/* Gráfico de Receita por Pacote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm mb-12"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <PieChart className="w-6 h-6 text-purple-400" />
              Projeção de Receita por Pacote (Ano 2)
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[
                  { pacote: 'Essencial', receita: 149100, clientes: 25 },
                  { pacote: 'Profissional', receita: 430560, clientes: 40 },
                  { pacote: 'Empresarial', receita: 359280, clientes: 20 },
                  { pacote: 'Corporativo', receita: 299640, clientes: 10 },
                  { pacote: 'Enterprise', receita: 299640, clientes: 5 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="pacote" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="receita" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Métricas Financeiras */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Break-even', value: 'Mês 9', description: 'Ponto de equilíbrio', color: 'text-green-400' },
              { label: 'MRR Ano 2', value: 'R$ 138K', description: 'Receita recorrente mensal', color: 'text-blue-400' },
              { label: 'ROI 24 meses', value: '800%', description: 'Retorno sobre investimento', color: 'text-purple-400' },
              { label: 'Margem Bruta', value: '85%', description: 'Margem típica SaaS', color: 'text-cyan-400' }
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-900/80 to-slate-800/80 rounded-xl p-6 border border-slate-700/50 backdrop-blur-sm text-center"
              >
                <div className={`text-3xl font-bold ${metric.color} mb-2`}>{metric.value}</div>
                <div className="text-white font-semibold mb-1">{metric.label}</div>
                <div className="text-sm text-gray-400">{metric.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Partnership Section */}
      <section id="partnership" className="py-24 relative">
        <div className="absolute inset-0">
          <img 
            src="/aiboard.jpg" 
            alt="AI Board" 
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/90 to-blue-950/80" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-full px-4 py-2 mb-6">
              <Briefcase className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-medium text-sm">OPÇÕES DE PARCERIA</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              Três Caminhos para o Sucesso
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Oferecemos três modalidades de parceria para <span className="text-orange-400 font-semibold">Adamo e Patrícia</span>, 
              cada uma desenhada para diferentes níveis de envolvimento e retorno.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {partnershipOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -10 }}
                className={`group relative ${option.popular ? 'lg:scale-105 z-10' : ''}`}
              >
                <Card className={`bg-gradient-to-br from-slate-900/80 to-slate-800/80 border-slate-700/50 hover:border-orange-500/50 transition-all duration-500 h-full backdrop-blur-sm relative overflow-hidden ${option.popular ? 'border-orange-500/70 shadow-2xl shadow-orange-500/20' : ''}`}>
                  {option.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-center py-2 text-sm font-bold">
                      RECOMENDADO
                    </div>
                  )}
                  
                  <CardHeader className={option.popular ? 'pt-12' : ''}>
                    <div className="text-center mb-6">
                      <div className={`p-4 bg-gradient-to-r ${option.color} rounded-xl opacity-20 group-hover:opacity-30 transition-all duration-300 inline-block mb-4`}>
                        <option.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-5xl font-bold text-orange-400 mb-2">
                        {option.percentage}
                      </div>
                      <CardTitle className="text-xl text-white group-hover:text-orange-400 transition-colors duration-300">
                        {option.title}
                      </CardTitle>
                      <CardDescription className="text-orange-400 font-semibold">
                        {option.subtitle}
                      </CardDescription>
                    </div>
                    
                    <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
                      <div className="text-center">
                        <div className="text-sm text-gray-400 mb-1">Investimento</div>
                        <div className="text-lg font-bold text-white">{option.investment}</div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-gray-300 leading-relaxed">
                      {option.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-white mb-3">Contribuições:</h4>
                      <ul className="space-y-2">
                        {option.contributions.map((contribution, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                            <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                            {contribution}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-white mb-3">Benefícios:</h4>
                      <ul className="space-y-2">
                        {option.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                            <Star className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <div className="text-xs text-gray-400 mb-1">Tempo de dedicação</div>
                      <div className="text-sm font-semibold text-white">{option.timeCommitment}</div>
                    </div>

                    <Button 
                      className={`w-full bg-gradient-to-r ${option.color} hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all duration-300 group-hover:shadow-lg`}
                      onClick={() => setSelectedPartnership(option.id)}
                    >
                      Escolher Esta Opção
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Comparação de ROI por Opção */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 rounded-2xl p-8 border border-slate-700/50 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Projeção de Retorno por Opção</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { option: '10%', roi24: '240%', value24: 'R$ 180K', description: 'Sem investimento inicial' },
                { option: '20%', roi24: '800%', value24: 'R$ 900K', description: 'Investimento R$ 112K' },
                { option: '30%', roi24: '1200%', value24: 'R$ 3.6M', description: 'Investimento R$ 280K' }
              ].map((projection, index) => (
                <div key={index} className="bg-slate-800/50 rounded-xl p-6 text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">{projection.option}</div>
                  <div className="text-lg font-semibold text-white mb-1">ROI 24m: {projection.roi24}</div>
                  <div className="text-xl font-bold text-green-400 mb-2">{projection.value24}</div>
                  <div className="text-sm text-gray-400">{projection.description}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Investment Section */}
      <section id="investment" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 rounded-full px-4 py-2 mb-6">
              <DollarSign className="w-4 h-4 text-violet-400" />
              <span className="text-violet-400 font-medium text-sm">CHAMADA PARA AÇÃO</span>
            </div>
            <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
              O Momento é Agora
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Esta é uma oportunidade única de participar da criação de um novo mercado. 
              O primeiro a navegar em oceano azul define as regras do jogo.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-3xl p-12 border border-violet-500/30 backdrop-blur-sm text-center"
            >
              <div className="mb-8">
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400 mb-4">
                  Escolha Sua Jornada
                </div>
                <div className="text-xl text-gray-300 mb-6">
                  Três caminhos, um destino: transformar a arquitetura brasileira
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-800/50 rounded-xl p-6 border border-blue-500/30">
                  <div className="text-2xl font-bold text-blue-400 mb-2">10%</div>
                  <div className="text-sm text-gray-300 mb-1">Expertise</div>
                  <div className="text-xs text-gray-500">Sem investimento</div>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/50 relative">
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-500 text-white">Recomendado</Badge>
                  </div>
                  <div className="text-2xl font-bold text-purple-400 mb-2">20%</div>
                  <div className="text-sm text-gray-300 mb-1">R$ 112.700</div>
                  <div className="text-xs text-gray-500">ROI 800%</div>
                </div>
                <div className="bg-slate-800/50 rounded-xl p-6 border border-orange-500/30">
                  <div className="text-2xl font-bold text-orange-400 mb-2">30%</div>
                  <div className="text-sm text-gray-300 mb-1">R$ 280.000</div>
                  <div className="text-xs text-gray-500">ROI 1200%</div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-xl font-bold text-white">Por que agir agora?</h3>
                <div className="grid md:grid-cols-2 gap-4 text-left">
                  {[
                    'Mercado virgem com zero concorrência direta',
                    'Janela de oportunidade limitada no tempo',
                    'Vantagem do primeiro movimento (first-mover)',
                    'Crescimento exponencial já validado em outros países'
                  ].map((reason, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white font-bold px-12 py-4 rounded-xl shadow-2xl text-lg"
                  >
                    <Ship className="w-5 h-5 mr-2" />
                    Embarcar na Jornada
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    variant="outline"
                    size="lg"
                    className="border-2 border-violet-500/50 text-violet-400 hover:bg-violet-500/10 font-bold px-12 py-4 rounded-xl text-lg"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Agendar Reunião
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Video Demo */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-center mb-8 text-white">Veja a ArchIntel em Ação</h3>
            <div className="max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden">
              <VideoPlayer 
                src="/navegando.mp4"
                poster="/Gemini_Generated_Image_yuta0tyuta0tyuta.png"
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <ArchIntelLogo className="text-xl" />
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-gray-400 mb-2">
                Navegando em oceano azul, criando o futuro da arquitetura
              </p>
              <p className="text-sm text-gray-500">
                © 2024 ArchIntel Solutions. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
