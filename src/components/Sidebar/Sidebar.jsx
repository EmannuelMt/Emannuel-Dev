import React, { useState, useCallback, useEffect, useRef, memo, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import profilePhoto from '../../assets/images/profilePhoto.jpg';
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
  FiMessageSquare,
  FiExternalLink,
  FiStar,
  FiClock,
  FiTrendingUp
} from 'react-icons/fi';
import NotificationPanel from '../NotificationPanel/NotificationPanel.jsx';
import './Sidebar.css';

// Tipos para TypeScript/IntelliSense
const SearchItemType = {
  PAGE: 'page',
  SERVICE: 'service',
  TECH: 'tech'
};

// Dados globais de busca com scores para relevância
const GLOBAL_SEARCH_DATA = [
  // Páginas principais (alta relevância)
  { 
    type: SearchItemType.PAGE, 
    title: 'Home', 
    path: '/', 
    category: 'Páginas', 
    icon: FiHome,
    keywords: ['início', 'página inicial', 'dashboard'],
    score: 100 
  },
  { 
    type: SearchItemType.PAGE, 
    title: 'Serviços', 
    path: '/servicos', 
    category: 'Páginas', 
    icon: FiTruck,
    keywords: ['serviços', 'soluções', 'produtos'],
    score: 95 
  },
  { 
    type: SearchItemType.PAGE, 
    title: 'Sobre', 
    path: '/sobre', 
    category: 'Páginas', 
    icon: FiBarChart2,
    keywords: ['sobre mim', 'história', 'bio'],
    score: 90 
  },
  { 
    type: SearchItemType.PAGE, 
    title: 'Contato', 
    path: '/contato', 
    category: 'Páginas', 
    icon: FiBriefcase,
    keywords: ['contato', 'email', 'whatsapp', 'fale conosco'],
    score: 90 
  },
  { 
    type: SearchItemType.PAGE, 
    title: 'Portfólio', 
    path: '/portfolio', 
    category: 'Páginas', 
    icon: FiAlertTriangle,
    keywords: ['portfólio', 'projetos', 'trabalhos'],
    score: 85 
  },
  
  // Serviços web
  { 
    type: SearchItemType.SERVICE, 
    title: 'Cardápio Online', 
    path: '/servicos#cardapio', 
    category: 'Serviços Web', 
    keywords: ['cardápio', 'restaurante', 'online', 'whatsapp', 'delivery'],
    score: 80 
  },
  { 
    type: SearchItemType.SERVICE, 
    title: 'Landing Page Premium', 
    path: '/servicos#landing', 
    category: 'Serviços Web', 
    keywords: ['landing', 'conversão', 'leads', 'página de captura'],
    score: 75 
  },
  { 
    type: SearchItemType.SERVICE, 
    title: 'E-commerce Completo', 
    path: '/servicos#ecommerce', 
    category: 'Serviços Web', 
    keywords: ['loja', 'ecommerce', 'vendas', 'pagamento', 'shop'],
    score: 85 
  },
  
  // Tecnologias
  { 
    type: SearchItemType.TECH, 
    title: 'React', 
    path: '/servicos#react', 
    category: 'Tecnologias', 
    keywords: ['react', 'javascript', 'frontend', 'nextjs'],
    score: 70 
  },
  { 
    type: SearchItemType.TECH, 
    title: 'Node.js', 
    path: '/servicos#node', 
    category: 'Tecnologias', 
    keywords: ['node', 'backend', 'javascript', 'api', 'express'],
    score: 70 
  },
];

// Função de busca inteligente
const performIntelligentSearch = (query) => {
  if (!query.trim()) return [];
  
  const lowerQuery = query.toLowerCase();
  const words = lowerQuery.split(/\s+/).filter(w => w.length > 1);
  
  return GLOBAL_SEARCH_DATA
    .map(item => {
      let score = 0;
      
      // Verificar correspondência exata no título
      if (item.title.toLowerCase() === lowerQuery) {
        score += 100;
      }
      
      // Verificar palavras no título
      words.forEach(word => {
        if (item.title.toLowerCase().includes(word)) {
          score += 30;
        }
      });
      
      // Verificar palavras-chave
      item.keywords?.forEach(keyword => {
        words.forEach(word => {
          if (keyword.includes(word)) {
            score += 20;
          }
        });
      });
      
      // Verificar categoria
      if (item.category.toLowerCase().includes(lowerQuery)) {
        score += 15;
      }
      
      // Bônus por tipo
      if (item.type === SearchItemType.PAGE) score += 10;
      
      // Score base do item
      score += item.score / 10;
      
      return { ...item, relevanceScore: score };
    })
    .filter(item => item.relevanceScore > 0)
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 10); // Limitar resultados
};

// Componente de item de resultado de busca
const SearchResultItem = memo(({ result, onClick, index }) => {
  const IconComponent = result.icon || FiSearch;
  
  return (
    <motion.button
      className="search-result-item"
      onClick={() => onClick(result)}
      whileHover={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.03 }}
      role="option"
      aria-label={`${result.title}, ${result.category}`}
      data-type={result.type}
    >
      <div className="search-result-icon" aria-hidden="true">
        <IconComponent size={14} />
      </div>
      <div className="search-result-content">
        <div className="search-result-title">{result.title}</div>
        <div className="search-result-meta">
          <span className="search-result-category">{result.category}</span>
          {result.type === SearchItemType.SERVICE && (
            <span className="search-result-badge popular">Popular</span>
          )}
        </div>
      </div>
      <div className="search-result-actions">
        <FiArrowRight size={14} className="search-result-arrow" />
        {result.type === SearchItemType.PAGE && (
          <span className="search-result-type-label">Página</span>
        )}
      </div>
    </motion.button>
  );
});

SearchResultItem.displayName = 'SearchResultItem';

// Componente de item de navegação
const NavItem = memo(({ item, isActive, onClick }) => {
  const Icon = item.icon;
  
  return (
    <Link
      to={item.path}
      className={`nav-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
    >
      <div className="nav-item-icon" aria-hidden="true">
        <Icon size={18} />
      </div>
      <div className="nav-item-content">
        <div className="nav-item-label">
          {item.label}
          {item.isNew && <span className="nav-item-new-badge">Novo</span>}
        </div>
        <div className="nav-item-description">
          {item.description}
        </div>
      </div>
      <FiChevronRight className="nav-item-chevron" size={16} aria-hidden="true" />
    </Link>
  );
});

NavItem.displayName = 'NavItem';

// Componente principal
const PremiumNavbar = ({ onLogout, notificationsCount = 3 }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  
  const searchRef = useRef(null);
  const userMenuRef = useRef(null);
  const sidebarRef = useRef(null);
  const searchInputRef = useRef(null);
  const searchTimeoutRef = useRef(null);

  // Carregar buscas recentes do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved).slice(0, 5));
      } catch (e) {
        console.error('Erro ao carregar buscas recentes:', e);
      }
    }
  }, []);

  // Salvar busca no histórico
  const saveToRecentSearches = useCallback((query) => {
    if (!query.trim()) return;
    
    const updated = [
      query,
      ...recentSearches.filter(s => s.toLowerCase() !== query.toLowerCase())
    ].slice(0, 5);
    
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  }, [recentSearches]);

  // Fechar menus ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchActive(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target) && 
          !event.target.closest('.navbar-user-btn')) {
        setIsUserMenuOpen(false);
      }
      if (sidebarRef.current && !sidebarRef.current.contains(event.target) && 
          !event.target.closest('.navbar-menu-btn')) {
        setIsSidebarOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Fechar menus com ESC
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeAll();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  // Busca com debounce
  const handleSearchChange = useCallback((e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Clear previous timeout
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    
    if (value.trim()) {
      setIsSearching(true);
      
      searchTimeoutRef.current = setTimeout(() => {
        const results = performIntelligentSearch(value);
        setSearchResults(results);
        setIsSearchActive(true);
        setIsSearching(false);
      }, 300); // Debounce de 300ms
    } else {
      setSearchResults([]);
      setIsSearchActive(false);
      setIsSearching(false);
    }
  }, []);

  const handleSearchSelect = useCallback((item) => {
    saveToRecentSearches(searchTerm);
    navigate(item.path);
    setSearchTerm('');
    setSearchResults([]);
    setIsSearchActive(false);
    closeAll();
  }, [searchTerm, navigate, saveToRecentSearches]);

  const handleSearchKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      saveToRecentSearches(searchTerm);
      navigate(`/servicos?q=${encodeURIComponent(searchTerm)}`);
      closeAll();
    }
    
    if (e.key === 'ArrowDown' && searchResults.length > 0) {
      e.preventDefault();
      const firstResult = document.querySelector('.search-result-item');
      firstResult?.focus();
    }
  }, [searchTerm, searchResults, navigate, saveToRecentSearches]);

  const handleRecentSearchClick = useCallback((query) => {
    setSearchTerm(query);
    searchInputRef.current?.focus();
  }, []);

  const isActive = useCallback((path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  }, [location.pathname]);

  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const toggleUserMenu = () => setIsUserMenuOpen(prev => !prev);
  const toggleNotifications = () => setIsNotificationsOpen(prev => !prev);
  
  const closeAll = () => {
    setIsSidebarOpen(false);
    setIsUserMenuOpen(false);
    setIsNotificationsOpen(false);
    setIsSearchActive(false);
  };

  const focusSearch = () => {
    searchInputRef.current?.focus();
    setIsSearchActive(true);
  };

  const navigationItems = useMemo(() => [
    { 
      path: '/', 
      label: 'Home', 
      icon: FiHome, 
      description: 'Página inicial do dashboard',
      isNew: false 
    },
    { 
      path: '/sobre', 
      label: 'Sobre', 
      icon: FiUser, 
      description: 'Conheça minha história e experiência',
      isNew: true 
    },
    { 
      path: '/servicos', 
      label: 'Serviços', 
      icon: FiBriefcase, 
      description: 'Soluções digitais personalizadas',
      isNew: false 
    },
    { 
      path: '/portfolio', 
      label: 'Portfólio', 
      icon: FiBarChart2, 
      description: 'Projetos realizados e cases',
      isNew: false 
    },
    { 
      path: '/contato', 
      label: 'Contato', 
      icon: FiMessageSquare, 
      description: 'Entre em contato para orçamentos',
      isNew: false 
    },
  ], []);

  const user = useMemo(() => ({ 
    displayName: 'Admin Emannuel Dev', 
    photoURL: profilePhoto,
    email: 'emannueldevfullstacksolutions@gmail.com',
    role: 'Administrador'
  }), []);

  const menuItems = useMemo(() => [
    { icon: FiUser, label: 'Meu Perfil', onClick: () => { navigate('/profile'); closeAll(); } },
    { icon: FiSettings, label: 'Configurações', onClick: () => { navigate('/settings'); closeAll(); } },
    { icon: FiShield, label: 'Privacidade', onClick: () => { navigate('/privacy'); closeAll(); } },
    { icon: FiTrendingUp, label: 'Estatísticas', onClick: () => { navigate('/stats'); closeAll(); } },
  ], [navigate]);

  const handleLogout = useCallback(() => {
    onLogout?.();
    closeAll();
    navigate('/login');
  }, [onLogout, navigate]);

  const sidebarVariants = {
    hidden: { x: '-100%' },
    visible: { x: 0 },
    exit: { x: '-100%' }
  };

  const dropdownVariants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -10 }
  };

  return (
    <>
      {/* Navbar Principal */}
      <header className="premium-navbar">
        <div className="navbar-logo-container">
          <button 
            className="navbar-menu-btn"
            onClick={toggleSidebar}
            aria-label="Abrir menu de navegação"
            aria-expanded={isSidebarOpen}
            aria-controls="sidebar-navigation"
          >
            {isSidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
          
          <div className="navbar-brand">
            <span className="navbar-brand-name">Emannuel Dev</span>
            <span className="navbar-brand-subtitle">
              FullStack Developer
              <span className="navbar-status-indicator online" aria-label="Online" />
            </span>
          </div>
        </div>

        {/* Barra de Pesquisa */}
        <div className="navbar-search-container" ref={searchRef}>
          <div className="navbar-search-wrapper">
            <FiSearch className="navbar-search-icon" size={18} aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Pesquisar serviços, páginas, tecnologias..."
              className="navbar-search-input"
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyDown={handleSearchKeyDown}
              onFocus={() => setIsSearchActive(true)}
              aria-label="Pesquisar no site"
              aria-expanded={isSearchActive}
              aria-controls="search-results"
              role="combobox"
            />
            
            {/* Indicador de busca */}
            {isSearching && (
              <div className="search-loading-indicator" aria-hidden="true">
                <div className="loading-dot" />
                <div className="loading-dot" />
                <div className="loading-dot" />
              </div>
            )}
            
            {/* Dropdown de Resultados */}
            <AnimatePresence>
              {isSearchActive && (
                <motion.div
                  id="search-results"
                  className="navbar-search-results"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={dropdownVariants}
                  transition={{ duration: 0.2 }}
                  role="listbox"
                  aria-label="Resultados da pesquisa"
                >
                  {searchTerm && (
                    <>
                      {/* Cabeçalho com contagem */}
                      <div className="search-results-header">
                        <div className="search-results-title">
                          {searchResults.length > 0 ? (
                            <>
                              <FiSearch size={14} />
                              <span>{searchResults.length} resultado{searchResults.length > 1 ? 's' : ''} para "{searchTerm}"</span>
                            </>
                          ) : (
                            <>
                              <FiSearch size={14} />
                              <span>Buscar por "{searchTerm}"</span>
                            </>
                          )}
                        </div>
                        <button 
                          className="search-clear-btn"
                          onClick={() => setSearchTerm('')}
                          aria-label="Limpar pesquisa"
                        >
                          Limpar
                        </button>
                      </div>
                      
                      {/* Resultados ou estado vazio */}
                      {searchResults.length > 0 ? (
                        <>
                          <div className="search-results-list" role="list">
                            {searchResults.map((result, index) => (
                              <SearchResultItem
                                key={`${result.type}-${result.title}-${index}`}
                                result={result}
                                onClick={handleSearchSelect}
                                index={index}
                              />
                            ))}
                          </div>
                          
                          <div className="search-results-footer">
                            <button 
                              className="search-results-see-all"
                              onClick={() => {
                                saveToRecentSearches(searchTerm);
                                navigate(`/servicos?q=${encodeURIComponent(searchTerm)}`);
                                closeAll();
                              }}
                              aria-label={`Ver todos os ${searchResults.length} resultados para ${searchTerm}`}
                            >
                              <FiExternalLink size={14} />
                              Ver todos os resultados
                              <span className="shortcut-hint">Enter</span>
                            </button>
                          </div>
                        </>
                      ) : searchTerm && !isSearching ? (
                        <div className="search-empty-state">
                          <div className="search-empty-icon">
                            <FiSearch size={32} />
                          </div>
                          <div className="search-empty-text">
                            Nenhum resultado encontrado para "{searchTerm}"
                          </div>
                          <div className="search-empty-suggestions">
                            <span>Sugestões:</span>
                            <ul>
                              <li>Verifique a ortografia</li>
                              <li>Tente termos mais gerais</li>
                              <li>Explore o menu de serviços</li>
                            </ul>
                          </div>
                        </div>
                      ) : null}
                    </>
                  )}
                  
                  {/* Buscas recentes */}
                  {!searchTerm && recentSearches.length > 0 && (
                    <>
                      <div className="recent-searches-header">
                        <FiClock size={14} />
                        <span>Buscas recentes</span>
                      </div>
                      <div className="recent-searches-list">
                        {recentSearches.map((search, index) => (
                          <button
                            key={index}
                            className="recent-search-item"
                            onClick={() => handleRecentSearchClick(search)}
                            aria-label={`Buscar novamente: ${search}`}
                          >
                            <FiClock size={14} />
                            <span>{search}</span>
                            <button 
                              className="recent-search-remove"
                              onClick={(e) => {
                                e.stopPropagation();
                                setRecentSearches(prev => prev.filter((_, i) => i !== index));
                              }}
                              aria-label={`Remover "${search}" do histórico`}
                            >
                              <FiX size={12} />
                            </button>
                          </button>
                        ))}
                      </div>
                      <div className="recent-searches-footer">
                        <button 
                          className="clear-recent-searches"
                          onClick={() => {
                            setRecentSearches([]);
                            localStorage.removeItem('recentSearches');
                          }}
                        >
                          Limpar histórico
                        </button>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Ações */}
        <div className="navbar-actions">
          {/* Botão de pesquisa móvel */}
          <button 
            className="navbar-search-mobile-btn"
            onClick={focusSearch}
            aria-label="Abrir pesquisa"
            aria-expanded={isSearchActive}
          >
            <FiSearch size={20} />
          </button>
          
          <button 
            className="navbar-notification-btn" 
            aria-label={`Notificações ${notificationsCount > 0 ? `(${notificationsCount} não lidas)` : ''}`}
            onClick={toggleNotifications} 
            aria-expanded={isNotificationsOpen}
            data-count={notificationsCount}
          >
            <FiBell size={20} />
            {notificationsCount > 0 && (
              <span className="navbar-notification-badge">{notificationsCount}</span>
            )}
          </button>
          
          <button 
            className="navbar-user-btn"
            onClick={toggleUserMenu}
            aria-label="Menu do usuário"
            aria-expanded={isUserMenuOpen}
            ref={userMenuRef}
          >
            <div className="navbar-user-avatar-wrapper">
              <img 
                src={user.photoURL} 
                alt={user.displayName}
                className="navbar-user-avatar"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextElementSibling?.style.display = 'flex';
                }}
              />
              <div className="navbar-user-avatar-fallback">
                {user.displayName.charAt(0)}
              </div>
            </div>
            <div className="navbar-user-info">
              <span className="navbar-user-name">{user.displayName}</span>
              <span className="navbar-user-role">{user.role}</span>
            </div>
            <FiChevronDown 
              className="navbar-user-chevron" 
              size={16} 
              style={{ transform: isUserMenuOpen ? 'rotate(180deg)' : 'none' }}
              aria-hidden="true"
            />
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
              aria-hidden="true"
            />
            <motion.aside
              ref={sidebarRef}
              id="sidebar-navigation"
              variants={sidebarVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ type: 'tween', duration: 0.25 }}
              className="sidebar"
              role="dialog"
              aria-label="Menu de navegação principal"
              aria-modal="true"
            >
              {/* Cabeçalho */}
              <div className="sidebar-header">
                <div className="sidebar-brand-container">
                  <div className="sidebar-logo">
                    <span>ED</span>
                    <div className="sidebar-logo-glow" />
                  </div>
                  <div>
                    <div className="sidebar-title">Emannuel Dev</div>
                    <div className="sidebar-subtitle">
                      FullStack Developer
                      <span className="sidebar-status online" />
                    </div>
                  </div>
                </div>
                <button 
                  className="sidebar-close-btn"
                  onClick={closeAll}
                  aria-label="Fechar menu de navegação"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Conteúdo */}
              <nav className="sidebar-content" aria-label="Navegação principal">
                <div className="sidebar-section">
                  <h2 className="sidebar-section-title">
                    <FiNavigation size={14} />
                    Navegação Principal
                  </h2>
                  <div className="sidebar-nav-items">
                    {navigationItems.map((item) => (
                      <NavItem
                        key={item.path}
                        item={item}
                        isActive={isActive(item.path)}
                        onClick={closeAll}
                      />
                    ))}
                  </div>
                </div>
                
                {/* Seção rápida */}
                <div className="sidebar-section">
                  <h2 className="sidebar-section-title">
                    <FiZap size={14} />
                    Acesso Rápido
                  </h2>
                  <div className="sidebar-quick-links">
                    <button 
                      className="quick-link-btn"
                      onClick={() => { navigate('/servicos'); closeAll(); }}
                      aria-label="Ver todos os serviços"
                    >
                      <FiBriefcase size={16} />
                      <span>Serviços Populares</span>
                    </button>
                    <button 
                      className="quick-link-btn"
                      onClick={() => { navigate('/portfolio'); closeAll(); }}
                      aria-label="Ver portfólio completo"
                    >
                      <FiStar size={16} />
                      <span>Projetos em Destaque</span>
                    </button>
                  </div>
                </div>
              </nav>

              {/* Rodapé */}
              <div className="sidebar-footer">
                <div className="sidebar-user-info">
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName}
                    className="sidebar-user-avatar"
                  />
                  <div className="sidebar-user-details">
                    <div className="sidebar-user-name">{user.displayName}</div>
                    <div className="sidebar-user-email">{user.email}</div>
                  </div>
                </div>
               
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
              aria-hidden="true"
            />
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.15 }}
              className="user-menu"
              role="menu"
              aria-label="Menu do usuário"
              ref={userMenuRef}
            >
              {/* Cabeçalho */}
              <div className="user-menu-header">
                <div className="user-menu-profile">
                  <div className="user-menu-avatar-wrapper">
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName}
                      className="user-menu-avatar"
                    />
                    <div className="user-menu-status online" aria-label="Online" />
                  </div>
                  <div className="user-menu-info">
                    <div className="user-menu-name">{user.displayName}</div>
                    <div className="user-menu-email">{user.email}</div>
                    <div className="user-menu-badges">
                      <span className="user-menu-badge premium">
                        <FiStar size={10} />
                        Premium
                      </span>
                      <span className="user-menu-badge admin">
                        Admin
                      </span>
                    </div>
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
                    role="menuitem"
                  >
                    <item.icon className="user-menu-icon" size={16} aria-hidden="true" />
                    <span>{item.label}</span>
                    {index === 0 && <span className="menu-item-indicator" />}
                  </button>
                ))}
                
                <div className="user-menu-divider" aria-hidden="true" />
                
                <button 
                  className="user-menu-item danger"
                  onClick={handleLogout}
                  role="menuitem"
                >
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
            <div className="user-menu-overlay" onClick={closeAll} aria-hidden="true" />
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="user-menu notifications-panel"
              role="dialog"
              aria-label="Painel de notificações"
            >
              <NotificationPanel 
                modal 
                onClose={closeAll}
                initialCount={notificationsCount}
              />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default memo(PremiumNavbar);