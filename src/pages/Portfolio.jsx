import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  FaShoppingCart,
  FaTruck,
  FaBuilding,
  FaGamepad,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaCreditCard,
  FaRocket,
  FaCloud,
  FaCss3Alt,
  FaJsSquare,
  FaFilter,
  FaExternalLinkAlt,
  FaGithub,
  FaPalette,
  FaServer,
  FaChartLine,
  FaShieldAlt,
  FaMobileAlt,
  FaBolt,
  FaExpandArrowsAlt,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaSearch,
  FaLayerGroup,
  FaArrowRight,
  FaEye,
  FaCode,
  FaUsers,
  FaCalendarAlt,
  FaLightbulb,
  FaCheckCircle,
  FaGlobe,
  FaSync,
  FaRibbon,
  FaBars
} from 'react-icons/fa';
import {
  SiMongodb,
  SiStripe,
  SiVercel,
  SiNetlify,
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiRedux,
  SiFirebase,
  SiGraphql,
  SiDocker,
  SiFigma,
  SiPostgresql
} from 'react-icons/si';

import './Portfolio.css';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeView, setActiveView] = useState('grid');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const projects = [
    {
      id: 1,
      title: "Buger Delicia",
      subtitle: "Plataforma de E-commerce Premium",
      description: "Plataforma digital moderna para hamburgueria artesanal, combinando design arrojado com experiência de compra fluida.",
      fullDescription: "Desenvolvi uma solução completa de e-commerce para uma hamburgueria premium, focando em experiência do usuário e conversão. A plataforma inclui sistema de pedidos em tempo real, integração com delivery, gateway de pagamento seguro e painel administrativo completo.",
      category: "ecommerce",
      status: "completo",
      featured: true,
      priority: 1,
      color: "#FF6B35",
      gradient: "linear-gradient(135deg, #FF6B35 0%, #FF9F1C 100%)",
      icon: <FaShoppingCart />,
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB", category: "frontend" },
        { name: "Node.js", icon: <FaNodeJs />, color: "#339933", category: "backend" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", category: "database" },
        { name: "Stripe", icon: <SiStripe />, color: "#635BFF", category: "payment" },
        { name: "Vercel", icon: <SiVercel />, color: "#000000", category: "hosting" },
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", category: "frontend" },
        { name: "Tailwind", icon: <SiTailwindcss />, color: "#38B2AC", category: "frontend" }
      ],
      features: [
        "Carrinho de compras inteligente com persistência",
        "Checkout otimizado com múltiplas formas de pagamento",
        "Painel administrativo com analytics em tempo real",
        "Sistema de rastreamento de pedidos integrado",
        "Integração com APIs de delivery (iFood, UberEats)",
        "Design responsivo com foco em mobile-first",
        "SEO otimizado e performance de carregamento"
      ],
      metrics: [
        { label: "Aumento de vendas", value: "40%", icon: <FaChartLine /> },
        { label: "Tempo de carregamento", value: "1.2s", icon: <FaBolt /> },
        { label: "Taxa de conversão", value: "15%", icon: <FaRocket /> },
        { label: "Satisfação do cliente", value: "4.9/5", icon: <FaStar /> }
      ],
      challenges: [
        "Integração simultânea com múltiplas APIs de pagamento",
        "Otimização de performance para dispositivos móveis",
        "Gestão de estoque em tempo real com alta concorrência",
        "Experiência de usuário fluida em diferentes dispositivos"
      ],
      solutions: [
        "Implementação de cache inteligente e lazy loading",
        "Arquitetura de microserviços para escalabilidade",
        "Testes automatizados com Cypress e Jest",
        "CDN global para entrega de conteúdo otimizada"
      ],
      testimonial: {
        text: "A plataforma transformou nosso negócio. As vendas online aumentaram 40% em apenas 3 meses.",
        author: "Carlos Silva",
        role: "Proprietário da Buger Delicia"
      },
      demoUrl: "https://buguerdelicia.netlify.app/",
      githubUrl: "#",
      liveUrl: "https://buguerdelicia.netlify.app/",
      images: [
        "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=80"
      ],
      duration: "8 semanas",
      teamSize: "3 pessoas",
      date: "2024"
    },
    {
      id: 2,
      title: "Transita.AI",
      subtitle: "Solução Inteligente de Logística",
      description: "Sistema inteligente para otimização de operações logísticas com insights em tempo real sobre rotas e desempenho.",
      fullDescription: "Desenvolvi uma plataforma de inteligência logística que utiliza machine learning para otimizar rotas, reduzir custos operacionais e melhorar a eficiência das entregas. O sistema processa grandes volumes de dados em tempo real para fornecer insights acionáveis.",
      category: "saas",
      status: "Em Desenvolvimento",
      featured: true,
      priority: 2,
      color: "#1A73E8",
      gradient: "linear-gradient(135deg, #1A73E8 0%, #4285F4 100%)",
      icon: <FaTruck />,
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB", category: "frontend" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6", category: "frontend" },
        { name: "JavaScript", icon: <FaJsSquare />, color: "#F7DF1E", category: "frontend" },
        { name: "Netlify", icon: <SiNetlify />, color: "#00C7B7", category: "hosting" },
        { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28", category: "backend" },
        { name: "GraphQL", icon: <SiGraphql />, color: "#E535AB", category: "backend" }
      ],
      features: [
        "Dashboard em tempo real com métricas operacionais",
        "Otimização inteligente de rotas usando algoritmos genéticos",
        "Analytics preditivos para previsão de demanda",
        "Integração com APIs de mapas (Google Maps, Mapbox)",
        "Sistema de alertas e notificações em tempo real",
        "Relatórios personalizados com exportação em múltiplos formatos",
        "API RESTful para integração com sistemas legados"
      ],
      metrics: [
        { label: "Redução de custos", value: "25%", icon: <FaChartLine /> },
        { label: "Otimização de rotas", value: "30%", icon: <FaTruck /> },
        { label: "Satisfação do cliente", value: "95%", icon: <FaUsers /> },
        { label: "Processamento de dados", value: "10k/s", icon: <FaDatabase /> }
      ],
      challenges: [
        "Processamento de grandes volumes de dados em tempo real",
        "Integração com múltiplas APIs de geolocalização",
        "UI/UX para visualização de dados complexos",
        "Escalabilidade para centenas de usuários simultâneos"
      ],
      solutions: [
        "Implementação de WebSockets para atualizações em tempo real",
        "Cache distribuído com Redis para performance",
        "Design system modular para consistência visual",
        "Arquitetura serverless para escalabilidade automática"
      ],
      testimonial: {
        text: "O Transita.AI revolucionou nossa operação logística. Reduzimos custos em 25% e melhoramos a eficiência das entregas.",
        author: "Ana Rodrigues",
        role: "CEO da Logística Express"
      },
      demoUrl: "https://transita-ia.netlify.app/",
      githubUrl: "#",
      liveUrl: "https://transita-ia.netlify.app/",
      images: [
        "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80"
      ],
      duration: "12 semanas",
      teamSize: "4 pessoas",
      date: "2025"
    },
    {
      id: 3,
      title: "Grupo Almeida Capital",
      subtitle: "Plataforma Corporativa Premium",
      description: "Plataforma corporativa para empresa de consultoria e gestão de investimentos com presença digital sólida.",
      fullDescription: "Desenvolvi um website corporativo premium para uma empresa de consultoria financeira, combinando elegância profissional com funcionalidades avançadas. O foco estava em transmitir confiança, expertise e resultados para clientes de alto valor.",
      category: "corporate",
      status: "completo",
      featured: false,
      priority: 3,
      color: "#2D3748",
      gradient: "linear-gradient(135deg, #2D3748 0%, #4A5568 100%)",
      icon: <FaBuilding />,
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB", category: "frontend" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "#000000", category: "frontend" },
        { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", category: "frontend" },
        { name: "Tailwind", icon: <SiTailwindcss />, color: "#38B2AC", category: "frontend" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#336791", category: "database" },
        { name: "Docker", icon: <SiDocker />, color: "#2496ED", category: "devops" }
      ],
      features: [
        "Design corporativo premium com identidade visual forte",
        "Sistema de blog integrado com editor WYSIWYG",
        "Formulários de contato inteligentes com validação em tempo real",
        "SEO otimizado com schema markup e meta tags dinâmicas",
        "Performance otimizada (Core Web Vitals 95+ em todas as métricas)",
        "Integração com CRM (HubSpot) e ferramentas de analytics",
        "Sistema de agendamento de reuniões integrado ao calendário"
      ],
      metrics: [
        { label: "Leads gerados", value: "+200/mês", icon: <FaUsers /> },
        { label: "Performance SEO", value: "95/100", icon: <FaSearch /> },
        { label: "Velocidade de carregamento", value: "98/100", icon: <FaBolt /> },
        { label: "Taxa de conversão", value: "8.5%", icon: <FaChartLine /> }
      ],
      challenges: [
        "Balanceamento entre design corporativo conservador e modernidade",
        "Otimização para mecanismos de busca em mercado competitivo",
        "Integração com sistemas legados da empresa",
        "Performance em diferentes regiões geográficas"
      ],
      solutions: [
        "Implementação de Server Side Rendering (SSR) com Next.js",
        "Estratégia de conteúdo estruturada para SEO",
        "API layer para integração com sistemas existentes",
        "CDN global com cache estratégico"
      ],
      testimonial: {
        text: "A plataforma elevou nossa credibilidade no mercado e nos trouxe clientes de alto valor.",
        author: "Ricardo Almeida",
        role: "Sócio do Grupo Almeida Capital"
      },
      demoUrl: "#",
      githubUrl: "#",
      liveUrl: "#",
      images: [
        "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1551836026-d5c2c4afb3b5?auto=format&fit=crop&w=1600&q=80"
      ],
      duration: "6 semanas",
      teamSize: "2 pessoas",
      date: "2024"
    },
    {
      id: 4,
      title: "Ecos Da Realidade",
      subtitle: "Comunidade de RPG Open Source",
      description: "Plataforma web para jogadores de RPG com recursos, fórum e sistema de criação de personagens.",
      fullDescription: "Desenvolvi uma plataforma completa para a comunidade de RPG, oferecendo ferramentas para jogadores e mestres, sistema de fórum, biblioteca de recursos e criação colaborativa de conteúdo. O foco estava em engajamento e usabilidade.",
      category: "community",
      status: "em-desenvolvimento",
      featured: false,
      priority: 4,
      color: "#805AD5",
      gradient: "linear-gradient(135deg, #805AD5 0%, #9F7AEA 100%)",
      icon: <FaGamepad />,
      technologies: [
        { name: "React", icon: <FaReact />, color: "#61DAFB", category: "frontend" },
        { name: "Express", icon: <SiExpress />, color: "#000000", category: "backend" },
        { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", category: "database" },
        { name: "Redux", icon: <SiRedux />, color: "#764ABC", category: "frontend" },
        { name: "Figma", icon: <SiFigma />, color: "#F24E1E", category: "design" },
        { name: "Vercel", icon: <SiVercel />, color: "#000000", category: "hosting" }
      ],
      features: [
        "Sistema de criação de personagens com exportação em PDF",
        "Fórum de discussão com threads e sistema de reputação",
        "Biblioteca de recursos com sistema de categorização",
        "Sistema de busca avançada com filtros múltiplos",
        "Comunidade integrada com perfis personalizados",
        "Dashboard personalizado com estatísticas de jogo",
        "Sistema de notificações em tempo real"
      ],
      metrics: [
        { label: "Usuários ativos", value: "1.5K+", icon: <FaUsers /> },
        { label: "Recursos disponíveis", value: "500+", icon: <FaLayerGroup /> },
        { label: "Engajamento", value: "85%", icon: <FaChartLine /> },
        { label: "Tempo na plataforma", value: "25min", icon: <FaCalendarAlt /> }
      ],
      challenges: [
        "Gestão de conteúdo gerado por usuários (UGC)",
        "Sistema de permissões complexo para diferentes níveis de acesso",
        "Otimização para diferentes dispositivos e conexões",
        "Colaboração em tempo real entre usuários"
      ],
      solutions: [
        "Implementação de sistema de moderação com machine learning",
        "Arquitetura de roles e permissions flexível",
        "PWA para experiência mobile nativa",
        "WebSockets para colaboração em tempo real"
      ],
      testimonial: {
        text: "A plataforma unificou nossa comunidade e trouxe ferramentas que transformaram nossa experiência de jogo.",
        author: "Lucas Mendes",
        role: "Fundador da Comunidade"
      },
      demoUrl: "https://ecosdarealidade.netlify.app/",
      githubUrl: "#",
      liveUrl: "https://ecosdarealidade.netlify.app/",
      images: [
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1600&q=80"
      ],
      duration: "10 semanas",
      teamSize: "3 pessoas",
      date: "2024"
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos os Projetos', count: projects.length, icon: <FaLayerGroup /> },
    { id: 'ecommerce', name: 'E-commerce', count: projects.filter(p => p.category === 'ecommerce').length, icon: <FaShoppingCart /> },
    { id: 'saas', name: 'SaaS & Plataformas', count: projects.filter(p => p.category === 'saas').length, icon: <FaChartLine /> },
    { id: 'corporate', name: 'Corporate', count: projects.filter(p => p.category === 'corporate').length, icon: <FaBuilding /> },
    { id: 'community', name: 'Comunidade', count: projects.filter(p => p.category === 'community').length, icon: <FaUsers /> }
  ];

  const stats = [
    { label: 'Projetos Entregues', value: '4', icon: <FaRocket />, description: 'Soluções completas' },
    { label: 'Tecnologias Dominadas', value: '12+', icon: <FaCode />, description: 'Stack moderno' },
    { label: 'Satisfação do Cliente', value: '100%', icon: <FaStar />, description: 'Feedback positivo' },
    { label: 'Performance', value: '95%', icon: <FaBolt />, description: 'Otimização máxima' },
    { label: 'Tempo Médio', value: '9 semanas', icon: <FaCalendarAlt />, description: 'Entrega ágil' },
    { label: 'Colaborações', value: '12+', icon: <FaUsers />, description: 'Parcerias de sucesso' }
  ];

  const techStack = [
    {
      category: "Frontend",
      icon: <FaPalette />,
      color: "#61DAFB",
      technologies: [
        { name: "React", icon: <FaReact />, level: 75 },
        { name: "Next.js", icon: <SiNextdotjs />, level: 10 },
        { name: "TypeScript", icon: <SiTypescript />, level: 15 },
        { name: "Tailwind", icon: <SiTailwindcss />, level: 22 },
        { name: "JavaScript", icon: <FaJsSquare />, level: 80 }
      ]
    },
    {
      category: "Backend",
      icon: <FaServer />,
      color: "#339933",
      technologies: [
        { name: "Node.js", icon: <FaNodeJs />, level: 50 },
        { name: "Express", icon: <SiExpress />, level: 28 },
        { name: "GraphQL", icon: <SiGraphql />, level: 22 },
        { name: "Firebase", icon: <SiFirebase />, level: 35 }
      ]
    },
    {
      category: "Database",
      icon: <FaDatabase />,
      color: "#47A248",
      technologies: [
        { name: "MongoDB", icon: <SiMongodb />, level: 38 },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: 30 },
        { name: "Firestore", icon: <SiFirebase />, level: 35 }
      ]
    },
    {
      category: "DevOps",
      icon: <FaCloud />,
      color: "#2496ED",
      technologies: [
        { name: "Docker", icon: <SiDocker />, level: 25 },
        { name: "Vercel", icon: <SiVercel />, level: 30 },
        { name: "Netlify", icon: <SiNetlify />, level: 38 }
      ]
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch = searchQuery === '' || 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some(tech => tech.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    if (activeFilter === 'all') return b.priority - a.priority;
    return new Date(b.date) - new Date(a.date);
  });

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setSelectedImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const handleModalClose = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    setSelectedImageIndex(prev => 
      prev < selectedProject.images.length - 1 ? prev + 1 : 0
    );
  };

  const prevImage = () => {
    setSelectedImageIndex(prev => 
      prev > 0 ? prev - 1 : selectedProject.images.length - 1
    );
  };

  // Auto-rotate images in modal
  useEffect(() => {
    if (selectedProject) {
      const interval = setInterval(() => {
        nextImage();
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [selectedProject, selectedImageIndex]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="portfolio-page">
      {/* Hero Section with Parallax */}
      <section className="portfolio-hero">
        <div className="hero-background">
          <div className="floating-element" style={{ top: '10%', left: '5%' }}>
            <FaCode />
          </div>
          <div className="floating-element" style={{ top: '30%', right: '10%' }}>
            <FaReact />
          </div>
          <div className="floating-element" style={{ bottom: '20%', left: '15%' }}>
            <FaNodeJs />
          </div>
          <div className="floating-element" style={{ bottom: '10%', right: '5%' }}>
            <FaDatabase />
          </div>
        </div>
        
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.div 
              className="hero-badge"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <FaPalette />
              <span>Portfólio de Excelência</span>
            </motion.div>
            
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <span className="gradient-text">Soluções Digitais</span>
              <br />
              Que Transformam Negócios
            </motion.h1>
            
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              Cada projeto é uma jornada única de inovação, onde tecnologia e criatividade 
              se unem para criar experiências digitais excepcionais.
            </motion.p>

            <motion.div 
              className="hero-stats"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              {stats.slice(0, 4).map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FaArrowRight />
        </motion.div>
      </section>

      {/* Stats Grid */}
      <section className="portfolio-stats">
        <div className="container">
          <motion.div 
            className="stats-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="stat-icon" style={{ background: stat.icon.props.color ? `${stat.icon.props.color}20` : 'var(--primary-light)' }}>
                  {stat.icon}
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-description">{stat.description}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="header-top">
              <div>
                <span className="section-label">
                  <FaRocket /> Projetos em Destaque
                </span>
                <h2 className="section-title">Meu Trabalho em Ação</h2>
              </div>
              <div className="header-controls">
                <span className="projects-count">
                  {filteredProjects.length} {filteredProjects.length === 1 ? 'Projeto Encontrado' : 'Projetos Encontrados'}
                </span>
                <div className="view-toggle">
                  <button 
                    className={`view-button ${activeView === 'grid' ? 'active' : ''}`}
                    onClick={() => setActiveView('grid')}
                  >
                    <FaLayerGroup />
                  </button>
                  <button 
                    className={`view-button ${activeView === 'list' ? 'active' : ''}`}
                    onClick={() => setActiveView('list')}
                  >
                    <FaBars />
                  </button>
                </div>
              </div>
            </div>
            
            <p className="section-subtitle">
              Explore projetos que demonstram minha expertise em criar soluções digitais 
              inovadoras e resultados mensuráveis para negócios de diversos setores.
            </p>

            {/* Search and Filters */}
            <div className="controls-row">
              <div className="search-container">
                <FaSearch />
                <input
                  type="text"
                  placeholder="Buscar projetos ou tecnologias..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button 
                    className="clear-search"
                    onClick={() => setSearchQuery('')}
                  >
                    <FaTimes />
                  </button>
                )}
              </div>

              <div className="category-filters">
                {categories.map(category => (
                  <motion.button
                    key={category.id}
                    className={`category-filter ${activeFilter === category.id ? 'active' : ''}`}
                    onClick={() => setActiveFilter(category.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="filter-icon">{category.icon}</span>
                    <span className="filter-name">{category.name}</span>
                    <span className="filter-count">{category.count}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Projects Grid/List */}
          {activeView === 'grid' ? (
            <motion.div 
              className="projects-grid"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {sortedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className={`project-card ${project.featured ? 'featured' : ''}`}
                  variants={itemVariants}
                  custom={index}
                  whileHover={{ 
                    y: -12,
                    transition: { duration: 0.3 }
                  }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={() => handleProjectSelect(project)}
                >
                  {/* Card Overlay */}
                  <div 
                    className="card-overlay"
                    style={{ background: project.gradient }}
                  />

                  {/* Featured Ribbon */}
                  {project.featured && (
                    <div className="featured-ribbon">
                      <FaRibbon />
                      <span>Destaque</span>
                    </div>
                  )}

                  {/* Status Indicator */}
                  <div className="status-indicator">
                    <div className={`status-dot ${project.status}`} />
                    <span className="status-text">
                      {project.status === 'completo' ? 'Completo' : 'Em Desenvolvimento'}
                    </span>
                  </div>

                  {/* Project Image */}
                  <div className="project-image-container">
                    <div 
                      className="project-image"
                      style={{ 
                        backgroundImage: `url(${project.images[0]})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                      }}
                    >
                      <div className="image-overlay">
                        <div className="project-icon" style={{ color: project.color }}>
                          {project.icon}
                        </div>
                        <div className="view-project">
                          <FaEye />
                          <span>Ver Projeto</span>
                        </div>
                      </div>
                    </div>
                    <div className="image-badge">
                      <span>{project.category}</span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-date">{project.date}</span>
                      <span className="project-duration">{project.duration}</span>
                    </div>
                    
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                    
                    <p className="project-description">{project.description}</p>

                    {/* Technologies */}
                    <div className="project-technologies">
                      <div className="tech-label">Tecnologias:</div>
                      <div className="tech-icons">
                        {project.technologies.slice(0, 5).map((tech, i) => (
                          <div 
                            key={i}
                            className="tech-icon-tooltip"
                            style={{ color: tech.color }}
                          >
                            {tech.icon}
                            <div className="tooltip">
                              {tech.name}
                            </div>
                          </div>
                        ))}
                        {project.technologies.length > 5 && (
                          <div className="tech-more">
                            +{project.technologies.length - 5}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Metrics Preview */}
                    <div className="metrics-preview">
                      {project.metrics.slice(0, 2).map((metric, i) => (
                        <div key={i} className="metric-preview">
                          <div className="metric-icon">{metric.icon}</div>
                          <div>
                            <div className="metric-value">{metric.value}</div>
                            <div className="metric-label">{metric.label}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Hover Actions */}
                    <div className={`project-actions ${hoveredProject === project.id ? 'visible' : ''}`}>
                      <motion.button 
                        className="action-button primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectSelect(project);
                        }}
                      >
                        <FaEye />
                        Detalhes do Projeto
                      </motion.button>
                      <div className="action-links">
                        <motion.a 
                          href={project.liveUrl}
                          className="action-link"
                          whileHover={{ x: 5 }}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaExternalLinkAlt />
                          Ver ao Vivo
                        </motion.a>
                        <motion.a 
                          href={project.githubUrl}
                          className="action-link"
                          whileHover={{ x: 5 }}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FaGithub />
                          Código Fonte
                        </motion.a>
                      </div>
                    </div>
                  </div>

                  {/* Project Footer */}
                  <div className="project-footer">
                    <div className="team-info">
                      <FaUsers />
                      <span>{project.teamSize}</span>
                    </div>
                    <div className="priority-badge">
                      <span>Prioridade {project.priority}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="projects-list"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {sortedProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  className="project-list-item"
                  variants={itemVariants}
                  whileHover={{ x: 10 }}
                  onClick={() => handleProjectSelect(project)}
                >
                  <div className="list-item-content">
                    <div className="list-item-header">
                      <div className="list-item-icon" style={{ background: project.gradient }}>
                        {project.icon}
                      </div>
                      <div>
                        <h3>{project.title}</h3>
                        <p className="list-item-subtitle">{project.subtitle}</p>
                      </div>
                      <div className="list-item-meta">
                        <span className="list-item-category">{project.category}</span>
                        <span className="list-item-date">{project.date}</span>
                      </div>
                    </div>
                    <p className="list-item-description">{project.description}</p>
                    <div className="list-item-footer">
                      <div className="list-item-tech">
                        {project.technologies.slice(0, 4).map((tech, i) => (
                          <span key={i} className="tech-tag" style={{ backgroundColor: `${tech.color}20`, color: tech.color }}>
                            {tech.name}
                          </span>
                        ))}
                      </div>
                      <button className="list-item-button">
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div 
              className="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="empty-state-icon">
                <FaSearch size={64} />
              </div>
              <h3>Nenhum projeto encontrado</h3>
              <p>
                {searchQuery 
                  ? `Não encontramos projetos correspondentes a "${searchQuery}"`
                  : `Não há projetos na categoria selecionada`
                }
              </p>
              <div className="empty-state-actions">
                <button 
                  className="reset-button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                  }}
                >
                  <FaSync />
                  Limpar Filtros
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              <FaCode /> Stack Tecnológico
            </span>
            <h2 className="section-title">Tecnologias que Domino</h2>
            <p className="section-subtitle">
              Utilizo as ferramentas mais modernas e eficientes para criar soluções robustas, 
              escaláveis e de alta performance.
            </p>
          </motion.div>

          <div className="tech-stack-grid">
            {techStack.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                className="tech-category-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="tech-category-header">
                  <div className="category-icon" style={{ color: category.color }}>
                    {category.icon}
                  </div>
                  <h3>{category.category}</h3>
                </div>
                
                <div className="tech-category-skills">
                  {category.technologies.map((tech, techIndex) => (
                    <div key={techIndex} className="tech-skill">
                      <div className="tech-skill-header">
                        <div className="tech-skill-icon">
                          {tech.icon}
                        </div>
                        <span className="tech-skill-name">{tech.name}</span>
                        <span className="tech-skill-level">{tech.level}%</span>
                      </div>
                      <div className="tech-skill-bar">
                        <motion.div 
                          className="tech-skill-progress"
                          style={{ backgroundColor: category.color }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${tech.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: techIndex * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="portfolio-cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="cta-background">
              <div className="cta-pattern" />
            </div>
            
            <div className="cta-text">
              <h2>Pronto para Criar Algo Incrível Juntos?</h2>
              <p>
                Vamos transformar sua visão em realidade digital. Desenvolvo soluções 
                personalizadas que combinam tecnologia de ponta, design excepcional e 
                resultados mensuráveis.
              </p>
              
              <div className="cta-features">
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Consultoria Gratuita</span>
                </div>
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Orçamento Transparente</span>
                </div>
                <div className="cta-feature">
                  <FaCheckCircle />
                  <span>Suporte Dedicado</span>
                </div>
              </div>
            </div>
            
            <div className="cta-actions">
              <motion.button 
                className="cta-button primary"
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaMobileAlt />
                Agendar Consulta
              </motion.button>
              <motion.button 
                className="cta-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub />
                Ver Repositórios
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            className="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleModalClose}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="modal-close"
                onClick={handleModalClose}
              >
                <FaTimes />
              </button>

              {/* Modal Header */}
              <div className="modal-header" style={{ background: selectedProject.gradient }}>
                <div className="modal-header-content">
                  <div className="project-header-meta">
                    <span className="project-category">{selectedProject.category}</span>
                    <span className={`project-status ${selectedProject.status}`}>
                      {selectedProject.status === 'completo' ? 'Completo' : 'Em Desenvolvimento'}
                    </span>
                  </div>
                  
                  <div className="project-title-wrapper">
                    <div className="project-icon-large">
                      {selectedProject.icon}
                    </div>
                    <div>
                      <h2>{selectedProject.title}</h2>
                      <p className="project-subtitle-large">{selectedProject.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="project-quick-info">
                    <div className="info-item">
                      <FaCalendarAlt />
                      <span>{selectedProject.date}</span>
                    </div>
                    <div className="info-item">
                      <FaClock />
                      <span>{selectedProject.duration}</span>
                    </div>
                    <div className="info-item">
                      <FaUsers />
                      <span>{selectedProject.teamSize}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="modal-body">
                <div className="modal-grid">
                  {/* Project Gallery */}
                  <div className="project-gallery">
                    <div className="gallery-main">
                      <motion.div 
                        className="gallery-image"
                        key={selectedImageIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        style={{ 
                          backgroundImage: `url(${selectedProject.images[selectedImageIndex]})`
                        }}
                      />
                      <button className="gallery-nav prev" onClick={prevImage}>
                        <FaChevronLeft />
                      </button>
                      <button className="gallery-nav next" onClick={nextImage}>
                        <FaChevronRight />
                      </button>
                      <div className="gallery-indicators">
                        {selectedProject.images.map((_, index) => (
                          <button
                            key={index}
                            className={`indicator ${index === selectedImageIndex ? 'active' : ''}`}
                            onClick={() => setSelectedImageIndex(index)}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="gallery-thumbnails">
                      {selectedProject.images.map((image, index) => (
                        <button
                          key={index}
                          className={`thumbnail ${index === selectedImageIndex ? 'active' : ''}`}
                          onClick={() => setSelectedImageIndex(index)}
                          style={{ backgroundImage: `url(${image})` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="project-description-section">
                    <h3>
                      <FaCode />
                      Sobre o Projeto
                    </h3>
                    <p>{selectedProject.fullDescription}</p>
                    
                    <div className="project-links">
                      <motion.a 
                        href={selectedProject.liveUrl}
                        className="project-link live"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaExternalLinkAlt />
                        Ver ao Vivo
                      </motion.a>
                      <motion.a 
                        href={selectedProject.githubUrl}
                        className="project-link github"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub />
                        Código Fonte
                      </motion.a>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="features-section">
                    <h3>
                      <FaCheckCircle />
                      Funcionalidades Principais
                    </h3>
                    <div className="features-grid">
                      {selectedProject.features.map((feature, index) => (
                        <div key={index} className="feature-item">
                          <div className="feature-icon">
                            <FaBolt />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="technologies-section">
                    <h3>
                      <FaCogs />
                      Stack Tecnológico
                    </h3>
                    <div className="technologies-grid">
                      {selectedProject.technologies.map((tech, index) => (
                        <div key={index} className="technology-item">
                          <div className="tech-icon" style={{ color: tech.color }}>
                            {tech.icon}
                          </div>
                          <div className="tech-info">
                            <span className="tech-name">{tech.name}</span>
                            <span className="tech-category">{tech.category}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="metrics-section">
                    <h3>
                      <FaChartLine />
                      Resultados Alcançados
                    </h3>
                    <div className="metrics-grid">
                      {selectedProject.metrics.map((metric, index) => (
                        <div key={index} className="metric-card">
                          <div className="metric-icon">
                            {metric.icon}
                          </div>
                          <div className="metric-value">{metric.value}</div>
                          <div className="metric-label">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Challenges & Solutions */}
                  <div className="challenges-section">
                    <h3>
                      <FaLightbulb />
                      Desafios & Soluções
                    </h3>
                    <div className="challenges-grid">
                      <div className="challenges-column">
                        <h4>Desafios Enfrentados</h4>
                        {selectedProject.challenges.map((challenge, index) => (
                          <div key={index} className="challenge-item">
                            <FaShieldAlt />
                            <span>{challenge}</span>
                          </div>
                        ))}
                      </div>
                      <div className="solutions-column">
                        <h4>Soluções Implementadas</h4>
                        {selectedProject.solutions.map((solution, index) => (
                          <div key={index} className="solution-item">
                            <FaCheckCircle />
                            <span>{solution}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Testimonial */}
                  {selectedProject.testimonial && (
                    <div className="testimonial-section">
                      <h3>
                        <FaStar />
                        Depoimento do Cliente
                      </h3>
                      <div className="testimonial-card">
                        <div className="testimonial-content">
                          <p>"{selectedProject.testimonial.text}"</p>
                        </div>
                        <div className="testimonial-author">
                          <div className="author-info">
                            <strong>{selectedProject.testimonial.author}</strong>
                            <span>{selectedProject.testimonial.role}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">
                <div className="modal-actions">
                  <button 
                    className="modal-button secondary"
                    onClick={handleModalClose}
                  >
                    Fechar
                  </button>
                  <motion.button 
                    className="modal-button primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ background: selectedProject.gradient }}
                  >
                    <FaMobileAlt />
                    Solicitar Projeto Similar
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;