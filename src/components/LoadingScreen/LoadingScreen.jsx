import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaCode,
  FaRocket,
  FaCoffee,
  FaTerminal,
  FaServer,
  FaDatabase,
  FaGlobe,
  FaMobileAlt,
  FaPalette,
  FaBolt
} from 'react-icons/fa';
import './LoadingScreen.css';

const LoadingScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState(0);

  const loadingTexts = [
    "Inicializando aplicação...",
    "Carregando componentes...",
    "Conectando aos serviços...",
    "Preparando interface...",
    "Quase pronto..."
  ];

  const icons = [
    <FaCode />,
    <FaRocket />,
    <FaCoffee />,
    <FaTerminal />,
    <FaServer />,
    <FaDatabase />,
    <FaGlobe />,
    <FaMobileAlt />,
    <FaPalette />,
    <FaBolt />
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onLoadingComplete();
          }, 500);
          return 100;
        }

        // Aumenta o progresso de forma não linear para parecer mais realista
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 100);
      });
    }, 200);

    // Muda o texto de loading periodicamente
    const textInterval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % loadingTexts.length);
    }, 800);

    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="loading-screen"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="loading-container">
          {/* Logo/Brand */}
          <motion.div
            className="loading-logo"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
              delay: 0.2
            }}
          >
            <div className="logo-icon">
              <FaCode />
            </div>
            <h1>Emannuel Dev</h1>
            <p>Full Stack Solutions</p>
          </motion.div>

          {/* Animated Icons */}
          <motion.div
            className="loading-icons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {icons.map((icon, index) => (
              <motion.div
                key={index}
                className="loading-icon"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0, 1.2, 1],
                  opacity: [0, 1, 0.7]
                }}
                transition={{
                  duration: 2,
                  delay: index * 0.1 + 0.8,
                  repeat: Infinity,
                  repeatDelay: 1
                }}
              >
                {icon}
              </motion.div>
            ))}
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            className="loading-progress"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="progress-text">
              <span>{Math.round(progress)}%</span>
            </div>
          </motion.div>

          {/* Loading Text */}
          <motion.div
            className="loading-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <motion.p
              key={currentText}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {loadingTexts[currentText]}
            </motion.p>
          </motion.div>

          {/* Loading Dots */}
          <motion.div
            className="loading-dots"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
          >
            {[0, 1, 2].map((dot) => (
              <motion.div
                key={dot}
                className="loading-dot"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 1.5,
                  delay: dot * 0.2,
                  repeat: Infinity
                }}
              />
            ))}
          </motion.div>

          {/* Footer */}
          <motion.div
            className="loading-footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
          >
            <p>Desenvolvendo soluções incríveis...</p>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;