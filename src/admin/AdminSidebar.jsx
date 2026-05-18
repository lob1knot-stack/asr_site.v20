import React, { useState } from 'react';
import {
    LayoutDashboard, Globe, LayoutTemplate, Newspaper, FileText,
    Image, BarChart2, Settings, Users,
    LogOut, ExternalLink, ChevronRight, ChevronDown, X,
    Home, Car, Briefcase, Handshake, FileQuestion, Phone,
    UserRound, FileCheck, PanelBottom, Star, Building2, Zap, Sun, Wrench, BarChart
} from 'lucide-react';

// Новая структура меню согласно рубрикатору
const navStructure = [
    {
        id: 'dashboard',
        label: 'Обзор',
        icon: LayoutDashboard,
    },
    {
        id: 'pages',
        label: 'Страницы сайта',
        icon: Globe,
        children: [
            { id: 'page-home', label: 'Главная', icon: Home },
            { id: 'page-auto', label: 'Автолизинг', icon: Car },
            {
                id: 'group-equipment',
                label: 'Оборудование и техника',
                icon: Zap,
                children: [
                    { id: 'page-solar', label: 'Солнечные панели', icon: Sun },
                    { id: 'page-special', label: 'Спецтехника', icon: Wrench },
                ],
            },
            { id: 'page-partners', label: 'Партнёры', icon: Handshake },
            { id: 'page-terms', label: 'Условия', icon: FileCheck },
            { id: 'page-about', label: 'О компании', icon: Building2 },
            { id: 'page-contacts', label: 'Контакты', icon: Phone },
            { id: 'page-footer', label: 'Футер', icon: PanelBottom },
        ]
    },
    {
        id: 'templates',
        label: 'Шаблоны блоков',
        icon: LayoutTemplate,
        children: [
            { id: 'tpl-required-docs', label: 'Необходимые документы', icon: FileText },
            { id: 'tpl-why-us', label: 'Почему мы', icon: Star },
            { id: 'tpl-steps', label: 'Шаги лизинга', icon: Zap },
            { id: 'tpl-faq', label: 'FAQ', icon: FileQuestion },
            { id: 'tpl-partners-block', label: 'Блок партнёров', icon: Handshake },
        ]
    },
    {
        id: 'news',
        label: 'Новости',
        icon: Newspaper,
    },
    {
        id: 'reports',
        label: 'Финансовая отчётность',
        icon: BarChart,
    },
    {
        id: 'forms',
        label: 'Формы и заявки',
        icon: FileText,
    },
    {
        id: 'media',
        label: 'Медиафайлы',
        icon: Image,
    },
    {
        id: 'analytics',
        label: 'Аналитика',
        icon: BarChart2,
    },
    {
        id: 'site-settings',
        label: 'Настройки сайта',
        icon: Settings,
    },
    {
        id: 'users',
        label: 'Пользователи / Роли',
        icon: Users,
    },
];

function NavItem({ item, active, onNav, collapsed, depth = 0, lightTheme }) {
    const Icon = item.icon;
    const hasChildren = item.children && item.children.length > 0;
    const isActive = active === item.id;
    // Deep check: isChildActive if any descendant matches
    const isDescendantActive = (children) =>
        children?.some(c => c.id === active || isDescendantActive(c.children));
    const isChildActive = hasChildren && isDescendantActive(item.children);
    const [open, setOpen] = useState(isChildActive);

    const handleClick = () => {
        if (hasChildren) {
            if (!collapsed) setOpen(o => !o);
            else onNav(item.children[0].id);
        } else {
            onNav(item.id);
        }
    };

    const inactiveColor = lightTheme ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.45)';
    const hoverBg = lightTheme ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)';
    const hoverColor = lightTheme ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.7)';

    const btnStyle = {
        width: '100%',
        padding: collapsed ? '12px 0' : depth > 0 ? '9px 12px 9px 38px' : '11px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        gap: '10px',
        background: isActive
            ? 'linear-gradient(135deg, rgba(0,166,81,0.2), rgba(0,166,81,0.08))'
            : isChildActive && !open
                ? 'rgba(0,166,81,0.06)'
                : 'transparent',
        border: 'none',
        borderRadius: '10px',
        color: isActive ? '#00A651' : isChildActive ? 'rgba(0,166,81,0.8)' : inactiveColor,
        cursor: 'pointer',
        fontSize: depth > 0 ? '0.85rem' : '0.9rem',
        fontWeight: isActive ? '600' : '400',
        marginBottom: '2px',
        transition: 'all 0.2s',
        textAlign: 'left',
        position: 'relative',
        boxShadow: isActive ? 'inset 0 0 0 1px rgba(0,166,81,0.25)' : 'none',
        fontFamily: "'Inter', sans-serif",
        flexShrink: 0,
    };

    return (
        <div>
            <button
                onClick={handleClick}
                title={collapsed ? item.label : ''}
                style={btnStyle}
                onMouseOver={e => { if (!isActive) { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor; } }}
                onMouseOut={e => { if (!isActive) { e.currentTarget.style.background = isChildActive && !open ? 'rgba(0,166,81,0.06)' : 'transparent'; e.currentTarget.style.color = isActive ? '#00A651' : isChildActive ? 'rgba(0,166,81,0.8)' : inactiveColor; } }}
            >
                {isActive && !collapsed && (
                    <div style={{
                        position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)',
                        width: '3px', height: '60%', background: '#00A651', borderRadius: '0 4px 4px 0',
                    }} />
                )}
                <Icon size={depth > 0 ? 15 : 17} style={{ flexShrink: 0, opacity: depth > 0 ? 0.7 : 1 }} />
                {!collapsed && <span style={{ flex: 1 }}>{item.label}</span>}
                {!collapsed && hasChildren && (
                    <div style={{ transition: 'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none', opacity: 0.5 }}>
                        <ChevronRight size={14} />
                    </div>
                )}
            </button>

            {/* Children */}
            {hasChildren && !collapsed && open && (
                <div style={{
                    overflow: 'hidden',
                    maxHeight: open ? '500px' : '0',
                    transition: 'max-height 0.3s ease',
                    borderLeft: '1px solid rgba(0,166,81,0.15)',
                    marginLeft: '22px',
                    paddingLeft: '4px',
                    marginBottom: '4px',
                }}>
                    {item.children.map(child => (
                        <NavItem key={child.id} item={child} active={active} onNav={onNav} collapsed={collapsed} depth={depth + 1} lightTheme={lightTheme} />
                    ))}
                </div>
            )}
        </div>
    );
}

function AdminSidebar({ active, onNav, onLogout, collapsed, onToggle, lightTheme }) {
    const sidebarW = collapsed ? '72px' : '268px';
    const bg = lightTheme
        ? 'linear-gradient(180deg, #ffffff 0%, #f8f9fb 100%)'
        : 'linear-gradient(180deg, #0f1117 0%, #141820 100%)';
    const border = lightTheme ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.06)';
    const logoText = lightTheme ? '#111827' : '#fff';
    const logoSubtext = lightTheme ? 'rgba(0,0,0,0.35)' : 'rgba(255,255,255,0.35)';
    const toggleBg = lightTheme ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';
    const toggleColor = lightTheme ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.4)';
    const expandBg = lightTheme ? '#f0f2f5' : '#1a1f2e';
    const expandBorder = lightTheme ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.1)';
    const linkColor = lightTheme ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.35)';
    const linkHoverBg = lightTheme ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.04)';
    const linkHoverColor = lightTheme ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.6)';

    return (
        <aside style={{
            width: sidebarW,
            minHeight: '100vh',
            background: bg,
            borderRight: `1px solid ${border}`,
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed',
            top: 0, left: 0, bottom: 0,
            zIndex: 100,
            transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
            overflow: 'hidden',
        }}>
            {/* Logo */}
            <div style={{
                padding: collapsed ? '20px 0' : '20px 16px',
                borderBottom: `1px solid ${border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'space-between',
                flexShrink: 0,
            }}>
                {!collapsed && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '10px',
                            background: 'linear-gradient(135deg, #00A651, #007a3d)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            boxShadow: '0 4px 12px rgba(0,166,81,0.3)',
                        }}>
                            <span style={{ color: '#fff', fontWeight: '900', fontSize: '1rem' }}>A</span>
                        </div>
                        <div>
                            <div style={{ color: logoText, fontWeight: '700', fontSize: '0.95rem', lineHeight: 1 }}>ASR Admin</div>
                            <div style={{ color: logoSubtext, fontSize: '0.7rem', marginTop: '2px' }}>CMS v3.0</div>
                        </div>
                    </div>
                )}
                {collapsed && (
                    <div style={{
                        width: '38px', height: '38px', borderRadius: '12px',
                        background: 'linear-gradient(135deg, #00A651, #007a3d)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <span style={{ color: '#fff', fontWeight: '900', fontSize: '1.1rem' }}>A</span>
                    </div>
                )}
                {!collapsed && (
                    <button onClick={onToggle} style={{
                        background: toggleBg, border: 'none', borderRadius: '8px',
                        color: toggleColor, cursor: 'pointer',
                        width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <X size={14} />
                    </button>
                )}
                {collapsed && (
                    <button onClick={onToggle} style={{
                        position: 'absolute', top: '22px', right: '-12px',
                        background: expandBg, border: `1px solid ${expandBorder}`, borderRadius: '8px',
                        color: toggleColor, cursor: 'pointer',
                        width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                        <ChevronRight size={14} />
                    </button>
                )}
            </div>

            {/* Nav */}
            <nav style={{ flex: 1, padding: collapsed ? '12px 4px' : '12px 10px', overflowY: 'auto' }}>
                {navStructure.map(item => (
                    <NavItem key={item.id} item={item} active={active} onNav={onNav} collapsed={collapsed} lightTheme={lightTheme} />
                ))}
            </nav>

            {/* Bottom */}
            <div style={{
                borderTop: `1px solid ${border}`,
                padding: collapsed ? '16px 0' : '16px 10px',
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
            }}>
                <a
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title={collapsed ? 'Открыть сайт' : ''}
                    style={{
                        display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
                        gap: '10px', padding: collapsed ? '10px 0' : '9px 12px',
                        borderRadius: '10px', color: linkColor,
                        textDecoration: 'none', fontSize: '0.85rem',
                        transition: 'all 0.2s',
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = linkHoverBg; e.currentTarget.style.color = linkHoverColor; }}
                    onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = linkColor; }}
                >
                    <ExternalLink size={15} />
                    {!collapsed && <span>Открыть сайт</span>}
                </a>
                <button
                    onClick={onLogout}
                    title={collapsed ? 'Выйти' : ''}
                    style={{
                        display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
                        gap: '10px', padding: collapsed ? '10px 0' : '9px 12px',
                        borderRadius: '10px', color: 'rgba(239,68,68,0.6)',
                        background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem',
                        width: '100%', textAlign: 'left',
                        transition: 'all 0.2s',
                        fontFamily: "'Inter', sans-serif",
                    }}
                    onMouseOver={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; e.currentTarget.style.color = '#ef4444'; }}
                    onMouseOut={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(239,68,68,0.6)'; }}
                >
                    <LogOut size={15} />
                    {!collapsed && 'Выйти'}
                </button>
            </div>
        </aside>
    );
}

export default AdminSidebar;
