import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, RichTextarea, useToast, T, Card } from '../ui/AdminUI';
import { Save, MapPin, Phone, Mail, Clock, Map } from 'lucide-react';

function AdminContacts() {
    const saved = adminStore.getContacts();
    const [form, setForm] = useState(saved);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const { show, Toast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        adminStore.saveContacts(form);
        show('Контактная информация сохранена');
    };

    const infoItems = [
        { icon: MapPin, key: 'address', label: 'Адрес', placeholder: 'Республика Таджикистан, г. Душанбе...', type: 'text', color: '#6366f1' },
        { icon: Phone, key: 'phone', label: 'Телефон', placeholder: '+992 (44) 123-45-67', type: 'tel', color: T.green },
        { icon: Mail, key: 'email', label: 'Email', placeholder: 'info@asrfinance.com', type: 'email', color: '#f59e0b' },
        { icon: Clock, key: 'workingHours', label: 'Часы работы', placeholder: 'Пн–Пт: 9:00–18:00', type: 'text', color: '#14b8a6' },
    ];

    return (
        <div>
            <SectionHeader title="Контактная информация" subtitle="Адрес, телефон и ссылка на карту" />

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px', marginBottom: '20px' }}>
                    {infoItems.map(({ icon: Icon, key, label, placeholder, type, color }) => (
                        <div key={key} style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            borderRadius: '14px', padding: '20px',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                                <div style={{
                                    width: '36px', height: '36px', borderRadius: '10px',
                                    background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <Icon size={18} color={color} />
                                </div>
                                <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>{label}</span>
                            </div>
                            <Input
                                type={type}
                                value={form[key] || ''}
                                onChange={e => set(key, e.target.value)}
                                placeholder={placeholder}
                            />
                        </div>
                    ))}
                </div>

                {/* Map embed URL */}
                <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: '14px', padding: '20px', marginBottom: '20px',
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(236,72,153,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Map size={18} color="#ec4899" />
                        </div>
                        <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem' }}>URL карты (Google Maps Embed)</span>
                    </div>
                    <RichTextarea
                        value={form.mapUrl || ''}
                        onChange={e => set('mapUrl', e.target.value)}
                        placeholder="https://www.google.com/maps/embed?pb=..."
                        rows={3}
                    />
                    {form.mapUrl && (
                        <div style={{ marginTop: '14px', borderRadius: '12px', overflow: 'hidden', height: '220px', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <iframe
                                src={form.mapUrl}
                                width="100%" height="220"
                                style={{ border: 0, display: 'block' }}
                                allowFullScreen loading="lazy"
                                title="Map Preview"
                            />
                        </div>
                    )}
                </div>

                {/* Preview */}
                <div style={{
                    background: 'rgba(0,166,81,0.06)',
                    border: '1px solid rgba(0,166,81,0.15)',
                    borderRadius: '14px', padding: '20px', marginBottom: '24px',
                }}>
                    <h3 style={{ color: T.green, fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px' }}>
                        Предпросмотр
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                        {infoItems.map(({ icon: Icon, key, label, color }) => (
                            <div key={key} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <Icon size={16} color={color} style={{ marginTop: '2px', flexShrink: 0 }} />
                                <div>
                                    <div style={{ color: T.textMuted, fontSize: '0.75rem', marginBottom: '2px' }}>{label}</div>
                                    <div style={{ color: '#fff', fontSize: '0.88rem', fontWeight: '500' }}>{form[key] || '—'}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <Btn type="submit" size="lg">
                    <Save size={17} /> Сохранить контакты
                </Btn>
            </form>
            {Toast}
        </div>
    );
}

export default AdminContacts;
