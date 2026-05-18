import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Select, useToast, T, Confirm } from '../ui/AdminUI';
import { Save, Banknote, Percent, Clock, Coins, BarChart2, Plus, Trash2 } from 'lucide-react';

const ICON_OPTIONS = ['Banknote', 'Percent', 'Clock', 'Coins', 'BarChart2', 'TrendingUp', 'Users', 'Star'];
const ICON_MAP = { Banknote, Percent, Clock, Coins, BarChart2 };

function StatCard({ stat, onChange, onDelete }) {
    const Icon = ICON_MAP[stat.icon] || BarChart2;
    const [hov, setHov] = useState(false);

    return (
        <div style={{
            background: hov ? 'rgba(0,166,81,0.07)' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${hov ? 'rgba(0,166,81,0.2)' : 'rgba(255,255,255,0.07)'}`,
            borderRadius: '16px', padding: '22px',
            transition: 'all 0.2s',
        }}
            onMouseOver={() => setHov(true)}
            onMouseOut={() => setHov(false)}
        >
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
                <button onClick={onDelete} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer', padding: '5px' }}>
                    <Trash2 size={16} />
                </button>
            </div>
            {/* Preview */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                marginBottom: '20px', padding: '16px', borderRadius: '12px',
                background: 'linear-gradient(135deg, #00A651, #007a3d)',
            }}>
                <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <Icon size={22} color="#fff" />
                </div>
                <div>
                    <div style={{ color: '#fff', fontSize: '1.4rem', fontWeight: '800' }}>
                        {stat.value}{stat.suffix}
                    </div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{stat.label}</div>
                </div>
            </div>

            {/* Editable fields */}
            <Field label="Значение">
                <Input value={stat.value} onChange={e => onChange({ ...stat, value: e.target.value })} placeholder="600" />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <Field label="Суффикс">
                    <Input value={stat.suffix} onChange={e => onChange({ ...stat, suffix: e.target.value })} placeholder=" тыс" />
                </Field>
                <Field label="Иконка">
                    <Select value={stat.icon} onChange={e => onChange({ ...stat, icon: e.target.value })}>
                        {ICON_OPTIONS.map(ic => <option key={ic} value={ic}>{ic}</option>)}
                    </Select>
                </Field>
            </div>
            <Field label="Подпись">
                <Input value={stat.label} onChange={e => onChange({ ...stat, label: e.target.value })} placeholder="Сумма лизинга" />
            </Field>
        </div>
    );
}

function AdminStats() {
    const [stats, setStats] = useState(adminStore.getStats());
    const { show, Toast } = useToast();

    const handleChange = (idx, newStat) => {
        setStats(s => s.map((item, i) => i === idx ? newStat : item));
    };

    const handleRemove = (idx) => {
        setStats(s => s.filter((_, i) => i !== idx));
    };

    const handleAdd = () => {
        const newId = stats.length > 0 ? Math.max(...stats.map(s => s.id)) + 1 : 1;
        setStats([...stats, { id: newId, label: 'Новое условие', value: '0', suffix: '', icon: 'Banknote' }]);
    };

    const handleSave = () => {
        adminStore.saveStats(stats);
        show('Статистика сохранена');
    };

    return (
        <div>
            <SectionHeader
                title="Статистика / Условия"
                subtitle="Карточки с ключевыми показателями (блок «Условия финансирования»)"
                action={
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Btn variant="secondary" onClick={handleAdd}><Plus size={16} /> Добавить карточку</Btn>
                        <Btn onClick={handleSave}><Save size={16} /> Сохранить всё</Btn>
                    </div>
                }
            />

            <div style={{
                background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)',
                borderRadius: '12px', padding: '14px 18px', marginBottom: '24px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)',
            }}>
                ℹ️ Эти карточки отображаются на главной странице в разделе «Условия финансирования». Измените значения и нажмите «Сохранить».
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {stats.map((stat, idx) => (
                    <StatCard key={stat.id} stat={stat} onChange={newStat => handleChange(idx, newStat)} onDelete={() => handleRemove(idx)} />
                ))}
            </div>

            <Btn size="lg" onClick={handleSave}>
                <Save size={17} /> Сохранить статистику
            </Btn>
            {Toast}
        </div>
    );
}

export default AdminStats;
