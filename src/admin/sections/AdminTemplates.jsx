import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, RichTextarea, useToast, T, IconPicker } from '../ui/AdminUI';
import { Save, LayoutTemplate, Plus, Trash2, FileText, Star, Zap, FileQuestion, Handshake, ChevronRight } from 'lucide-react';

// ─── Шаблон: Необходимые документы ──────────────────────────────────────────
function TplRequiredDocs() {
    const [items, setItems] = useState(adminStore.getRequiredDocsItems());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (fk, v) => setBlocks(b => ({ ...b, requiredDocs: { ...b.requiredDocs, [fk]: v } }));

    const handleSave = () => {
        adminStore.saveRequiredDocsItems(items);
        adminStore.saveBlocks(blocks);
        show('Шаблон "Необходимые документы" сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{
                background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)',
                borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)',
                display: 'flex', gap: '10px',
            }}>
                <LayoutTemplate size={16} style={{ flexShrink: 0, color: '#00A651', marginTop: '1px' }} />
                <div>
                    <strong style={{ color: '#00A651' }}>Общий шаблон</strong> — этот блок используется на страницах <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Условия</strong> и <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Автолизинг</strong>. Изменения применяются везде автоматически.
                </div>
            </div>

            <Field label="Заголовок блока">
                <Input value={blocks.requiredDocs?.title || ''} onChange={e => setBlock('title', e.target.value)} />
            </Field>
            <Field label="Подзаголовок">
                <Input value={blocks.requiredDocs?.subtitle || ''} onChange={e => setBlock('subtitle', e.target.value)} />
            </Field>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem', fontWeight: '500' }}>Документы</label>
                {items.map((item, idx) => (
                    <div key={item.id || idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '10px' }}>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <Input value={item.title} onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], title: e.target.value }; setItems(nd); }} placeholder="Название документа" />
                            <Input value={item.text} onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], text: e.target.value }; setItems(nd); }} placeholder="Описание" />
                        </div>
                        <button onClick={() => setItems(items.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px' }}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                <Btn size="sm" variant="secondary" onClick={() => setItems([...items, { id: Date.now(), title: '', text: '' }])}>
                    <Plus size={14} /> Добавить документ
                </Btn>
            </div>

            <Btn onClick={handleSave}><Save size={16} /> Сохранить шаблон</Btn>
            {Toast}
        </div>
    );
}

// ─── Шаблон: Почему мы ───────────────────────────────────────────────────────
function TplWhyUs() {
    const [items, setItems] = useState(adminStore.getWhyUsItems());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (fk, v) => setBlocks(b => ({ ...b, whyUs: { ...b.whyUs, [fk]: v } }));

    const handleSave = () => {
        adminStore.saveWhyUsItems(items);
        adminStore.saveBlocks(blocks);
        show('Шаблон "Почему мы" сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)', borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', display: 'flex', gap: '10px' }}>
                <LayoutTemplate size={16} style={{ flexShrink: 0, color: '#00A651', marginTop: '1px' }} />
                <span>Отображается на <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Главной странице</strong>. 3-4 иконки с коротким описанием.</span>
            </div>

            <Field label="Заголовок секции">
                <Input value={blocks.whyUs?.title || ''} onChange={e => setBlock('title', e.target.value)} />
            </Field>
            <Field label="Подзаголовок">
                <Input value={blocks.whyUs?.subtitle || ''} onChange={e => setBlock('subtitle', e.target.value)} />
            </Field>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem', fontWeight: '500' }}>Карточки (иконки)</label>
                {items.map((item, idx) => (
                    <div key={item.id || idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '10px' }}>
                        <div style={{ flex: 3, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <Input value={item.title} onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], title: e.target.value }; setItems(nd); }} placeholder="Заголовок карточки" />
                            <Input value={item.text} onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], text: e.target.value }; setItems(nd); }} placeholder="Краткое описание" />
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <select 
                                    value={item.isLink ? 'true' : 'false'} 
                                    onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], isLink: e.target.value === 'true' }; setItems(nd); }}
                                    style={{
                                        padding: '8px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', 
                                        border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.8rem'
                                    }}
                                >
                                    <option value="false">Без ссылки</option>
                                    <option value="true">С ссылкой</option>
                                </select>
                                {item.isLink && (
                                    <Input 
                                        value={item.link || ''} 
                                        onChange={e => { const nd = [...items]; nd[idx] = { ...nd[idx], link: e.target.value }; setItems(nd); }} 
                                        placeholder="Ссылка (напр. /reports или URL)" 
                                        style={{ flex: 1 }}
                                    />
                                )}
                            </div>
                        </div>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <IconPicker value={item.icon || ''} onChange={v => { const nd = [...items]; nd[idx] = { ...nd[idx], icon: v }; setItems(nd); }} />
                        </div>
                        <button onClick={() => setItems(items.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px' }}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                <Btn size="sm" variant="secondary" onClick={() => setItems([...items, { id: Date.now(), title: '', text: '', icon: 'Star' }])}>
                    <Plus size={14} /> Добавить карточку
                </Btn>
            </div>
            <Btn onClick={handleSave}><Save size={16} /> Сохранить шаблон</Btn>
            {Toast}
        </div>
    );
}

// ─── Шаблон: Шаги лизинга ───────────────────────────────────────────────────
function TplSteps() {
    const [steps, setSteps] = useState(adminStore.getSteps());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (fk, v) => setBlocks(b => ({ ...b, leaseSteps: { ...b.leaseSteps, [fk]: v } }));

    const handleSave = () => {
        adminStore.saveSteps(steps);
        adminStore.saveBlocks(blocks);
        show('Шаблон "Шаги лизинга" сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)', borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', display: 'flex', gap: '10px' }}>
                <LayoutTemplate size={16} style={{ flexShrink: 0, color: '#00A651', marginTop: '1px' }} />
                <span>Используется на <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Главной</strong> и страницах лизинга. 4 иконки с шагами.</span>
            </div>

            <Field label="Заголовок секции">
                <Input value={blocks.leaseSteps?.title || ''} onChange={e => setBlock('title', e.target.value)} />
            </Field>
            <Field label="Подзаголовок секции">
                <Input value={blocks.leaseSteps?.subtitle || ''} onChange={e => setBlock('subtitle', e.target.value)} />
            </Field>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem', fontWeight: '500' }}>Шаги</label>
                {steps.map((step, idx) => (
                    <div key={step.id || idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '10px' }}>
                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(0,166,81,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00A651', fontWeight: '700', flexShrink: 0 }}>
                            {idx + 1}
                        </div>
                        <div style={{ flex: 1, display: 'flex', gap: '8px' }}>
                            <Input value={step.title} onChange={e => { const nd = [...steps]; nd[idx] = { ...nd[idx], title: e.target.value }; setSteps(nd); }} placeholder="Заголовок шага" />
                            <Input value={step.text} onChange={e => { const nd = [...steps]; nd[idx] = { ...nd[idx], text: e.target.value }; setSteps(nd); }} placeholder="Подпись" />
                        </div>
                        <button onClick={() => setSteps(steps.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px' }}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                <Btn size="sm" variant="secondary" onClick={() => setSteps([...steps, { id: Date.now(), title: '', text: '' }])}>
                    <Plus size={14} /> Добавить шаг
                </Btn>
            </div>
            <Btn onClick={handleSave}><Save size={16} /> Сохранить шаблон</Btn>
            {Toast}
        </div>
    );
}

// ─── Шаблон: FAQ ───────────────────────────────────────────────────────────
function TplFAQ() {
    const [faqs, setFaqs] = useState(adminStore.getFAQ());
    const { show, Toast } = useToast();

    const handleSave = () => {
        adminStore.saveFAQ(faqs);
        show('Шаблон "FAQ" сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)', borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', display: 'flex', gap: '10px' }}>
                <LayoutTemplate size={16} style={{ flexShrink: 0, color: '#00A651', marginTop: '1px' }} />
                <span>FAQ блок используется на <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Главной странице</strong>.</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {faqs.map((faq, idx) => (
                    <div key={faq.id || idx} style={{ background: 'rgba(0,0,0,0.2)', padding: '14px', borderRadius: '10px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <Input value={faq.question} onChange={e => { const nd = [...faqs]; nd[idx] = { ...nd[idx], question: e.target.value }; setFaqs(nd); }} placeholder="Вопрос" />
                            <RichTextarea value={faq.answer} onChange={e => { const nd = [...faqs]; nd[idx] = { ...nd[idx], answer: e.target.value }; setFaqs(nd); }} rows={2} placeholder="Ответ" />
                        </div>
                        <button onClick={() => setFaqs(faqs.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px' }}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                ))}
                <Btn size="sm" variant="secondary" onClick={() => setFaqs([...faqs, { id: Date.now(), question: '', answer: '' }])}>
                    <Plus size={14} /> Добавить вопрос
                </Btn>
            </div>
            <Btn onClick={handleSave}><Save size={16} /> Сохранить FAQ</Btn>
            {Toast}
        </div>
    );
}

// ─── Шаблон: Блок партнёров ──────────────────────────────────────────────────
function TplPartnersBlock() {
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (fk, v) => setBlocks(b => ({ ...b, goodHands: { ...b.goodHands, [fk]: v } }));

    const handleSave = () => {
        adminStore.saveBlocks(blocks);
        show('Шаблон "Блок партнёров" сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)', borderRadius: '10px', padding: '12px 16px', fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', display: 'flex', gap: '10px' }}>
                <LayoutTemplate size={16} style={{ flexShrink: 0, color: '#00A651', marginTop: '1px' }} />
                <span>Блок «Наши партнёры» появляется на страницах <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Главная</strong> и <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Автолизинг</strong>. Список партнёров управляется в разделе <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Страницы → Партнёры</strong>.</span>
            </div>

            <Field label="Текст перед выделением">
                <Input value={blocks.goodHands?.titleText1 || ''} onChange={e => setBlock('titleText1', e.target.value)} placeholder="Выбирайте авто у" />
            </Field>
            <Field label="Выделенные слова">
                <Input value={blocks.goodHands?.titleHighlight || ''} onChange={e => setBlock('titleHighlight', e.target.value)} placeholder="наших партнёров" />
            </Field>

            <Btn onClick={handleSave}><Save size={16} /> Сохранить шаблон</Btn>
            {Toast}
        </div>
    );
}

// ─── Главный компонент ───────────────────────────────────────────────────────
const TEMPLATE_MAP = {
    'tpl-required-docs': { label: 'Необходимые документы', icon: FileText, used: 'Условия, Автолизинг', component: TplRequiredDocs },
    'tpl-why-us': { label: 'Почему мы', icon: Star, used: 'Главная', component: TplWhyUs },
    'tpl-steps': { label: 'Шаги лизинга', icon: Zap, used: 'Главная, Автолизинг', component: TplSteps },
    'tpl-faq': { label: 'FAQ', icon: FileQuestion, used: 'Главная', component: TplFAQ },
    'tpl-partners-block': { label: 'Блок партнёров', icon: Handshake, used: 'Главная, Автолизинг', component: TplPartnersBlock },
};

function AdminTemplates({ initialTemplate }) {
    const [activeTemplate, setActiveTemplate] = useState(initialTemplate || 'tpl-required-docs');
    const info = TEMPLATE_MAP[activeTemplate] || TEMPLATE_MAP['tpl-required-docs'];
    const TplComponent = info.component;
    const TplIcon = info.icon;

    return (
        <div>
            <SectionHeader
                title="Шаблоны блоков"
                subtitle="Повторяющиеся блоки редактируются один раз — изменения применяются везде"
            />

            {/* Template tabs */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', flexWrap: 'wrap' }}>
                {Object.entries(TEMPLATE_MAP).map(([id, tpl]) => {
                    const Icon = tpl.icon;
                    return (
                        <button
                            key={id}
                            onClick={() => setActiveTemplate(id)}
                            style={{
                                padding: '8px 14px', borderRadius: '10px', fontSize: '0.85rem',
                                border: activeTemplate === id ? '1px solid rgba(0,166,81,0.3)' : '1px solid rgba(255,255,255,0.08)',
                                cursor: 'pointer',
                                background: activeTemplate === id ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.03)',
                                color: activeTemplate === id ? '#00A651' : T.textMuted,
                                fontFamily: "'Inter', sans-serif", fontWeight: activeTemplate === id ? '600' : '400',
                                transition: 'all 0.2s',
                                display: 'flex', alignItems: 'center', gap: '7px',
                            }}
                        >
                            <Icon size={14} /> {tpl.label}
                        </button>
                    );
                })}
            </div>

            {/* Template header */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                marginBottom: '20px', paddingBottom: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}>
                <div style={{
                    width: '38px', height: '38px', borderRadius: '10px',
                    background: 'rgba(0,166,81,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    <TplIcon size={18} color="#00A651" />
                </div>
                <div>
                    <h2 style={{ color: '#fff', fontWeight: '700', margin: 0, fontSize: '1.2rem' }}>{info.label}</h2>
                    <p style={{ color: T.textMuted, margin: '3px 0 0', fontSize: '0.82rem' }}>
                        Используется на: <strong style={{ color: 'rgba(255,255,255,0.6)' }}>{info.used}</strong>
                    </p>
                </div>
            </div>

            <TplComponent />
        </div>
    );
}

export default AdminTemplates;
