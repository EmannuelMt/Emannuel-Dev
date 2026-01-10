import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, 
  FaTwitter, FaWhatsapp, FaPaperPlane, FaUser, FaSpinner,
  FaCheck, FaArrowRight, FaClock, FaHeadset, FaCalendar,
  FaShieldAlt, FaStar, FaRocket, FaMedal, FaUsers,
  FaChevronDown, FaShareAlt, FaCopy, FaPhoneAlt, FaRegClock
} from 'react-icons/fa';

import './Contact.css';

export default function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    timeline: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [activeSocial, setActiveSocial] = useState(null);
  const [showMap, setShowMap] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [copiedField, setCopiedField] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  
  const formRef = useRef(null);
  const successRef = useRef(null);

  // Efeito para mostrar mapa após carregar
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMap(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Efeito para rolar até sucesso
  useEffect(() => {
    if (submitSuccess && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [submitSuccess]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.2, 
        delayChildren: 0.1,
        when: "beforeChildren"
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
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 }
    },
    tap: {
      scale: 0.95
    }
  };

  const floatingAnimation = {
    initial: { y: 0 },
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Nome é obrigatório';
    } else if (formData.name.length < 2) {
      errors.name = 'Nome muito curto';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email é obrigatório';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email inválido';
    }
    
    if (!formData.projectType) {
      errors.projectType = 'Tipo de projeto é obrigatório';
    }
    
    if (!formData.budget) {
      errors.budget = 'Orçamento é obrigatório';
    }
    
    if (!formData.timeline) {
      errors.timeline = 'Prazo é obrigatório';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Mensagem é obrigatória';
    } else if (formData.message.length < 30) {
      errors.message = 'Descreva melhor seu projeto (mínimo 30 caracteres)';
    }
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Criar mensagem para WhatsApp
      const whatsappMessage = `*Nova solicitação de contato - Emannuel Dev*

👤 *Nome:* ${formData.name}
📧 *Email:* ${formData.email}
🎯 *Tipo de Projeto:* ${formData.projectType}
💰 *Orçamento:* ${formData.budget}
⏰ *Prazo:* ${formData.timeline}
💬 *Mensagem:* ${formData.message}

---
*Enviado através do formulário de contato do site*`;

      // Codificar a mensagem para URL
      const encodedMessage = encodeURIComponent(whatsappMessage);

      // Número do WhatsApp (removendo formatação)
      const whatsappNumber = '5562984317595';

      // Criar URL do WhatsApp
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Abrir WhatsApp em nova aba
      window.open(whatsappUrl, '_blank');

      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        projectType: '',
        budget: '',
        timeline: '',
        message: ''
      });
      setFormErrors({});
      setSelectedService(null);
      setCurrentStep(1);

      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);

    } catch (error) {
      console.error('Erro ao processar formulário:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyToClipboard = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      
      setTimeout(() => {
        setCopiedField(null);
      }, 2000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: 'Email Principal',
      value: 'emannueldevfullstacksolutions@gmail.com',
      action: () => window.location.href = 'mailto:emannueldevfullstacksolutions@gmail.com',
      color: '#059669'
    },
    {
      icon: <FaPhoneAlt />,
      title: 'Telefone',
      value: '+55 (62) 98431-7595',
      action: () => window.location.href = 'tel:+5562984317595',
      color: '#065F46'
    },
    {
      icon: <FaWhatsapp />,
      title: 'WhatsApp',
      value: '+55 (62) 98431-7595',
      action: () => window.open('https://wa.me/5562984317595', '_blank'),
      color: '#065F46'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Localização',
      value: 'Anápolis, GO - Brasil',
      action: null,
      color: '#047857'
    }
  ];

  const socialLinks = [
    { icon: <FaLinkedin />, url: '#', label: 'LinkedIn', color: '#065F46' },
    { icon: <FaGithub />, url: '#', label: 'GitHub', color: '#064E3B' },
    { icon: <FaTwitter />, url: '#', label: 'Twitter', color: '#047857' }
  ];

  const projectTypes = [
    { id: 'landing', label: 'Landing Page', icon: <FaRocket /> },
    { id: 'institutional', label: 'Site Institucional', icon: <FaGlobe /> },
    { id: 'ecommerce', label: 'E-commerce', icon: <FaShoppingCart /> },
    { id: 'system', label: 'Sistema Personalizado', icon: <FaServer /> }
  ];

  const budgets = [
    { id: 'basic', label: 'Até R$ 2.000', description: 'Projetos básicos' },
    { id: 'medium', label: 'R$ 2.000 - R$ 5.000', description: 'Projetos intermediários' },
    { id: 'advanced', label: 'R$ 5.000 - R$ 10.000', description: 'Soluções avançadas' },
    { id: 'enterprise', label: 'Acima de R$ 10.000', description: 'Projetos complexos' }
  ];

  const timelines = [
    { id: 'urgent', label: 'Urgente (1-2 semanas)', icon: <FaRocket /> },
    { id: 'normal', label: 'Normal (3-4 semanas)', icon: <FaRegClock /> },
    { id: 'flexible', label: 'Flexível (1-2 meses)', icon: <FaCalendar /> }
  ];

  const stats = [
    { value: '24h', label: 'Resposta Rápida', icon: <FaClock /> },
    { value: '100%', label: 'Satisfação', icon: <FaStar /> },
    { value: '50+', label: 'Projetos', icon: <FaMedal /> },
    { value: 'Premium', label: 'Suporte', icon: <FaHeadset /> }
  ];

  const steps = [
    { number: 1, title: 'Informações', description: 'Seus dados' },
    { number: 2, title: 'Projeto', description: 'Detalhes do projeto' },
    { number: 3, title: 'Revisão', description: 'Confirme e envie' }
  ];

  return (
    <motion.div 
      className="contato-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Elements */}
      <div className="background-shapes">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className={`shape shape-${i + 1}`}
            variants={floatingAnimation}
            initial="initial"
            animate="animate"
            style={{
              animationDelay: `${i * 0.5}s`,
              background: i % 2 === 0 
                ? 'linear-gradient(135deg, #065F46, #047857)'
                : 'linear-gradient(135deg, #059669, #10B981)',
              opacity: 0.1
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <motion.div 
          className="hero-content" 
          variants={containerVariants} 
          initial="hidden" 
          animate="visible"
        >
          <motion.div 
            className="hero-badge"
            variants={itemVariants}
            whileHover={{ rotate: 5, scale: 1.1 }}
          >
            <FaShieldAlt />
            <span>Desenvolvimento Premium</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="hero-title"
          >
            Vamos Criar Seu
            <span className="gradient-text"> Próximo Sucesso Digital</span>
          </motion.h1>
          
          <motion.p 
            variants={itemVariants} 
            className="subtitle"
          >
            Soluções web personalizadas com tecnologia de ponta, design excepcional 
            e resultados mensuráveis para impulsionar seu negócio.
          </motion.p>
          
          {/* Stats */}
          <motion.div 
            className="hero-stats"
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <h3>{stat.value}</h3>
                  <p>{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          {/* Progress Steps */}
          <motion.div 
            className="progress-steps"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="steps">
              {steps.map((step, index) => (
                <div key={step.number} className={`step ${currentStep >= step.number ? 'active' : ''}`}>
                  <div className="step-circle">
                    {currentStep > step.number ? <FaCheck /> : step.number}
                  </div>
                  <div className="step-info">
                    <span className="step-title">{step.title}</span>
                    <span className="step-description">{step.description}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="step-connector"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="contact-grid">
            {/* Contact Info */}
            <motion.div 
              className="contact-info"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.02 }}
            >
              <div className="info-header">
                <FaHeadset className="header-icon" />
                <h2>Canais de Contato</h2>
                <p>Entre em contato por qualquer um dos canais abaixo</p>
              </div>
              
              <div className="info-items">
                {contactInfo.map((info, index) => (
                  <motion.div 
                    key={index}
                    className="info-item"
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                    whileTap="tap"
                    onClick={info.action}
                    style={{ cursor: info.action ? 'pointer' : 'default' }}
                  >
                    <div 
                      className="info-icon-wrapper"
                      style={{ background: `${info.color}20`, borderColor: info.color }}
                    >
                      <div className="info-icon" style={{ color: info.color }}>
                        {info.icon}
                      </div>
                    </div>
                    
                    <div className="info-content">
                      <h3>{info.title}</h3>
                      <p>{info.value}</p>
                    </div>
                    
                    {info.action && (
                      <motion.button 
                        className="copy-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(info.value, info.title);
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        title="Copiar"
                      >
                        <FaCopy />
                        <AnimatePresence>
                          {copiedField === info.title && (
                            <motion.span 
                              className="copy-success"
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0 }}
                            >
                              Copiado!
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    )}
                  </motion.div>
                ))}
              </div>
              
              {/* Social Links */}
              <div className="social-section">
                <h3>Redes Sociais</h3>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      className="social-link"
                      style={{ '--social-color': social.color }}
                      variants={itemVariants}
                      whileHover={{ 
                        scale: 1.2, 
                        rotate: 5,
                        boxShadow: `0 10px 20px ${social.color}40`
                      }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => setActiveSocial(social.label)}
                      onMouseLeave={() => setActiveSocial(null)}
                      aria-label={social.label}
                    >
                      <div className="social-icon-wrapper">
                        {social.icon}
                      </div>
                      <AnimatePresence>
                        {activeSocial === social.label && (
                          <motion.span 
                            className="social-label"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                          >
                            {social.label}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Quick Contact CTA */}
              <motion.div 
                className="quick-cta"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <FaRocket />
                <div>
                  <h4>Atendimento Imediato</h4>
                  <p>Use o WhatsApp para resposta rápida</p>
                </div>
                <motion.button
                  className="whatsapp-button"
                  onClick={() => window.open('https://wa.me/5562984317595', '_blank')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ background: '#065F46' }}
                >
                  <FaWhatsapp />
                  <span>WhatsApp</span>
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.form 
              ref={formRef}
              className="contact-form"
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              onSubmit={handleSubmit}
            >
              <div className="form-header">
                <div className="form-icon">
                  <FaPaperPlane />
                </div>
                <div>
                  <h2>Solicite um Orçamento</h2>
                  <p>Preencha o formulário e receba uma proposta personalizada</p>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div 
                    ref={successRef}
                    key="success"
                    className="success-message"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <div className="success-icon">
                      <FaCheck />
                    </div>
                    <h3>Solicitação Enviada!</h3>
                    <p>Recebemos seus dados e entraremos em contato em até 24 horas.</p>
                    <motion.button
                      className="new-message-button"
                      onClick={() => setSubmitSuccess(false)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaPaperPlane />
                      <span>Nova Solicitação</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="form"
                    className="form-fields"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Step 1: Personal Info */}
                    {currentStep === 1 && (
                      <motion.div 
                        className="form-step"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                      >
                        <div className="step-indicator">
                          <span>Passo 1 de 3</span>
                          <h3>Informações Pessoais</h3>
                        </div>
                        
                        <div className="form-group">
                          <div className="input-group">
                            <FaUser className="input-icon" />
                            <input
                              type="text"
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              placeholder="Seu nome completo"
                              className={formErrors.name ? 'error' : ''}
                            />
                            <label htmlFor="name">Nome Completo *</label>
                          </div>
                          {formErrors.name && (
                            <motion.span 
                              className="error-message"
                              initial={{ opacity: 0, y: -10 }}
                              animate={{ opacity: 1, y: 0 }}
                            >
                              {formErrors.name}
                            </motion.span>
                          )}
                        </div>

                        <div className="form-group">
                          <div className="input-group">
                            <FaEnvelope className="input-icon" />
                            <input
                              type="email"
                              id="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              placeholder="seu@email.com"
                              className={formErrors.email ? 'error' : ''}
                            />
                            <label htmlFor="email">Email *</label>
                          </div>
                          {formErrors.email && (
                            <motion.span className="error-message">
                              {formErrors.email}
                            </motion.span>
                          )}
                        </div>

                        <motion.button
                          type="button"
                          className="next-step-button"
                          onClick={() => setCurrentStep(2)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <span>Próximo</span>
                          <FaArrowRight />
                        </motion.button>
                      </motion.div>
                    )}

                    {/* Step 2: Project Details */}
                    {currentStep === 2 && (
                      <motion.div 
                        className="form-step"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                      >
                        <div className="step-header">
                          <motion.button 
                            type="button" 
                            className="back-button"
                            onClick={() => setCurrentStep(1)}
                            whileHover={{ x: -5 }}
                          >
                            ← Voltar
                          </motion.button>
                          <div className="step-indicator">
                            <span>Passo 2 de 3</span>
                            <h3>Detalhes do Projeto</h3>
                          </div>
                        </div>
                        
                        <div className="form-group">
                          <label>Tipo de Projeto *</label>
                          <div className="options-grid">
                            {projectTypes.map((type) => (
                              <label key={type.id} className="option-card">
                                <input
                                  type="radio"
                                  name="projectType"
                                  value={type.id}
                                  checked={formData.projectType === type.id}
                                  onChange={handleChange}
                                  className="visually-hidden"
                                />
                                <div className="option-content">
                                  <div className="option-icon">{type.icon}</div>
                                  <span className="option-label">{type.label}</span>
                                </div>
                              </label>
                            ))}
                          </div>
                          {formErrors.projectType && (
                            <motion.span className="error-message">
                              {formErrors.projectType}
                            </motion.span>
                          )}
                        </div>

                        <div className="form-group">
                          <label>Orçamento Previsto *</label>
                          <div className="options-grid">
                            {budgets.map((budget) => (
                              <label key={budget.id} className="option-card">
                                <input
                                  type="radio"
                                  name="budget"
                                  value={budget.id}
                                  checked={formData.budget === budget.id}
                                  onChange={handleChange}
                                  className="visually-hidden"
                                />
                                <div className="option-content">
                                  <span className="option-label">{budget.label}</span>
                                  <span className="option-description">{budget.description}</span>
                                </div>
                              </label>
                            ))}
                          </div>
                          {formErrors.budget && (
                            <motion.span className="error-message">
                              {formErrors.budget}
                            </motion.span>
                          )}
                        </div>

                        <div className="form-group">
                          <label>Prazo Desejado *</label>
                          <div className="options-grid">
                            {timelines.map((timeline) => (
                              <label key={timeline.id} className="option-card">
                                <input
                                  type="radio"
                                  name="timeline"
                                  value={timeline.id}
                                  checked={formData.timeline === timeline.id}
                                  onChange={handleChange}
                                  className="visually-hidden"
                                />
                                <div className="option-content">
                                  <div className="option-icon">{timeline.icon}</div>
                                  <span className="option-label">{timeline.label}</span>
                                </div>
                              </label>
                            ))}
                          </div>
                          {formErrors.timeline && (
                            <motion.span className="error-message">
                              {formErrors.timeline}
                            </motion.span>
                          )}
                        </div>

                        <div className="form-actions">
                          <motion.button
                            type="button"
                            className="secondary-button"
                            onClick={() => setCurrentStep(1)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Voltar
                          </motion.button>
                          <motion.button
                            type="button"
                            className="primary-button"
                            onClick={() => setCurrentStep(3)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <span>Revisar</span>
                            <FaArrowRight />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3: Review & Submit */}
                    {currentStep === 3 && (
                      <motion.div 
                        className="form-step"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                      >
                        <div className="step-header">
                          <motion.button 
                            type="button" 
                            className="back-button"
                            onClick={() => setCurrentStep(2)}
                            whileHover={{ x: -5 }}
                          >
                            ← Voltar
                          </motion.button>
                          <div className="step-indicator">
                            <span>Passo 3 de 3</span>
                            <h3>Revisão e Envio</h3>
                          </div>
                        </div>
                        
                        <div className="review-section">
                          <div className="review-item">
                            <span className="review-label">Nome:</span>
                            <span className="review-value">{formData.name}</span>
                          </div>
                          <div className="review-item">
                            <span className="review-label">Email:</span>
                            <span className="review-value">{formData.email}</span>
                          </div>
                          <div className="review-item">
                            <span className="review-label">Tipo de Projeto:</span>
                            <span className="review-value">
                              {projectTypes.find(t => t.id === formData.projectType)?.label || 'Não informado'}
                            </span>
                          </div>
                          <div className="review-item">
                            <span className="review-label">Orçamento:</span>
                            <span className="review-value">
                              {budgets.find(b => b.id === formData.budget)?.label || 'Não informado'}
                            </span>
                          </div>
                          <div className="review-item">
                            <span className="review-label">Prazo:</span>
                            <span className="review-value">
                              {timelines.find(t => t.id === formData.timeline)?.label || 'Não informado'}
                            </span>
                          </div>
                        </div>

                        <div className="form-group">
                          <label>Mensagem Adicional</label>
                          <div className="textarea-group">
                            <textarea
                              id="message"
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              rows="4"
                              placeholder="Descreva seu projeto com mais detalhes..."
                              className={formErrors.message ? 'error' : ''}
                            />
                            <div className="character-count">
                              {formData.message.length}/500 caracteres
                            </div>
                          </div>
                          {formErrors.message && (
                            <motion.span className="error-message">
                              {formErrors.message}
                            </motion.span>
                          )}
                        </div>

                        <div className="privacy-notice">
                          <FaShieldAlt />
                          <p>
                            Seus dados estão protegidos e serão usados apenas para contato sobre seu projeto.
                          </p>
                        </div>

                        <motion.button
                          type="submit"
                          className="submit-button"
                          disabled={isSubmitting}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {isSubmitting ? (
                            <>
                              <FaSpinner className="spinner" />
                              <span>Enviando...</span>
                            </>
                          ) : (
                            <>
                              <FaPaperPlane />
                              <span>Enviar Solicitação</span>
                            </>
                          )}
                        </motion.button>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <motion.div 
            className="map-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <FaMapMarkerAlt className="map-icon" />
            <h2>Nossa Localização</h2>
            <p>Atendemos clientes em todo o Brasil remotamente</p>
          </motion.div>
          
          <AnimatePresence>
            {showMap && (
              <motion.div 
                className="map-container"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
              >
                <iframe
                  title="Google Maps - Anápolis GO"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122287.57439556559!2d-48.98708384648321!3d-16.32665909994205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935ea5d3c5a6355d%3A0x4d94a35d2494b0e8!2sAn%C3%A1polis%2C%20GO!5e0!3m2!1spt-BR!2sbr!4v1704834560128!5m2!1spt-BR!2sbr"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: '20px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                
                <div className="map-overlay">
                  <div className="location-info">
                    <FaMapMarkerAlt />
                    <div>
                      <h4>Base Operacional</h4>
                      <p>Anápolis, GO - Brasil</p>
                      <small>Atendimento remoto em todo o território nacional</small>
                    </div>
                  </div>
                  <motion.button
                    className="directions-button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open('https://maps.google.com/?q=Anápolis+GO', '_blank')}
                  >
                    <FaShareAlt />
                    <span>Ver Rotas</span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Business Hours */}
          <motion.div 
            className="business-hours"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <FaRegClock />
            <div>
              <h4>Horário de Atendimento</h4>
              <p>Segunda a Sexta: 9h às 18h</p>
              <p>Sábado: 9h às 12h</p>
              <small>Resposta por email em até 24 horas úteis</small>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2>Pronto para Transformar Sua Ideia em Realidade?</h2>
            <p>Entre em contato agora e vamos criar algo incrível juntos!</p>
            <div className="cta-buttons">
              <motion.a
                href="https://wa.me/5562984317595"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-cta"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaWhatsapp />
                <span>WhatsApp Direto</span>
              </motion.a>
              <motion.button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="email-cta"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaEnvelope />
                <span>Enviar Email</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}

// Componentes auxiliares
const FaGlobe = () => <span>🌐</span>;
const FaShoppingCart = () => <span>🛒</span>;
const FaServer = () => <span>⚙️</span>;