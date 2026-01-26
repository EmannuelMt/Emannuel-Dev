import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaHeart, 
  FaWhatsapp, FaArrowUp, FaCode, FaRocket,
  FaRegClock, FaShieldAlt, FaAward, FaCrown,
  FaExternalLinkAlt, FaCheck, FaPaperPlane,
  FaPhoneAlt, FaMapMarkerAlt, FaStar,
  FaChevronRight, FaGlobeAmericas, FaLaptopCode,
  FaUsers, FaLightbulb, FaChartLine,
  FaBuilding, FaRss, FaLock, FaBolt
} from 'react-icons/fa';
import { SiNextdotjs, SiReact, SiNodedotjs, SiTypescript, SiTailwindcss } from 'react-icons/si';
import './Footer.css';

// Componente de Tech Badge
const TechBadge = ({ icon: Icon, label, color }) => (
  <motion.div 
    className="tech-badge"
    style={{ '--badge-color': color }}
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: Math.random() * 0.5 }}
    whileHover={{ 
      scale: 1.1, 
      y: -5,
      transition: { type: "spring", stiffness: 300 }
    }}
  >
    <Icon className="tech-icon" />
    <span className="tech-label">{label}</span>
  </motion.div>
);

// Componente de Progress Bar
const ScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(currentProgress);
    };

    window.addEventListener('scroll', updateScrollProgress);
    return () => window.removeEventListener('scroll', updateScrollProgress);
  }, []);

  return (
    <div className="scroll-progress-container">
      <div className="scroll-progress-track">
        <motion.div 
          className="scroll-progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ type: "spring", damping: 25 }}
        />
      </div>
    </div>
  );
};

// Componente de Newsletter Modal
const NewsletterModal = ({ isOpen, onClose, onSubmit }) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSuccess(true);
    onSubmit(email);
    setEmail('');
    
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="newsletter-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="newsletter-modal"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose}>
              &times;
            </button>
            
            <div className="modal-content">
              <motion.div 
                className="modal-icon"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <FaPaperPlane />
              </motion.div>
              
              <h3 className="modal-title">Inscreva-se na Newsletter</h3>
              <p className="modal-description">
                Receba insights exclusivos sobre tecnologia e desenvolvimento
              </p>
              
              <form onSubmit={handleSubmit} className="modal-form">
                <div className="modal-input-group">
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="modal-input"
                  />
                  <motion.button 
                    type="submit"
                    className="modal-submit-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Enviando...' : 'Inscrever'}
                  </motion.button>
                </div>
              </form>
              
              {isSuccess && (
                <motion.div 
                  className="success-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaCheck /> Inscrição realizada com sucesso!
                </motion.div>
              )}
              
              <p className="modal-disclaimer">
                <FaLock /> Seus dados estão seguros conosco
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeHover, setActiveHover] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    const footer = document.querySelector('.footer');
    if (footer) observer.observe(footer);
    
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const handleNewsletterSubmit = (email) => {
    console.log('Newsletter subscription:', email);
  };

  const quickLinks = [
    { 
      label: 'Início', 
      href: '#home', 
      icon: <FaRocket />,
      description: 'Voltar ao topo'
    },
    { 
      label: 'Serviços', 
      href: '#services', 
      icon: <FaCode />,
      description: 'Nossas soluções'
    },
    { 
      label: 'Projetos', 
      href: '#projects', 
      icon: <FaAward />,
      description: 'Portfólio completo'
    },
    { 
      label: 'Sobre', 
      href: '#about', 
      icon: <FaBuilding />,
      description: 'Nossa história'
    },
    { 
      label: 'Contato', 
      href: '#contact', 
      icon: <FaEnvelope />,
      description: 'Fale conosco'
    }
  ];

  const services = [
    { 
      name: 'Desenvolvimento Full-Stack', 
      icon: <FaCode />,
      tech: 'React · Node · TypeScript'
    },
    { 
      name: 'Sistemas Personalizados', 
      icon: <FaLightbulb />,
      tech: 'Soluções sob medida'
    },
    { 
      name: 'E-commerce', 
      icon: <FaGlobeAmericas />,
      tech: 'Lojas virtuais completas'
    },
    { 
      name: 'Consultoria', 
      icon: <FaChartLine />,
      tech: 'Estratégia e performance'
    }
  ];

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      text: 'contato@emannueldev.com',
      href: 'mailto:contato@emannueldev.com',
      label: 'Email profissional'
    },
    {
      icon: <FaWhatsapp />,
      text: '+55 (62) 98431-7595',
      href: 'https://wa.me/5562984317595',
      label: 'WhatsApp direto'
    },
    {
      icon: <FaMapMarkerAlt />,
      text: 'Goiânia, Goiás',
      href: '#location',
      label: 'Localização'
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      href: 'https://github.com/emannuelmatos',
      username: '@emannuelmatos'
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/emannuelmatos',
      username: 'in/emannuelmatos'
    },
    {
      icon: <FaWhatsapp />,
      label: 'WhatsApp',
      href: 'https://wa.me/5562984317595',
      username: '+55 62 98431-7595'
    }
  ];

  const techStack = [
    { icon: SiReact, label: 'React', color: '#61DAFB' },
    { icon: SiNextdotjs, label: 'Next.js', color: '#FFFFFF' },
    { icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
    { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
    { icon: SiTailwindcss, label: 'Tailwind', color: '#06B6D4' }
  ];

  const stats = [
    { value: '50+', label: 'Projetos', icon: <FaAward /> },
    { value: '100%', label: 'Satisfação', icon: <FaStar /> },
    { value: '24/7', label: 'Suporte', icon: <FaRegClock /> },
    { value: '5+', label: 'Anos Exp', icon: <FaChartLine /> }
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.15,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
      scale: 0.95 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  return (
    <>
      <ScrollProgress />
      
      <motion.footer 
        className="footer"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={footerVariants}
      >
        {/* Decorative Elements */}
        <div className="footer-gradient-overlay" />
        <div className="footer-grid-pattern" />
        
        {/* Main Footer Content */}
        <div className="footer-main-content">
          <div className="container">
            <div className="footer-grid">
              {/* Brand Column */}
              <motion.div 
                className="footer-brand-column"
                variants={itemVariants}
                whileHover="hover"
                variants={cardHoverVariants}
              >
                <div className="brand-header">
                  <motion.div 
                    className="brand-logo-container"
                    whileHover={{ rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="brand-logo-badge">
                      <FaCrown />
                    </div>
                    <h3 className="brand-name">
                      Emannuel<span className="brand-name-highlight">Dev</span>
                    </h3>
                  </motion.div>
                  
                  <p className="brand-tagline">
                    Soluções digitais premium com foco em performance e experiência
                  </p>
                </div>
                
                <div className="brand-tech-stack">
                  <h4 className="tech-stack-title">Tech Stack</h4>
                  <div className="tech-stack-grid">
                    {techStack.map((tech, index) => (
                      <TechBadge key={index} {...tech} />
                    ))}
                  </div>
                </div>
                
                <div className="brand-stats">
                  {stats.map((stat, index) => (
                    <motion.div 
                      key={index}
                      className="stat-item"
                      whileHover={{ scale: 1.05 }}
                      variants={itemVariants}
                    >
                      <div className="stat-icon">
                        {stat.icon}
                      </div>
                      <div className="stat-content">
                        <span className="stat-value">{stat.value}</span>
                        <span className="stat-label">{stat.label}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Links Column */}
              <motion.div 
                className="footer-links-column"
                variants={itemVariants}
              >
                <h4 className="column-title">
                  <FaBolt className="title-icon" />
                  Navegação
                </h4>
                
                <ul className="nav-links">
                  {quickLinks.map((link, index) => (
                    <motion.li 
                      key={index}
                      className="nav-link-item"
                      onHoverStart={() => setActiveHover(index)}
                      onHoverEnd={() => setActiveHover(null)}
                      whileHover={{ x: 10 }}
                    >
                      <a 
                        href={link.href}
                        className="nav-link"
                        aria-label={link.description}
                      >
                        <motion.div 
                          className="link-icon-wrapper"
                          animate={{ 
                            rotate: activeHover === index ? 10 : 0,
                            scale: activeHover === index ? 1.2 : 1
                          }}
                        >
                          {link.icon}
                        </motion.div>
                        <div className="link-content">
                          <span className="link-text">{link.label}</span>
                          <span className="link-description">{link.description}</span>
                        </div>
                        <motion.div 
                          className="link-chevron"
                          animate={{ 
                            x: activeHover === index ? 5 : 0,
                            opacity: activeHover === index ? 1 : 0.5
                          }}
                        >
                          <FaChevronRight />
                        </motion.div>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {/* Services Column */}
              <motion.div 
                className="footer-services-column"
                variants={itemVariants}
              >
                <h4 className="column-title">
                  <FaCode className="title-icon" />
                  Serviços
                </h4>
                
                <div className="services-grid">
                  {services.map((service, index) => (
                    <motion.div 
                      key={index}
                      className="service-card"
                      variants={itemVariants}
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: 'rgba(16, 185, 129, 0.1)'
                      }}
                    >
                      <div className="service-icon">
                        {service.icon}
                      </div>
                      <div className="service-content">
                        <h5 className="service-name">{service.name}</h5>
                        <p className="service-tech">{service.tech}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.button 
                  className="cta-button"
                  onClick={openModal}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)'
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaRss className="cta-icon" />
                  <span>Solicitar Orçamento</span>
                </motion.button>
              </motion.div>

              {/* Contact Column */}
              <motion.div 
                className="footer-contact-column"
                variants={itemVariants}
              >
                <h4 className="column-title">
                  <FaEnvelope className="title-icon" />
                  Contato
                </h4>
                
                <div className="contact-info-grid">
                  {contactInfo.map((info, index) => (
                    <motion.a 
                      key={index}
                      href={info.href}
                      className="contact-item"
                      target={info.href.includes('http') ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      variants={itemVariants}
                      whileHover={{ 
                        x: 5,
                        backgroundColor: 'rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      <div className="contact-icon">
                        {info.icon}
                      </div>
                      <div className="contact-content">
                        <span className="contact-text">{info.text}</span>
                        <span className="contact-label">{info.label}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
                
                <div className="social-section">
                  <h5 className="social-title">Conecte-se</h5>
                  <div className="social-links">
                    {socialLinks.map((social, index) => (
                      <motion.a
                        key={index}
                        href={social.href}
                        className="social-link"
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={itemVariants}
                        whileHover={{ 
                          scale: 1.1,
                          y: -5
                        }}
                      >
                        <div className="social-icon">
                          {social.icon}
                        </div>
                        <div className="social-content">
                          <span className="social-platform">{social.label}</span>
                          <span className="social-username">{social.username}</span>
                        </div>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom-bar">
          <div className="container">
            <div className="bottom-content">
              <motion.div 
                className="copyright"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="copyright-year">© {new Date().getFullYear()}</span>
                <span className="copyright-name">Emannuel Dev Solutions</span>
                <span className="copyright-rights">Todos os direitos reservados</span>
              </motion.div>
              
              <div className="bottom-links">
                <a href="/privacy" className="bottom-link">Privacidade</a>
                <span className="link-separator">•</span>
                <a href="/terms" className="bottom-link">Termos</a>
                <span className="link-separator">•</span>
                <a href="/cookies" className="bottom-link">Cookies</a>
              </div>
              
              <motion.div 
                className="made-with-love"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.05 }}
              >
                <span>Feito com</span>
                <motion.span 
                  className="heart"
                  animate={{ 
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ 
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut"
                  }}
                >
                  <FaHeart />
                </motion.span>
                <span>por Emannuel</span>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Back to Top */}
        <motion.button 
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Voltar ao topo"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: isVisible ? 1 : 0,
            y: isVisible ? 0 : 20
          }}
          whileHover={{ 
            scale: 1.1,
            boxShadow: '0 10px 30px rgba(16, 185, 129, 0.4)'
          }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.div 
            className="arrow-container"
            animate={{ 
              y: [0, -5, 0],
            }}
            transition={{ 
              repeat: Infinity,
              duration: 2,
              ease: "easeInOut"
            }}
          >
            <FaArrowUp className="arrow-icon" />
          </motion.div>
        </motion.button>
      </motion.footer>

      <NewsletterModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleNewsletterSubmit}
      />
    </>
  );
}