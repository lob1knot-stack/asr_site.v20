import React, { useState, useEffect, lazy, Suspense } from 'react';
import adminStore from './store/adminStore';
import AdminLogin from './AdminLogin';
import AdminSidebar from './AdminSidebar';

// Lazy-load sections
const AdminDashboard = lazy(() => import('./sections/AdminDashboard'));
const AdminNewsEditor = lazy(() => import('./sections/AdminNewsEditor'));
const AdminTeam = lazy(() => import('./sections/AdminTeam'));
const AdminVacancies = lazy(() => import('./sections/AdminVacancies'));
const AdminReports = lazy(() => import('./sections/AdminReports'));
const AdminContacts = lazy(() => import('./sections/AdminContacts'));
const AdminHero = lazy(() => import('./sections/AdminHero'));
const AdminStats = lazy(() => import('./sections/AdminStats'));
const AdminPartners = lazy(() => import('./sections/AdminPartners'));

// New sections
const AdminSitePages = lazy(() => import('./sections/AdminSitePages'));
const AdminLeasingPage = lazy(() => import('./sections/AdminLeasingPage'));
const AdminTemplates = lazy(() => import('./sections/AdminTemplates'));
const AdminAnalytics = lazy(() => import('./sections/AdminAnalytics'));
const AdminSiteSettings = lazy(() => import('./sections/AdminSiteSettings'));
const AdminMedia = lazy(() => import('./sections/AdminMedia'));
const AdminForms = lazy(() => import('./sections/AdminForms'));

function SectionLoader() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'rgba(255,255,255,0.3)' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{ width: '32px', height: '32px', border: '2px solid rgba(0,166,81,0.3)', borderTopColor: '#00A651', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
                <div style={{ fontSize: '0.85rem' }}>Загрузка...</div>
            </div>
        </div>
    );
}

// Mapping section IDs to components
// Page sub-sections go to AdminSitePages with a preset tab
function makeSitePages(initialPage) {
    return () => <AdminSitePages initialPage={initialPage} />;
}

function makeTemplates(initialTemplate) {
    return () => <AdminTemplates initialTemplate={initialTemplate} />;
}

// Pages section gets page passed as prop
const SitePagesHome = () => <AdminSitePages initialPage="page-home" />;
const SitePagesPartners = () => <AdminSitePages initialPage="page-partners" />;
const SitePagesTerms = () => <AdminSitePages initialPage="page-terms" />;
const SitePagesAbout = () => <AdminSitePages initialPage="page-about" />;
const SitePagesContacts = () => <AdminSitePages initialPage="page-contacts" />;
const SitePagesFooter = () => <AdminSitePages initialPage="page-footer" />;

const LeasingAuto = () => <AdminLeasingPage initialPage="auto" />;
const LeasingSolar = () => <AdminLeasingPage initialPage="solar" />;
const LeasingSpecial = () => <AdminLeasingPage initialPage="special" />;

const TplRequiredDocs = () => <AdminTemplates initialTemplate="tpl-required-docs" />;
const TplWhyUs = () => <AdminTemplates initialTemplate="tpl-why-us" />;
const TplSteps = () => <AdminTemplates initialTemplate="tpl-steps" />;
const TplFAQ = () => <AdminTemplates initialTemplate="tpl-faq" />;
const TplPartners = () => <AdminTemplates initialTemplate="tpl-partners-block" />;

// Users section (re-uses existing team/vacancies/reports)
const AdminUsers = lazy(() => import('./sections/AdminTeam'));

const SECTION_MAP = {
    // Dashboard
    dashboard: AdminDashboard,

    // Страницы сайта
    pages: SitePagesHome,
    'page-home': SitePagesHome,
    'page-auto': LeasingAuto,
    'page-solar': LeasingSolar,
    'page-special': LeasingSpecial,
    'page-partners': SitePagesPartners,
    'page-terms': SitePagesTerms,
    'page-about': SitePagesAbout,
    'page-contacts': SitePagesContacts,
    'page-footer': SitePagesFooter,

    // Шаблоны блоков
    templates: TplRequiredDocs,
    'tpl-required-docs': TplRequiredDocs,
    'tpl-why-us': TplWhyUs,
    'tpl-steps': TplSteps,
    'tpl-faq': TplFAQ,
    'tpl-partners-block': TplPartners,

    // Новости
    news: AdminNewsEditor,

    // Финансовая отчётность
    reports: AdminReports,

    // Формы и заявки
    forms: AdminForms,

    // Медиафайлы
    media: AdminMedia,

    // Аналитика
    analytics: AdminAnalytics,

    // Настройки сайта
    'site-settings': AdminSiteSettings,

    // Пользователи (используем компоненты командной/вакансий)
    users: AdminTeam,

    // Legacy (backwards compat)
    hero: AdminHero,
    stats: AdminStats,
    partners: AdminPartners,
    contacts: AdminContacts,
    team: AdminTeam,
    vacancies: AdminVacancies,
};

// Section title mapping for topbar
const SECTION_TITLES = {
    dashboard: 'Обзор · Dashboard',
    pages: 'Страницы сайта',
    'page-home': 'Главная страница',
    'page-auto': 'Автолизинг (Настройки)',
    'page-solar': 'Солнечные панели (Настройки)',
    'page-special': 'Спецтехника (Настройки)',
    'page-partners': 'Партнёры',
    'page-terms': 'Условия',
    'page-about': 'О компании',
    'page-contacts': 'Контакты',
    'page-footer': 'Футер',
    templates: 'Шаблоны блоков',
    'tpl-required-docs': 'Шаблон: Необходимые документы',
    'tpl-why-us': 'Шаблон: Почему мы',
    'tpl-steps': 'Шаблон: Шаги лизинга',
    'tpl-faq': 'Шаблон: FAQ',
    'tpl-partners-block': 'Шаблон: Блок партнёров',
    news: 'Новости',
    reports: 'Финансовая отчётность',
    forms: 'Формы и заявки',
    media: 'Медиафайлы',
    analytics: 'Аналитика и статистика',
    'site-settings': 'Настройки сайта',
    users: 'Пользователи и команда',
};

function AdminPanel() {
    const [loggedIn, setLoggedIn] = useState(adminStore.isLoggedIn());
    const [section, setSection] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(window.innerWidth < 900);
    const [lightTheme, setLightTheme] = useState(() => localStorage.getItem('asr_admin_theme') === 'light');
    const sidebarW = sidebarCollapsed ? 72 : 268;

    const toggleTheme = () => {
        setLightTheme(t => {
            const next = !t;
            localStorage.setItem('asr_admin_theme', next ? 'light' : 'dark');
            return next;
        });
    };

    useEffect(() => {
        const handleResize = () => setSidebarCollapsed(window.innerWidth < 900);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        adminStore.init?.();
    }, []);

    const handleLogin = () => setLoggedIn(true);
    const handleLogout = () => { adminStore.logout(); setLoggedIn(false); };
    const handleNav = (id) => setSection(id);

    if (!loggedIn) {
        return <AdminLogin onLogin={handleLogin} />;
    }

    const ActiveSection = SECTION_MAP[section] || AdminDashboard;
    const sectionTitle = SECTION_TITLES[section] || 'ASR Admin';

    const th = lightTheme ? {
        bg: '#f0f2f5',
        sidebar: '#ffffff',
        topbar: 'rgba(255,255,255,0.95)',
        content: '#f0f2f5',
        text: '#111827',
        textMuted: '#6b7280',
        border: 'rgba(0,0,0,0.08)',
        scrollbar: 'rgba(0,0,0,0.15)',
        optionBg: '#ffffff',
        loader: 'rgba(0,0,0,0.4)',
    } : {
        bg: '#0f1117',
        sidebar: '#15161e',
        topbar: 'rgba(255,255,255,0.02)',
        content: '#0f1117',
        text: '#ffffff',
        textMuted: 'rgba(255,255,255,0.5)',
        border: 'rgba(255,255,255,0.05)',
        scrollbar: 'rgba(255,255,255,0.12)',
        optionBg: '#1a1f2e',
        loader: 'rgba(255,255,255,0.3)',
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: th.bg,
            fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
            display: 'flex',
        }}>
            {/* Global styles */}
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: ${th.scrollbar}; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: ${lightTheme ? 'rgba(0,0,0,0.25)' : 'rgba(255,255,255,0.22)'}; }
        input, textarea, select, button { font-family: inherit; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
        option { background: ${th.optionBg}; color: ${th.text}; }
      `}</style>

            <AdminSidebar
                active={section}
                onNav={handleNav}
                onLogout={handleLogout}
                collapsed={sidebarCollapsed}
                onToggle={() => setSidebarCollapsed(c => !c)}
                lightTheme={lightTheme}
            />

            {/* Main content */}
            <main style={{
                marginLeft: `${sidebarW}px`,
                flex: 1,
                transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1)',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
            }}>
                {/* Topbar */}
                <div style={{
                    padding: '14px 32px',
                    borderBottom: `1px solid ${th.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    background: th.topbar,
                    backdropFilter: 'blur(10px)',
                    position: 'sticky', top: 0, zIndex: 50,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00A651' }} />
                        <span style={{ color: th.textMuted, fontSize: '0.85rem', fontWeight: '500' }}>
                            {sectionTitle}
                        </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {/* Language toggle */}
                        <div style={{
                            display: 'flex',
                            background: 'rgba(255,255,255,0.06)',
                            border: `1px solid ${th.border}`,
                            borderRadius: '8px',
                            overflow: 'hidden'
                        }}>
                            {['ru', 'en', 'tj'].map(l => (
                                <button
                                    key={l}
                                    onClick={() => {
                                        adminStore.setLang(l);
                                        window.location.reload();
                                    }}
                                    style={{
                                        background: adminStore.getLang() === l ? '#00A651' : 'transparent',
                                        color: adminStore.getLang() === l ? '#fff' : th.textMuted,
                                        border: 'none',
                                        padding: '6px 12px',
                                        cursor: 'pointer',
                                        fontSize: '0.8rem',
                                        fontWeight: '600',
                                        textTransform: 'uppercase',
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    {l}
                                </button>
                            ))}
                        </div>

                        <a
                            href="/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: th.textMuted, fontSize: '0.82rem',
                                textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '5px 12px', borderRadius: '8px',
                                border: `1px solid ${th.border}`,
                                transition: 'all 0.2s',
                            }}
                        >
                            🌐 Открыть сайт
                        </a>
                        <div style={{
                            background: 'rgba(0,166,81,0.12)', border: '1px solid rgba(0,166,81,0.2)',
                            borderRadius: '20px', padding: '5px 14px',
                            color: '#00A651', fontSize: '0.78rem', fontWeight: '600',
                        }}>
                            admin
                        </div>
                    </div>
                </div>

                {/* Section content */}
                <div style={{ padding: '32px', flex: 1, maxWidth: '1400px', width: '100%', margin: '0 auto', color: th.text }}>
                    <Suspense fallback={<SectionLoader />}>
                        <ActiveSection onNav={handleNav} />
                    </Suspense>
                </div>
            </main>
        </div>
    );
}

export default AdminPanel;
