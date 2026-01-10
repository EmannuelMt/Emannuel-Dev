import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaHome,
  FaArrowLeft,
  FaSearch,
  FaExclamationTriangle,
  FaRocket,
  FaCode,
  FaCoffee
} from 'react-icons/fa';
import './NotFound.css';
import './NotFound.css';

const NotFound = () => {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const floatingIcons = [
    { icon: <FaCode />, delay: 0, color: '#61dafb' },
    { icon: <FaRocket />, delay: 0.5, color: '#10b981' },
    { icon: <FaCoffee />, delay: 1, color: '#f59e0b' },
  ];

  return (
    <div className="notfound-container">
      <motion.div
        className="notfound-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Floating Icons Background */}
        <div className="floating-elements">
          {floatingIcons.map((item, index) => (
            <motion.div
              key={index}
              className="floating-icon"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 4,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{ color: item.color }}
            >
              {item.icon}
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <motion.div className="error-section" variants={itemVariants}>
          <motion.div
            className="error-code"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 10,
              delay: 0.3
            }}
          >
            404
          </motion.div>

          <motion.div className="error-icon" variants={itemVariants}>
            <FaExclamationTriangle />
          </motion.div>

          <motion.h1 className="error-title" variants={itemVariants}>
            Página não encontrada
          </motion.h1>

          <motion.p className="error-description" variants={itemVariants}>
            Ops! A página que você está procurando não existe ou foi movida.
            <br />
            Vamos te ajudar a encontrar o que precisa.
          </motion.p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div className="actions-section" variants={itemVariants}>
          <motion.button
            className="btn btn-primary"
            onClick={() => navigate('/')}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaHome />
            <span>Voltar ao Início</span>
          </motion.button>

          <motion.button
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft />
            <span>Página Anterior</span>
          </motion.button>
        </motion.div>

        {/* Search Section */}
        <motion.div className="search-section" variants={itemVariants}>
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="O que você está procurando?"
              className="search-input"
              onFocus={(e) => e.target.select()}
            />
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div className="quick-links" variants={itemVariants}>
          <h3>Páginas Populares</h3>
          <div className="links-grid">
            <motion.a
              href="/"
              className="link-card"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaHome />
              <span>Home</span>
            </motion.a>

            <motion.a
              href="/sobre"
              className="link-card"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaCode />
              <span>Sobre</span>
            </motion.a>

            <motion.a
              href="/servicos"
              className="link-card"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaRocket />
              <span>Serviços</span>
            </motion.a>

            <motion.a
              href="/portfolio"
              className="link-card"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaCoffee />
              <span>Portfólio</span>
            </motion.a>

            <motion.a
              href="/contato"
              className="link-card"
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSearch />
              <span>Contato</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Footer Message */}
        <motion.div className="footer-message" variants={itemVariants}>
          <p>
            Se você acredita que isso é um erro, entre em contato conosco.
            <br />
            Estamos sempre melhorando nossa plataforma! 🚀
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;