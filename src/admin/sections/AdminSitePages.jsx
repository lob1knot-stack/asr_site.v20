import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, RichTextarea, Toggle, useToast, T, ImageUpload, Select } from '../ui/AdminUI';
import { Save, Home, Car, Briefcase, Handshake, FileCheck, Building2, Phone, PanelBottom, ChevronRight, ChevronDown, LayoutTemplate, Image, Plus, Trash2, Bold } from 'lucide-react';



// ─── Страница: Главная ───────────────────────────────────────────────────────
function PageHome() {
    const [hero, setHero] = useState(adminStore.getHero());
    const [whyUsItems, setWhyUsItems] = useState(adminStore.getWhyUsItems());
    const [steps, setSteps] = useState(adminStore.getSteps());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const [faq, setFaq] = useState(adminStore.getFAQ());
    const [builtSteps, setBuiltSteps] = useState(adminStore.getBuiltSteps());
    const [builtBenefits, setBuiltBenefits] = useState(adminStore.getBuiltBenefits());
    const { show, Toast } = useToast();

    const handleSave = () => {
        adminStore.saveHero(hero);
        adminStore.saveWhyUsItems(whyUsItems);
        adminStore.saveSteps(steps);
        adminStore.saveBlocks(blocks);
        adminStore.saveFAQ(faq);
        adminStore.saveBuiltSteps(builtSteps);
        adminStore.saveBuiltBenefits(builtBenefits);
        show('Страница "Главная" сохранена ✓');
    };

    const setHeroField = (k, v) => setHero(f => ({ ...f, [k]: v }));
    const setBlock = (bk, fk, v) => setBlocks(b => ({ ...b, [bk]: { ...b[bk], [fk]: v } }));

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <BlockSection title="1. Баннер-карусель (Hero)" icon="🏠">
                <Field label="Бейдж (сертификация)">
                    <Input value={hero.badge || ''} onChange={e => setHeroField('badge', e.target.value)} placeholder="Сертифицировано по нормам Шариата (AAOIFI)" />
                </Field>
                <Field label="Заголовок баннера" required hint="Основной текст заголовка (белый)">
                    <Input value={hero.titleLine1 || hero.title || ''} onChange={e => setHeroField('titleLine1', e.target.value)} placeholder="Исламское бизнес-" />
                </Field>
                <Field label="Акцентное слово (зелёное)" hint="Крупное зелёное слово под заголовком. Оставьте пустым — не будет отображаться.">
                    <Input value={hero.titleLine2 || ''} onChange={e => setHeroField('titleLine2', e.target.value)} placeholder="финансирование" style={{ borderColor: 'rgba(0,166,81,0.4)' }} />
                </Field>
                <Field label="Подзаголовок">
                    <RichTextarea value={hero.subtitle || ''} onChange={e => setHeroField('subtitle', e.target.value)} rows={2} />
                </Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Кнопка 1 (текст)">
                        <Input value={hero.ctaPrimary || ''} onChange={e => setHeroField('ctaPrimary', e.target.value)} placeholder="Оставить заявку" />
                    </Field>
                    <Field label="Кнопка 1 (ссылка)">
                        <Input value={hero.ctaPrimaryUrl || ''} onChange={e => setHeroField('ctaPrimaryUrl', e.target.value)} placeholder="/apply" />
                    </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '12px' }}>
                    <Field label="Кнопка 2 (текст)">
                        <Input value={hero.ctaSecondary || ''} onChange={e => setHeroField('ctaSecondary', e.target.value)} placeholder="Наши продукты" />
                    </Field>
                    <Field label="Кнопка 2 (ссылка)">
                        <Input value={hero.ctaSecondaryUrl || ''} onChange={e => setHeroField('ctaSecondaryUrl', e.target.value)} placeholder="/leasing/auto" />
                    </Field>
                </div>
                <Field label="Текст доверия">
                    <Input value={hero.trustText || ''} onChange={e => setHeroField('trustText', e.target.value)} />
                </Field>
                <Field label="Фоновое изображение" hint="Загрузите файл или вставьте URL (оставьте пустым — будет градиент)">
                    <ImageUpload value={hero.backgroundImage || ''} onChange={v => setHeroField('backgroundImage', v)} />
                </Field>
                <Field label="Преимущества (галочки на баннере)">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(hero.bullets || []).map((b, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                                <Input value={b} onChange={e => {
                                    const nb = [...(hero.bullets || [])];
                                    nb[idx] = e.target.value;
                                    setHeroField('bullets', nb);
                                }} />
                                <button onClick={() => setHeroField('bullets', hero.bullets.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={() => setHeroField('bullets', [...(hero.bullets || []), ''])}>
                            <Plus size={14} /> Добавить пункт
                        </Btn>
                    </div>
                </Field>
            </BlockSection>

            <BlockSection title='2. Почему мы? (иконки)' icon="⭐">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: '0 0 14px' }}>
                    Управляйте карточками в разделе <strong style={{ color: '#fff' }}>Шаблоны блоков → Почему мы</strong>
                </p>
                <Field label="Заголовок секции">
                    <Input value={blocks.whyUs?.title || ''} onChange={e => setBlock('whyUs', 'title', e.target.value)} />
                </Field>
                <Field label="Подзаголовок секции">
                    <Input value={blocks.whyUs?.subtitle || ''} onChange={e => setBlock('whyUs', 'subtitle', e.target.value)} />
                </Field>
            </BlockSection>

            <BlockSection title='3. Шаги' icon="📋">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: '0 0 14px' }}>
                    Основные шаги для секции на главной странице.
                </p>
                <Field label="Заголовок секции">
                    <Input value={blocks.leaseSteps?.title || ''} onChange={e => setBlock('leaseSteps', 'title', e.target.value)} />
                </Field>
                <Field label="Подзаголовок секции">
                    <Input value={blocks.leaseSteps?.subtitle || ''} onChange={e => setBlock('leaseSteps', 'subtitle', e.target.value)} />
                </Field>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                    {steps.map((step, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
                            <div style={{ width: '24px', color: '#00A651', fontWeight: 'bold' }}>{idx + 1}</div>
                            <Input value={step.title} onChange={e => {
                                const ns = [...steps];
                                ns[idx].title = e.target.value;
                                setSteps(ns);
                            }} placeholder="Заголовок" />
                            <Input value={step.text} onChange={e => {
                                const ns = [...steps];
                                ns[idx].text = e.target.value;
                                setSteps(ns);
                            }} placeholder="Описание" />
                            <button onClick={() => setSteps(steps.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={() => setSteps([...steps, { title: '', text: '' }])}>
                        <Plus size={14} /> Добавить шаг
                    </Btn>
                </div>
            </BlockSection>

            <BlockSection title='4. Как работает исламское финансирование?' icon="💡">
                <Field label="Заголовок">
                    <Input value={blocks.builtAroundYou?.title || ''} onChange={e => setBlock('builtAroundYou', 'title', e.target.value)} />
                </Field>
                <Field label="Выделенное слово">
                    <Input value={blocks.builtAroundYou?.titleHighlight || ''} onChange={e => setBlock('builtAroundYou', 'titleHighlight', e.target.value)} />
                </Field>
                <Field label="Описание">
                    <RichTextarea value={blocks.builtAroundYou?.content || ''} onChange={e => setBlock('builtAroundYou', 'content', e.target.value)} rows={3} />
                </Field>

                <div style={{ marginTop: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem', fontWeight: '500', marginBottom: '8px', display: 'block' }}>Шаги процесса</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(builtSteps || []).map((step, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '10px' }}>
                                <div style={{ width: '24px', color: '#00A651', fontWeight: 'bold' }}>{idx + 1}</div>
                                <Input value={step.title} onChange={e => {
                                    const ns = [...builtSteps];
                                    ns[idx].title = e.target.value;
                                    setBuiltSteps(ns);
                                }} placeholder="Заголовок" />
                                <Input value={step.subtitle} onChange={e => {
                                    const ns = [...builtSteps];
                                    ns[idx].subtitle = e.target.value;
                                    setBuiltSteps(ns);
                                }} placeholder="Описание" />
                                <button onClick={() => setBuiltSteps(builtSteps.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={() => setBuiltSteps([...builtSteps, { title: '', subtitle: '', number: (builtSteps.length + 1).toString() }])}>
                            <Plus size={14} /> Добавить шаг
                        </Btn>
                    </div>
                </div>

                <div style={{ marginTop: '16px' }}>
                    <label style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem', fontWeight: '500', marginBottom: '8px', display: 'block' }}>Преимущества (чек-листы)</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(builtBenefits || []).map((b, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                                <Input value={b.text} onChange={e => {
                                    const nb = [...builtBenefits];
                                    nb[idx].text = e.target.value;
                                    setBuiltBenefits(nb);
                                }} />
                                <button onClick={() => setBuiltBenefits(builtBenefits.filter((_, i) => i !== idx))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={() => setBuiltBenefits([...builtBenefits, { text: '' }])}>
                            <Plus size={14} /> Добавить преимущество
                        </Btn>
                    </div>
                </div>
            </BlockSection>

            <BlockSection title='5. Наши партнёры' icon="🤝">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>
                    Управляйте партнёрами в разделе <strong style={{ color: '#fff' }}>Страницы сайта → Партнёры</strong>
                </p>
            </BlockSection>

            <BlockSection title='6. FAQ' icon="❓">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: '0 0 14px' }}>
                    Управляйте FAQ в разделе <strong style={{ color: '#fff' }}>Шаблоны блоков → FAQ</strong>
                </p>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}>
                <Save size={17} /> Сохранить страницу «Главная»
            </Btn>
            {Toast}
        </div>
    );
}

// ─── Универсальный редактор лизинговых страниц ───────────────────────────────
function LeasingPageEditor({ title, icon, pageKey, getter, saver }) {
    const [data, setData] = useState(getter());
    const { show, Toast } = useToast();

    const handleSave = () => {
        saver(data);
        show(`Страница "${title}" сохранена ✓`);
    };

    const setHero = (fk, v) => setData(d => ({ ...d, hero: { ...d.hero, [fk]: v } }));
    const setStat = (idx, field, value) => {
        const ns = [...data.stats];
        ns[idx] = { ...ns[idx], [field]: value };
        setData(d => ({ ...d, stats: ns }));
    };
    const setStep = (idx, field, value) => {
        const ns = [...data.steps];
        ns[idx] = { ...ns[idx], [field]: value };
        setData(d => ({ ...d, steps: ns }));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <BlockSection title="1. Баннер страницы (Hero)" icon="🖼️">
                <Field label="Заголовок баннера">
                    <Input value={data.hero?.titleLine1 || data.hero?.title || ''} onChange={e => setHero('titleLine1', e.target.value)} />
                </Field>
                <Field label="Акцентное слово (зелёное, под заголовком)" hint="Отображается крупным зелёным текстом. Оставьте пустым — зелёного слова не будет.">
                    <Input value={data.hero?.titleLine2 || ''} onChange={e => setHero('titleLine2', e.target.value)} placeholder="финансирование" style={{ borderColor: 'rgba(0,166,81,0.4)' }} />
                </Field>
                <Field label="Подзаголовок">
                    <RichTextarea value={data.hero?.subtitle || ''} onChange={e => setHero('subtitle', e.target.value)} rows={2} />
                </Field>
                <Field label="Фоновое изображение">
                    <ImageUpload value={data.hero?.backgroundImage || ''} onChange={v => setHero('backgroundImage', v)} />
                </Field>
                <Field label="Преимущества (галочки)">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(data.hero?.bullets || []).map((b, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                                <Input value={b} onChange={e => {
                                    const nb = [...(data.hero?.bullets || [])];
                                    nb[idx] = e.target.value;
                                    setHero('bullets', nb);
                                }} />
                                <button onClick={() => {
                                    const nb = data.hero?.bullets.filter((_, i) => i !== idx);
                                    setHero('bullets', nb);
                                }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={() => {
                            const nb = [...(data.hero?.bullets || []), ''];
                            setHero('bullets', nb);
                        }}>
                            <Plus size={14} /> Добавить пункт
                        </Btn>
                    </div>
                </Field>
            </BlockSection>

            <BlockSection title="2. Условия (статистика)" icon="📊">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Заголовок блока">
                        <Input value={data.statsTitle || ''} onChange={e => setData({ ...data, statsTitle: e.target.value })} />
                    </Field>
                    <Field label="Подзаголовок блока">
                        <Input value={data.statsSubtitle || ''} onChange={e => setData({ ...data, statsSubtitle: e.target.value })} />
                    </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
                    {data.stats?.map((stat, idx) => (
                        <div key={idx} style={{ padding: '12px', background: 'rgba(0,0,0,0.1)', borderRadius: '10px' }}>
                            <Field label={`Условие ${idx + 1}`}>
                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <Input value={stat.label} onChange={e => setStat(idx, 'label', e.target.value)} placeholder="Название" />
                                    <Input value={stat.value} onChange={e => setStat(idx, 'value', e.target.value)} placeholder="Значение" style={{ width: '80px' }} />
                                    <Input value={stat.suffix} onChange={e => setStat(idx, 'suffix', e.target.value)} placeholder="Суффикс" style={{ width: '60px' }} />
                                </div>
                            </Field>
                        </div>
                    ))}
                </div>
            </BlockSection>

            <BlockSection title="3. Как это работает (шаги)" icon="👣">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Заголовок блока">
                        <Input value={data.stepsTitle || ''} onChange={e => setData({ ...data, stepsTitle: e.target.value })} />
                    </Field>
                    <Field label="Подзаголовок блока">
                        <Input value={data.stepsSubtitle || ''} onChange={e => setData({ ...data, stepsSubtitle: e.target.value })} />
                    </Field>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '16px' }}>
                    {data.steps?.map((step, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.1)', padding: '12px', borderRadius: '10px' }}>
                            <div style={{ width: '24px', color: '#00A651', fontWeight: 'bold' }}>{idx + 1}</div>
                            <Input value={step.title} onChange={e => setStep(idx, 'title', e.target.value)} placeholder="Заголовок" />
                            <Input value={step.text} onChange={e => setStep(idx, 'text', e.target.value)} placeholder="Описание" />
                        </div>
                    ))}
                </div>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить изменения</Btn>
            {Toast}
        </div>
    );
}

// Заменяем старую PageAuto на заглушки или компоненты
function PageAuto() { return <LeasingPageEditor title="Автолизинг" icon="🚗" pageKey="auto" getter={adminStore.getAutoPage} saver={adminStore.saveAutoPage} />; }
function PageSolar() { return <LeasingPageEditor title="Солнечные панели" icon="☀️" pageKey="solar" getter={adminStore.getSolarPage} saver={adminStore.saveSolarPage} />; }
function PageSpecial() { return <LeasingPageEditor title="Спецтехника" icon="🚜" pageKey="special" getter={adminStore.getSpecialPage} saver={adminStore.saveSpecialPage} />; }
function PageConstruction() { return <LeasingPageEditor title="Строительная техника" icon="🏗️" pageKey="construction" getter={adminStore.getConstructionPage} saver={adminStore.saveConstructionPage} />; }
function PageAgriculture() { return <LeasingPageEditor title="Сельхозтехника" icon="🚜" pageKey="agriculture" getter={adminStore.getAgriculturePage} saver={adminStore.saveAgriculturePage} />; }
function PageProduction() { return <LeasingPageEditor title="Производственное оборудование" icon="⚙️" pageKey="production" getter={adminStore.getProductionPage} saver={adminStore.saveProductionPage} />; }
function PageBusiness() { return <LeasingPageEditor title="Бизнес и торговля" icon="💼" pageKey="businessTrade" getter={adminStore.getBusinessTradePage} saver={adminStore.saveBusinessTradePage} />; }

// ─── Страница: Партнёры ──────────────────────────────────────────────────────
function PagePartners() {
    const [partners, setPartners] = useState(adminStore.getPartners());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (bk, fk, v) => setBlocks(b => ({ ...b, [bk]: { ...b[bk], [fk]: v } }));

    const handleAddDealer = () => {
        const newP = { id: Date.now(), name: 'Новый автосалон', type: 'dealers', logo: '', url: '', active: true };
        const updated = [...partners, newP];
        setPartners(updated);
        adminStore.addPartner(newP);
    };

    const handleAddSupplier = () => {
        const newP = { id: Date.now(), name: 'Новый поставщик', type: 'suppliers', logo: '', url: '', active: true };
        const updated = [...partners, newP];
        setPartners(updated);
        adminStore.addPartner(newP);
    };

    const handleUpdate = (id, field, value) => {
        const updated = partners.map(p => p.id === id ? { ...p, [field]: value } : p);
        setPartners(updated);
    };

    const handleDelete = (id) => {
        const updated = partners.filter(p => p.id !== id);
        setPartners(updated);
        adminStore.deletePartner(id);
    };

    const handleSave = () => {
        adminStore.savePartners ? adminStore.savePartners(partners) : partners.forEach(p => adminStore.updatePartner(p.id, p));
        adminStore.saveBlocks(blocks);
        show('Партнёры сохранены ✓');
    };

    const dealers = partners.filter(p => p.type === 'dealers' || !p.type);
    const suppliers = partners.filter(p => p.type === 'suppliers');
    const all = partners.filter(p => p.type === 'all');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <BlockSection title="0. Заголовок страницы" icon="📝">
                <Field label="Заголовок страницы &laquo;Партнёры&raquo;">
                    <Input value={blocks.partnersPage?.title || ''} onChange={e => setBlock('partnersPage', 'title', e.target.value)} placeholder="Все партнеры" />
                </Field>
                <Field label="Подзаголовок страницы">
                    <Input value={blocks.partnersPage?.subtitle || ''} onChange={e => setBlock('partnersPage', 'subtitle', e.target.value)} placeholder="Наши проверенные автосалоны..." />
                </Field>
            </BlockSection>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap' }}>
                <Btn variant="secondary" onClick={handleAddDealer}><Plus size={15} /> Добавить автосалон</Btn>
                <Btn variant="secondary" onClick={handleAddSupplier}><Plus size={15} /> Добавить поставщика</Btn>
                <Btn onClick={handleSave}><Save size={15} /> Сохранить всё</Btn>
            </div>

            <BlockSection title={`🚗 Автосалоны (${dealers.length})`} icon="">
                <PartnersList items={dealers} onChange={handleUpdate} onDelete={handleDelete} />
            </BlockSection>

            <BlockSection title={`🏭 Поставщики (${suppliers.length})`} icon="">
                <PartnersList items={suppliers} onChange={handleUpdate} onDelete={handleDelete} />
            </BlockSection>

            {all.length > 0 && (
                <BlockSection title={`🌐 Отображаются везде (${all.length})`} icon="">
                    <PartnersList items={all} onChange={handleUpdate} onDelete={handleDelete} />
                </BlockSection>
            )}
            {Toast}
        </div>
    );
}

function PartnersList({ items, onChange, onDelete }) {
    if (items.length === 0) return (
        <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>Нет партнёров этого типа — нажмите «Добавить» выше</p>
    );
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {items.map(p => (
                <div key={p.id} style={{
                    background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '14px',
                    display: 'flex', flexDirection: 'column', gap: '10px',
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', alignItems: 'center' }}>
                        <Input value={p.name} onChange={e => onChange(p.id, 'name', e.target.value)} placeholder="Название" />
                        <Input value={p.url || ''} onChange={e => onChange(p.id, 'url', e.target.value)} placeholder="Ссылка (https://...)" />
                        <button onClick={() => onDelete(p.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '8px' }}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                    <Field label="Тип партнёра">
                        <Select value={p.type || 'dealers'} onChange={e => onChange(p.id, 'type', e.target.value)}>
                            <option value="dealers">Автосалон</option>
                            <option value="suppliers">Поставщик</option>
                            <option value="all">Отображать везде</option>
                        </Select>
                    </Field>
                    <Field label="Логотип" hint="Загрузите файл или вставьте URL изображения">
                        <ImageUpload value={p.logo || ''} onChange={v => onChange(p.id, 'logo', v)} />
                    </Field>
                    {p.logo && (
                        <div style={{ padding: '10px', background: 'rgba(255,255,255,0.04)', borderRadius: '8px', textAlign: 'center' }}>
                            <img src={p.logo} alt="logo" style={{ maxHeight: '40px', maxWidth: '100%', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.7 }} />
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

// ─── Страница: Условия ───────────────────────────────────────────────────────
function PageTerms() {
    const [termsItems, setTermsItems] = useState(adminStore.getTermsGeneralItems());
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const { show, Toast } = useToast();
    const setBlock = (bk, fk, v) => setBlocks(b => ({ ...b, [bk]: { ...b[bk], [fk]: v } }));

    const handleSave = () => {
        adminStore.saveTermsGeneralItems(termsItems);
        adminStore.saveBlocks(blocks);
        show('Страница "Условия" сохранена ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Заголовок страницы */}
            <BlockSection title="0. Заголовок страницы" icon="📝">
                <Field label="Заголовок страницы &laquo;Условия&raquo;">
                    <Input value={blocks.termsPage?.title || ''} onChange={e => setBlock('termsPage', 'title', e.target.value)} placeholder="Условия финансирования" />
                </Field>
                <Field label="Подзаголовок страницы">
                    <RichTextarea value={blocks.termsPage?.subtitle || ''} onChange={e => setBlock('termsPage', 'subtitle', e.target.value)} rows={2} placeholder="Ознакомьтесь с необходимыми документами..." />
                </Field>
            </BlockSection>

            <BlockSection title="1. Необходимые документы (шаблон)" icon="📁">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>
                    Редактируется в <strong style={{ color: '#fff' }}>Шаблоны блоков → Необходимые документы</strong> — изменения применяются на всех страницах.
                </p>
            </BlockSection>

            <BlockSection title="2. Общие условия" icon="📋">
                <Field label="Заголовок раздела">
                    <Input value={blocks.termsPage?.generalTermsTitle || ''} onChange={e => setBlock('termsPage', 'generalTermsTitle', e.target.value)} />
                </Field>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {termsItems.map((item, idx) => (
                        <div key={item.id || idx} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <span style={{ color: T.textMuted, fontSize: '0.85rem', minWidth: '20px' }}>{idx + 1}.</span>
                            <Input
                                value={item.text}
                                onChange={e => {
                                    const nd = [...termsItems];
                                    nd[idx] = { ...nd[idx], text: e.target.value };
                                    setTermsItems(nd);
                                }}
                            />
                            <button onClick={() => setTermsItems(termsItems.filter((_, i) => i !== idx))}
                                style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={() => setTermsItems([...termsItems, { id: Date.now(), text: '' }])}>
                        <Plus size={14} /> Добавить пункт
                    </Btn>
                </div>
            </BlockSection>

            <BlockSection title="3. CTA" icon="🎯">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>Кнопка «Оставить заявку» ведёт на /#application-form</p>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить страницу «Условия»</Btn>
            {Toast}
        </div>
    );
}

// ─── Страница: О компании ────────────────────────────────────────────────────
function PageAbout() {
    const [blocks, setBlocks] = useState(adminStore.getBlocks());
    const [aboutFeatures, setAboutFeatures] = useState(adminStore.getAboutFeatures());
    const [team, setTeam] = useState(adminStore.getTeam());
    const { show, Toast } = useToast();
    const setBlock = (fk, v) => setBlocks(b => ({ ...b, aboutUs: { ...b.aboutUs, [fk]: v } }));

    const setFeature = (idx, field, val) => {
        const nd = [...aboutFeatures];
        nd[idx] = { ...nd[idx], [field]: val };
        setAboutFeatures(nd);
    };

    const handleSave = () => {
        adminStore.saveBlocks(blocks);
        adminStore.saveAboutFeatures(aboutFeatures);
        adminStore.saveTeam(team);
        show('Страница "О компании" сохранена ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <BlockSection title="1. Баннер страницы" icon="🖼️">
                <Field label="Заголовок баннера">
                    <Input value={blocks.aboutUs?.hero?.titleLine1 || blocks.aboutUs?.hero?.title || ''} onChange={e => setBlock('hero', { ...blocks.aboutUs?.hero, titleLine1: e.target.value })} />
                </Field>
                <Field label="Акцентное слово (зелёное, под заголовком)" hint="Отображается крупным зелёным текстом. Оставьте пустым — зелёного слова не будет.">
                    <Input value={blocks.aboutUs?.hero?.titleLine2 || ''} onChange={e => setBlock('hero', { ...blocks.aboutUs?.hero, titleLine2: e.target.value })} placeholder="финансирование" style={{ borderColor: 'rgba(0,166,81,0.4)' }} />
                </Field>
                <Field label="Подзаголовок">
                    <RichTextarea value={blocks.aboutUs?.hero?.subtitle || ''} onChange={e => setBlock('hero', { ...blocks.aboutUs?.hero, subtitle: e.target.value })} rows={2} />
                </Field>
                <Field label="Фоновое изображение">
                    <ImageUpload value={blocks.aboutUs?.hero?.backgroundImage || ''} onChange={v => setBlock('hero', { ...blocks.aboutUs?.hero, backgroundImage: v })} />
                </Field>
                <Field label="Преимущества (галочки)">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {(blocks.aboutUs?.hero?.bullets || []).map((b, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '8px' }}>
                                <Input value={b} onChange={e => {
                                    const nb = [...(blocks.aboutUs?.hero?.bullets || [])];
                                    nb[idx] = e.target.value;
                                    setBlock('hero', { ...blocks.aboutUs?.hero, bullets: nb });
                                }} />
                                <button onClick={() => {
                                    const nb = blocks.aboutUs?.hero?.bullets.filter((_, i) => i !== idx);
                                    setBlock('hero', { ...blocks.aboutUs?.hero, bullets: nb });
                                }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        ))}
                        <Btn size="sm" variant="secondary" onClick={() => {
                            const nb = [...(blocks.aboutUs?.hero?.bullets || []), ''];
                            setBlock('hero', { ...blocks.aboutUs?.hero, bullets: nb });
                        }}>
                            <Plus size={14} /> Добавить пункт
                        </Btn>
                    </div>
                </Field>
            </BlockSection>

            <BlockSection title="2. Основной контент" icon="📝">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Тег (наверху)">
                        <Input value={blocks.aboutUs?.tag || ''} onChange={e => setBlock('tag', e.target.value)} placeholder="О КОМПАНИИ" />
                    </Field>
                    <Field label="Выделенное слово в заголовке">
                        <Input value={blocks.aboutUs?.titleHighlight || ''} onChange={e => setBlock('titleHighlight', e.target.value)} />
                    </Field>
                </div>
                <Field label="Картинка баннера (справа/снизу)">
                    <ImageUpload
                        value={blocks.aboutUs?.image || ''}
                        onChange={v => setBlock('image', v)}
                    />
                </Field>
                <Field label="Заголовок (до выделения)">
                    <Input value={blocks.aboutUs?.title || ''} onChange={e => setBlock('title', e.target.value)} />
                </Field>
                <Field label="Заголовок (после выделения)">
                    <Input value={blocks.aboutUs?.titleAfter || ''} onChange={e => setBlock('titleAfter', e.target.value)} />
                </Field>
                <Field label="Текст 1" hint="">
                    <RichTextarea value={blocks.aboutUs?.text1 || ''} onChange={e => setBlock('text1', e.target.value)} rows={3} />
                </Field>
                <Field label="Текст 2">
                    <RichTextarea value={blocks.aboutUs?.text2 || ''} onChange={e => setBlock('text2', e.target.value)} rows={3} />
                </Field>
            </BlockSection>

            {/* ✅ Новый блок: редактор карточек */}
            <BlockSection title="Карточки преимуществ (О нас)" icon="🃏">
                <p style={{ color: T.textMuted, fontSize: '0.82rem', margin: '0 0 14px' }}>
                    Три карточки внизу раздела «О нас» — редактируйте заголовок и описание каждой.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {aboutFeatures.map((feat, idx) => (
                        <div key={feat.id || idx} style={{
                            display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: '10px', alignItems: 'center',
                            background: 'rgba(0,0,0,0.2)', padding: '12px', borderRadius: '10px',
                        }}>
                            <Field label={`Карточка ${idx + 1} — Заголовок`}>
                                <Input
                                    value={feat.title || ''}
                                    onChange={e => setFeature(idx, 'title', e.target.value)}
                                    placeholder="100% Шариат"
                                />
                            </Field>
                            <Field label="Описание">
                                <Input
                                    value={feat.text || ''}
                                    onChange={e => setFeature(idx, 'text', e.target.value)}
                                    placeholder="Все сделки проверены..."
                                />
                            </Field>
                            <button
                                onClick={() => setAboutFeatures(aboutFeatures.filter((_, i) => i !== idx))}
                                style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px', alignSelf: 'flex-end', marginBottom: '2px' }}
                            >
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={() => setAboutFeatures([...aboutFeatures, { id: Date.now(), title: '', text: '' }])}>
                        <Plus size={14} /> Добавить карточку
                    </Btn>
                </div>
            </BlockSection>

            <BlockSection title="Команда" icon="👥">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: '0 0 14px' }}>
                    Управляйте командой в разделе <strong style={{ color: '#fff' }}>Пользователи / Роли → Команда</strong>
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {team.slice(0, 3).map(m => (
                        <div key={m.id} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(0,166,81,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: '#00A651', fontWeight: '700', flexShrink: 0 }}>
                                {m.name[0]}
                            </div>
                            <div>
                                <div style={{ color: '#fff', fontSize: '0.88rem', fontWeight: '600' }}>{m.name}</div>
                                <div style={{ color: T.textMuted, fontSize: '0.78rem' }}>{m.position}</div>
                            </div>
                        </div>
                    ))}
                    {team.length > 3 && <p style={{ color: T.textMuted, fontSize: '0.8rem', margin: '4px 0 0' }}>... и ещё {team.length - 3} человек</p>}
                </div>
            </BlockSection>

            <BlockSection title="Отчёты" icon="📊">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>
                    Управляйте в разделе <strong style={{ color: '#fff' }}>Пользователи / Роли → Отчёты</strong>
                </p>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить страницу «О компании»</Btn>
            {Toast}
        </div>
    );
}

// ─── Страница: Контакты ──────────────────────────────────────────────────────
function PageContacts() {
    const [contacts, setContacts] = useState(adminStore.getContacts());
    const { show, Toast } = useToast();
    const set = (k, v) => setContacts(c => ({ ...c, [k]: v }));

    const handleSave = () => {
        adminStore.saveContacts(contacts);
        show('Контакты сохранены ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <BlockSection title="1. Адрес, телефон, почта" icon="📍">
                <Field label="Адрес">
                    <Textarea value={contacts.address || ''} onChange={e => set('address', e.target.value)} rows={2} />
                </Field>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Телефон">
                        <Input value={contacts.phone || ''} onChange={e => set('phone', e.target.value)} placeholder="+992 (44) 123-45-67" />
                    </Field>
                    <Field label="Email">
                        <Input value={contacts.email || ''} onChange={e => set('email', e.target.value)} placeholder="info@asrfinance.com" />
                    </Field>
                </div>
                <Field label="Часы работы">
                    <Input value={contacts.workingHours || ''} onChange={e => set('workingHours', e.target.value)} placeholder="Пн–Пт: 9:00–18:00" />
                </Field>
            </BlockSection>

            <BlockSection title="2. Карта (Google Maps)" icon="🗺️">
                <Field label="URL для iframe (embed link)" hint="Получите на maps.google.com: Поделиться → Встроить карту → Скопировать ссылку">
                    <Textarea value={contacts.mapUrl || ''} onChange={e => set('mapUrl', e.target.value)} rows={3} placeholder="https://www.google.com/maps/embed?pb=..." />
                </Field>
            </BlockSection>

            <BlockSection title="3. CTA" icon="🎯">
                <p style={{ color: T.textMuted, fontSize: '0.85rem', margin: 0 }}>Кнопка «Оставить заявку» ведёт на /#application-form</p>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить «Контакты»</Btn>
            {Toast}
        </div>
    );
}

// ─── Страница: Футер ─────────────────────────────────────────────────────────
function PageFooter() {
    const FOOTER_KEY = 'asr_admin_footer';
    const defaultFooter = {
        tagline: 'Исламское бизнес-финансирование без компромиссов',
        copyright: `© ${new Date().getFullYear()} ASR Leasing. Все права защищены.`,
        col1Title: 'Продукты',
        col1Links: [
            { label: 'Автолизинг', url: '/leasing/auto' },
            { label: 'Бизнес-лизинг', url: '/leasing/business' },
            { label: 'Солнечные панели', url: '/leasing/solar' },
        ],
        col2Title: 'Компания',
        col2Links: [
            { label: 'О нас', url: '/about' },
            { label: 'Команда', url: '/team' },
            { label: 'Контакты', url: '/contact' },
        ],
        socialFacebook: '#',
        socialInstagram: '#',
        socialLinkedin: '#',
        socialTelegram: '#',
    };

    const [footer, setFooter] = useState(() => {
        try {
            const raw = localStorage.getItem(FOOTER_KEY);
            return raw ? JSON.parse(raw) : defaultFooter;
        } catch { return defaultFooter; }
    });
    const { show, Toast } = useToast();

    const set = (k, v) => setFooter(f => ({ ...f, [k]: v }));
    const setLink = (col, idx, field, value) => {
        const links = [...footer[col]];
        links[idx] = { ...links[idx], [field]: value };
        set(col, links);
    };
    const addLink = (col) => set(col, [...footer[col], { label: '', url: '' }]);
    const removeLink = (col, idx) => set(col, footer[col].filter((_, i) => i !== idx));

    const handleSave = () => {
        localStorage.setItem(FOOTER_KEY, JSON.stringify(footer));
        window.dispatchEvent(new CustomEvent('adminDataChanged', { detail: { key: FOOTER_KEY } }));
        show('Футер сохранён ✓');
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <BlockSection title="Лого и слоган" icon="🎨">
                <Field label="Слоган под логотипом">
                    <Input value={footer.tagline} onChange={e => set('tagline', e.target.value)} />
                </Field>
                <Field label="Текст копирайта">
                    <Input value={footer.copyright} onChange={e => set('copyright', e.target.value)} />
                </Field>
            </BlockSection>

            <BlockSection title="Колонка 1 — Продукты" icon="📦">
                <Field label="Заголовок колонки">
                    <Input value={footer.col1Title} onChange={e => set('col1Title', e.target.value)} />
                </Field>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {footer.col1Links.map((link, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <Input value={link.label} onChange={e => setLink('col1Links', idx, 'label', e.target.value)} placeholder="Текст ссылки" />
                            <Input value={link.url} onChange={e => setLink('col1Links', idx, 'url', e.target.value)} placeholder="/путь или URL" />
                            <button onClick={() => removeLink('col1Links', idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={() => addLink('col1Links')}><Plus size={14} /> Добавить ссылку</Btn>
                </div>
            </BlockSection>

            <BlockSection title="Колонка 2 — Компания" icon="🏢">
                <Field label="Заголовок колонки">
                    <Input value={footer.col2Title} onChange={e => set('col2Title', e.target.value)} />
                </Field>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {footer.col2Links.map((link, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <Input value={link.label} onChange={e => setLink('col2Links', idx, 'label', e.target.value)} placeholder="Текст ссылки" />
                            <Input value={link.url} onChange={e => setLink('col2Links', idx, 'url', e.target.value)} placeholder="/путь или URL" />
                            <button onClick={() => removeLink('col2Links', idx)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '6px' }}>
                                <Trash2 size={15} />
                            </button>
                        </div>
                    ))}
                    <Btn size="sm" variant="secondary" onClick={() => addLink('col2Links')}><Plus size={14} /> Добавить ссылку</Btn>
                </div>
            </BlockSection>

            <BlockSection title="Социальные сети" icon="🌐">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <Field label="Facebook"><Input value={footer.socialFacebook} onChange={e => set('socialFacebook', e.target.value)} placeholder="https://facebook.com/..." /></Field>
                    <Field label="Instagram"><Input value={footer.socialInstagram} onChange={e => set('socialInstagram', e.target.value)} placeholder="https://instagram.com/..." /></Field>
                    <Field label="LinkedIn"><Input value={footer.socialLinkedin} onChange={e => set('socialLinkedin', e.target.value)} placeholder="https://linkedin.com/..." /></Field>
                    <Field label="Telegram"><Input value={footer.socialTelegram} onChange={e => set('socialTelegram', e.target.value)} placeholder="https://t.me/..." /></Field>
                </div>
            </BlockSection>

            <Btn size="lg" onClick={handleSave}><Save size={17} /> Сохранить Футер</Btn>
            {Toast}
        </div>
    );
}

// ─── Хелпер: блок-секция (аккордеон) ────────────────────────────────────────
function BlockSection({ title, icon, children }) {
    const [open, setOpen] = useState(true);
    return (
        <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px',
            overflow: 'hidden',
        }}>
            <button
                onClick={() => setOpen(o => !o)}
                style={{
                    width: '100%', padding: '14px 18px',
                    display: 'flex', alignItems: 'center', gap: '10px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    textAlign: 'left', color: '#fff', fontFamily: "'Inter', sans-serif",
                }}
            >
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

// ─── Главный компонент: Страницы сайта ──────────────────────────────────────
const PAGE_MAP = {
    'page-home': { label: 'Главная', icon: '🏠', component: PageHome },
    'page-auto': { label: 'Автолизинг', icon: '🚗', component: PageAuto },
    'page-solar': { label: 'Солнечные панели', icon: '☀️', component: PageSolar },
    'page-special': { label: 'Спецтехника', icon: '🚜', component: PageSpecial },
    // 'page-construction': { label: 'Строительная техника', icon: '🏗️', component: PageConstruction },
    // 'page-agriculture': { label: 'Сельхозтехника', icon: '🌾', component: PageAgriculture },
    // 'page-production': { label: 'Оборудование', icon: '⚙️', component: PageProduction },
    // 'page-business': { label: 'Бизнес-лизинг', icon: '💼', component: PageBusiness },
    'page-partners': { label: 'Партнёры', icon: '🤝', component: PagePartners },
    'page-terms': { label: 'Условия', icon: '📋', component: PageTerms },
    'page-about': { label: 'О компании', icon: '🏢', component: PageAbout },
    'page-contacts': { label: 'Контакты', icon: '📍', component: PageContacts },
    'page-footer': { label: 'Футер', icon: '⬇️', component: PageFooter },
};

function AdminSitePages({ initialPage }) {
    const [activePage, setActivePage] = useState(initialPage || 'page-home');
    const pageInfo = PAGE_MAP[activePage] || PAGE_MAP['page-home'];
    const PageComponent = pageInfo.component;

    return (
        <div>
            <SectionHeader
                title="Страницы сайта"
                subtitle="Редактируйте блоки каждой страницы в соответствии с рубрикатором"
            />

            {/* Page tabs */}
            <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', flexWrap: 'wrap' }}>
                {Object.entries(PAGE_MAP).map(([id, info]) => (
                    <button
                        key={id}
                        onClick={() => setActivePage(id)}
                        style={{
                            padding: '8px 16px', borderRadius: '10px', fontSize: '0.85rem',
                            border: activePage === id ? '1px solid rgba(0,166,81,0.3)' : '1px solid rgba(255,255,255,0.08)',
                            cursor: 'pointer',
                            background: activePage === id ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.03)',
                            color: activePage === id ? '#00A651' : T.textMuted,
                            fontFamily: "'Inter', sans-serif", fontWeight: activePage === id ? '600' : '400',
                            transition: 'all 0.2s',
                            display: 'flex', alignItems: 'center', gap: '6px',
                        }}
                    >
                        <span>{info.icon}</span> {info.label}
                    </button>
                ))}
            </div>

            {/* Page header */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                marginBottom: '20px', paddingBottom: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
            }}>
                <span style={{ fontSize: '1.4rem' }}>{pageInfo.icon}</span>
                <div>
                    <h2 style={{ color: '#fff', fontWeight: '700', margin: 0, fontSize: '1.2rem' }}>{pageInfo.label}</h2>
                    <p style={{ color: T.textMuted, margin: '3px 0 0', fontSize: '0.82rem' }}>Блоки страницы в порядке отображения на сайте</p>
                </div>
            </div>

            <PageComponent />
        </div>
    );
}

export default AdminSitePages;
