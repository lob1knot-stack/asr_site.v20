import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Modal, Field, Input, Textarea, Select, Toggle, Badge, Confirm, useToast, Empty, T } from '../ui/AdminUI';
import { PlusCircle, Pencil, Trash2, MapPin, Briefcase, Eye, EyeOff } from 'lucide-react';

const TYPES = ['Full-time', 'Part-time', 'Remote', 'Contract', 'Internship'];
const DEPARTMENTS = ['Finance', 'Sales', 'IT', 'Customer Support', 'Legal', 'Marketing', 'HR', 'Operations'];

const emptyForm = () => ({
    title: '', department: DEPARTMENTS[0], location: 'Душанбе, Таджикистан',
    type: TYPES[0], experience: '1+ year', description: '', skills: '', active: true,
});

function VacancyForm({ initial = emptyForm(), onSubmit, onClose }) {
    const [form, setForm] = useState({
        ...initial,
        skills: Array.isArray(initial.skills) ? initial.skills.join(', ') : initial.skills,
    });
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({
            ...form,
            skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <Field label="Название вакансии" required>
                <Input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Senior Financial Analyst" required />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Отдел" required>
                    <Select value={form.department} onChange={e => set('department', e.target.value)}>
                        {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                    </Select>
                </Field>
                <Field label="Тип занятости" required>
                    <Select value={form.type} onChange={e => set('type', e.target.value)}>
                        {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </Select>
                </Field>
                <Field label="Местоположение">
                    <Input value={form.location} onChange={e => set('location', e.target.value)} placeholder="Душанбе, Таджикистан" />
                </Field>
                <Field label="Опыт работы">
                    <Input value={form.experience} onChange={e => set('experience', e.target.value)} placeholder="2+ years" />
                </Field>
            </div>
            <Field label="Описание вакансии" required>
                <Textarea value={form.description} onChange={e => set('description', e.target.value)} placeholder="Описание обязанностей и требований..." rows={4} required />
            </Field>
            <Field label="Навыки / теги" hint="Через запятую: React, JavaScript, Git">
                <Input value={form.skills} onChange={e => set('skills', e.target.value)} placeholder="React, JavaScript, Git" />
            </Field>
            <div style={{ marginBottom: '24px' }}>
                <Toggle checked={form.active} onChange={v => set('active', v)} label="Вакансия активна" />
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <Btn variant="secondary" onClick={onClose} type="button">Отмена</Btn>
                <Btn type="submit" variant="primary">Сохранить</Btn>
            </div>
        </form>
    );
}

function AdminVacancies() {
    const [items, setItems] = useState(adminStore.getVacancies());
    const [addOpen, setAddOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getVacancies());

    const handleAdd = (form) => {
        adminStore.addVacancy(form);
        refresh();
        setAddOpen(false);
        show('Вакансия добавлена');
    };

    const handleEdit = (form) => {
        adminStore.updateVacancy(editItem.id, form);
        refresh();
        setEditItem(null);
        show('Вакансия обновлена');
    };

    const handleDelete = () => {
        adminStore.deleteVacancy(deleteId);
        refresh();
        setDeleteId(null);
        show('Вакансия удалена', 'error');
    };

    const handleToggleActive = (item) => {
        adminStore.updateVacancy(item.id, { active: !item.active });
        refresh();
    };

    const deptColors = {
        Finance: '#14b8a6', Sales: '#f59e0b', IT: '#6366f1', 'Customer Support': '#ec4899',
        Legal: '#8b5cf6', Marketing: '#f97316', HR: '#06b6d4', Operations: '#84cc16',
    };

    return (
        <div>
            <SectionHeader
                title="Вакансии"
                subtitle={`${items.length} позиций, ${items.filter(v => v.active).length} активных`}
                action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить вакансию</Btn>}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {items.length === 0 && <Empty icon="💼" message="Вакансий нет" action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить первую</Btn>} />}
                {items.map(item => {
                    const deptColor = deptColors[item.department] || T.green;
                    return (
                        <div key={item.id} style={{
                            background: 'rgba(255,255,255,0.03)',
                            border: `1px solid ${item.active ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)'}`,
                            borderRadius: '14px', padding: '18px 20px',
                            opacity: item.active ? 1 : 0.55,
                            transition: 'all 0.2s',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '8px' }}>
                                        <span style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem' }}>{item.title}</span>
                                        <Badge color={deptColor}>{item.department}</Badge>
                                        <Badge color={item.active ? T.green : '#6b7280'}>{item.active ? 'Активна' : 'Закрыта'}</Badge>
                                    </div>
                                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '8px' }}>
                                        <span style={{ color: T.textMuted, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <MapPin size={13} /> {item.location}
                                        </span>
                                        <span style={{ color: T.textMuted, fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            <Briefcase size={13} /> {item.experience} · {item.type}
                                        </span>
                                    </div>
                                    {Array.isArray(item.skills) && item.skills.length > 0 && (
                                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                            {item.skills.map((s, i) => (
                                                <span key={i} style={{
                                                    padding: '3px 8px', borderRadius: '6px', fontSize: '0.75rem',
                                                    background: 'rgba(255,255,255,0.06)', color: T.textMuted,
                                                }}>{s}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
                                    <Btn size="sm" variant="secondary" onClick={() => handleToggleActive(item)}>
                                        {item.active ? <EyeOff size={14} /> : <Eye size={14} />}
                                    </Btn>
                                    <Btn size="sm" variant="secondary" onClick={() => setEditItem({ ...item })}>
                                        <Pencil size={14} />
                                    </Btn>
                                    <Btn size="sm" variant="danger" onClick={() => setDeleteId(item.id)}>
                                        <Trash2 size={14} />
                                    </Btn>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить вакансию" width="600px">
                <VacancyForm onSubmit={handleAdd} onClose={() => setAddOpen(false)} />
            </Modal>
            <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Редактировать вакансию" width="600px">
                {editItem && <VacancyForm initial={editItem} onSubmit={handleEdit} onClose={() => setEditItem(null)} />}
            </Modal>
            <Confirm open={!!deleteId} message="Удалить эту вакансию?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminVacancies;
