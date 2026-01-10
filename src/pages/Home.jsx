import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, animate } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import profilePhoto from '../assets/images/profilePhoto.jpg';
import { 
  FaReact, 
  FaNodeJs, 
  FaDatabase, 
  FaAws,
  FaPython,
  FaJava,
  FaDocker,
  FaGitAlt,
  FaCheck,
  FaChevronDown,
  FaChevronUp,
  FaCode,
  FaServer,
  FaCloud,
  FaMobileAlt,
  FaCogs,
  FaRocket,
  FaStar,
  FaArrowRight,
  FaEnvelope,
  FaWhatsapp,
  FaLinkedin,
  FaGithub,
  FaBolt,
  FaShieldAlt,
  FaChartLine,
  FaTerminal,
  FaLayerGroup,
  FaCubes,
  FaGlobe,
  FaUsers,
  FaLightbulb,
  FaPalette,
  FaBug,
  FaCloudUploadAlt,
  FaSyncAlt,
  FaExpandArrowsAlt,
  FaInfinity,
  FaClock,
  FaHeadset,
  FaMedal,
  FaTrophy,
  FaCrown,
  FaGem,
  FaShoppingCart,
  FaPaperPlane,
  FaTruck,
  FaUtensils
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiVuedotjs, 
  SiPostgresql, 
  SiMongodb,
  SiNextdotjs,
  SiJavascript,
  SiGraphql,
  SiRedis,
  SiKubernetes,
  SiTerraform,
  SiJenkins,
  SiNginx,
  SiElasticsearch,
  SiSocketdotio,
  SiStyledcomponents
} from 'react-icons/si';
import { TypeAnimation } from 'react-type-animation';
import { useParallax } from 'react-scroll-parallax';
import './Homepage.css';

const FloatingTechIcons = () => {
  const icons = [
    { icon: <FaReact />, color: '#61DAFB', size: 40, delay: 0 },
    { icon: <SiTypescript />, color: '#3178C6', size: 36, delay: 0.2 },
    { icon: <FaNodeJs />, color: '#339933', size: 38, delay: 0.4 },
    { icon: <SiGraphql />, color: '#E535AB', size: 34, delay: 0.6 },
    { icon: <FaDocker />, color: '#2496ED', size: 35, delay: 0.8 },
    { icon: <SiKubernetes />, color: '#326CE5', size: 32, delay: 1 },
    { icon: <FaAws />, color: '#FF9900', size: 37, delay: 1.2 },
  ];

  return (
    <div className="floating-icons">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="floating-icon"
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -20, 0],
            opacity: [0, 1, 0.7],
          }}
          transition={{
            duration: 3,
            delay: item.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          style={{
            left: `${15 + index * 12}%`,
            color: item.color,
            fontSize: item.size,
          }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  );
};

const ParticleBackground = () => {
  const particles = Array.from({ length: 30 });

  return (
    <div className="particles-container">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="particle"
          initial={{
            x: Math.random() * 100,
            y: Math.random() * 100,
            opacity: 0
          }}
          animate={{
            x: [
              Math.random() * 100,
              Math.random() * 100 + 50,
              Math.random() * 100
            ],
            y: [
              Math.random() * 100,
              Math.random() * 100 + 30,
              Math.random() * 100
            ],
            opacity: [0, 0.8, 0]
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "linear"
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            background: `rgba(6, 95, 70, ${0.3 + Math.random() * 0.4})`
          }}
        />
      ))}
    </div>
  );
};

const AnimatedCodeBlock = () => {
  const [codeLines, setCodeLines] = useState([]);

  useEffect(() => {
    const code = `// Meu stack tecnológico
const stack = {
  frontend: "React, Vite, JavaScript",
  backend: "Node.js, Python, Java",
  database: "PostgreSQL, MongoDB",
  devops: "Docker, AWS, CI/CD"
};

// Criando soluções completas
function createSolution(problem) {
  const analysis = analyzeRequirements(problem);
  const architecture = designArchitecture(analysis);
  const implementation = buildFullStack(architecture);
  return deployAndMaintain(implementation);
}`.split('\n');

    const typedLines = [];
    code.forEach((line, index) => {
      typedLines.push(
        <motion.div
          key={index}
          className="code-line"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          {line}
        </motion.div>
      );
    });
    setCodeLines(typedLines);
  }, []);

  return (
    <div className="animated-code">
      <div className="code-header">
        <div className="code-dots">
          <motion.span 
            className="dot red"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.span 
            className="dot yellow"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.span 
            className="dot green"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          />
        </div>
        <div className="code-title">fullstack.js</div>
        <div className="code-status">
          <motion.div 
            className="status-dot"
            animate={{ 
              backgroundColor: ['#10B981', '#34D399', '#10B981'] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span>Online</span>
        </div>
      </div>
      <div className="code-content">
        {codeLines}
      </div>
      <motion.div 
        className="code-cursor"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  );
};

const Homepage = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const [activePlan, setActivePlan] = useState(2);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const scale = useTransform(scrollY, [0, 300], [1, 1.1]);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) * 0.01;
      const moveY = (clientY - window.innerHeight / 2) * 0.01;
      setMousePosition({ x: moveX, y: moveY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Dados do desenvolvedor
  const developerInfo = {
    name: "Lucas Fernandes",
    title: "Desenvolvedor Full Stack",
    bio: "Especialista em criar soluções digitais completas, desde a interface do usuário até a infraestrutura de back-end. Apaixonado por tecnologia, performance e código limpo.",
    stats: [
      { value: "50+", label: "Projetos Concluídos", icon: <FaTrophy /> },
      { value: "5+", label: "Anos de Experiência", icon: <FaMedal /> },
      { value: "100%", label: "Clientes Satisfeitos", icon: <FaStar /> },
      { value: "24/7", label: "Suporte Técnico", icon: <FaHeadset /> },
      { value: "∞", label: "Linhas de Código", icon: <FaInfinity /> },
      { value: "99.9%", label: "Uptime", icon: <FaShieldAlt /> }
    ],
    skills: {
      frontend: [
        { name: "React", icon: <FaReact />, level: 96, color: "#61DAFB" },
        { name: "TypeScript", icon: <SiTypescript />, level: 94, color: "#3178C6" },
        { name: "Vue.js", icon: <SiVuedotjs />, level: 88, color: "#4FC08D" },
        { name: "Next.js", icon: <SiNextdotjs />, level: 92, color: "#000000" },
        { name: "GraphQL", icon: <SiGraphql />, level: 85, color: "#E535AB" }
      ],
      backend: [
        { name: "Node.js", icon: <FaNodeJs />, level: 95, color: "#339933" },
        { name: "Python", icon: <FaPython />, level: 90, color: "#3776AB" },
        { name: "Java", icon: <FaJava />, level: 82, color: "#007396" },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: 88, color: "#336791" },
        { name: "MongoDB", icon: <SiMongodb />, level: 85, color: "#47A248" },
        { name: "Redis", icon: <SiRedis />, level: 80, color: "#DC382D" }
      ],
      devops: [
        { name: "Docker", icon: <FaDocker />, level: 90, color: "#2496ED" },
        { name: "Kubernetes", icon: <SiKubernetes />, level: 82, color: "#326CE5" },
        { name: "AWS", icon: <FaAws />, level: 85, color: "#FF9900" },
        { name: "Terraform", icon: <SiTerraform />, level: 78, color: "#7B42BC" },
        { name: "Jenkins", icon: <SiJenkins />, level: 80, color: "#D24939" },
        { name: "Nginx", icon: <SiNginx />, level: 85, color: "#009639" }
      ]
    },
    projects: [
      {
        id: 1,
        name: "Ecos Da Realidade",
        tech: ["React", "Node.js", "MongoDB", "Socket.io"],
        description: "Comunidade de RPG Open Source. Plataforma web para jogadores de RPG com recursos, fórum e sistema de criação de personagens.",
        icon: <FaUsers />,
        color: "#8B5CF6",
        features: ["1.5K+ Usuários ativos", "500+ Recursos disponíveis", "Sistema de Personagens", "Fórum Comunitário"],
        status: "Em Desenvolvimento",
        year: "2024",
        duration: "10 semanas",
        category: "community",
        priority: 4,
        team: "3 pessoas",
        completion: "Completo"
      },
      {
        id: 2,
        name: "Grupo Almeida Capital",
        tech: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
        description: "Plataforma Corporativa Premium. Plataforma corporativa para empresa de consultoria e gestão de investimentos com presença digital sólida.",
        icon: <FaChartLine />,
        color: "#10B981",
        features: ["+200/mês Leads gerados", "95/100 Performance SEO", "Dashboard Executivo", "Sistema de Gestão"],
        status: "Destaque",
        year: "2024",
        duration: "6 semanas",
        category: "corporate",
        priority: 3,
        team: "2 pessoas",
        completion: "Completo"
      },
      {
        id: 3,
        name: "Transita.AI",
        tech: ["React", "Python", "TensorFlow", "Docker"],
        description: "Solução Inteligente de Logística. Sistema inteligente para otimização de operações logísticas com insights em tempo real sobre rotas e desempenho.",
        icon: <FaTruck />,
        color: "#3B82F6",
        features: ["25% Redução de custos", "30% Otimização de rotas", "Insights em Tempo Real", "Machine Learning"],
        status: "Em Desenvolvimento",
        year: "2025",
        duration: "12 semanas",
        category: "saas",
        priority: 2,
        team: "4 pessoas",
        completion: "Em Andamento"
      }
    ],
    plans: [
      {
        id: 1,
        name: "Cardápio Online",
        price: "R$ 1.200",
        period: "à vista",
        duration: "1-2 semanas",
        icon: <FaShoppingCart />,
        color: "#10B981",
        category: "Food Tech",
        description: "Sistema de cardápio digital com pedidos online e integração com WhatsApp.",
        bestFor: ["Restaurantes", "Lanchonetes", "Bares"],
        technologies: ["Menu interativo", "Pedidos via WhatsApp", "Admin dashboard", "Atualização em tempo real"],
        features: [
          "Menu interativo",
          "Pedidos via WhatsApp",
          "Admin dashboard",
          "Atualização em tempo real"
        ],
        popular: false,
        highlight: "Perfeito para estabelecimentos"
      },
      {
        id: 2,
        name: "Landing Page Premium",
        price: "R$ 1.500",
        period: "à vista",
        duration: "1 semana",
        icon: <FaRocket />,
        color: "#8B5CF6",
        category: "Web",
        description: "Página de conversão otimizada para capturar leads e gerar vendas.",
        bestFor: ["Startups", "Profissionais", "Campanhas"],
        technologies: ["Design responsivo", "SEO otimizado", "Formulários inteligentes", "Analytics integrado"],
        features: [
          "Design responsivo",
          "SEO otimizado",
          "Formulários inteligentes",
          "Analytics integrado"
        ],
        popular: true,
        highlight: "Mais Popular"
      },
      {
        id: 3,
        name: "Sites para Restaurantes",
        price: "R$ 3.500",
        period: "à vista",
        duration: "",
        icon: <FaUtensils />,
        color: "#F59E0B",
        category: "Food Tech",
        description: "Solução completa para restaurantes com cardápio, pedidos e delivery.",
        bestFor: ["Restaurantes", "Pizzarias", "Food Trucks"],
        technologies: ["Integração delivery", "Sistema de reservas", "Cardápio digital", "Pagamentos online"],
        features: [
          "Integração delivery",
          "Sistema de reservas",
          "Cardápio digital",
          "Pagamentos online"
        ],
        popular: false,
        highlight: "Solução completa"
      }
    ],
    faqs: [
      {
        id: 1,
        question: "Como funciona o processo de desenvolvimento?",
        answer: "Sigo uma abordagem ágil dividida em 5 fases: 1) Discovery & Planning - análise de requisitos e planejamento técnico; 2) Design & Prototyping - criação de wireframes e protótipos interativos; 3) Development Sprint - desenvolvimento iterativo com revisões semanais; 4) Testing & QA - testes automatizados e revisão de qualidade; 5) Deployment & Maintenance - deploy em produção e suporte contínuo."
      },
      {
        id: 2,
        question: "Quais tecnologias você recomenda para meu projeto?",
        answer: "A escolha tecnológica depende do escopo, escala e objetivos do projeto. Para MVP e startups, recomendo React/Next.js + Node.js + PostgreSQL. Para aplicações complexas, considero arquitetura de microservices com Docker e Kubernetes. Para mobile-first, React Native com backend Node.js. Sempre priorizo escalabilidade, manutenção e performance."
      },
      {
        id: 3,
        question: "Você trabalha sozinho ou com equipe?",
        answer: "Trabalho como full stack lead com uma rede de especialistas complementares. Para projetos maiores, conto com designers UI/UX, QA engineers, DevOps specialists e outros desenvolvedores. Isso garante qualidade profissional em todas as fases mantendo agilidade e flexibilidade."
      },
      {
        id: 4,
        question: "Qual é o prazo médio de entrega?",
        answer: "Prazos variam conforme complexidade: Landing pages (1-2 semanas), Sites institucionais (2-4 semanas), E-commerce básico (4-6 semanas), Sistemas web complexos (2-4 meses). Após análise detalhada, forneço um cronograma realista com milestones claros."
      },
      {
        id: 5,
        question: "Oferece manutenção após o lançamento?",
        answer: "Sim, ofereço três planos de manutenção: Basic (atualizações de segurança e bug fixes), Professional (melhorias e otimizações), e Enterprise (monitoramento 24/7 e evolução contínua). Todo projeto inclui 30 dias de garantia e após podemos definir o melhor plano de manutenção."
      }
    ],
    contact: {
      email: "emannueldevfullstacksolutions@gmail.com",
      whatsapp: "+55 (62) 98431-7595",
      linkedin: "linkedin.com/in/devfullstackbr",
      github: "https://github.com/EmannuelMt",
      phone: "+55 (62) 98431-7595"
    }
  };

  // Animations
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
      opacity: 1
    }
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Função para lidar com o envio do formulário de contato
  const handleContactSubmit = (e) => {
    e.preventDefault();

    // Pegar os valores do formulário
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject') || 'Contato via site';
    const message = formData.get('message');

    // Criar mensagem para WhatsApp
    const whatsappMessage = `*Nova mensagem - Site Emannuel Dev*

👤 *Nome:* ${name}
📧 *Email:* ${email}
🎯 *Assunto:* ${subject}
💬 *Mensagem:* ${message}

---
*Enviado através do formulário de contato da página inicial*`;

    // Codificar a mensagem para URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Número do WhatsApp (removendo formatação)
    const whatsappNumber = '5562984317595';

    // Criar URL do WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Abrir WhatsApp em nova aba
    window.open(whatsappUrl, '_blank');

    // Limpar o formulário
    e.target.reset();
  };

  return (
    <div className="homepage">
      {/* Seção Hero com Parallax */}
      <section 
        id="hero" 
        className="hero-section"
        ref={heroRef}
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
        }}
      >
        <ParticleBackground />
        
        <div className="container">
          <div className="hero-content">
            <motion.div 
              className="hero-text"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ y, opacity, scale }}
            >
              <div className="hero-badge">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <FaCubes />
                </motion.div>
                <span>Full Stack Developer</span>
              </div>

              <h1 className="hero-title">
                <TypeAnimation
                  sequence={[
                    'Desenvolvedor Full Stack',
                    2000,
                    'Especialista em Soluções Web',
                    2000,
                    'Arquiteto de Software',
                    2000,
                    'Engenheiro de DevOps',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="typewriter"
                />
              </h1>

              <motion.p 
                className="hero-subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                Especialista em criar soluções digitais completas, desde a interface do usuário até a infraestrutura de back-end. Apaixonado por tecnologia, performance e código limpo.
              </motion.p>

              <motion.div 
                className="hero-actions"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.a 
                  href="#projects" 
                  className="btn btn-primary"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaRocket />
                  <span>Ver Projetos</span>
                  <FaArrowRight />
                </motion.a>
                
                <motion.a 
                  href="#contact" 
                  className="btn btn-secondary"
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaEnvelope />
                  <span>Entre em Contato</span>
                  <FaWhatsapp />
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div 
              className="hero-code-wrapper"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{ 
                y: useTransform(scrollY, [0, 500], [0, -100]),
                rotateY: useTransform(scrollY, [0, 500], [0, 5])
              }}
            >
              <AnimatedCodeBlock />
            </motion.div>
          </div>

          <motion.div 
            className="scroll-indicator"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <FaChevronDown />
          </motion.div>
        </div>
      </section>

      {/* Seção Sobre Mim */}
      <section id="about-me" className="about-me-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Jornada</span>
            <h2 className="section-title">Sobre Mim</h2>
            <p className="section-subtitle">Conheça minha jornada, habilidades e paixão pelo desenvolvimento</p>
          </motion.div>

          <div className="about-me-content">
            <motion.div 
              className="about-me-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="about-me-card">
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="about-me-subtitle"
                >
                  Minha Jornada
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="about-me-paragraph"
                >
                  Sou <strong>Emannuel Matos</strong>, tenho 20 anos e sou um desenvolvedor web apaixonado por transformar ideias em experiências digitais únicas, rápidas e acessíveis.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="about-me-paragraph"
                >
                  Minha missão é criar sites modernos, bots automatizados e landing pages estratégicas para pequenos negócios, criadores de conteúdo e empreendedores que querem se destacar online — sem complicação, enrolação ou promessas vazias.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="about-me-paragraph"
                >
                  Trabalho com foco em agilidade, personalização e eficiência, aliando técnica, criatividade e suporte real. Cada projeto é construído como uma missão: com planejamento, dedicação e entrega pontual.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="about-me-paragraph"
                >
                  Além do desenvolvimento, sou uma pessoa que gosta de aprender sempre, buscando novas tecnologias e tendências para entregar o melhor aos meus clientes. Valorizo a comunicação transparente e o relacionamento direto, porque acredito que isso faz toda a diferença no resultado final.
                </motion.p>

                <motion.div 
                  className="about-me-highlights"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <div className="highlight-item">
                    <FaLightbulb />
                    <div>
                      <h4>Inovação</h4>
                      <p>Sempre buscando novas soluções</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <FaRocket />
                    <div>
                      <h4>Agilidade</h4>
                      <p>Entrega rápida e eficiente</p>
                    </div>
                  </div>
                  <div className="highlight-item">
                    <FaHeadset />
                    <div>
                      <h4>Suporte</h4>
                      <p>Comunicação transparente</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.div 
              className="about-me-visual"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="about-me-card-visual">
                <div className="about-me-avatar">
                  <motion.img
                    src={profilePhoto}
                    alt="Emannuel Matos"
                    className="profile-photo"
                    animate={{ 
                      y: [0, -10, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  />
                </div>

                <div className="about-me-stats-visual">
                  <motion.div 
                    className="stat-visual"
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="stat-visual-value">20</div>
                    <div className="stat-visual-label">Anos</div>
                  </motion.div>
                  <motion.div 
                    className="stat-visual"
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="stat-visual-value">100%</div>
                    <div className="stat-visual-label">Dedicado</div>
                  </motion.div>
                  <motion.div 
                    className="stat-visual"
                    whileHover={{ y: -5, scale: 1.05 }}
                  >
                    <div className="stat-visual-value">∞</div>
                    <div className="stat-visual-label">Paixão</div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Seção Sobre */}
      <section id="about" className="about-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Expertise</span>
            <h2 className="section-title">Stack Tecnológico</h2>
            <p className="section-subtitle">Domínio completo do ciclo de desenvolvimento</p>
          </motion.div>

          <div className="skills-container">
            {Object.entries(developerInfo.skills).map(([category, skills], catIndex) => (
              <motion.div
                key={category}
                className="skill-category-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: catIndex * 0.2 }}
              >
                <div className="category-header">
                  <div className="category-icon">
                    {category === 'frontend' ? <FaCode /> : 
                     category === 'backend' ? <FaServer /> : <FaCloud />}
                  </div>
                  <h3 className="category-title">
                    {category === 'frontend' ? 'Frontend' : 
                     category === 'backend' ? 'Backend' : 'DevOps & Cloud'}
                  </h3>
                </div>
                
                <div className="skills-grid">
                  {skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      className="skill-card"
                      whileHover={{ y: -5, scale: 1.02 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="skill-header">
                        <div className="skill-icon" style={{ color: skill.color }}>
                          {skill.icon}
                        </div>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      
                      <div className="skill-progress">
                        <motion.div 
                          className="skill-progress-bar"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: skillIndex * 0.1 }}
                          style={{ background: skill.color }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


   {/* Seção Desenvolvimento */}
      <section id="development" className="development-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Processo</span>
            <h2 className="section-title">Meu Processo de Desenvolvimento</h2>
            <p className="section-subtitle">Metodologia ágil e focada em resultados</p>
          </motion.div>

          <div className="development-timeline">
            {[
              {
                id: 1,
                phase: "Discovery",
                title: "Entendimento & Planejamento",
                description: "Análise profunda do projeto, requisitos, objetivos e público-alvo. Levantamento de funcionalidades e definição do escopo.",
                icon: <FaLightbulb />,
                color: "#3B82F6",
                tasks: ["Briefing detalhado", "Análise de concorrência", "Wireframes", "Roadmap do projeto"]
              },
              {
                id: 2,
                phase: "Design",
                title: "Prototipagem & Design",
                description: "Criação de mockups interativos, definição de paleta de cores, tipografia e componentes visuais.",
                icon: <FaPalette />,
                color: "#8B5CF6",
                tasks: ["Protótipos em alta fidelidade", "Design System", "Componentes reutilizáveis", "Validação com cliente"]
              },
              {
                id: 3,
                phase: "Development",
                title: "Desenvolvimento & Implementação",
                description: "Código limpo, otimizado e seguindo boas práticas. Frontend responsivo e backend robusto.",
                icon: <FaCode />,
                color: "#10B981",
                tasks: ["Código limpo", "Testes unitários", "Performance optimization", "Documentação"]
              },
              {
                id: 4,
                phase: "Testing",
                title: "Testes & QA",
                description: "Testes em múltiplos navegadores, dispositivos e cenários. Correção de bugs e otimizações.",
                icon: <FaShieldAlt />,
                color: "#F59E0B",
                tasks: ["Testes de usabilidade", "Testes de segurança", "Testes de performance", "Relatório de qualidade"]
              },
              {
                id: 5,
                phase: "Deploy",
                title: "Deploy & Monitoramento",
                description: "Lançamento em produção com zero downtime e monitoramento contínuo do sistema.",
                icon: <FaRocket />,
                color: "#EF4444",
                tasks: ["Deploy automático", "Configuração de CDN", "Monitoramento 24/7", "Plano de backup"]
              }
            ].map((item, index) => (
              <motion.div
                key={item.id}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="timeline-marker" style={{ borderColor: item.color }}>
                  <div className="marker-dot" style={{ background: item.color }} />
                </div>

                <div className="timeline-content">
                  <motion.div
                    className="timeline-card"
                    whileHover={{ y: -10, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{ borderTopColor: item.color }}
                  >
                    <div className="timeline-header">
                      <div className="timeline-icon" style={{ color: item.color }}>
                        {item.icon}
                      </div>
                      <div className="timeline-title-wrapper">
                        <span className="timeline-phase">{item.phase}</span>
                        <h3 className="timeline-title">{item.title}</h3>
                      </div>
                    </div>

                    <p className="timeline-description">{item.description}</p>

                    <div className="timeline-tasks">
                      {item.tasks.map((task, i) => (
                        <motion.div
                          key={i}
                          className="task-item"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                        >
                          <FaCheck />
                          <span>{task}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="development-cta"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3>Pronto para começar seu projeto?</h3>
            <p>Vamos trabalhar juntos para transformar sua ideia em realidade</p>
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaRocket />
              Entre em Contato Agora
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Seção Projetos */}
      <section id="projects" className="projects-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Portfolio</span>
            <h2 className="section-title">Projetos em Destaque</h2>
            <p className="section-subtitle">Soluções inovadoras para desafios reais</p>
          </motion.div>

          <div className="projects-grid">
            {developerInfo.projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 50, rotateY: 90 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100 
                }}
                whileHover={{ y: -15, scale: 1.02 }}
              >
                <div className="project-glow" style={{ background: project.color }} />
                
                <div className="project-header">
                  <div className="project-icon" style={{ color: project.color }}>
                    {project.icon}
                  </div>
                  <div className="project-title-wrapper">
                    <h3 className="project-title">{project.name}</h3>
                    <div className="project-meta">
                      <span className="project-year">{project.year}</span>
                      <span className="project-duration">{project.duration}</span>
                      <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="project-tech">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="project-description">{project.description}</p>

                <div className="project-details">
                  <div className="detail-item">
                    <FaUsers />
                    <span>{project.team}</span>
                  </div>
                  <div className="detail-item">
                    <FaBolt />
                    <span>Prioridade {project.priority}</span>
                  </div>
                  <div className="detail-item">
                    <FaCheck />
                    <span>{project.completion}</span>
                  </div>
                </div>

                <div className="project-features">
                  {project.features.map((feature, i) => (
                    <div key={i} className="feature-tag">
                      <FaCheck />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="project-actions">
                  <motion.button 
                    className="btn btn-outline"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/portfolio')}
                  >
                    <FaExpandArrowsAlt />
                    Ver Detalhes
                  </motion.button>
                  <motion.button 
                    className="btn btn-primary"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigate('/portfolio')}
                  >
                    <FaCode />
                    Ver Código
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Planos */}
      <section id="plans" className="plans-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Serviços</span>
            <h2 className="section-title">Planos de Desenvolvimento</h2>
            <p className="section-subtitle">Soluções personalizadas para cada estágio do seu negócio</p>
          </motion.div>

          <div className="plans-container">
            {developerInfo.plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                className={`plan-card ${plan.popular ? 'popular' : ''}`}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100 
                }}
                whileHover={{ y: -10 }}
                onClick={() => setActivePlan(plan.id)}
                animate={{
                  scale: activePlan === plan.id ? 1.05 : 1,
                  boxShadow: activePlan === plan.id 
                    ? '0 25px 50px -12px rgba(6, 95, 70, 0.25)' 
                    : '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                }}
              >
                {plan.popular && (
                  <div className="popular-badge">
                    <FaStar />
                    <span>Mais Popular</span>
                  </div>
                )}

                <div className="plan-header">
                  <div className="plan-category">{plan.category}</div>
                  <div className="plan-icon" style={{ color: plan.color }}>
                    {plan.icon}
                  </div>
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-description">{plan.description}</p>
                  <div className="plan-highlight">{plan.highlight}</div>
                </div>

                <div className="plan-details">
                  <div className="plan-best-for">
                    <h4>Melhor para:</h4>
                    <ul>
                      {plan.bestFor.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="plan-technologies">
                    <h4>Tecnologias:</h4>
                    <p>Inclui:</p>
                    <ul>
                      {plan.technologies.map((tech, i) => (
                        <li key={i}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                  {plan.duration && <span className="duration">{plan.duration}</span>}
                </div>

                <ul className="plan-features">
                  {plan.features.map((feature, i) => (
                    <motion.li 
                      key={i}
                      className="feature-item"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <FaCheck />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.button 
                  className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaRocket />
                  Contratar Agora
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção FAQ */}
      <section id="faq" className="faq-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Dúvidas</span>
            <h2 className="section-title">Perguntas Frequentes</h2>
            <p className="section-subtitle">Tudo o que você precisa saber sobre desenvolvimento de software</p>
          </motion.div>

          <div className="faq-container">
            {developerInfo.faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                className={`faq-item ${openFaqIndex === index ? 'open' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ x: 5 }}
              >
                <div 
                  className="faq-question"
                  onClick={() => toggleFaq(index)}
                >
                  <h3>
                    <span className="faq-number">0{index + 1}</span>
                    {faq.question}
                  </h3>
                  <motion.div
                    animate={{ rotate: openFaqIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {openFaqIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                  </motion.div>
                </div>
                
                <motion.div
                  className="faq-answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ 
                    height: openFaqIndex === index ? 'auto' : 0,
                    opacity: openFaqIndex === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{faq.answer}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Seção Contato */}
      <section id="contact" className="contact-section">
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Contato</span>
            <h2 className="section-title">Vamos Criar Juntos?</h2>
            <p className="section-subtitle">Transforme sua ideia em uma solução digital de alto impacto</p>
          </motion.div>

          <div className="contact-container">
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="contact-header">
                <h3>Entre em Contato</h3>
                <p>Estou pronto para transformar suas ideias em realidade. Vamos conversar sobre seu projeto!</p>
              </div>

              <div className="contact-methods">
                <motion.a 
                  href={`mailto:${developerInfo.contact.email}`}
                  className="contact-method"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="method-icon">
                    <FaEnvelope />
                  </div>
                  <div className="method-content">
                    <span className="method-label">Email</span>
                    <span className="method-value">{developerInfo.contact.email}</span>
                  </div>
                </motion.a>

                <motion.a
                  href={`https://wa.me/5562984317595`}
                  className="contact-method"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="method-icon">
                    <FaWhatsapp />
                  </div>
                  <div className="method-content">
                    <span className="method-label">WhatsApp</span>
                    <span className="method-value">{developerInfo.contact.whatsapp}</span>
                  </div>
                </motion.a>

                <motion.a 
                  href={`https://${developerInfo.contact.linkedin}`}
                  className="contact-method"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="method-icon">
                    <FaLinkedin />
                  </div>
                  <div className="method-content">
                    <span className="method-label">LinkedIn</span>
                    <span className="method-value">Conectar</span>
                  </div>
                </motion.a>

                <motion.a 
                  href={`https://github.com/EmannuelMt}`}
                  className="contact-method"
                  whileHover={{ x: 10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="method-icon">
                    <FaGithub />
                  </div>
                  <div className="method-content">
                    <span className="method-label">GitHub</span>
                    <span className="method-value">Ver Projetos</span>
                  </div>
                </motion.a>
              </div>
            </motion.div>

            <motion.form
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onSubmit={handleContactSubmit}
            >
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nome Completo *</label>
                  <input type="text" id="name" placeholder="Seu nome" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" placeholder="seu@email.com" required />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Assunto</label>
                <input type="text" id="subject" placeholder="Sobre o que gostaria de conversar?" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Mensagem *</label>
                <textarea 
                  id="message" 
                  rows="6" 
                  placeholder="Descreva seu projeto, objetivos, orçamento e prazos..."
                  required
                ></textarea>
              </div>
              
              <motion.button 
                type="submit"
                className="btn btn-primary btn-block"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaPaperPlane />
                Enviar Mensagem
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;