import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Modal, Field, Input, Textarea, RichTextarea, Select, Toggle, Badge, Card, Table, TR, TD, Confirm, useToast, Empty, T } from '../ui/AdminUI';
import { PlusCircle, Pencil, Trash2, Star, Eye, EyeOff } from 'lucide-react';

const CATEGORIES = ['Награды', 'Продукты', 'Новости компании', 'Филиалы', 'Мероприятия', 'Партнерство'];

const emptyForm = () => ({
    title: '', excerpt: '', date: '', image: '', category: CATEGORIES[0], featured: false, published: true,
});

function NewsForm({ initial = emptyForm(), onSubmit, onClose, title }) {
    const [form, setForm] = useState(initial);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    return (
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
            <Field label="Заголовок" required>
                <Input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Заголовок новости" required />
            </Field>
            <Field label="Краткое описание" required>
                <RichTextarea value={form.excerpt} onChange={e => set('excerpt', e.target.value)} placeholder="Краткое описание..." rows={3} required />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Дата публикации" required>
                    <Input value={form.date} onChange={e => set('date', e.target.value)} placeholder="05 Апреля 2026" required />
                </Field>
                <Field label="Категория" required>
                    <Select value={form.category} onChange={e => set('category', e.target.value)}>
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </Select>
                </Field>
            </div>
            <Field label="URL изображения" hint="Ссылка на изображение (Unsplash или другой CDN)">
                <Input value={form.image} onChange={e => set('image', e.target.value)} placeholder="https://images.unsplash.com/..." />
            </Field>
            {form.image && (
                <div style={{ marginBottom: '18px' }}>
                    <img src={form.image} alt="preview" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)' }} />
                </div>
            )}
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', marginBottom: '24px' }}>
                <Toggle checked={form.featured} onChange={v => set('featured', v)} label="Главная новость" />
                <Toggle checked={form.published} onChange={v => set('published', v)} label="Опубликовано" />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <Btn variant="secondary" onClick={onClose} type="button">Отмена</Btn>
                <Btn type="submit" variant="primary">Сохранить</Btn>
            </div>
        </form>
    );
}

function AdminNews() {
    const [items, setItems] = useState(adminStore.getNews());
    const [addOpen, setAddOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const [filter, setFilter] = useState('all');
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getNews());

    const handleAdd = (form) => {
        adminStore.addNews(form);
        refresh();
        setAddOpen(false);
        show('Новость добавлена');
    };

    const handleEdit = (form) => {
        adminStore.updateNews(editItem.id, form);
        refresh();
        setEditItem(null);
        show('Новость обновлена');
    };

    const handleDelete = () => {
        adminStore.deleteNews(deleteId);
        refresh();
        setDeleteId(null);
        show('Новость удалена', 'error');
    };

    const handleToggle = (item, key) => {
        adminStore.updateNews(item.id, { [key]: !item[key] });
        refresh();
    };

    const filtered = filter === 'all' ? items : filter === 'published' ? items.filter(n => n.published) : items.filter(n => !n.published);

    return (
        <div>
            <SectionHeader
                title="Новости"
                subtitle={`${items.length} публикаций`}
                action={
                    <Btn onClick={() => setAddOpen(true)}>
                        <PlusCircle size={16} /> Добавить новость
                    </Btn>
                }
            />

            {/* Filter tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                {[{ k: 'all', l: 'Все' }, { k: 'published', l: 'Опубликованные' }, { k: 'draft', l: 'Черновики' }].map(f => (
                    <button key={f.k} onClick={() => setFilter(f.k)} style={{
                        padding: '7px 16px', borderRadius: '8px', fontSize: '0.83rem', border: 'none', cursor: 'pointer',
                        background: filter === f.k ? T.green : 'rgba(255,255,255,0.05)',
                        color: filter === f.k ? '#fff' : T.textMuted,
                        fontFamily: "'Inter', sans-serif", fontWeight: '500', transition: 'all 0.2s',
                    }}>
                        {f.l}
                    </button>
                ))}
            </div>

            {/* News list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {filtered.length === 0 && <Empty icon="📰" message="Новостей нет" action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить первую</Btn>} />}
                {filtered.map(item => (
                    <div key={item.id} style={{
                        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '14px', padding: '16px 20px',
                        display: 'flex', alignItems: 'center', gap: '16px',
                    }}>
                        {item.image && (
                            <img src={item.image} alt="" style={{ width: '72px', height: '54px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                {item.featured && <Star size={14} color="#f59e0b" fill="#f59e0b" />}
                                <span style={{ color: '#fff', fontWeight: '600', fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                                <Badge color={T.green}>{item.category}</Badge>
                                <span style={{ color: T.textMuted, fontSize: '0.8rem' }}>{item.date}</span>
                                <Badge color={item.published ? T.green : '#6b7280'}>{item.published ? 'Опубликовано' : 'Черновик'}</Badge>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                            <Btn size="sm" variant="secondary" onClick={() => handleToggle(item, 'published')}>
                                {item.published ? <EyeOff size={14} /> : <Eye size={14} />}
                            </Btn>
                            <Btn size="sm" variant="secondary" onClick={() => setEditItem({ ...item })}>
                                <Pencil size={14} />
                            </Btn>
                            <Btn size="sm" variant="danger" onClick={() => setDeleteId(item.id)}>
                                <Trash2 size={14} />
                            </Btn>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modals */}
            <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить новость">
                <NewsForm onSubmit={handleAdd} onClose={() => setAddOpen(false)} />
            </Modal>
            <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Редактировать новость">
                {editItem && <NewsForm initial={editItem} onSubmit={handleEdit} onClose={() => setEditItem(null)} />}
            </Modal>
            <Confirm open={!!deleteId} message="Удалить эту новость? Действие необратимо." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminNews;
