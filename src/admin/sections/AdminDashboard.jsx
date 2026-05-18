import React from 'react';
import adminStore from '../store/adminStore';
import {
    Newspaper, Users, Briefcase, FileText,
    Phone, BarChart2, Image, HandshakeIcon,
    TrendingUp, Eye, PlusCircle, Settings,
} from 'lucide-react';

// Stat card component
function DashCard({ icon: Icon, color, label, value, sub, onClick }) {
    const [hovered, setHovered] = React.useState(false);
    return (
        <div
            onClick={onClick}
            onMouseOver={() => setHovered(true)}
            onMouseOut={() => setHovered(false)}
            style={{
                background: hovered
                    ? `linear-gradient(135deg, ${color}22, ${color}10)`
                    : 'rgba(255,255,255,0.03)',
                border: `1px solid ${hovered ? color + '40' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: '16px',
                padding: '24px',
                cursor: onClick ? 'pointer' : 'default',
                transition: 'all 0.25s ease',
                transform: hovered && onClick ? 'translateY(-2px)' : 'none',
                boxShadow: hovered && onClick ? `0 12px 28px ${color}18` : 'none',
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{
                    width: '48px', height: '48px', borderRadius: '14px',
                    background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Icon size={22} color={color} />
                </div>
                {onClick && (
                    <div style={{
                        background: hovered ? color : 'rgba(255,255,255,0.05)',
                        borderRadius: '8px', padding: '6px 10px',
                        fontSize: '0.75rem', color: hovered ? '#fff' : 'rgba(255,255,255,0.35)',
                        transition: 'all 0.25s',
                    }}>
                        Управлять →
                    </div>
                )}
            </div>
            <div style={{ fontSize: '2rem', fontWeight: '800', color: '#fff', lineHeight: 1, marginBottom: '6px' }}>{value}</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.88rem' }}>{label}</div>
            {sub && <div style={{ color: color, fontSize: '0.8rem', marginTop: '6px' }}>{sub}</div>}
        </div>
    );
}

// Recent news row
function NewsRow({ item }) {
    return (
        <div style={{
            display: 'flex', alignItems: 'center', gap: '14px',
            padding: '12px 16px', borderRadius: '10px',
            background: 'rgba(255,255,255,0.02)', marginBottom: '8px',
        }}>
            <img src={item.image} alt="" style={{ width: '48px', height: '36px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ color: '#fff', fontSize: '0.88rem', fontWeight: '500', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</div>
                <div style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem', marginTop: '2px' }}>{item.date}</div>
            </div>
            <div style={{
                flexShrink: 0, fontSize: '0.75rem', padding: '4px 10px', borderRadius: '20px',
                background: item.published ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.06)',
                color: item.published ? '#00A651' : 'rgba(255,255,255,0.35)',
            }}>
                {item.published ? 'Опубл.' : 'Черновик'}
            </div>
        </div>
    );
}

function AdminDashboard({ onNav }) {
    const news = adminStore.getNews();
    const team = adminStore.getTeam();
    const vacancies = adminStore.getVacancies();
    const reports = adminStore.getReports();
    const partners = adminStore.getPartners();

    const publishedNews = news.filter(n => n.published).length;
    const activeVacancies = vacancies.filter(v => v.active).length;

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: '32px' }}>
                <h1 style={{ fontSize: '1.7rem', fontWeight: '800', color: '#fff', margin: 0, letterSpacing: '-0.5px' }}>
                    Обзор
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.4)', margin: '6px 0 0', fontSize: '0.9rem' }}>
                    Добро пожаловать в панель управления сайтом ASR Лизинг
                </p>
            </div>

            {/* Cards */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                gap: '16px',
                marginBottom: '32px',
            }}>
                <DashCard icon={Newspaper} color="#00A651" label="Новостей" value={news.length} sub={`${publishedNews} опубликовано`} onClick={() => onNav('news')} />
                <DashCard icon={Users} color="#6366f1" label="Членов команды" value={team.length} onClick={() => onNav('team')} />
                <DashCard icon={Briefcase} color="#f59e0b" label="Вакансий" value={vacancies.length} sub={`${activeVacancies} активных`} onClick={() => onNav('vacancies')} />
                <DashCard icon={FileText} color="#14b8a6" label="Отчетов" value={reports.length} onClick={() => onNav('reports')} />
                <DashCard icon={HandshakeIcon} color="#ec4899" label="Партнеров" value={partners.length} onClick={() => onNav('partners')} />
            </div>

            {/* Quick Actions */}
            <div style={{ marginBottom: '32px' }}>
                <h2 style={{ fontWeight: '600', color: 'rgba(255,255,255,0.6)', margin: '0 0 14px', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.78rem' }}>
                    Быстрые действия
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {[
                        { label: '+ Добавить новость', nav: 'news', color: '#00A651' },
                        { label: '+ Добавить вакансию', nav: 'vacancies', color: '#f59e0b' },
                        { label: '+ Добавить отчет', nav: 'reports', color: '#14b8a6' },
                        { label: 'Редактировать Hero', nav: 'hero', color: '#6366f1' },
                        { label: 'Контактная информация', nav: 'contacts', color: '#ec4899' },
                    ].map(a => (
                        <button
                            key={a.nav}
                            onClick={() => onNav(a.nav)}
                            style={{
                                padding: '10px 18px',
                                background: `${a.color}15`,
                                border: `1px solid ${a.color}30`,
                                borderRadius: '10px',
                                color: a.color,
                                cursor: 'pointer',
                                fontSize: '0.88rem',
                                fontWeight: '500',
                                transition: 'all 0.2s',
                                fontFamily: "'Inter', sans-serif",
                            }}
                            onMouseOver={e => { e.currentTarget.style.background = `${a.color}25`; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                            onMouseOut={e => { e.currentTarget.style.background = `${a.color}15`; e.currentTarget.style.transform = 'none'; }}
                        >
                            {a.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Recent news */}
            <div style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '16px',
                padding: '24px',
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                    <h2 style={{ color: '#fff', fontWeight: '600', fontSize: '1rem', margin: 0 }}>Последние новости</h2>
                    <button onClick={() => onNav('news')} style={{
                        background: 'none', border: 'none', color: '#00A651', cursor: 'pointer',
                        fontSize: '0.83rem', fontFamily: "'Inter', sans-serif",
                    }}>
                        Все новости →
                    </button>
                </div>
                {news.slice(0, 4).map(item => <NewsRow key={item.id} item={item} />)}
            </div>
        </div>
    );
}

export default AdminDashboard;
