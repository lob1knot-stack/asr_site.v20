import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Modal, Field, Input, Select, Toggle, Badge, Confirm, ImageUpload, useToast, Empty, T } from '../ui/AdminUI';
import { PlusCircle, Pencil, Trash2, Eye, EyeOff, Save, LayoutTemplate } from 'lucide-react';

const TYPES = ['all', 'dealers', 'suppliers'];

const emptyForm = () => ({
    name: '', type: 'dealers', logo: '', active: true,
});

function PartnerForm({ initial = emptyForm(), onSubmit, onClose }) {
    const [form, setForm] = useState(initial);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    return (
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
            <Field label="Название компании" required>
                <Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="AutoTech" required />
            </Field>
            <Field label="Тип партнера">
                <Select value={form.type} onChange={e => set('type', e.target.value)}>
                    <option value="all">Все</option>
                    <option value="dealers">Автосалон</option>
                    <option value="suppliers">Поставщик</option>
                </Select>
            </Field>
            <Field label="Логотип партнера" hint="Загрузите файл или укажите URL">
                <ImageUpload value={form.logo || ''} onChange={v => set('logo', v)} />
            </Field>
            {form.logo && (
                <div style={{ marginBottom: '18px', padding: '16px', background: 'rgba(255,255,255,0.04)', borderRadius: '10px', textAlign: 'center' }}>
                    <img src={form.logo} alt="Logo Preview" style={{ maxWidth: '180px', maxHeight: '80px', objectFit: 'contain' }} />
                </div>
            )}
            <div style={{ marginBottom: '24px' }}>
                <Toggle checked={form.active} onChange={v => set('active', v)} label="Партнер активен" />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <Btn variant="secondary" onClick={onClose} type="button">Отмена</Btn>
                <Btn type="submit">Сохранить</Btn>
            </div>
        </form>
    );
}

function AdminPartners() {
    const [items, setItems] = useState(adminStore.getPartners());
    const [addOpen, setAddOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [filter, setFilter] = useState('all');
    const [pageContent, setPageContent] = useState(() => {
        const saved = adminStore.getBlocks().partnersPage;
        return saved || { title: "Все партнеры", subtitle: "Наши проверенные автосалоны и надежные поставщики спецтехники" };
    });
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getPartners());
    const handleAdd = (form) => { adminStore.addPartner(form); refresh(); setAddOpen(false); show('Партнер добавлен'); };
    const handleEdit = (form) => { adminStore.updatePartner(editItem.id, form); refresh(); setEditItem(null); show('Партнер обновлен'); };
    const handleDelete = () => { adminStore.deletePartner(deleteId); refresh(); setDeleteId(null); show('Партнер удален', 'error'); };
    const handleToggle = (item) => { adminStore.updatePartner(item.id, { active: !item.active }); refresh(); };

    const handleSaveContent = () => {
        adminStore.updateBlock('partnersPage', pageContent);
        show('Текст страницы сохранен');
    };

    const filtered = filter === 'all' ? items : items.filter(p => p.type === filter);
    const typeColors = { dealers: '#6366f1', suppliers: '#f59e0b', all: T.green };
    const typeLabels = { dealers: 'Автосалон', suppliers: 'Поставщик', all: 'Все' };

    return (
        <div>
            <SectionHeader
                title="Партнеры"
                subtitle={`${items.length} партнеров. Управляйте списком партнеров и текстом на странице.`}
                action={
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <Btn variant="secondary" onClick={handleSaveContent}><Save size={16} /> Сохранить текст</Btn>
                        <Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить партнера</Btn>
                    </div>
                }
            />

            {/* Page Content Editor */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '16px', padding: '24px', marginBottom: '30px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', fontSize: '1.1rem', margin: '0 0 20px' }}>
                    <LayoutTemplate size={20} color={T.green} /> Текст страницы и баннера
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <Field label="Заголовок H1 (на странице)">
                        <Input value={pageContent.title} onChange={e => setPageContent({ ...pageContent, title: e.target.value })} />
                    </Field>
                    <Field label="Подзаголовок (на странице)">
                        <Input value={pageContent.subtitle} onChange={e => setPageContent({ ...pageContent, subtitle: e.target.value })} />
                    </Field>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {[{ k: 'all', l: 'Все' }, { k: 'dealers', l: 'Автосалоны' }, { k: 'suppliers', l: 'Поставщики' }].map(f => (
                    <button key={f.k} onClick={() => setFilter(f.k)} style={{
                        padding: '7px 16px', borderRadius: '8px', fontSize: '0.83rem', border: 'none', cursor: 'pointer',
                        background: filter === f.k ? T.green : 'rgba(255,255,255,0.05)',
                        color: filter === f.k ? '#fff' : T.textMuted,
                        fontFamily: "'Inter', sans-serif", fontWeight: '500', transition: 'all 0.2s',
                    }}>{f.l}</button>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' }}>
                {filtered.length === 0 && (
                    <div style={{ gridColumn: '1/-1' }}>
                        <Empty icon="🤝" message="Партнеры не добавлены" action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить</Btn>} />
                    </div>
                )}
                {filtered.map(item => (
                    <div key={item.id} style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: `1px solid ${item.active ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)'}`,
                        borderRadius: '14px', padding: '18px',
                        display: 'flex', flexDirection: 'column', gap: '12px',
                        opacity: item.active ? 1 : 0.5, transition: 'all 0.2s',
                    }}>
                        <div style={{ height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {item.logo ? (
                                <img src={item.logo} alt={item.name} style={{ maxWidth: '100%', maxHeight: '50px', objectFit: 'contain', filter: 'brightness(0) invert(1)', opacity: 0.75 }} />
                            ) : (
                                <div style={{ color: T.textMuted, fontSize: '0.85rem', fontWeight: '600', letterSpacing: '1px', textAlign: 'center' }}>{item.name}</div>
                            )}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ color: '#fff', fontWeight: '600', fontSize: '0.85rem', marginBottom: '4px' }}>{item.name}</div>
                                <Badge color={typeColors[item.type]}>{typeLabels[item.type]}</Badge>
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <Btn size="sm" variant="secondary" onClick={() => handleToggle(item)}>
                                    {item.active ? <EyeOff size={13} /> : <Eye size={13} />}
                                </Btn>
                                <Btn size="sm" variant="secondary" onClick={() => setEditItem({ ...item })}><Pencil size={13} /></Btn>
                                <Btn size="sm" variant="danger" onClick={() => setDeleteId(item.id)}><Trash2 size={13} /></Btn>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить партнера">
                <PartnerForm onSubmit={handleAdd} onClose={() => setAddOpen(false)} />
            </Modal>
            <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Редактировать партнера">
                {editItem && <PartnerForm initial={editItem} onSubmit={handleEdit} onClose={() => setEditItem(null)} />}
            </Modal>
            <Confirm open={!!deleteId} message="Удалить этого партнера?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminPartners;
