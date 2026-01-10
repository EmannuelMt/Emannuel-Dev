import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaGithub, FaLinkedin, FaEnvelope, FaHeart, 
  FaWhatsapp, FaArrowUp, FaCode, FaRocket,
  FaRegClock, FaShieldAlt, FaAward, FaCrown
} from 'react-icons/fa';
import logo from '../../assets/images/logo.png';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log('Subscribed:', email);
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const quickLinks = [
    { label: 'Início', href: '#hero', icon: <FaRocket /> },
    { label: 'Sobre', href: '#sobre', icon: <FaCode /> },
    { label: 'Serviços', href: '#servicos', icon: <FaCrown /> },
    { label: 'Portfólio', href: '#portfolio', icon: <FaAward /> },
    { label: 'Contato', href: '#contato', icon: <FaEnvelope /> }
  ];

  const services = [
    'Desenvolvimento Web Full-Stack',
    'Sistemas Personalizados',
    'Landing Pages Premium',
    'E-commerce Completo',
    'Manutenção & Suporte',
    'Consultoria Técnica'
  ];

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      text: 'emannueldevfullstacksolutions@gmail.com',
      href: 'mailto:emannueldevfullstacksolutions@gmail.com'
    },
    {
      icon: <FaWhatsapp />,
      text: '(62) 98431-7595',
      href: 'https://wa.me/5562984317595'
    }
  ];

  const socialLinks = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      href: 'https://github.com',
      color: '#181717'
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      color: '#0A66C2'
    },
    {
      icon: <FaWhatsapp />,
      label: 'WhatsApp',
      href: 'https://wa.me/5562984317595',
      color: '#25D366'
    }
  ];

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.footer 
      className="footer"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={footerVariants}
    >
      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="container">
          <motion.div className="newsletter-content" variants={itemVariants}>
            <div className="newsletter-icon">
              <FaEnvelope />
            </div>
            <div className="newsletter-text">
              <h3>Receba Novidades Exclusivas</h3>
              <p>Inscreva-se para receber dicas de tecnologia e ofertas especiais</p>
            </div>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Seu melhor email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <motion.button 
                  type="submit"
                  className="subscribe-btn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isSubscribed ? 'Inscrito!' : 'Inscrever'}
                </motion.button>
              </div>
              <p className="privacy-note">
                <FaShieldAlt /> Seu email está seguro. Sem spam.
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Section */}
            <motion.div className="footer-brand" variants={itemVariants}>
              <div className="brand-logo">
                <img src={logo} alt="Emannuel Dev Full Stack Solutions" />
                <div className="logo-badge">
                  <FaCrown />
                  <span>Premium</span>
                </div>
              </div>
              <p className="brand-tagline">
                Transformando ideias em realidade digital com excelência técnica 
                e soluções inovadoras.
              </p>
              <div className="brand-stats">
                <div className="stat">
                  <FaAward />
                  <div>
                    <span className="stat-number">50+</span>
                    <span className="stat-label">Projetos</span>
                  </div>
                </div>
                <div className="stat">
                  <FaRegClock />
                  <div>
                    <span className="stat-number">24h</span>
                    <span className="stat-label">Suporte</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div className="footer-links" variants={itemVariants}>
              <h4 className="section-title">
                <FaRocket />
                <span>Navegação Rápida</span>
              </h4>
              <ul className="links-list">
                {quickLinks.map((link, index) => (
                  <motion.li 
                    key={index}
                    whileHover={{ x: 5 }}
                    onHoverStart={() => setHoveredLink(index)}
                    onHoverEnd={() => setHoveredLink(null)}
                  >
                    <a href={link.href}>
                      <span className="link-icon">{link.icon}</span>
                      <span className="link-text">{link.label}</span>
                      {hoveredLink === index && (
                        <motion.span 
                          className="link-hover"
                          layoutId="hover"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div className="footer-services" variants={itemVariants}>
              <h4 className="section-title">
                <FaCode />
                <span>Serviços Premium</span>
              </h4>
              <ul className="services-list">
                {services.map((service, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                  >
                    <span className="service-bullet">•</span>
                    {service}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact & Social */}
            <motion.div className="footer-contact" variants={itemVariants}>
              <h4 className="section-title">
                <FaEnvelope />
                <span>Contato Direto</span>
              </h4>
              
              <div className="contact-info">
                {contactInfo.map((info, index) => (
                  <a 
                    key={index}
                    href={info.href}
                    className="contact-item"
                    target={info.href.includes('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                  >
                    <div className="contact-icon">{info.icon}</div>
                    <span>{info.text}</span>
                  </a>
                ))}
              </div>

              <div className="social-section">
                <h5>Conecte-se Comigo</h5>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.href}
                      className="social-link"
                      style={{ '--social-color': social.color }}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ 
                        y: -5,
                        scale: 1.1,
                        boxShadow: `0 10px 20px ${social.color}40`
                      }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <div className="social-icon-wrapper">
                        {social.icon}
                      </div>
                      <span className="social-label">{social.label}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content">
            <motion.p 
              className="copyright"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              &copy; 2024 Emannuel Dev Full Stack Solutions. Todos os direitos reservados.
            </motion.p>
            
            <div className="bottom-links">
              <a href="/politica-de-privacidade">Política de Privacidade</a>
              <span className="divider">•</span>
              <a href="/termos-de-uso">Termos de Uso</a>
              <span className="divider">•</span>
              <a href="/faq">FAQ</a>
            </div>
            
            <motion.p 
              className="made-with"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <span>Feito com</span>
              <motion.span 
                className="heart-container"
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.5,
                  ease: "easeInOut"
                }}
              >
                <FaHeart className="heart-icon" />
              </motion.span>
              <span>, código limpo e café premium</span>
            </motion.p>
          </div>
          
          {/* Back to Top Button */}
          <motion.button 
            className="back-to-top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <FaArrowUp />
            <span>Voltar ao Topo</span>
          </motion.button>
        </div>
      </div>

      {/* Watermark */}
      <div className="watermark">
        <span>Emannuel Matos</span>
        <span className="separator">•</span>
        <span>Full Stack Developer</span>
        <span className="separator">•</span>
        <span>Soluções Digitais</span>
      </div>
    </motion.footer>
  );
}