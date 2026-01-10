import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTools, FaTimes, FaExclamationTriangle } from 'react-icons/fa';
import './DevelopmentModal.css';

const DevelopmentModal = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verificar se o modal já foi mostrado nesta sessão
    const hasShownModal = sessionStorage.getItem('developmentModalShown');

    if (!hasShownModal) {
      // Pequeno delay para mostrar o modal após o carregamento da página
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // Marcar que o modal foi mostrado nesta sessão
    sessionStorage.setItem('developmentModalShown', 'true');
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="development-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleBackdropClick}
        >
          <motion.div
            className="development-modal"
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 25,
              duration: 0.4
            }}
          >
            <div className="modal-header">
              <div className="modal-icon">
                <FaTools />
              </div>
              <button
                className="modal-close"
                onClick={handleClose}
                aria-label="Fechar modal"
              >
                <FaTimes />
              </button>
            </div>

            <div className="modal-content">
              <div className="modal-warning">
                <FaExclamationTriangle />
                <span>Site em Desenvolvimento</span>
              </div>

              <h2>🚧 Em Construção 🚧</h2>

              <p>
                Olá! Bem-vindo ao meu portfólio digital.
              </p>

              <p>
                Este site ainda está em desenvolvimento ativo. Algumas funcionalidades
                podem não estar completamente implementadas ou podem apresentar
                comportamentos inesperados.
              </p>

              <div className="modal-features">
                <h3>O que você pode esperar:</h3>
                <ul>
                  <li>✅ Design responsivo e moderno</li>
                  <li>✅ Apresentação de projetos e serviços</li>
                  <li>✅ Formulário de contato funcional</li>
                  <li>🔄 Melhorias contínuas em andamento</li>
                  <li>🔄 Novas funcionalidades sendo adicionadas</li>
                </ul>
              </div>

              <p className="modal-footer-text">
                Agradeço sua visita e paciência! Se encontrar algum problema ou
                tiver sugestões, entre em contato através do formulário de contato.
              </p>
            </div>

            <div className="modal-actions">
              <motion.button
                className="modal-btn primary"
                onClick={handleClose}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Entendi, continuar navegando
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DevelopmentModal;