import React, { useState } from 'react';
import { motion } from 'framer-motion';
import profilePhoto from '../assets/images/profilePhoto.jpg';
import {
  FaCode,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaBroom,
  FaGitAlt,
  FaPalette,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaCss3Alt,
  FaHtml5,
  FaPython,
  FaComments,
  FaUsers,
  FaLightbulb,
  FaBolt,
  FaArrowsAltH,
  FaBrain,
  FaCertificate,
  FaGraduationCap,
  FaRocket,
  FaHeart,
  FaBullseye,
  FaClock,
  FaHandshake,
  FaBook,
  FaUserTie,
  FaChartLine,
  FaMapMarkerAlt,
  FaCloud
} from 'react-icons/fa';
import {
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiFigma,
  SiExpress,
  SiGraphql,
  SiDocker,
  SiVercel,
  SiNetlify
} from 'react-icons/si';

import './Sobre.css';

const Sobre = () => {
  const [activeSection, setActiveSection] = useState('journey');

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

  const journeySteps = [
    {
      year: "2021",
      title: "Início da Jornada",
      description: "Primeiros contatos com programação e desenvolvimento web"
    },
    {
      year: "2022",
      title: "Especialização Frontend",
      description: "Foco em React, JavaScript moderno e UI/UX"
    },
    {
      year: "2023",
      title: "Expansão Full Stack",
      description: "Desenvolvimento backend com Node.js e banco de dados"
    },
    {
      year: "2024",
      title: "Projetos Reais",
      description: "Atuação em projetos profissionais e automações"
    }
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

  const softSkills = [
    {
      name: "Comunicação",
      icon: <FaComments />,
      description: "Transparência e clareza na comunicação"
    },
    {
      name: "Trabalho em Equipe",
      icon: <FaUsers />,
      description: "Colaboração eficiente e sinergia"
    },
    {
      name: "Resolução de Problemas",
      icon: <FaLightbulb />,
      description: "Pensamento analítico e soluções criativas"
    },
    {
      name: "Aprendizado Rápido",
      icon: <FaBolt />,
      description: "Adaptação e absorção de novos conhecimentos"
    },
    {
      name: "Adaptabilidade",
      icon: <FaArrowsAltH />,
      description: "Flexibilidade para diferentes cenários"
    },
    {
      name: "Pensamento Crítico",
      icon: <FaBrain />,
      description: "Análise profunda e tomada de decisões"
    }
  ];

  const certifications = [
    {
      title: "HTML5 e CSS3 - Curso Completo",
      issuer: "Plataforma de Ensino",
      year: "2022",
      icon: <FaHtml5 />
    },
    {
      title: "JavaScript Moderno",
      issuer: "Academia Digital",
      year: "2022",
      icon: <FaJsSquare />
    },
    {
      title: "Python para Bots",
      issuer: "Escola Tech",
      year: "2023",
      icon: <FaPython />
    },
    {
      title: "React Development",
      issuer: "Frontend Masters",
      year: "2023",
      icon: <FaReact />
    },
    {
      title: "Git e GitHub",
      issuer: "Dev Academy",
      year: "2022",
      icon: <FaGitAlt />
    },
    {
      title: "Fundamentos de Logística",
      issuer: "Instituto Profissional",
      year: "2021",
      icon: <FaChartLine />
    },
    {
      title: "Lógica de Programação",
      issuer: "Alura",
      year: "2021",
      icon: <FaBrain />
    }
  ];

  const values = [
    {
      title: "Transparência",
      icon: <FaHandshake />,
      description: "Comunicação clara e honesta em todas as etapas"
    },
    {
      title: "Agilidade",
      icon: <FaClock />,
      description: "Entregas rápidas sem comprometer a qualidade"
    },
    {
      title: "Personalização",
      icon: <FaPalette />,
      description: "Soluções únicas para cada necessidade específica"
    },
    {
      title: "Suporte Contínuo",
      icon: <FaComments />,
      description: "Acompanhamento pós-entrega e suporte dedicado"
    },
    {
      title: "Aprendizado Constante",
      icon: <FaBook />,
      description: "Atualização constante com novas tecnologias"
    },
    {
      title: "Foco em Resultados",
      icon: <FaBullseye />,
      description: "Objetivos claros e métricas de sucesso definidas"
    }
  ];

  return (
    <div className="sobre-page">
      {/* Hero Section */}
      <section className="sobre-hero">
        <div className="container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge">
              <FaUserTie />
              <span>Sobre Mim</span>
            </div>
            
            <h1 className="hero-title">Emannuel Matos</h1>
            <span className="hero-subtitle">Desenvolvedor Full-Stack & Criador Digital</span>
            
            <motion.img
              src={profilePhoto}
              alt="Emannuel Matos"
              className="hero-profile-photo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">20</div>
                <div className="stat-label">Anos</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Projetos</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Dedicação</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Navegação por Seções */}
      <div className="section-navigation">
        <div className="container">
          <div className="nav-tabs">
            <button 
              className={`nav-tab ${activeSection === 'journey' ? 'active' : ''}`}
              onClick={() => setActiveSection('journey')}
            >
              <FaMapMarkerAlt />
              <span>Minha Jornada</span>
            </button>
            <button 
              className={`nav-tab ${activeSection === 'skills' ? 'active' : ''}`}
              onClick={() => setActiveSection('skills')}
            >
              <FaCode />
              <span>Habilidades</span>
            </button>
            <button 
              className={`nav-tab ${activeSection === 'certifications' ? 'active' : ''}`}
              onClick={() => setActiveSection('certifications')}
            >
              <FaCertificate />
              <span>Certificações</span>
            </button>
            <button 
              className={`nav-tab ${activeSection === 'values' ? 'active' : ''}`}
              onClick={() => setActiveSection('values')}
            >
              <FaHeart />
              <span>Valores</span>
            </button>
          </div>
        </div>
      </div>

      {/* Seção: Minha Jornada */}
      {activeSection === 'journey' && (
        <section className="journey-section">
          <div className="container">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Minha Jornada</h2>
              <p className="section-subtitle">
                Transformando paixão por tecnologia em soluções digitais impactantes
              </p>
            </motion.div>

            <div className="journey-content">
              <motion.div 
                className="journey-text"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.div className="journey-card" variants={itemVariants}>
                  <div className="journey-icon">
                    <FaRocket />
                  </div>
                  <div className="journey-info">
                    <h3>Quem Sou</h3>
                    <p>
                      Sou <strong>Emannuel Matos</strong>, tenho 20 anos e sou um desenvolvedor web 
                      apaixonado por transformar ideias em experiências digitais únicas, rápidas e acessíveis.
                    </p>
                  </div>
                </motion.div>

                <motion.div className="journey-card" variants={itemVariants}>
                  <div className="journey-icon">
                    <FaBullseye />
                  </div>
                  <div className="journey-info">
                    <h3>Minha Missão</h3>
                    <p>
                      Criar sites modernos, bots automatizados e landing pages estratégicas para 
                      pequenos negócios, criadores de conteúdo e empreendedores que querem se destacar 
                      online — sem complicação, enrolação ou promessas vazias.
                    </p>
                  </div>
                </motion.div>

                <motion.div className="journey-card" variants={itemVariants}>
                  <div className="journey-icon">
                    <FaChartLine />
                  </div>
                  <div className="journey-info">
                    <h3>Meu Método</h3>
                    <p>
                      Trabalho com foco em <strong>agilidade, personalização e eficiência</strong>, 
                      aliando técnica, criatividade e suporte real. Cada projeto é construído como 
                      uma missão: com planejamento, dedicação e entrega pontual.
                    </p>
                  </div>
                </motion.div>

                <motion.div className="journey-card" variants={itemVariants}>
                  <div className="journey-icon">
                    <FaBook />
                  </div>
                  <div className="journey-info">
                    <h3>Meu Compromisso</h3>
                    <p>
                      Além do desenvolvimento, sou uma pessoa que gosta de aprender sempre, 
                      buscando novas tecnologias e tendências para entregar o melhor aos meus clientes. 
                      Valorizo a <strong>comunicação transparente</strong> e o relacionamento direto, 
                      porque acredito que isso faz toda a diferença no resultado final.
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              <motion.div 
                className="journey-timeline"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <h3 className="timeline-title">Linha do Tempo</h3>
                <div className="timeline">
                  {journeySteps.map((step, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker">
                        <div className="marker-dot"></div>
                        {index < journeySteps.length - 1 && <div className="marker-line"></div>}
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-year">{step.year}</div>
                        <h4 className="timeline-step">{step.title}</h4>
                        <p className="timeline-description">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Seção: Habilidades */}
      {activeSection === 'skills' && (
        <section className="skills-section">
          <div className="container">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Habilidades & Especializações</h2>
              <p className="section-subtitle">
                Tecnologias e competências que utilizo para criar soluções digitais excepcionais
              </p>
            </motion.div>

            <div className="skills-grid">
              {/* Habilidades Técnicas */}
              <motion.div 
                className="skills-category"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="category-title">
                  <FaCode />
                  Habilidades Técnicas
                </h3>
                <div className="tech-skills-grid">
                  {techStack.map((category, catIndex) => (
                    <div key={catIndex} className="tech-category-card">
                      <div className="category-header" style={{ color: category.color }}>
                        {category.icon}
                        <h4>{category.category}</h4>
                      </div>
                      <div className="skills-list">
                        {category.technologies.map((skill, skillIndex) => (
                          <div key={skillIndex} className="skill-item">
                            <div className="skill-info">
                              <div className="skill-icon">
                                {skill.icon}
                              </div>
                              <span className="skill-name">{skill.name}</span>
                            </div>
                            <div className="skill-bar">
                              <motion.div 
                                className="skill-level"
                                style={{ width: `${skill.level}%`, backgroundColor: category.color }}
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.level}%` }}
                                transition={{ duration: 1, delay: skillIndex * 0.1 }}
                              />
                              <span className="skill-percentage">{skill.level}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Habilidades Interpessoais */}
              <motion.div 
                className="skills-category"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="category-title">
                  <FaUsers />
                  Habilidades Interpessoais
                </h3>
                <div className="soft-skills-grid">
                  {softSkills.map((skill, index) => (
                    <motion.div 
                      key={index}
                      className="soft-skill-card"
                      whileHover={{ y: -5, scale: 1.02 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <div className="soft-skill-icon">
                        {skill.icon}
                      </div>
                      <h4>{skill.name}</h4>
                      <p>{skill.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Área de Especialização */}
              <motion.div 
                className="skills-category"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="category-title">
                  <FaLaptopCode />
                  Área de Especialização
                </h3>
                <div className="expertise-grid">
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaLaptopCode />
                    </div>
                    <h4>Desenvolvimento Frontend</h4>
                    <p>Interfaces modernas, responsivas e intuitivas</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaServer />
                    </div>
                    <h4>Desenvolvimento Backend</h4>
                    <p>APIs robustas e arquitetura escalável</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaDatabase />
                    </div>
                    <h4>Banco de Dados</h4>
                    <p>Modelagem e otimização de dados</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaMobileAlt />
                    </div>
                    <h4>Responsive Design</h4>
                    <p>Experiências perfeitas em todos dispositivos</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaBroom />
                    </div>
                    <h4>Clean Code</h4>
                    <p>Código limpo, mantível e bem documentado</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaGitAlt />
                    </div>
                    <h4>Versionamento</h4>
                    <p>Controle e colaboração eficiente</p>
                  </div>
                  
                  <div className="expertise-card">
                    <div className="expertise-icon">
                      <FaPalette />
                    </div>
                    <h4>UI/UX Design</h4>
                    <p>Foco na experiência do usuário</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Seção: Certificações */}
      {activeSection === 'certifications' && (
        <section className="certifications-section">
          <div className="container">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Certificações & Cursos</h2>
              <p className="section-subtitle">
                Conhecimento validado e aprendizado contínuo para excelência técnica
              </p>
            </motion.div>

            <motion.div 
              className="certifications-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {certifications.map((cert, index) => (
                <motion.div 
                  key={index}
                  className="certification-card"
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                >
                  <div className="certification-icon">
                    {cert.icon}
                  </div>
                  <div className="certification-content">
                    <h3>{cert.title}</h3>
                    <div className="certification-meta">
                      <span className="cert-issuer">{cert.issuer}</span>
                      <span className="cert-year">{cert.year}</span>
                    </div>
                    <div className="certification-status">
                      <FaCertificate />
                      <span>Certificado Concluído</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="education-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="education-icon">
                <FaGraduationCap />
              </div>
              <div className="education-text">
                <h3>Educação Contínua</h3>
                <p>
                  Mantenho-me constantemente atualizado com novas tecnologias e melhores práticas 
                  através de cursos, documentações oficiais e projetos práticos.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Seção: Valores */}
      {activeSection === 'values' && (
        <section className="values-section">
          <div className="container">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title">Meus Valores</h2>
              <p className="section-subtitle">
                Princípios que guiam meu trabalho e relacionamento com clientes
              </p>
            </motion.div>

            <motion.div 
              className="values-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {values.map((value, index) => (
                <motion.div 
                  key={index}
                  className="value-card"
                  variants={itemVariants}
                  whileHover={{ y: -5, rotateX: 5 }}
                >
                  <div className="value-icon">
                    {value.icon}
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              className="philosophy-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="philosophy-content">
                <h3>Filosofia de Trabalho</h3>
                <p>
                  Acredito que <strong>tecnologia bem aplicada</strong> pode transformar negócios 
                  e criar experiências memoráveis. Meu foco está em entender profundamente as 
                  necessidades de cada cliente para entregar soluções que não apenas funcionem, 
                  mas que gerem <strong>valor real e resultados mensuráveis</strong>.
                </p>
                <p>
                  Cada projeto é uma parceria, e meu compromisso vai além do código: é sobre 
                  <strong> construir confiança, superar expectativas</strong> e estabelecer 
                  relações duradouras baseadas em qualidade e transparência.
                </p>
              </div>
              <div className="philosophy-quote">
                <div className="quote-icon">"</div>
                <blockquote>
                  O sucesso de um projeto começa com a compreensão das pessoas e termina 
                  com a excelência na execução.
                </blockquote>
                <div className="quote-author">— Emannuel Matos</div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="sobre-cta">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2>Vamos Transformar Sua Ideia em Realidade?</h2>
            <p>
              Estou pronto para colaborar no seu próximo projeto. Juntos, podemos criar 
              algo extraordinário que impulsione seu negócio para o próximo nível.
            </p>
            <div className="cta-buttons">
              <motion.button 
                className="cta-button primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaComments />
                Vamos Conversar
              </motion.button>
              <motion.button 
                className="cta-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCode />
                Ver Portfólio
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;