import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, ImageUpload, useToast, T } from '../ui/AdminUI';
import { Save, Image, ArrowRight, Star, Shield, Plus, Trash2 } from 'lucide-react';

function AdminHero() {
    const saved = adminStore.getHero();
    const [form, setForm] = useState(saved);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    const { show, Toast } = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        adminStore.saveHero(form);
        show('Hero секция сохранена');
    };

    const addBullet = () => set('bullets', [...(form.bullets || []), '']);
    const updateBullet = (idx, val) => {
        const nb = [...(form.bullets || [])];
        nb[idx] = val;
        set('bullets', nb);
    };
    const removeBullet = (idx) => set('bullets', (form.bullets || []).filter((_, i) => i !== idx));

    return (
        <div>
            <SectionHeader title="Hero Banner" subtitle="Главный баннер на главной странице" />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '24px', alignItems: 'start' }}>
                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '16px' }}>
                        <h3 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 18px' }}>Основной контент</h3>

                        <Field label="Шариатский бейдж" hint="Текст маленькой зеленой метки вверху">
                            <Input value={form.badge || ''} onChange={e => set('badge', e.target.value)} placeholder="Сертифицировано по нормам Шариата (AAOIFI)" />
                        </Field>
                        <Field label="Заголовок (строка 1 - обычная)" hint="Оставьте пустым, чтобы не показывать первую строку">
                            <Input value={form.titleLine1 || ''} onChange={e => set('titleLine1', e.target.value)} placeholder="Исламское бизнес-" />
                        </Field>
                        <Field label="Заголовок (строка 2 - акцентная)" required>
                            <Textarea value={form.title || ''} onChange={e => set('title', e.target.value)} placeholder="Исламское бизнес-финансирование..." rows={2} required />
                        </Field>
                        <Field label="Подзаголовок" required>
                            <Textarea value={form.subtitle || ''} onChange={e => set('subtitle', e.target.value)} placeholder="Прозрачные партнерские условия..." rows={3} required />
                        </Field>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '16px' }}>
                        <h3 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 18px' }}>Преимущества (галочки)</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {(form.bullets || []).map((b, idx) => (
                                <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                                    <Input value={b} onChange={e => updateBullet(idx, e.target.value)} placeholder="Введите преимущество..." />
                                    <button type="button" onClick={() => removeBullet(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }}>
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                            <Btn type="button" variant="secondary" size="sm" onClick={addBullet} style={{ alignSelf: 'flex-start' }}>
                                <Plus size={14} /> Добавить пункт
                            </Btn>
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '16px' }}>
                        <h3 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 18px' }}>Кнопки (CTA)</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                            <Field label="Основная кнопка">
                                <Input value={form.ctaPrimary || ''} onChange={e => set('ctaPrimary', e.target.value)} placeholder="Оставить заявку" />
                            </Field>
                            <Field label="Ссылка основной кнопки">
                                <Input value={form.ctaPrimaryUrl || ''} onChange={e => set('ctaPrimaryUrl', e.target.value)} placeholder="/apply" />
                            </Field>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '16px' }}>
                            <Field label="Вторичная кнопка">
                                <Input value={form.ctaSecondary || ''} onChange={e => set('ctaSecondary', e.target.value)} placeholder="Наши продукты" />
                            </Field>
                            <Field label="Ссылка вторичной кнопки">
                                <Input value={form.ctaSecondaryUrl || ''} onChange={e => set('ctaSecondaryUrl', e.target.value)} placeholder="/leasing/auto" />
                            </Field>
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '20px' }}>
                        <h3 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 18px' }}>Фото / Значки</h3>
                        <Field label="Фоновое изображение" hint="Загрузите файл или укажите URL (оставьте пустым для градиента)">
                            <ImageUpload value={form.backgroundImage || ''} onChange={v => set('backgroundImage', v)} />
                        </Field>
                        <Field label="Текст доверия (рядом со звездочками)">
                            <Input value={form.trustText || ''} onChange={e => set('trustText', e.target.value)} placeholder="Отличные отзывы! Одобрено более 500+ бизнесами." />
                        </Field>
                    </div>

                    <Btn type="submit" size="lg">
                        <Save size={17} /> Сохранить Hero
                    </Btn>
                </form>

                {/* Live Preview */}
                <div style={{ position: 'sticky', top: '24px' }}>
                    <div style={{
                        background: form.backgroundImage
                            ? `linear-gradient(135deg, rgba(10,22,40,0.8) 0%, rgba(15,36,16,0.8) 100%), url(${form.backgroundImage})`
                            : 'linear-gradient(135deg, #0a1628 0%, #0f2410 100%)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        borderRadius: '20px', padding: '28px',
                        border: '1px solid rgba(255,255,255,0.08)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    }}>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>
                            Предпросмотр Hero
                        </div>

                        {form.badge && (
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '6px',
                                background: 'rgba(0,166,81,0.15)', border: '1px solid rgba(0,166,81,0.3)',
                                borderRadius: '20px', padding: '5px 12px', marginBottom: '16px',
                            }}>
                                <Shield size={12} color={T.green} />
                                <span style={{ color: T.green, fontSize: '0.75rem', fontWeight: '600' }}>{form.badge}</span>
                            </div>
                        )}

                        <h2 style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '800', lineHeight: '1.3', marginBottom: '12px' }}>
                            {form.title || 'Заголовок Hero...'}
                        </h2>

                        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '20px' }}>
                            {form.subtitle || 'Подзаголовок...'}
                        </p>

                        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '18px' }}>
                            <div style={{
                                padding: '9px 16px', background: T.green, borderRadius: '20px',
                                color: '#fff', fontSize: '0.8rem', fontWeight: '700',
                                display: 'flex', alignItems: 'center', gap: '6px',
                            }}>
                                {form.ctaPrimary || 'Кнопка 1'} <ArrowRight size={13} />
                            </div>
                            <div style={{
                                padding: '9px 16px', background: 'rgba(255,255,255,0.08)',
                                border: '1px solid rgba(255,255,255,0.15)',
                                borderRadius: '20px', color: '#fff', fontSize: '0.8rem', fontWeight: '600',
                            }}>
                                {form.ctaSecondary || 'Кнопка 2'}
                            </div>
                        </div>

                        {form.trustText && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div style={{ display: 'flex' }}>
                                    {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#f59e0b" color="#f59e0b" />)}
                                </div>
                                <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.75rem' }}>{form.trustText}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {Toast}
        </div>
    );
}

export default AdminHero;
