import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, RichTextarea, useToast, T, ImageUpload, IconPicker } from '../ui/AdminUI';
import { Save, Plus, Trash2, Car, Sun, Wrench, Image, ChevronRight } from 'lucide-react';

const PAGE_CONFIG = {
    auto: {
        label: 'Автолизинг',
        icon: Car,
        emoji: '🚗',
        color: '#00A651',
        getter: () => adminStore.getAutoPage(),
        saver: (d) => adminStore.saveAutoPage(d),
        bgContext: 'auto',
    },
    solar: {
        label: 'Солнечные панели',
        icon: Sun,
        emoji: '☀️',
        color: '#f59e0b',
        getter: () => adminStore.getSolarPage(),
        saver: (d) => adminStore.saveSolarPage(d),
        bgContext: 'solar',
    },
    special: {
        label: 'Спецтехника',
        icon: Wrench,
        emoji: '🏗️',
        color: '#6366f1',
        getter: () => adminStore.getSpecialPage(),
        saver: (d) => adminStore.saveSpecialPage(d),
        bgContext: 'special',
    },
    /*
    construction: {
        label: 'Строительная техника',
        icon: Wrench,
        emoji: '🚧',
        color: '#f97316',
        getter: () => adminStore.getConstructionPage(),
        saver: (d) => adminStore.saveConstructionPage(d),
        bgContext: 'construction',
    },
    agriculture: {
        label: 'Сельхозтехника',
        icon: Wrench,
        emoji: '🚜',
        color: '#84cc16',
        getter: () => adminStore.getAgriculturePage(),
        saver: (d) => adminStore.saveAgriculturePage(d),
        bgContext: 'agriculture',
    },
    production: {
        label: 'Оборудование',
        icon: Wrench,
        emoji: '⚙️',
        color: '#64748b',
        getter: () => adminStore.getProductionPage(),
        saver: (d) => adminStore.saveProductionPage(d),
        bgContext: 'production',
    },
    businessTrade: {
        label: 'Бизнес и торговля',
        icon: Wrench,
        emoji: '💼',
        color: '#06b6d4',
        getter: () => adminStore.getBusinessTradePage(),
        saver: (d) => adminStore.saveBusinessTradePage(d),
        bgContext: 'businessTrade',
    },
    */
};

// ─── Аккордеон-секция ────────────────────────────────────────────────────────
function Section({ title, icon, defaultOpen = true, children }) {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px', overflow: 'hidden',
        }}>
            <button onClick={() => setOpen(o => !o)} style={{
                width: '100%', padding: '14px 18px',
                display: 'flex', alignItems: 'center', gap: '10px',
                background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
                color: '#fff', fontFamily: "'Inter', sans-serif",
            }}>
                <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                <span style={{ fontWeight: '600', fontSize: '0.95rem', flex: 1 }}>{title}</span>
                <div style={{ transition: 'transform 0.2s', transform: open ? 'rotate(90deg)' : 'none', color: T.textMuted }}>
                    <ChevronRight size={16} />
                </div>
            </button>
            {open && (
                <div style={{ padding: '0 18px 18px' }}>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.06)', marginBottom: '16px' }} />
                    {children}
                </div>
            )}
        </div>
    );
}

// ─── Редактор одной страницы ─────────────────────────────────────────────────
function PageEditor({ pageKey }) {
    const cfg = PAGE_CONFIG[pageKey];
    const [data, setData] = useState(cfg.getter());
    const { show, Toast } = useToast();

    const setHero = (k, v) => setData(d => ({ ...d, hero: { ...d.hero, [k]: v } }));
    const setField = (k, v) => setData(d => ({ ...d, [k]: v }));

    const setBullet = (idx, val) => {
        const bullets = [...(data.hero?.bullets || [])];
        bullets[idx] = val;
        setHero('bullets', bullets);
    };
    const addBullet = () => setHero('bullets', [...(data.hero?.bullets || []), '']);
    const removeBullet = (idx) => setHero('bullets', (data.hero?.bullets || []).filter((_, i) => i !== idx));

    const setStat = (idx, field, val) => {
        const stats = [...(data.stats || [])];
        stats[idx] = { ...stats[idx], [field]: val };
        setField('stats', stats);
    };
    const addStat = () => setField('stats', [
        ...(data.stats || []),
        { id: Date.now(), label: 'Новый показатель', value: '0', suffix: '', icon: 'Star' }
    ]);
    const removeStat = (idx) => setField('stats', (data.stats || []).filter((_, i) => i !== idx));

    const setStep = (idx, field, val) => {
        const steps = [...(data.steps || [])];
        steps[idx] = { ...steps[idx], [field]: val };
        setField('steps', steps);
    };
    const addStep = () => setField('steps', [
        ...(data.steps || []),
        { id: Date.now(), title: 'Новый шаг', text: 'Описание шага' }
    ]);
    const removeStep = (idx) => setField('steps', (data.steps || []).filter((_, i) => i !== idx));

    const setCustomSection = (idx, field, val) => {
        const sections = [...(data.customSections || [])];
        sections[idx] = { ...sections[idx], [field]: val };
        setField('customSections', sections);
    };
    const addCustomSection = () => setField('customSections', [
        ...(data.customSections || []),
        { id: Date.now(), title: 'Новый блок', content: '', image: '' }
    ]);
    const removeCustomSection = (idx) => setField('customSections', (data.customSections || []).filter((_, i) => i !== idx));

    const handleSave = () => {
        cfg.saver(data);
        show(`Страница «${cfg.label}» сохранена ✓`);
    };

    const PageIcon = cfg.icon;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* ── 1. Hero-баннер ── */}
            <Section title="1. Hero-баннер" icon="🖼️">
                <Field label="Заголовок баннера">
                    <Input
                        value={data.hero?.titleLine1 || data.hero?.title || ''}
                        onChange={e => setHero('titleLine1', e.target.value)}
                        placeholder="Исламский автолизинг"
                    />
                </Field>
                <Field label="Акцентное слово (зелёное, под заголовком)" hint="Отображается крупным зелёным текстом. Оставьте пустым — зелёного слова не будет.">
                    <Input
                        value={data.hero?.titleLine2 || ''}
                        onChange={e => setHero('titleLine2', e.target.value)}
                        placeholder="финансирование"
                        style={{ borderColor: 'rgba(0,166,81,0.4)' }}
                    />
                </Field>
                <Field label="Подзаголовок">
                    <RichTextarea
                        value={data.hero?.subtitle || ''}
                        onChange={e => setHero('subtitle', e.target.value)}
                        rows={2}
                        placeholder="Краткое описание под заголовком"
                    />
                </Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Текст кнопки 1 (Основная)">
                        <Input value={data.hero?.ctaPrimary || ''} onChange={e => setHero('ctaPrimary', e.target.value)} placeholder="Оставить заявку" />
                    </Field>
                    <Field label="Ссылка кнопки 1">
                        <Input value={data.hero?.ctaPrimaryUrl || ''} onChange={e => setHero('ctaPrimaryUrl', e.target.value)} placeholder="/apply" />
                    </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                    <Field label="Текст кнопки 2 (Вторичная)">
                        <Input value={data.hero?.ctaSecondary || ''} onChange={e => setHero('ctaSecondary', e.target.value)} placeholder="Наши продукты" />
                    </Field>
                    <Field label="Ссылка кнопки 2">
                        <Input value={data.hero?.ctaSecondaryUrl || ''} onChange={e => setHero('ctaSecondaryUrl', e.target.value)} placeholder="/leasing/auto" />
                    </Field>
                </div>
                <Field label="Бейдж сертификации">
                    <Input value={data.hero?.badge || ''} onChange={e => setHero('badge', e.target.value)} placeholder="Сертифицировано по нормам Шариата" />
                </Field>
                <Field label="Фоновое изображение (URL или загрузка файла)" hint="Оставьте пустым — будет использован стандартный фон страницы. Файл будет преобразован в DataURL (base64) для хранения в браузере.">
                    <ImageUpload
                        value={data.hero?.backgroundImage || ''}
                        onChange={v => setHero('backgroundImage', v)}
                    />
                </Field>

                {/* Буллеты */}
                <Field label="Буллеты (список пунктов)" hint="Отображаются зелёными галочками на баннере">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(data.hero?.bullets || []).map((b, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                <span style={{ color: cfg.color, fontSize: '0.85rem', minWidth: '16px' }}>✓</span>
                                <Input
                                    value={b}
                                    onChange={e => setBullet(idx, e.target.value)}
                                    placeholder="Пункт списка..."
                                />
                                <button
                                    onClick={() => removeBullet(idx)}
                                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px', flexShrink: 0 }}
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={addBullet}>
                            <Plus size={14} /> Добавить пункт
                        </Btn>
                    </div>
                </Field>
                {data.hero?.backgroundImage && (
                    <div style={{ marginTop: '10px', borderRadius: '10px', overflow: 'hidden', height: '120px', position: 'relative' }}>
                        <img
                            src={data.hero.backgroundImage}
                            alt="preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={e => e.target.style.display = 'none'}
                        />
                        <div style={{
                            position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,0.7), transparent)',
                            padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center',
                        }}>
                            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', marginBottom: '4px' }}>
                                {data.hero?.titleLine1}
                            </div>
                            <div style={{ color: cfg.color, fontWeight: '800', fontSize: '1.1rem' }}>
                                {data.hero?.titleLine2}
                            </div>
                        </div>
                    </div>
                )}
            </Section>

            {/* ── 2. Условия финансирования (Stats) ── */}
            <Section title="2. Условия финансирования" icon="📊">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                    <Field label="Заголовок блока">
                        <Input
                            value={data.statsTitle || ''}
                            onChange={e => setField('statsTitle', e.target.value)}
                            placeholder="Условия автолизинга"
                        />
                    </Field>
                    <Field label="Подзаголовок">
                        <Input
                            value={data.statsSubtitle || ''}
                            onChange={e => setField('statsSubtitle', e.target.value)}
                            placeholder="Конкурентные условия для вашего роста"
                        />
                    </Field>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(data.stats || []).map((stat, idx) => (
                        <div key={stat.id || idx} style={{
                            display: 'grid',
                            gridTemplateColumns: '2fr 1fr 1fr 1fr auto',
                            gap: '8px', alignItems: 'center',
                            background: 'rgba(0,0,0,0.2)', padding: '10px 12px', borderRadius: '10px',
                        }}>
                            <Input
                                value={stat.label}
                                onChange={e => setStat(idx, 'label', e.target.value)}
                                placeholder="Название"
                            />
                            <Input
                                value={stat.value}
                                onChange={e => setStat(idx, 'value', e.target.value)}
                                placeholder="Значение"
                            />
                            <Input
                                value={stat.suffix}
                                onChange={e => setStat(idx, 'suffix', e.target.value)}
                                placeholder="Суффикс"
                            />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <IconPicker
                                    value={stat.icon}
                                    onChange={v => setStat(idx, 'icon', v)}
                                />
                            </div>
                            <button onClick={() => removeStat(idx)} style={{
                                background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px',
                            }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <p style={{ color: T.textMuted, fontSize: '0.75rem', margin: '4px 0 8px' }}>
                        💡 Иконки: Banknote, Percent, Clock, Coins, Sun, Car, Zap — любое имя из библиотеки Lucide
                    </p>
                    <Btn size="sm" variant="secondary" onClick={addStat}>
                        <Plus size={14} /> Добавить карточку
                    </Btn>
                </div>
            </Section>

            {/* ── 3. Шаги ── */}
            <Section title="3. Шаги" icon="👣">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                    <Field label="Заголовок блока шагов">
                        <Input
                            value={data.stepsTitle || ''}
                            onChange={e => setField('stepsTitle', e.target.value)}
                            placeholder="Ваш автомобиль — за 4 шага"
                        />
                    </Field>
                    <Field label="Подзаголовок">
                        <Input
                            value={data.stepsSubtitle || ''}
                            onChange={e => setField('stepsSubtitle', e.target.value)}
                            placeholder="Понятный путь к вашему автомобилю"
                        />
                    </Field>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {(data.steps || []).map((step, idx) => (
                        <div key={step.id || idx} style={{
                            display: 'flex', gap: '10px', alignItems: 'center',
                            background: 'rgba(0,0,0,0.2)', padding: '10px 12px', borderRadius: '10px',
                        }}>
                            <div style={{
                                width: '28px', height: '28px', borderRadius: '50%',
                                background: `${cfg.color}25`, color: cfg.color,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: '700', fontSize: '0.85rem', flexShrink: 0,
                            }}>
                                {idx + 1}
                            </div>
                            <Input
                                value={step.title}
                                onChange={e => setStep(idx, 'title', e.target.value)}
                                placeholder="Заголовок шага"
                            />
                            <Input
                                value={step.text}
                                onChange={e => setStep(idx, 'text', e.target.value)}
                                placeholder="Описание"
                            />
                            <button onClick={() => removeStep(idx)} style={{
                                background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px', flexShrink: 0,
                            }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={addStep}>
                        <Plus size={14} /> Добавить шаг
                    </Btn>
                </div>
            </Section>

            {/* ── 4. Дополнительные блоки ── */}
            <Section title="4. Дополнительные контент-блоки" icon="📜">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {(data.customSections || []).map((sec, idx) => (
                        <div key={sec.id || idx} style={{
                            background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px',
                            border: '1px solid rgba(255,255,255,0.05)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <h4 style={{ color: T.green, margin: 0, fontSize: '0.9rem' }}>Блок #{idx + 1}</h4>
                                <button onClick={() => removeCustomSection(idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <Field label="Заголовок блока">
                                <Input value={sec.title} onChange={e => setCustomSection(idx, 'title', e.target.value)} />
                            </Field>
                            <Field label="Контент (Текст)">
                                <RichTextarea value={sec.content} onChange={e => setCustomSection(idx, 'content', e.target.value)} rows={4} />
                            </Field>
                            <Field label="Изображение блока">
                                <ImageUpload value={sec.image} onChange={v => setCustomSection(idx, 'image', v)} />
                            </Field>
                        </div>
                    ))}
                    <Btn variant="secondary" onClick={addCustomSection}>
                        <Plus size={16} /> Добавить новый контент-блок
                    </Btn>
                </div>
            </Section>

            {/* ── 5. Шаблонные блоки ── */}
            <Section title="5. Общие блоки (шаблоны)" icon="🧩" defaultOpen={false}>
                <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px',
                }}>
                    {[
                        { name: 'Необходимые документы', desc: 'Список документов для заявки', link: 'tpl-required-docs' },
                        { name: 'Блок партнёров', desc: 'Слайдер логотипов партнёров', link: 'tpl-partners-block' },
                        { name: 'Форма заявки', desc: 'Финальный CTA-блок с формой', link: 'forms' },
                    ].map(item => (
                        <div key={item.name} style={{
                            background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)',
                            borderRadius: '10px', padding: '12px 14px',
                        }}>
                            <div style={{ color: '#fff', fontWeight: '600', fontSize: '0.88rem', marginBottom: '4px' }}>
                                🧩 {item.name}
                            </div>
                            <div style={{ color: T.textMuted, fontSize: '0.78rem' }}>{item.desc}</div>
                            <div style={{ color: '#00A651', fontSize: '0.75rem', marginTop: '6px' }}>
                                Управляется в: Шаблоны блоков
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Кнопка сохранения */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Btn size="lg" onClick={handleSave}>
                    <Save size={17} /> Сохранить страницу «{cfg.label}»
                </Btn>
                <a
                    href={`/leasing/${pageKey}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        padding: '11px 18px', borderRadius: '10px',
                        border: '1px solid rgba(255,255,255,0.1)',
                        background: 'rgba(255,255,255,0.04)',
                        color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                        fontSize: '0.88rem', fontFamily: "'Inter', sans-serif",
                        display: 'flex', alignItems: 'center', gap: '6px',
                    }}
                >
                    🌐 Открыть страницу
                </a>
            </div>
            {Toast}
        </div>
    );
}

// ─── Главный компонент ───────────────────────────────────────────────────────
function AdminLeasingPage({ initialPage }) {
    const [activePage, setActivePage] = useState(initialPage || 'auto');
    const cfg = PAGE_CONFIG[activePage];

    return (
        <div>
            <SectionHeader
                title="Страницы лизинга"
                subtitle="Настройте Hero, условия и шаги отдельно для каждой страницы"
            />

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                {Object.entries(PAGE_CONFIG).map(([key, c]) => {
                    const Icon = c.icon;
                    return (
                        <button
                            key={key}
                            onClick={() => setActivePage(key)}
                            style={{
                                padding: '9px 18px', borderRadius: '10px', fontSize: '0.88rem',
                                border: activePage === key
                                    ? `1px solid ${c.color}60`
                                    : '1px solid rgba(255,255,255,0.08)',
                                cursor: 'pointer',
                                background: activePage === key ? `${c.color}18` : 'rgba(255,255,255,0.03)',
                                color: activePage === key ? c.color : T.textMuted,
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: activePage === key ? '600' : '400',
                                transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', gap: '7px',
                            }}
                        >
                            <span>{c.emoji}</span> {c.label}
                        </button>
                    );
                })}
            </div>

            {/* Page header */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                marginBottom: '20px', paddingBottom: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}>
                <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: `${cfg.color}18`, display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontSize: '1.3rem',
                }}>
                    {cfg.emoji}
                </div>
                <div>
                    <h2 style={{ color: '#fff', fontWeight: '700', margin: 0, fontSize: '1.15rem' }}>
                        {cfg.label}
                    </h2>
                    <p style={{ color: T.textMuted, margin: '2px 0 0', fontSize: '0.8rem' }}>
                        /leasing/{activePage} · Независимые настройки страницы
                    </p>
                </div>
            </div>

            <PageEditor key={activePage} pageKey={activePage} />
        </div>
    );
}

export default AdminLeasingPage;
