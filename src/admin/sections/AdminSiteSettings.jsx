import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, Toggle, useToast, T } from '../ui/AdminUI';
import { Save, Settings, Globe, Shield, Eye, EyeOff, Palette } from 'lucide-react';

const ALL_LANGS = [
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' },
    { code: 'tj', label: 'Тоҷикӣ' },
];

function AdminSiteSettings() {
    const [settings, setSettings] = useState(() => adminStore.getSiteSettings());
    const { show, Toast } = useToast();
    const set = (k, v) => setSettings(s => ({ ...s, [k]: v }));

    const enabledLangs = settings.enabledLangs || ['ru', 'en'];
    const toggleLang = (code, on) => {
        if (code === 'ru') return; // RU is always available
        const next = on
            ? [...new Set([...enabledLangs, code])]
            : enabledLangs.filter(l => l !== code);
        set('enabledLangs', next.length ? next : ['ru']);
    };

    const handleSave = () => {
        if (settings.navbar) {
            adminStore.saveNavbar(settings.navbar);
        }
        adminStore.saveSiteSettings(settings);
        show('Настройки сайта сохранены ✓');
    };

    return (
        <div>
            <SectionHeader
                title="Настройки сайта"
                subtitle="Глобальные параметры сайта"
                action={<Btn onClick={handleSave}><Save size={16} /> Сохранить</Btn>}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {/* General */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                    <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Globe size={16} color="#00A651" /> Общие настройки
                    </h3>
                    <Field label="Название сайта">
                        <Input value={settings.siteName} onChange={e => set('siteName', e.target.value)} />
                    </Field>
                    <Field label="Слоган">
                        <Input value={settings.siteTagline} onChange={e => set('siteTagline', e.target.value)} />
                    </Field>
                    <Field label="URL сайта">
                        <Input value={settings.siteUrl} onChange={e => set('siteUrl', e.target.value)} placeholder="https://..." />
                    </Field>
                    <Field label="Email администратора">
                        <Input value={settings.adminEmail} onChange={e => set('adminEmail', e.target.value)} type="email" />
                    </Field>
                    <Field label="Язык по умолчанию">
                        <select value={settings.language} onChange={e => set('language', e.target.value)} style={{
                            width: '100%', padding: '11px 14px', background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px',
                            color: '#fff', fontSize: '0.9rem', outline: 'none',
                        }}>
                            <option value="ru">Русский</option>
                            <option value="tg">Тоҷикӣ</option>
                            <option value="en">English</option>
                        </select>
                    </Field>
                </div>

                {/* Security & Visibility */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                        <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Shield size={16} color="#00A651" /> Режимы и доступность
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            <Toggle checked={settings.maintenanceMode} onChange={v => set('maintenanceMode', v)} label="Режим обслуживания (сайт offline)" />
                            <Toggle checked={settings.showCalculator} onChange={v => set('showCalculator', v)} label="Показывать Калькулятор" />
                            <Toggle checked={settings.showVacancies} onChange={v => set('showVacancies', v)} label="Показывать раздел Вакансии" />
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                        <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Globe size={16} color="#00A651" /> Языки для посетителей
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.78rem', margin: '0 0 16px' }}>
                            Какие языки видит посетитель сайта. Русский доступен всегда. Контент на скрытом языке можно подготовить заранее в админке.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                            {ALL_LANGS.map(l => (
                                <Toggle
                                    key={l.code}
                                    checked={l.code === 'ru' ? true : enabledLangs.includes(l.code)}
                                    onChange={v => toggleLang(l.code, v)}
                                    label={l.code === 'ru' ? `${l.label} (всегда включён)` : l.label}
                                />
                            ))}
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                        <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Palette size={16} color="#00A651" /> Цветовая схема
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                            <Field label="Основной цвет">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <input type="color" value={settings.primaryColor} onChange={e => set('primaryColor', e.target.value)} style={{ width: '40px', height: '40px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: 'none' }} />
                                    <Input value={settings.primaryColor} onChange={e => set('primaryColor', e.target.value)} />
                                </div>
                            </Field>
                            <Field label="Акцентный цвет">
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <input type="color" value={settings.accentColor} onChange={e => set('accentColor', e.target.value)} style={{ width: '40px', height: '40px', borderRadius: '8px', border: 'none', cursor: 'pointer', background: 'none' }} />
                                    <Input value={settings.accentColor} onChange={e => set('accentColor', e.target.value)} />
                                </div>
                            </Field>
                        </div>
                    </div>
                </div>

                {/* SEO */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                    <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 16px' }}>
                        🔍 robots.txt
                    </h3>
                    <Textarea value={settings.robotsTxt} onChange={e => set('robotsTxt', e.target.value)} rows={4} />
                </div>

                {/* Navbar Button */}
                <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px' }}>
                    <h3 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '600', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Settings size={16} color="#00A651" /> Кнопка в Navbar
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <Toggle 
                            checked={settings.navbar?.showApplyBtn !== false} 
                            onChange={v => set('navbar', { ...settings.navbar, showApplyBtn: v })} 
                            label="Показывать кнопку &laquo;Оставить заявку&raquo;" 
                        />
                        <Field label="Текст кнопки">
                            <Input 
                                value={settings.navbar?.applyBtnText || 'Оставить заявку'} 
                                onChange={e => set('navbar', { ...settings.navbar, applyBtnText: e.target.value })} 
                            />
                        </Field>
                        <Field label="Ссылка кнопки">
                            <Input 
                                value={settings.navbar?.applyBtnUrl || '/#application-form'} 
                                onChange={e => set('navbar', { ...settings.navbar, applyBtnUrl: e.target.value })} 
                            />
                        </Field>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '20px' }}>
                <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить настройки</Btn>
            </div>
            {Toast}
        </div>
    );
}

export default AdminSiteSettings;
