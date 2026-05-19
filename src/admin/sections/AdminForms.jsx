import React, { useState, useEffect, useCallback } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Badge, useToast, T } from '../ui/AdminUI';
import { FileText, Trash2, Download, CheckCircle, Clock, XCircle, Mail, Phone, User, Calendar, Package, Coins, MapPin } from 'lucide-react';

function fmtDate(v) {
    if (!v) return '';
    const d = new Date(v);
    if (isNaN(d)) return String(v);
    const p = n => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

// Server rows are snake_case — normalise to the shape this view renders.
function normalize(row) {
    return {
        id: row.id,
        name: row.name || '',
        phone: row.phone || '',
        email: row.email || '',
        product: row.product || '',
        amount: row.amount || '',
        term: row.term || '',
        assetType: row.asset_type || row.assetType || '',
        message: row.message || '',
        source: row.source || '',
        status: row.status || 'new',
        date: fmtDate(row.created_at || row.date),
    };
}

const STATUS_CONFIG = {
    new: { label: 'Новая', color: '#3b82f6', icon: Clock },
    processed: { label: 'Обработана', color: '#00A651', icon: CheckCircle },
    rejected: { label: 'Отклонена', color: '#ef4444', icon: XCircle },
};

function AdminForms() {
    const [submissions, setSubmissions] = useState([]);
    const [selected, setSelected] = useState(null);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');
    const { show, Toast } = useToast();

    const fetchSubmissions = useCallback(async () => {
        setLoading(true);
        setLoadError('');
        try {
            const rows = await adminStore.getSubmissions();
            setSubmissions(rows.map(normalize));
        } catch (err) {
            setLoadError(err.message || 'Не удалось загрузить заявки');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchSubmissions(); }, [fetchSubmissions]);

    const handleStatus = async (id, status) => {
        try {
            await adminStore.updateSubmissionStatus(id, status);
            setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s));
            if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
            show('Статус обновлён');
        } catch (err) {
            show(err.message || 'Ошибка обновления', 'error');
        }
    };

    const handleDelete = async (id) => {
        try {
            await adminStore.deleteSubmission(id);
            setSubmissions(prev => prev.filter(s => s.id !== id));
            setSelected(null);
            show('Заявка удалена', 'error');
        } catch (err) {
            show(err.message || 'Ошибка удаления', 'error');
        }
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
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <Btn variant="secondary" onClick={fetchSubmissions}>
                            ↻ Обновить
                        </Btn>
                        <Btn variant="secondary" onClick={exportCSV}>
                            <Download size={16} /> Экспорт CSV
                        </Btn>
                    </div>
                }
            />

            {loading && (
                <div style={{ textAlign: 'center', padding: '48px', color: T.textMuted }}>
                    Загрузка заявок…
                </div>
            )}

            {!loading && loadError && (
                <div style={{
                    background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
                    borderRadius: '12px', padding: '16px', color: '#ef4444', marginBottom: '20px',
                }}>
                    {loadError}. Проверьте, что вы вошли в систему и сервер доступен.
                </div>
            )}

            {!loading && !loadError && (<>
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
                                        {sub.amount}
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
                                { icon: FileText, label: 'Продукт / страница', value: selected.product },
                                { icon: Coins, label: 'Сумма', value: selected.amount },
                                { icon: Calendar, label: 'Срок', value: selected.term },
                                { icon: Package, label: 'Тип актива', value: selected.assetType },
                                { icon: MapPin, label: 'Источник', value: selected.source },
                                { icon: Calendar, label: 'Дата', value: selected.date },
                            ].filter(f => f.value).map(({ icon: Icon, label, value }) => (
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
            </>)}
            {Toast}
        </div>
    );
}

export default AdminForms;
