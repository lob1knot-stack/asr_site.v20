import React from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown, Globe } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo_asr.svg';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './Header.css';

function Header() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isAboutMobileSubmenuOpen, setIsAboutMobileSubmenuOpen] = React.useState(false);
  const [isPartnersMobileSubmenuOpen, setIsPartnersMobileSubmenuOpen] = React.useState(false);
  const [isLeasingMobileSubmenuOpen, setIsLeasingMobileSubmenuOpen] = React.useState(false);
  const [navbarSettings, setNavbarSettings] = React.useState(adminStore.getNavbar() || {});
  const [enabledLangs, setEnabledLangs] = React.useState(
    (adminStore.getSiteSettings().enabledLangs) || ['ru', 'en']
  );

  const loadSettings = () => {
    setNavbarSettings(adminStore.getNavbar() || {});
    setEnabledLangs((adminStore.getSiteSettings().enabledLangs) || ['ru', 'en']);
  };

  React.useEffect(() => {
    loadSettings();
    const unsub = subscribeToAdminChanges(loadSettings);
    return unsub;
  }, []);

  // Keep the dynamic-content language in sync with the UI language so admin
  // edits made in EN/TJ actually appear on the site (not just the i18n labels).
  React.useEffect(() => {
    adminStore.setLang(i18n.language);
  }, [i18n.language]);

  // Never leave the visitor on a language the admin has hidden.
  React.useEffect(() => {
    const norm = (l) => {
      l = String(l || '').toLowerCase();
      if (l.startsWith('ru')) return 'ru';
      if (l.startsWith('tj') || l.startsWith('tg')) return 'tj';
      if (l.startsWith('en')) return 'en';
      return 'ru';
    };
    if (!enabledLangs.includes(norm(i18n.language))) {
      i18n.changeLanguage(enabledLangs[0] || 'ru');
    }
  }, [enabledLangs, i18n]);

  const LANG_LABELS = { ru: { short: 'RU', full: 'Русский' }, en: { short: 'EN', full: 'English' }, tj: { short: 'TJ', full: 'Тоҷикӣ' } };
  const visibleLangs = ['ru', 'en', 'tj'].filter(l => enabledLangs.includes(l));

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsAboutMobileSubmenuOpen(false); // Reset submenus when closing main menu
    setIsLeasingMobileSubmenuOpen(false);
    setIsPartnersMobileSubmenuOpen(false);
  };

  const toggleAboutMobileSubmenu = (e) => {
    e.stopPropagation();
    setIsAboutMobileSubmenuOpen(!isAboutMobileSubmenuOpen);
  };

  const toggleLeasingMobileSubmenu = (e) => {
    e.stopPropagation();
    setIsLeasingMobileSubmenuOpen(!isLeasingMobileSubmenuOpen);
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    adminStore.setLang(lng);
  };

  const handleApplyClick = () => {
    const url = navbarSettings.applyBtnUrl || '/#application-form';
    if (url.startsWith('/')) {
        navigate(url);
    } else {
        window.location.href = url;
    }
  };

  return (
    <motion.header
      className="header"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="header-wrapper">
        <div className="header-content">
          <div className="logo">
            <Link to="/" className="logo-link">
              <img src={logo} alt="ASR Leasing" className="logo-image" style={{ height: '40px' }} />
            </Link>
          </div>

          <nav className="nav desktop-nav">
            <Link to="/leasing/auto" className="nav-link">Автолизинг</Link>

            <div className="nav-item-dropdown">
              <span className="nav-link">Бизнес-лизинг <ChevronDown size={16} /></span>
              <div className="dropdown-menu">
                <Link to="/leasing/solar" className="dropdown-item">Солнечные панели</Link>
                <Link to="/leasing/special" className="dropdown-item">Спец. техника</Link>
              </div>
            </div>

            <div className="nav-item-dropdown">
              <span className="nav-link">Партнёры <ChevronDown size={16} /></span>
              <div className="dropdown-menu">
                <Link to="/partners/all" className="dropdown-item">Все</Link>
                <Link to="/partners/dealers" className="dropdown-item">Автосалоны</Link>
                <Link to="/partners/suppliers" className="dropdown-item">Поставщики</Link>
              </div>
            </div>

            <Link to="/terms" className="nav-link">Условия</Link>
            <Link to="/calculator" className="nav-link">{t('header.calculator')}</Link>

            <div className="nav-item-dropdown">
              <span className="nav-link">О компании <ChevronDown size={16} /></span>
              <div className="dropdown-menu">
                <Link to="/about" className="dropdown-item">О нас</Link>
                <Link to="/team" className="dropdown-item">Команда</Link>
                <Link to="/reports" className="dropdown-item">Отчеты</Link>
                <Link to="/news" className="dropdown-item">Новости</Link>
              </div>
            </div>

            <Link to="/contact" className="nav-link">{t('header.contacts')}</Link>
          </nav>

          <div className="header-actions">
            <div className="lang-switcher">
              {visibleLangs.map((l, idx) => (
                <React.Fragment key={l}>
                  {idx > 0 && <span className="lang-divider">|</span>}
                  <button
                    className={`lang-btn ${i18n.language?.startsWith(l) ? 'active' : ''}`}
                    onClick={() => changeLanguage(l)}
                  >
                    {LANG_LABELS[l].short}
                  </button>
                </React.Fragment>
              ))}
            </div>

            {navbarSettings.showApplyBtn !== false && (
              <button 
                className="btn btn-primary desktop-btn" 
                onClick={handleApplyClick}
              >
                {navbarSettings.applyBtnText || t('header.applyNow')}
              </button>
            )}

            <button className="mobile-menu-btn" onClick={toggleMenu}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <Link to="/leasing/auto" className="mobile-nav-link" onClick={toggleMenu}>Автолизинг</Link>

          <div className="mobile-nav-group">
            <span className="mobile-nav-link" onClick={toggleLeasingMobileSubmenu} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Бизнес-лизинг
              <ChevronDown size={20} style={{ transform: isLeasingMobileSubmenuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
            </span>
            <div className={`mobile-subnav ${isLeasingMobileSubmenuOpen ? 'open' : ''}`}>
              <Link to="/leasing/solar" className="mobile-nav-sublink" onClick={toggleMenu}>Солнечные панели</Link>
              <Link to="/leasing/special" className="mobile-nav-sublink" onClick={toggleMenu}>Спец. техника</Link>
            </div>
          </div>

          <div className="mobile-nav-group">
            <span className="mobile-nav-link" onClick={() => setIsPartnersMobileSubmenuOpen(!isPartnersMobileSubmenuOpen)} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Партнёры
              <ChevronDown size={20} style={{ transform: isPartnersMobileSubmenuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
            </span>
            <div className={`mobile-subnav ${isPartnersMobileSubmenuOpen ? 'open' : ''}`}>
              <Link to="/partners/all" className="mobile-nav-sublink" onClick={toggleMenu}>Все</Link>
              <Link to="/partners/dealers" className="mobile-nav-sublink" onClick={toggleMenu}>Автосалоны</Link>
              <Link to="/partners/suppliers" className="mobile-nav-sublink" onClick={toggleMenu}>Поставщики</Link>
            </div>
          </div>

          <Link to="/terms" className="mobile-nav-link" onClick={toggleMenu}>Условия</Link>
          <Link to="/calculator" className="mobile-nav-link" onClick={toggleMenu}>{t('header.calculator')}</Link>

          <div className="mobile-nav-group">
            <span className="mobile-nav-link text-primary" onClick={toggleAboutMobileSubmenu} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
              О компании
              <ChevronDown size={20} style={{ transform: isAboutMobileSubmenuOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
            </span>
            <div className={`mobile-subnav ${isAboutMobileSubmenuOpen ? 'open' : ''}`}>
              <Link to="/about" className="mobile-nav-sublink" onClick={toggleMenu}>О нас</Link>
              <Link to="/team" className="mobile-nav-sublink" onClick={toggleMenu}>Команда</Link>
              <Link to="/reports" className="mobile-nav-sublink" onClick={toggleMenu}>Отчеты</Link>
              <Link to="/news" className="mobile-nav-sublink" onClick={toggleMenu}>Новости</Link>
            </div>
          </div>

          <Link to="/contact" className="mobile-nav-link" onClick={toggleMenu}>{t('header.contacts')}</Link>

          <div className="mobile-lang-switcher" style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
            {visibleLangs.map(l => (
              <button
                key={l}
                className={`lang-btn ${i18n.language?.startsWith(l) ? 'active' : ''}`}
                onClick={() => changeLanguage(l)}
              >
                {LANG_LABELS[l].full}
              </button>
            ))}
          </div>

          {navbarSettings.showApplyBtn !== false && (
            <button 
              className="btn btn-primary mobile-btn" 
              onClick={() => { toggleMenu(); handleApplyClick(); }}
            >
              {navbarSettings.applyBtnText || t('header.applyNow')}
            </button>
          )}
        </nav>
      </div>
    </motion.header>
  );
}

export default Header;
