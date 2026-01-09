import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

export default function Contato() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Aqui você pode implementar o envio do formulário
    alert('Mensagem enviada com sucesso!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <motion.div 
      className="contato-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Hero Section */}
      <section className="hero-section">
        <motion.div className="hero-content" variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1 variants={itemVariants}>Contato</motion.h1>
          <motion.p variants={itemVariants} className="subtitle">
            Vamos conversar sobre seu projeto
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <motion.div className="container" variants={containerVariants} initial="hidden" animate="visible">
          <div className="contact-grid">
            {/* Contact Info */}
            <motion.div className="contact-info" variants={itemVariants}>
              <h2>Informações de Contato</h2>
              
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div>
                  <h3>Email</h3>
                  <p>emannuel@example.com</p>
                </div>
              </div>

              <div className="info-item">
                <FaPhone className="info-icon" />
                <div>
                  <h3>Telefone</h3>
                  <p>(11) 98765-4321</p>
                </div>
              </div>

              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div>
                  <h3>Localização</h3>
                  <p>São Paulo, SP - Brasil</p>
                </div>
              </div>

              <h3 style={{ marginTop: '2rem' }}>Redes Sociais</h3>
              <div className="social-links">
                <a href="#" className="social-link"><FaLinkedin /></a>
                <a href="#" className="social-link"><FaGithub /></a>
                <a href="#" className="social-link"><FaTwitter /></a>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form className="contact-form" variants={itemVariants} onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Assunto</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Assunto da mensagem"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Mensagem</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Sua mensagem aqui..."
                ></textarea>
              </div>

              <motion.button 
                type="submit"
                className="submit-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enviar Mensagem
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="map-section">
        <motion.div className="container" variants={containerVariants} initial="hidden" animate="visible">
          <motion.h2 variants={itemVariants}>Localização</motion.h2>
          <motion.div variants={itemVariants} className="map-placeholder">
            <p>Mapa será adicionado aqui</p>
          </motion.div>
        </motion.div>
      </section>
    </motion.div>
  );
}
