import React, { useState, useCallback, memo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome,
  FiBarChart2,
  FiAlertTriangle,
  FiNavigation,
  FiMenu,
  FiX,
  FiSearch,
  FiBell,
  FiUser,
  FiSettings,
  FiShield,
  FiLogOut,
  FiZap,
  FiChevronRight,
  FiChevronDown,
  FiTruck,
  FiBriefcase,
  FiArrowRight,
  FiMessageSquare
} from 'react-icons/fi';
import NotificationPanel from '../NotificationPanel/NotificationPanel.jsx';
import './Sidebar.css';

// Dados globais de busca
const GLOBAL_SEARCH_DATA = [
  // Páginas principais
  { type: 'page', title: 'Home', path: '/', category: 'Páginas', icon: FiHome },
  { type: 'page', title: 'Serviços', path: '/servicos', category: 'Páginas', icon: FiTruck },
  { type: 'page', title: 'Sobre', path: '/sobre', category: 'Páginas', icon: FiBarChart2 },
  { type: 'page', title: 'Contato', path: '/contato', category: 'Páginas', icon: FiBriefcase },
  { type: 'page', title: 'Portfólio', path: '/portfólio', category: 'Páginas', icon: FiAlertTriangle },
  
  // Serviços web
  { type: 'service', title: 'Cardápio Online', path: '/servicos', category: 'Serviços Web', keywords: ['cardápio', 'restaurante', 'online', 'whatsapp'] },
  { type: 'service', title: 'Landing Page Premium', path: '/servicos', category: 'Serviços Web', keywords: ['landing', 'conversão', 'leads'] },
  { type: 'service', title: 'E-commerce Completo', path: '/servicos', category: 'Serviços Web', keywords: ['loja', 'ecommerce', 'vendas', 'pagamento'] },
  { type: 'service', title: 'Painel Administrativo', path: '/servicos', category: 'Serviços Web', keywords: ['dashboard', 'admin', 'relatórios', 'gestão'] },
  { type: 'service', title: 'Aplicativo Mobile', path: '/servicos', category: 'Serviços Web', keywords: ['app', 'mobile', 'ios', 'android'] },
  { type: 'service', title: 'Chatbot do WhatsApp', path: '/servicos', category: 'Serviços Web', keywords: ['bot', 'whatsapp', 'automação', 'atendimento'] },
  { type: 'service', title: 'Site Institucional', path: '/servicos', category: 'Serviços Web', keywords: ['site', 'empresa', 'corporativo'] },
  { type: 'service', title: 'Portfólio Profissional', path: '/servicos', category: 'Serviços Web', keywords: ['portfólio', 'trabalhos', 'projetos'] },
  { type: 'service', title: 'Plataforma SaaS', path: '/servicos', category: 'Serviços Web', keywords: ['saas', 'software', 'assinatura'] },
  
  // Serviços adicionais
  { type: 'service', title: 'E-mail Corporativo', path: '/servicos', category: 'Serviços Adicionais', keywords: ['email', 'corporativo', 'profissional'] },
  { type: 'service', title: 'Linktree Premium', path: '/servicos', category: 'Serviços Adicionais', keywords: ['linktree', 'links', 'redes sociais'] },
  { type: 'service', title: 'Gestão Mensal', path: '/servicos', category: 'Serviços Adicionais', keywords: ['manutenção', 'suporte', 'gestão'] },
  { type: 'service', title: 'Otimização de Performance', path: '/servicos', category: 'Serviços Adicionais', keywords: ['performance', 'velocidade', 'otimização'] },
  { type: 'service', title: 'SEO Avançado', path: '/servicos', category: 'Serviços Adicionais', keywords: ['seo', 'google', 'busca', 'rankeamento'] },
  
  // Tecnologias
  { type: 'tech', title: 'React', path: '/servicos', category: 'Tecnologias', keywords: ['react', 'javascript', 'frontend'] },
  { type: 'tech', title: 'Node.js', path: '/servicos', category: 'Tecnologias', keywords: ['node', 'backend', 'javascript', 'api'] },
  { type: 'tech', title: 'MongoDB', path: '/servicos', category: 'Tecnologias', keywords: ['mongodb', 'banco de dados', 'nosql'] },
  { type: 'tech', title: 'Firebase', path: '/servicos', category: 'Tecnologias', keywords: ['firebase', 'cloud', 'autenticação'] },
];

const performSearch = (query) => {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase();
  
  return GLOBAL_SEARCH_DATA.filter(item => {
    const titleMatch = item.title.toLowerCase().includes(lowerQuery);
    const categoryMatch = item.category.toLowerCase().includes(lowerQuery);
    const keywordMatch = item.keywords?.some(kw => kw.includes(lowerQuery)) || false;
    
    return titleMatch || categoryMatch || keywordMatch;
  }).sort((a, b) => {
    // Priorizar matches no título
    const aTitle = a.title.toLowerCase().includes(lowerQuery);
    const bTitle = b.title.toLowerCase().includes(lowerQuery);
    if (aTitle && !bTitle) return -1;
    if (!aTitle && bTitle) return 1;
    return 0;
  });
};

const PremiumNavbar = ({ onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(false);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.trim()) {
      const results = performSearch(value);
      setSearchResults(results);
      setIsSearchActive(true);
    } else {
      setSearchResults([]);
      setIsSearchActive(false);
    }
  };

  const handleSearchSelect = (item) => {
    navigate(item.path);
    setSearchTerm('');
    setSearchResults([]);
    setIsSearchActive(false);
    closeAll();
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      const q = (searchTerm || '').trim();
      if (!q) return;
      navigate(`/servicos?q=${encodeURIComponent(q)}`);
      closeAll();
    }
    
    if (e.key === 'Escape') {
      setIsSearchActive(false);
      setSearchResults([]);
    }
  };

  const isActive = useCallback((path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);
  const toggleNotifications = () => setIsNotificationsOpen(!isNotificationsOpen);
  const closeAll = () => {
    setIsSidebarOpen(false);
    setIsUserMenuOpen(false);
    setIsNotificationsOpen(false);
  };

  const navigationItems = [
    { path: '/', label: 'Home', icon: FiHome, description: 'Página inicial' },
    { path: '/sobre', label: 'Sobre', icon: FiUser, description: 'Conheça minha história' },
    { path: '/servicos', label: 'Serviços', icon: FiBriefcase, description: 'Soluções digitais' },
    { path: '/portfolio', label: 'Portfólio', icon: FiBarChart2, description: 'Meus projetos' },
    { path: '/contato', label: 'Contato', icon: FiMessageSquare, description: 'Entre em contato' },
  ];

  const user = { 
    displayName: 'Admin Emannuel Dev', 
    photoURL: 'https://ui-avatars.com/api/?name=Admin+EmannuelDev&background=16a34a&color=fff&bold=true' 
  };

  const menuItems = [
    { icon: FiUser, label: 'Meu Perfil', onClick: () => { navigate('/profile'); closeAll(); } },
    { icon: FiSettings, label: 'Configurações', onClick: () => { navigate('/settings'); closeAll(); } },
    { icon: FiShield, label: 'Privacidade', onClick: () => { navigate('/privacy'); closeAll(); } },
  ];

  return (
    <>
      {/* Navbar Principal */}
      <header className="premium-navbar">
        <div className="navbar-logo-container">
          <button 
            className="navbar-menu-btn"
            onClick={toggleSidebar}
            aria-label="Abrir menu"
          >
            <FiMenu size={20} />
          </button>
          
          <div className="navbar-brand">
            <span className="navbar-brand-name">Emannuel Dev</span>
            <span className="navbar-brand-subtitle">FullStack</span>
          </div>
        </div>

        {/* Barra de Pesquisa */}
        <div className="navbar-search-container">
          <div className="navbar-search-wrapper">
            <FiSearch className="navbar-search-icon" size={18} />
            <input
              type="text"
              placeholder="Pesquisar tudo no site..."
              className="navbar-search-input"
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => searchTerm && setIsSearchActive(true)}
            />
            
            {/* Dropdown de Resultados */}
            <AnimatePresence>
              {isSearchActive && searchResults.length > 0 && (
                <motion.div
                  className="navbar-search-results"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="search-results-header">
                    <span className="search-results-count">
                      {searchResults.length} resultado{searchResults.length > 1 ? 's' : ''}
                    </span>
                  </div>
                  
                  <div className="search-results-list">
                    {searchResults.slice(0, 8).map((result, index) => (
                      <motion.button
                        key={index}
                        className="search-result-item"
                        onClick={() => handleSearchSelect(result)}
                        whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <div className="search-result-icon">
                          <FiSearch size={14} />
                        </div>
                        <div className="search-result-content">
                          <div className="search-result-title">{result.title}</div>
                          <div className="search-result-category">{result.category}</div>
                        </div>
                        <FiArrowRight size={14} className="search-result-arrow" />
                      </motion.button>
                    ))}
                  </div>
                  
                  {searchResults.length > 8 && (
                    <div className="search-results-footer">
                      <button 
                        className="search-results-see-all"
                        onClick={() => {
                          navigate(`/servicos?q=${encodeURIComponent(searchTerm)}`);
                          closeAll();
                        }}
                      >
                        Ver todos os resultados
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
              
              {isSearchActive && searchTerm && searchResults.length === 0 && (
                <motion.div
                  className="navbar-search-empty"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <div className="search-empty-icon">
                    <FiSearch size={20} />
                  </div>
                  <div className="search-empty-text">
                    Nenhum resultado encontrado para "{searchTerm}"
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Ações */}
        <div className="navbar-actions">
          <button className="navbar-notification-btn" aria-label="Notificações" onClick={toggleNotifications} aria-expanded={isNotificationsOpen}>
            <FiBell size={20} />
            <span className="navbar-notification-badge"></span>
          </button>
          
          <button 
            className="navbar-user-btn"
            onClick={toggleUserMenu}
            aria-label="Menu do usuário"
            aria-expanded={isUserMenuOpen}
          >
            <img 
              src={user.photoURL} 
              alt={user.displayName}
              className="navbar-user-avatar"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName)}&background=16a34a&color=fff`;
              }}
            />
            <span className="navbar-user-name">{user.displayName}</span>
            <FiChevronDown className="navbar-user-chevron" size={16} />
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeAll}
              className="sidebar-overlay"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="sidebar"
            >
              {/* Cabeçalho */}
              <div className="sidebar-header">
                <div className="sidebar-brand-container">
                  <div className="sidebar-logo">E</div>
                  <div>
                    <div className="sidebar-title">Emannuel Dev</div>
                    <div className="sidebar-subtitle">FullStack</div>
                  </div>
                </div>
                <button 
                  className="sidebar-close-btn"
                  onClick={closeAll}
                  aria-label="Fechar menu"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Conteúdo */}
              <div className="sidebar-content">
                <div className="sidebar-section">
                  <div className="sidebar-section-title">Navegação Principal</div>
                  {navigationItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
                      onClick={closeAll}
                    >
                      <div className="nav-item-icon">
                        <item.icon size={18} />
                      </div>
                      <div className="nav-item-content">
                        <div className="nav-item-label">
                          {item.label}
                          {item.badge && (
                            <span className="nav-item-badge">{item.badge}</span>
                          )}
                        </div>
                        <div className="nav-item-description">
                          {item.description}
                        </div>
                      </div>
                      <FiChevronRight className="nav-item-chevron" size={16} />
                    </Link>
                  ))}
                </div>

                {/* Card Premium */}
                <div className="sidebar-premium-card">
                  <FiZap className="sidebar-premium-icon" size={20} />
                  <div className="sidebar-premium-title">Seja Premium</div>
                  <div className="sidebar-premium-description">
                    Acesse mapas em tempo real e relatórios avançados.
                  </div>
                  <button className="sidebar-premium-btn">
                    Upgrade Agora
                  </button>
                </div>
              </div>

              {/* Rodapé */}
              <div className="sidebar-footer">
                <button 
                  className="sidebar-logout-btn"
                  onClick={() => {
                    onLogout?.();
                    navigate('/login');
                    closeAll();
                  }}
                >
                  <FiLogOut size={16} />
                  Sair da Conta
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Menu do Usuário */}
      <AnimatePresence>
        {isUserMenuOpen && (
          <>
            <div 
              className="user-menu-overlay"
              onClick={closeAll}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -10 }}
              className="user-menu"
            >
              {/* Cabeçalho */}
              <div className="user-menu-header">
                <div className="user-menu-profile">
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName}
                    className="user-menu-avatar"
                  />
                  <div className="user-menu-info">
                    <div className="user-menu-name">{user.displayName}</div>
                    <div className="user-menu-badge">Premium</div>
                  </div>
                </div>
              </div>

              {/* Itens do Menu */}
              <div className="user-menu-items">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    className="user-menu-item"
                    onClick={item.onClick}
                  >
                    <item.icon className="user-menu-icon" size={16} />
                    {item.label}
                  </button>
                ))}
                
                <div className="user-menu-divider" />
                
                <button 
                  className="user-menu-item danger"
                  onClick={() => {
                    onLogout?.();
                    closeAll();
                    navigate('/login');
                  }}
                >
                  <FiLogOut className="user-menu-icon" size={16} />
                  Sair
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Painel de Notificações */}
      <AnimatePresence>
        {isNotificationsOpen && (
          <>
            <div className="user-menu-overlay" onClick={closeAll} />
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: -6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -6 }}
              className="user-menu"
            >
              <NotificationPanel modal />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default memo(PremiumNavbar);