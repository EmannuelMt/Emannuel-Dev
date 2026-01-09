import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  AnimatePresence,
  useMotionValue,
  useAnimation
} from 'framer-motion';
import {
  FaLaptopCode,
  FaMobileAlt,
  FaStore,
  FaChartLine,
  FaRobot,
  FaShoppingCart,
  FaBriefcase,
  FaBuilding,
  FaCloud,
  FaCogs,
  FaEnvelope,
  FaLink,
  FaCog,
  FaBolt,
  FaSearch,
  FaPlus,
  FaGem,
  FaRocket,
  FaCode,
  FaServer,
  FaDatabase,
  FaPalette,
  FaWrench,
  FaShieldAlt,
  FaStar,
  FaCrown,
  FaMagic,
  FaTimes,
  FaClock,
  FaWhatsapp,
  FaGlobe,
  FaUsers,
  FaCheckCircle,
  FaArrowRight,
  FaChevronDown,
  FaFilter,
  FaTools,
  FaLayerGroup
} from 'react-icons/fa';
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiGraphql,
  SiDocker,
  SiTailwindcss,
  SiFigma
} from 'react-icons/si';

import './Servicos.css';

// Número do WhatsApp 
const WHATSAPP_NUMBER = '5562984317575';

const openWhatsApp = (service = null) => {
  const message = service 
    ? `Olá! Gostaria de solicitar um orçamento para: ${service.title}`
    : 'Olá! Gostaria de solicitar um orçamento para um dos seus serviços.';
  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
};

const Servicos = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedTech, setSelectedTech] = useState('react');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showComparison, setShowComparison] = useState(false);
  const [compareServices, setCompareServices] = useState([]);
  const [activeTechCategory, setActiveTechCategory] = useState('all');
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Efeitos parallax mais suaves
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.9, 0.8]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.02]);

  // Dados organizados em módulos
  const serviceCategories = {
    all: { 
      name: 'Todos', 
      icon: <FaLayerGroup />,
      description: 'Todas as nossas soluções disponíveis' 
    },
    web: { 
      name: 'Web', 
      icon: <FaGlobe />,
      description: 'Sites e aplicações web modernas' 
    },
    ecommerce: { 
      name: 'E-commerce', 
      icon: <FaShoppingCart />,
      description: 'Lojas online completas' 
    },
    food: { 
      name: 'Food Tech', 
      icon: <FaStore />,
      description: 'Soluções para restaurantes e delivery' 
    },
    mobile: { 
      name: 'Mobile', 
      icon: <FaMobileAlt />,
      description: 'Aplicativos nativos e PWA' 
    },
    saas: { 
      name: 'SaaS', 
      icon: <FaCloud />,
      description: 'Software como serviço' 
    },
    automation: { 
      name: 'Automação', 
      icon: <FaRobot />,
      description: 'Automação de processos' 
    },
    custom: { 
      name: 'Custom', 
      icon: <FaMagic />,
      description: 'Soluções personalizadas' 
    }
  };

  // Tecnologias organizadas por categoria
  const technologyCategories = {
    frontend: {
      name: 'Frontend',
      icon: <FaPalette />,
      technologies: [
        {
          id: 'html5',
          name: 'HTML5',
          icon: <SiHtml5 />,
          color: '#E34F26',
          description: 'Estrutura semântica moderna para todos os projetos web.',
          uses: ['Estrutura de páginas', 'SEO otimizado', 'Acessibilidade'],
          level: 'Avançado'
        },
        {
          id: 'css3',
          name: 'CSS3',
          icon: <SiCss3 />,
          color: '#1572B6',
          description: 'Estilização avançada com animações e responsividade.',
          uses: ['Design responsivo', 'Animações CSS', 'Grid/Flexbox'],
          level: 'Avançado'
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          icon: <SiJavascript />,
          color: '#F7DF1E',
          description: 'Lógica interativa e dinamismo para aplicações web.',
          uses: ['Interatividade', 'Manipulação DOM', 'Validações'],
          level: 'Especialista'
        },
        {
          id: 'typescript',
          name: 'TypeScript',
          icon: <SiTypescript />,
          color: '#3178C6',
          description: 'JavaScript com tipagem estática para maior segurança.',
          uses: ['Tipagem estática', 'Autocomplete inteligente', 'Refactoring'],
          level: 'Especialista'
        },
        {
          id: 'react',
          name: 'React',
          icon: <SiReact />,
          color: '#61DAFB',
          description: 'Biblioteca moderna para interfaces de usuário reativas.',
          uses: ['Componentes reutilizáveis', 'Virtual DOM', 'Hooks'],
          level: 'Especialista'
        },
        {
          id: 'nextjs',
          name: 'Next.js',
          icon: <SiNextdotjs />,
          color: '#000000',
          description: 'Framework React com SSR e otimização de performance.',
          uses: ['Server Side Rendering', 'Static Generation', 'API Routes'],
          level: 'Avançado'
        },
        {
          id: 'tailwind',
          name: 'Tailwind CSS',
          icon: <SiTailwindcss />,
          color: '#38B2AC',
          description: 'Framework CSS utility-first para desenvolvimento rápido.',
          uses: ['Design responsivo', 'Customização', 'Performance'],
          level: 'Avançado'
        }
      ]
    },
    backend: {
      name: 'Backend & API',
      icon: <FaServer />,
      technologies: [
        {
          id: 'nodejs',
          name: 'Node.js',
          icon: <SiNodedotjs />,
          color: '#339933',
          description: 'Runtime JavaScript para back-end escalável.',
          uses: ['APIs REST', 'Microservices', 'WebSockets'],
          level: 'Especialista'
        },
        {
          id: 'graphql',
          name: 'GraphQL',
          icon: <SiGraphql />,
          color: '#E535AB',
          description: 'Linguagem de consulta para APIs mais eficientes.',
          uses: ['Consultas específicas', 'Redução over-fetching', 'Schema tipado'],
          level: 'Avançado'
        }
      ]
    },
    database: {
      name: 'Banco de Dados',
      icon: <FaDatabase />,
      technologies: [
        {
          id: 'mongodb',
          name: 'MongoDB',
          icon: <SiMongodb />,
          color: '#47A248',
          description: 'Banco de dados NoSQL flexível e escalável.',
          uses: ['Dados não estruturados', 'Escalabilidade horizontal', 'Consultas flexíveis'],
          level: 'Avançado'
        },
        {
          id: 'postgresql',
          name: 'PostgreSQL',
          icon: <SiPostgresql />,
          color: '#336791',
          description: 'Banco relacional robusto com recursos avançados.',
          uses: ['Dados relacionais', 'Transações ACID', 'Consultas complexas'],
          level: 'Intermediário'
        },
        {
          id: 'firebase',
          name: 'Firebase',
          icon: <SiFirebase />,
          color: '#FFCA28',
          description: 'Plataforma completa para desenvolvimento mobile/web.',
          uses: ['Autenticação', 'Banco em tempo real', 'Hosting'],
          level: 'Avançado'
        }
      ]
    },
    devops: {
      name: 'DevOps & Infra',
      icon: <FaCogs />,
      technologies: [
        {
          id: 'docker',
          name: 'Docker',
          icon: <SiDocker />,
          color: '#2496ED',
          description: 'Containerização para ambientes consistentes.',
          uses: ['Isolamento de ambiente', 'Deploy consistente', 'Escalabilidade'],
          level: 'Intermediário'
        }
      ]
    }
  };

  // Serviços principais
  const mainServices = [
    {
      id: 1,
      title: 'Cardápio Online',
      icon: <FaStore />,
      description: 'Sistema de cardápio digital com pedidos online e integração com WhatsApp.',
      features: ['Menu interativo', 'Pedidos via WhatsApp', 'Admin dashboard', 'Atualização em tempo real'],
      price: 'R$ 1.200',
      time: '1-2 semanas',
      category: 'food',
      popular: true,
      bestFor: ['Restaurantes', 'Lanchonetes', 'Bares'],
      included: ['Design responsivo', 'Integração WhatsApp', '1 mês de suporte'],
      techStack: ['react', 'nodejs', 'mongodb', 'firebase']
    },
    {
      id: 2,
      title: 'Landing Page Premium',
      icon: <FaGlobe />,
      description: 'Página de conversão otimizada para capturar leads e gerar vendas.',
      features: ['Design responsivo', 'SEO otimizado', 'Formulários inteligentes', 'Analytics integrado', 'Testes A/B'],
      price: 'R$ 1.500',
      time: '1 semana',
      category: 'web',
      popular: true,
      bestFor: ['Startups', 'Profissionais', 'Campanhas'],
      included: ['Design customizado', 'Otimização SEO', 'Google Analytics'],
      techStack: ['react', 'nextjs', 'tailwind']
    },
    {
      id: 3,
      title: 'Sites para Restaurantes',
      icon: <FaStore />,
      description: 'Solução completa para restaurantes com cardápio, pedidos e delivery.',
      features: ['Integração delivery', 'Sistema de reservas', 'Cardápio digital', 'Pagamentos online', 'Gestão de mesas'],
      price: 'R$ 3.500',
      time: '3-4 semanas',
      category: 'food',
      popular: false,
      bestFor: ['Restaurantes', 'Pizzarias', 'Food Trucks'],
      included: ['Sistema delivery', 'Gateway pagamento', '3 meses suporte'],
      techStack: ['react', 'nodejs', 'mongodb']
    },
    {
      id: 4,
      title: 'Painel Administrativo',
      icon: <FaChartLine />,
      description: 'Dashboard completo para gerenciamento de negócios e análise de dados.',
      features: ['Relatórios avançados', 'Gestão de usuários', 'Exportação de dados', 'Gráficos interativos', 'Multi-tenant'],
      price: 'R$ 4.500',
      time: '4-5 semanas',
      category: 'web',
      popular: true,
      bestFor: ['Empresas', 'Startups', 'Franquias'],
      included: ['Dashboard completo', 'Relatórios personalizados', 'Treinamento'],
      techStack: ['react', 'nodejs', 'postgresql', 'graphql']
    },
    {
      id: 5,
      title: 'Aplicativo Mobile',
      icon: <FaMobileAlt />,
      description: 'App nativo ou PWA para iOS e Android com funcionalidades completas.',
      features: ['Push notifications', 'Offline mode', 'Integração com APIs', 'App Store deployment', 'Biometria'],
      price: 'R$ 8.000+',
      time: '6-8 semanas',
      category: 'mobile',
      popular: false,
      bestFor: ['Startups', 'Empresas', 'Serviços'],
      included: ['iOS e Android', 'Backend completo', 'Manutenção 6 meses'],
      techStack: ['react', 'nodejs', 'mongodb', 'firebase']
    },
    {
      id: 6,
      title: 'Chatbot do WhatsApp',
      icon: <FaRobot />,
      description: 'Bot inteligente para automação de atendimento e vendas no WhatsApp.',
      features: ['Respostas automáticas', 'Integração com CRM', 'Multi-idiomas', 'Análise de conversas', 'Agendamento'],
      price: 'R$ 1.200',
      time: '1 semana',
      category: 'automation',
      popular: true,
      bestFor: ['Vendas', 'Atendimento', 'Marketing'],
      included: ['Configuração completa', 'Treinamento', '1 mês manutenção'],
      techStack: ['nodejs', 'mongodb']
    },
    {
      id: 7,
      title: 'E-commerce Completo',
      icon: <FaShoppingCart />,
      description: 'Loja online completa com múltiplos gateways e sistema de gestão.',
      features: ['Carrinho de compras', 'Checkout seguro', 'Gestão de estoque', 'Multi-vendedores', 'Cupons'],
      price: 'R$ 5.000',
      time: '5-6 semanas',
      category: 'ecommerce',
      popular: true,
      bestFor: ['Varejo', 'Moda', 'Produtos'],
      included: ['Loja completa', 'Painel admin', 'Integração pagamentos'],
      techStack: ['react', 'nodejs', 'mongodb']
    },
    {
      id: 8,
      title: 'Portfólio Profissional',
      icon: <FaBriefcase />,
      description: 'Site pessoal para destacar seu trabalho e atrair clientes.',
      features: ['Design moderno', 'Galeria de projetos', 'Blog integrado', 'SEO otimizado', 'Contato direto'],
      price: 'R$ 1.500',
      time: '1-2 semanas',
      category: 'web',
      popular: false,
      bestFor: ['Designers', 'Desenvolvedores', 'Freelancers'],
      included: ['Design único', 'Otimização SEO', 'Domínio 1 ano'],
      techStack: ['react', 'nextjs', 'tailwind']
    },
    {
      id: 9,
      title: 'Site Institucional',
      icon: <FaBuilding />,
      description: 'Presença digital profissional para empresas de todos os tamanhos.',
      features: ['Até 10 páginas', 'Formulário de contato', 'Blog corporativo', 'Multilíngue', 'Galeria'],
      price: 'R$ 2.800',
      time: '3-4 semanas',
      category: 'web',
      popular: true,
      bestFor: ['Empresas', 'Consultorias', 'Serviços'],
      included: ['Site completo', 'Blog', 'SEO básico'],
      techStack: ['react', 'nextjs']
    },
    {
      id: 10,
      title: 'Plataforma SaaS',
      icon: <FaCloud />,
      description: 'Software como serviço com funcionalidades essenciais e escaláveis.',
      features: ['Multi-tenant', 'Sistema de assinatura', 'API REST', 'Dashboard admin', 'Analytics'],
      price: 'R$ 12.000+',
      time: '10-12 semanas',
      category: 'saas',
      popular: false,
      bestFor: ['Startups tech', 'Empresas software', 'Plataformas'],
      included: ['Arquitetura escalável', 'Documentação API', '6 meses suporte'],
      techStack: ['react', 'nodejs', 'postgresql', 'docker', 'graphql']
    }
  ];

  // Serviços adicionais
  const additionalServices = [
    {
      id: 11,
      title: 'E-mail Corporativo',
      icon: <FaEnvelope />,
      description: 'Configuração de e-mail profissional @suaempresa.com',
      price: 'R$ 50/mês',
      features: ['5GB armazenamento', 'Webmail', 'Anti-spam', 'Suporte'],
      popular: false
    },
    {
      id: 12,
      title: 'Linktree Premium',
      icon: <FaLink />,
      description: 'Página de links personalizada para redes sociais',
      price: 'R$ 400',
      features: ['Design exclusivo', 'Analytics', 'Domínio próprio', 'Até 20 links'],
      popular: true
    },
    {
      id: 13,
      title: 'Gestão Mensal',
      icon: <FaCog />,
      description: 'Manutenção e atualização contínua do seu site',
      price: 'R$ 250/mês',
      features: ['Backups diários', 'Atualizações segurança', 'Suporte', 'Otimizações'],
      popular: false
    },
    {
      id: 14,
      title: 'Integração de APIs',
      icon: <FaBolt />,
      description: 'Integração com sistemas de pagamento, entrega, etc',
      price: 'R$ 1.000',
      features: ['API REST', 'Webhooks', 'Documentação', 'Testes'],
      popular: false
    },
    {
      id: 15,
      title: 'Otimização de Performance',
      icon: <FaBolt />,
      description: 'Otimização completa para carregamento ultrarrápido',
      price: 'R$ 800',
      features: ['Cache avançado', 'CDN configurado', 'Minificação', 'Lazy loading'],
      popular: true
    },
    {
      id: 16,
      title: 'SEO Avançado',
      icon: <FaSearch />,
      description: 'Otimização completa para mecanismos de busca',
      price: 'R$ 800',
      features: ['Meta tags', 'Sitemap XML', 'Google Search Console', 'Análise keywords'],
      popular: false
    }
  ];

  // Filtragem e busca
  const filteredServices = mainServices.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Funções auxiliares
  const toggleCompare = (serviceId) => {
    if (compareServices.includes(serviceId)) {
      setCompareServices(compareServices.filter(id => id !== serviceId));
    } else {
      if (compareServices.length < 3) {
        setCompareServices([...compareServices, serviceId]);
      }
    }
  };

  const getTechById = (id) => {
    for (const category in technologyCategories) {
      const tech = technologyCategories[category].technologies.find(t => t.id === id);
      if (tech) return tech;
    }
    return null;
  };

  // Renderização condicional do nível de expertise
  const renderExpertiseLevel = (level) => {
    const levels = {
      'Iniciante': { color: '#10B981', bg: '#ECFDF5' },
      'Intermediário': { color: '#F59E0B', bg: '#FFFBEB' },
      'Avançado': { color: '#3B82F6', bg: '#EFF6FF' },
      'Especialista': { color: '#8B5CF6', bg: '#F5F3FF' }
    };

    const config = levels[level] || levels['Intermediário'];
    
    return (
      <span className="expertise-level" style={{ 
        backgroundColor: config.bg,
        color: config.color,
        borderColor: config.color
      }}>
        {level}
      </span>
    );
  };

  return (
    <div className="servicos-page" ref={containerRef}>
      {/* Hero Section Aprimorada */}
      <section className="hero-section">
        <div className="hero-background">
          <motion.div 
            className="floating-shape shape-1"
            style={{ y: y1 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="floating-shape shape-2"
            style={{ y: y2 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ opacity, scale }}
          >
            <motion.div 
              className="hero-badge"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="badge-icon">
                <FaStar />
              </div>
              <span>Soluções Digitais Premium</span>
            </motion.div>

            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="gradient-text">Desenvolvimento Sob Medida</span>
              <br />
              Para Impulsionar seu Negócio
            </motion.h1>

            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Transformo sua visão em realidade digital com aplicações web e mobile modernas, 
              utilizando as tecnologias mais avançadas do mercado para garantir performance, 
              segurança e escalabilidade.
            </motion.p>
            <motion.div>
            
            </motion.div>

            <motion.div 
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <button className="cta-primary" onClick={() => openWhatsApp()}>
                <FaWhatsapp />
                Solicitar Orçamento
              </button>
              <button className="cta-secondary">
                <FaChevronDown />
                Ver Soluções
              </button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FaArrowRight />
        </motion.div>
      </section>

      {/* Stack Tecnológico Aprimorado */}
      <section className="technologies-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              <FaTools /> Stack Tecnológico
            </span>
            <h2 className="section-title">Tecnologias de Ponta</h2>
            <p className="section-subtitle">
              Utilizo as ferramentas mais modernas e eficientes do mercado para 
              garantir soluções robustas, escaláveis e de alta performance.
            </p>
          </motion.div>

          {/* Filtros de Categoria Tech */}
          <div className="tech-category-filters">
            {Object.keys(technologyCategories).map((categoryKey) => (
              <motion.button
                key={categoryKey}
                className={`tech-category-filter ${activeTechCategory === categoryKey ? 'active' : ''}`}
                onClick={() => setActiveTechCategory(categoryKey)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {technologyCategories[categoryKey].icon}
                <span>{technologyCategories[categoryKey].name}</span>
              </motion.button>
            ))}
          </div>

          {/* Grid de Tecnologias */}
          <div className="tech-grid-section">
            {Object.keys(technologyCategories).map((categoryKey) => (
              <motion.div
                key={categoryKey}
                className="tech-category-section"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="tech-category-header">
                  {technologyCategories[categoryKey].icon}
                  <h3>{technologyCategories[categoryKey].name}</h3>
                </div>
                
                <div className="tech-cards-grid">
                  {technologyCategories[categoryKey].technologies.map((tech) => (
                    <motion.div
                      key={tech.id}
                      className={`tech-card ${selectedTech === tech.id ? 'selected' : ''}`}
                      onClick={() => setSelectedTech(tech.id)}
                      whileHover={{ 
                        y: -8,
                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                      }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                    >
                      <div className="tech-card-header">
                        <div className="tech-icon-wrapper" style={{ color: tech.color }}>
                          {tech.icon}
                        </div>
                        {renderExpertiseLevel(tech.level)}
                      </div>
                      
                      <div className="tech-card-content">
                        <h4>{tech.name}</h4>
                        <p className="tech-description">{tech.description}</p>
                        
                        <div className="tech-uses">
                          {tech.uses.slice(0, 3).map((use, index) => (
                            <span key={index} className="tech-use-tag">
                              {use}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Detalhes da Tecnologia Selecionada */}
          <AnimatePresence>
            {selectedTech && (
              <motion.div 
                className="tech-details-panel"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 'var(--space-2xl)' }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.3 }}
              >
                {(() => {
                  const tech = getTechById(selectedTech);
                  if (!tech) return null;
                  
                  return (
                    <>
                      <div className="tech-details-header">
                        <div className="tech-details-icon" style={{ color: tech.color }}>
                          {tech.icon}
                        </div>
                        <div className="tech-details-title">
                          <h3>{tech.name}</h3>
                          <div className="tech-details-meta">
                            {renderExpertiseLevel(tech.level)}
                            <span className="tech-category-tag">
                              {Object.keys(technologyCategories).find(key => 
                                technologyCategories[key].technologies.some(t => t.id === tech.id)
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="tech-details-content">
                        <div className="tech-details-description">
                          <h4>Sobre</h4>
                          <p>{tech.description}</p>
                        </div>
                        
                        <div className="tech-details-uses">
                          <h4>Principais Aplicações</h4>
                          <div className="uses-list">
                            {tech.uses.map((use, index) => (
                              <div key={index} className="use-item">
                                <FaCheckCircle />
                                <span>{use}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="tech-details-projects">
                          <h4>Projetos Relacionados</h4>
                          <div className="project-tags">
                            {mainServices
                              .filter(service => service.techStack?.includes(tech.id))
                              .slice(0, 4)
                              .map(service => (
                                <span key={service.id} className="project-tag">
                                  {service.title}
                                </span>
                              ))}
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Seção de Serviços Aprimorada */}
      <section className="services-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header-top">
              <span className="section-label">
                <FaLaptopCode /> Soluções Completas
              </span>
              <div className="section-actions">
                {compareServices.length > 0 && (
                  <motion.button
                    className="compare-button"
                    onClick={() => setShowComparison(true)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    Comparar ({compareServices.length})
                  </motion.button>
                )}
              </div>
            </div>
            <h2 className="section-title">Nossas Soluções</h2>
            <p className="section-subtitle">
              Escolha entre nossas soluções prontas ou solicite um projeto personalizado
            </p>
          </motion.div>

          {/* Barra de Busca e Filtros */}
          <motion.div 
            className="services-controls"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="search-bar">
              <FaSearch />
              <input
                type="text"
                placeholder="Buscar solução..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="category-tabs">
              {Object.keys(serviceCategories).map((categoryKey) => (
                <motion.button
                  key={categoryKey}
                  className={`category-tab ${activeCategory === categoryKey ? 'active' : ''}`}
                  onClick={() => setActiveCategory(categoryKey)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="category-tab-icon">
                    {serviceCategories[categoryKey].icon}
                  </div>
                  <span>{serviceCategories[categoryKey].name}</span>
                  <span className="category-count">
                    {categoryKey === 'all' 
                      ? mainServices.length
                      : mainServices.filter(s => s.category === categoryKey).length}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Grid de Serviços */}
          <div className="services-grid">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                className={`service-card ${service.popular ? 'popular' : ''} ${
                  compareServices.includes(service.id) ? 'comparing' : ''
                }`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -12 }}
              >
                {/* Badge Popular */}
                {service.popular && (
                  <div className="popular-badge">
                    <FaCrown /> Mais Popular
                  </div>
                )}

                {/* Botão de Comparação */}
                <button 
                  className={`compare-checkbox ${compareServices.includes(service.id) ? 'checked' : ''}`}
                  onClick={() => toggleCompare(service.id)}
                  aria-label={compareServices.includes(service.id) ? "Remover da comparação" : "Adicionar à comparação"}
                >
                  <FaCheckCircle />
                </button>

                <div className="service-card-header">
                  <div className="service-icon-wrapper">
                    {service.icon}
                  </div>
                  <div className="service-title-wrapper">
                    <h3>{service.title}</h3>
                    <div className="service-category-tag">
                      {serviceCategories[service.category]?.icon}
                      <span>{serviceCategories[service.category]?.name}</span>
                    </div>
                  </div>
                </div>

                <p className="service-description">{service.description}</p>

                {/* Melhor para */}
                <div className="service-bestfor">
                  <h4>Melhor para:</h4>
                  <div className="bestfor-tags">
                    {service.bestFor?.map((item, i) => (
                      <span key={i} className="bestfor-tag">{item}</span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="service-techstack">
                  <h4>Tecnologias:</h4>
                  <div className="techstack-icons">
                    {service.techStack?.slice(0, 4).map(techId => {
                      const tech = getTechById(techId);
                      return tech ? (
                        <div 
                          key={techId} 
                          className="techstack-icon"
                          title={tech.name}
                          style={{ color: tech.color }}
                        >
                          {tech.icon}
                        </div>
                      ) : null;
                    })}
                    {service.techStack && service.techStack.length > 4 && (
                      <div className="techstack-more">+{service.techStack.length - 4}</div>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="service-features">
                  <h4>Inclui:</h4>
                  <ul>
                    {service.features.slice(0, 4).map((feature, i) => (
                      <li key={i}>
                        <FaCheckCircle />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer com Preço e CTA */}
                <div className="service-card-footer">
                  <div className="service-pricing">
                    <div className="service-price">
                      <span className="price-value">{service.price}</span>
                      {service.price !== 'Sob consulta' && (
                        <span className="price-note">à vista</span>
                      )}
                    </div>
                    <div className="service-delivery">
                      <FaClock />
                      <span>{service.time}</span>
                    </div>
                  </div>

                  <div className="service-actions">
                    <motion.button 
                      className="service-cta-primary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedService(service)}
                    >
                      Detalhes
                    </motion.button>
                    <motion.button 
                      className="service-cta-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openWhatsApp(service)}
                    >
                      <FaWhatsapp />
                      Orçamento
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mensagem quando não há resultados */}
          {filteredServices.length === 0 && (
            <motion.div 
              className="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <FaSearch size={48} />
              <h3>Nenhuma solução encontrada</h3>
              <p>Tente buscar com outros termos ou selecione uma categoria diferente</p>
              <button onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
                Limpar filtros
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Seção Serviços Adicionais Aprimorada */}
      <section className="additional-services-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              <FaPlus /> Complementos
            </span>
            <h2 className="section-title">Serviços Adicionais</h2>
            <p className="section-subtitle">
              Otimize e expanda seu projeto com nossos serviços complementares
            </p>
          </motion.div>

          <div className="additional-services-grid">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.id}
                className="additional-service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="additional-service-header">
                  <div className="additional-service-icon">
                    {service.icon}
                  </div>
                  <div className="additional-service-title">
                    <h4>{service.title}</h4>
                    {service.popular && (
                      <span className="additional-popular-badge">
                        <FaStar /> Popular
                      </span>
                    )}
                  </div>
                </div>

                <p className="additional-service-description">{service.description}</p>

                <div className="additional-service-features">
                  {service.features.map((feature, i) => (
                    <div key={i} className="additional-feature-item">
                      <FaCheckCircle />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="additional-service-footer">
                  <div className="additional-service-price">{service.price}</div>
                  <motion.button 
                    className="additional-service-cta"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openWhatsApp(service)}
                  >
                    Adicionar
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção CTA Final */}
      <section className="final-cta-section">
        <div className="container">
          <motion.div 
            className="final-cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="final-cta-text">
              <h2>Pronto para Iniciar seu Projeto?</h2>
              <p>
                Entre em contato para uma consulta gratuita e descubra como posso 
                ajudar a transformar sua ideia em uma solução digital de sucesso.
              </p>
              
              <div className="final-cta-features">
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Consultoria gratuita</span>
                </div>
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Proposta detalhada</span>
                </div>
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Orçamento transparente</span>
                </div>
              </div>
            </div>

            <div className="final-cta-actions">
              <motion.button 
                className="cta-button-primary"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => openWhatsApp()}
              >
                <FaWhatsapp />
                Conversar no WhatsApp
              </motion.button>
              
              <motion.button 
                className="cta-button-secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope />
                Solicitar Proposta
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modal de Comparação */}
      <AnimatePresence>
        {showComparison && compareServices.length > 0 && (
          <motion.div 
            className="comparison-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowComparison(false)}
          >
            <motion.div 
              className="comparison-content"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="comparison-header">
                <h2>Comparar Soluções</h2>
                <button 
                  className="comparison-close"
                  onClick={() => setShowComparison(false)}
                >
                  <FaTimes />
                </button>
              </div>

              <div className="comparison-table">
                <div className="comparison-row header">
                  <div className="comparison-cell"></div>
                  {compareServices.map(serviceId => {
                    const service = mainServices.find(s => s.id === serviceId);
                    return service ? (
                      <div key={serviceId} className="comparison-cell">
                        <div className="comparison-service">
                          <div className="comparison-service-icon">{service.icon}</div>
                          <h4>{service.title}</h4>
                          <div className="comparison-service-price">{service.price}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>

                {/* Linhas de comparação */}
                {['Prazo', 'Categoria', 'Melhor para'].map(row => (
                  <div key={row} className="comparison-row">
                    <div className="comparison-cell label">{row}</div>
                    {compareServices.map(serviceId => {
                      const service = mainServices.find(s => s.id === serviceId);
                      if (!service) return null;
                      
                      let value = '';
                      switch(row) {
                        case 'Prazo': value = service.time; break;
                        case 'Categoria': value = serviceCategories[service.category]?.name; break;
                        case 'Melhor para': value = service.bestFor?.join(', '); break;
                      }
                      
                      return (
                        <div key={serviceId} className="comparison-cell">
                          {value}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              <div className="comparison-actions">
                <button 
                  className="comparison-reset"
                  onClick={() => setCompareServices([])}
                >
                  Limpar comparação
                </button>
                <motion.button 
                  className="comparison-cta"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openWhatsApp()}
                >
                  <FaWhatsapp />
                  Solicitar Orçamento
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Detalhes do Serviço Aprimorado */}
      <AnimatePresence>
        {selectedService && (
          <motion.div 
            className="service-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <motion.div 
              className="service-detail-content"
              initial={{ scale: 0.95, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="service-detail-close"
                onClick={() => setSelectedService(null)}
              >
                <FaTimes />
              </button>

              <div className="service-detail-header">
                <div className="service-detail-icon">{selectedService.icon}</div>
                <div className="service-detail-title">
                  <h2>{selectedService.title}</h2>
                  <div className="service-detail-meta">
                    <span className="service-detail-category">
                      {serviceCategories[selectedService.category]?.icon}
                      {serviceCategories[selectedService.category]?.name}
                    </span>
                    {selectedService.popular && (
                      <span className="service-detail-badge">
                        <FaCrown /> Mais Popular
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="service-detail-body">
                <div className="service-detail-description">
                  <h3>Sobre esta solução</h3>
                  <p>{selectedService.description}</p>
                </div>

                <div className="service-detail-grid">
                  <div className="detail-card">
                    <h4>📋 Inclui</h4>
                    <ul>
                      {selectedService.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="detail-card">
                    <h4>🎯 Melhor para</h4>
                    <div className="bestfor-list">
                      {selectedService.bestFor?.map((item, i) => (
                        <span key={i} className="bestfor-item">{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-card">
                    <h4>⚙️ Tecnologias</h4>
                    <div className="techstack-detail">
                      {selectedService.techStack?.map(techId => {
                        const tech = getTechById(techId);
                        return tech ? (
                          <div key={techId} className="techstack-item">
                            <div className="techstack-icon" style={{ color: tech.color }}>
                              {tech.icon}
                            </div>
                            <span>{tech.name}</span>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>

                  <div className="detail-card pricing">
                    <h4>💰 Investimento</h4>
                    <div className="pricing-detail">
                      <div className="price-main">{selectedService.price}</div>
                      <div className="price-delivery">
                        <FaClock />
                        <span>Prazo: {selectedService.time}</span>
                      </div>
                      {selectedService.price !== 'Sob consulta' && (
                        <div className="price-note">Pagamento à vista</div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="service-detail-footer">
                <div className="service-detail-actions">
                  <motion.button 
                    className="detail-cta-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => openWhatsApp(selectedService)}
                  >
                    <FaWhatsapp />
                    Solicitar este serviço
                  </motion.button>
                  <button 
                    className="detail-cta-secondary"
                    onClick={() => toggleCompare(selectedService.id)}
                  >
                    {compareServices.includes(selectedService.id) 
                      ? 'Remover da comparação'
                      : 'Adicionar à comparação'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Servicos;