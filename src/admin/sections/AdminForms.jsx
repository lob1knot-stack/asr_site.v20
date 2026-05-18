import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Badge, useToast, T } from '../ui/AdminUI';
import { FileText, Eye, Trash2, Download, CheckCircle, Clock, XCircle, Mail, Phone, User, Calendar } from 'lucide-react';

const SUBMISSIONS_KEY = 'asr_admin_form_submissions';

function loadSubmissions() {
    try {
        const raw = localStorage.getItem(SUBMISSIONS_KEY);
        return raw ? JSON.parse(raw) : [
            { id: 1, name: 'Алишер Назаров', phone: '+992 90 123 45 67', email: 'alisher@mail.com', product: 'Автолизинг', amount: '150 000', message: 'Хочу оформить лизинг на BYD Han', status: 'new', date: '05.05.2026 14:22' },
            { id: 2, name: 'Фирдавс Рахимов', phone: '+992 93 456 78 90', email: 'firdavs@biz.com', product: 'Бизнес-лизинг', amount: '500 000', message: 'Нужна спецтехника для строительной компании', status: 'processed', date: '04.05.2026 10:05' },
            { id: 3, name: 'Мадина Касымова', phone: '+992 88 789 01 23', email: 'madina@gmail.com', product: 'Солнечные панели', amount: '80 000', message: 'Интересует финансирование солнечных панелей для дома', status: 'rejected', date: '03.05.2026 16:40' },
        ];
    } catch { return []; }
}

const STATUS_CONFIG = {
    new: { label: 'Новая', color: '#3b82f6', icon: Clock },
    processed: { label: 'Обработана', color: '#00A651', icon: CheckCircle },
    rejected: { label: 'Отклонена', color: '#ef4444', icon: XCircle },
};

function AdminForms() {
    const [submissions, setSubmissions] = useState(loadSubmissions);
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('all');
    const { show, Toast } = useToast();

    const handleStatus = (id, status) => {
        const updated = submissions.map(s => s.id === id ? { ...s, status } : s);
        setSubmissions(updated);
        localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
        if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
        show('Статус обновлён');
    };

    const handleDelete = (id) => {
        const updated = submissions.filter(s => s.id !== id);
        setSubmissions(updated);
        localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(updated));
        setSelected(null);
        show('Заявка удалена', 'error');
    };

    const filtered = filter === 'all' ? submissions : submissions.filter(s => s.status === filter);

    const exportCSV = () => {
        const headers = ['ID', 'Имя', 'Телефон', 'Email', 'Продукт', 'Сумма', 'Статус', 'Дата'];
        const rows = submissions.map(s => [s.id, s.name, s.phone, s.email, s.product, s.amount, STATUS_CONFIG[s.status]?.label, s.date]);
        const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'asr_submissions.csv'; a.click();
    };

    return (
        <div>
            <SectionHeader
                title="Формы и заявки"
                subtitle={`${submissions.length} заявок · ${submissions.filter(s => s.status === 'new').length} новых`}
                action={
                    <Btn variant="secondary" onClick={exportCSV}>
                        <Download size={16} /> Экспорт CSV
                    </Btn>
                }
            />

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => {
                    const Icon = cfg.icon;
                    const count = submissions.filter(s => s.status === key).length;
                    return (
                        <div key={key} style={{
                            background: `${cfg.color}10`, border: `1px solid ${cfg.color}30`,
                            borderRadius: '12px', padding: '16px',
                            display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer',
                        }} onClick={() => setFilter(filter === key ? 'all' : key)}>
                            <Icon size={20} color={cfg.color} />
                            <div>
                                <div style={{ color: '#fff', fontWeight: '700', fontSize: '1.4rem', lineHeight: 1 }}>{count}</div>
                                <div style={{ color: T.textMuted, fontSize: '0.8rem', marginTop: '3px' }}>{cfg.label}</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 380px' : '1fr', gap: '16px' }}>
                {/* List */}
                <div>
                    {/* Filter */}
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '14px' }}>
                        {[{ k: 'all', l: `Все (${submissions.length})` }, ...Object.entries(STATUS_CONFIG).map(([k, c]) => ({ k, l: `${c.label} (${submissions.filter(s => s.status === k).length})` }))].map(f => (
                            <button key={f.k} onClick={() => setFilter(f.k)} style={{
                                padding: '6px 14px', borderRadius: '8px', fontSize: '0.82rem', border: 'none',
                                cursor: 'pointer', fontFamily: "'Inter', sans-serif",
                                background: filter === f.k ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.04)',
                                color: filter === f.k ? '#00A651' : T.textMuted,
                            }}>{f.l}</button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {filtered.map(sub => {
                            const cfg = STATUS_CONFIG[sub.status] || STATUS_CONFIG.new;
                            const StatusIcon = cfg.icon;
                            return (
                                <div key={sub.id}
                                    onClick={() => setSelected(selected?.id === sub.id ? null : sub)}
                                    style={{
                                        background: selected?.id === sub.id ? 'rgba(0,166,81,0.08)' : 'rgba(255,255,255,0.03)',
                                        border: selected?.id === sub.id ? '1px solid rgba(0,166,81,0.25)' : '1px solid rgba(255,255,255,0.07)',
                                        borderRadius: '12px', padding: '14px 16px',
                                        cursor: 'pointer', transition: 'all 0.2s',
                                        display: 'flex', alignItems: 'center', gap: '14px',
                                    }}
                                >
                                    <StatusIcon size={18} color={cfg.color} style={{ flexShrink: 0 }} />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                                            <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>{sub.name}</span>
                                            <Badge color={cfg.color}>{cfg.label}</Badge>
                                        </div>
                                        <div style={{ display: 'flex', gap: '14px', color: T.textMuted, fontSize: '0.78rem', flexWrap: 'wrap' }}>
                                            <span>{sub.product}</span>
                                            <span>· {sub.phone}</span>
                                            <span>· {sub.date}</span>
                                        </div>
                                    </div>
                                    <div style={{ color: T.textMuted, fontSize: '0.8rem', fontWeight: '600', flexShrink: 0 }}>
                                        {sub.amount && `${sub.amount} TJS`}
                                    </div>
                                </div>
                            );
                        })}
                        {filtered.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '48px', color: T.textMuted }}>
                                <FileText size={36} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
                                <p>Нет заявок</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Detail */}
                {selected && (
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px', position: 'sticky', top: '80px', alignSelf: 'start' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <h3 style={{ color: '#fff', fontWeight: '700', margin: 0 }}>Заявка #{selected.id}</h3>
                            <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', color: T.textMuted, cursor: 'pointer', fontSize: '1.2rem' }}>×</button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
                            {[
                                { icon: User, label: 'Имя', value: selected.name },
                                { icon: Phone, label: 'Телефон', value: selected.phone },
                                { icon: Mail, label: 'Email', value: selected.email },
                                { icon: FileText, label: 'Продукт', value: selected.product },
                                { icon: Calendar, label: 'Дата', value: selected.date },
                            ].map(({ icon: Icon, label, value }) => (
                                <div key={label} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                                    <Icon size={15} color={T.textMuted} style={{ marginTop: '2px', flexShrink: 0 }} />
                                    <div>
                                        <div style={{ color: T.textMuted, fontSize: '0.75rem' }}>{label}</div>
                                        <div style={{ color: '#fff', fontSize: '0.88rem' }}>{value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {selected.message && (
                            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '8px', padding: '12px', marginBottom: '16px' }}>
                                <div style={{ color: T.textMuted, fontSize: '0.75rem', marginBottom: '6px' }}>Сообщение</div>
                                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: '1.5' }}>{selected.message}</div>
                            </div>
                        )}

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <p style={{ color: T.textMuted, fontSize: '0.78rem', margin: '0 0 6px' }}>Изменить статус:</p>
                            {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                                <button key={key} onClick={() => handleStatus(selected.id, key)} style={{
                                    padding: '9px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                                    background: selected.status === key ? `${cfg.color}20` : 'rgba(255,255,255,0.04)',
                                    color: selected.status === key ? cfg.color : T.textMuted,
                                    fontFamily: "'Inter', sans-serif", fontWeight: '500', fontSize: '0.85rem',
                                    transition: 'all 0.2s', textAlign: 'left',
                                    display: 'flex', alignItems: 'center', gap: '8px',
                                }}>
                                    {React.createElement(cfg.icon, { size: 14 })} {cfg.label}
                                </button>
                            ))}
                            <button onClick={() => handleDelete(selected.id)} style={{
                                marginTop: '8px', padding: '9px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                                background: 'rgba(239,68,68,0.08)', color: '#ef4444',
                                fontFamily: "'Inter', sans-serif", fontWeight: '500', fontSize: '0.85rem',
                                display: 'flex', alignItems: 'center', gap: '8px',
                            }}>
                                <Trash2 size={14} /> Удалить заявку
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {Toast}
        </div>
    );
}

export default AdminForms;
