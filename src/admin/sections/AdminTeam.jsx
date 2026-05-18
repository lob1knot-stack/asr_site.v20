import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Modal, Field, Input, Textarea, Badge, Confirm, useToast, Empty, T } from '../ui/AdminUI';
import { PlusCircle, Pencil, Trash2, GripVertical, Linkedin, Mail } from 'lucide-react';

const emptyForm = () => ({
    name: '', position: '', bio: '', linkedin: '#', email: '', order: 99,
});

function MemberForm({ initial = emptyForm(), onSubmit, onClose }) {
    const [form, setForm] = useState(initial);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
    return (
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="ФИО" required>
                    <Input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Иван Иванов" required />
                </Field>
                <Field label="Должность" required>
                    <Input value={form.position} onChange={e => set('position', e.target.value)} placeholder="Генеральный директор" required />
                </Field>
            </div>
            <Field label="Биография / описание" required>
                <Textarea value={form.bio} onChange={e => set('bio', e.target.value)} placeholder="Краткое описание специалиста..." rows={3} required />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Email">
                    <Input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder="name@asrfinance.com" />
                </Field>
                <Field label="LinkedIn URL">
                    <Input value={form.linkedin} onChange={e => set('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." />
                </Field>
            </div>
            <Field label="Порядок отображения" hint="Меньшее число — выше в списке">
                <Input type="number" value={form.order} onChange={e => set('order', Number(e.target.value))} />
            </Field>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <Btn variant="secondary" onClick={onClose} type="button">Отмена</Btn>
                <Btn type="submit" variant="primary">Сохранить</Btn>
            </div>
        </form>
    );
}

// Avatar placeholder
function Avatar({ name }) {
    const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
    const colors = ['#6366f1', '#14b8a6', '#f59e0b', '#ec4899', '#00A651', '#8b5cf6'];
    const c = colors[(name.charCodeAt(0) || 0) % colors.length];
    return (
        <div style={{
            width: '44px', height: '44px', borderRadius: '12px',
            background: `${c}25`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: c, fontWeight: '700', fontSize: '0.9rem', flexShrink: 0,
            border: `1px solid ${c}30`,
        }}>
            {initials}
        </div>
    );
}

function AdminTeam() {
    const [items, setItems] = useState(() => adminStore.getTeam().sort((a, b) => (a.order || 0) - (b.order || 0)));
    const [addOpen, setAddOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getTeam().sort((a, b) => (a.order || 0) - (b.order || 0)));

    const handleAdd = (form) => {
        adminStore.addTeamMember(form);
        refresh();
        setAddOpen(false);
        show('Сотрудник добавлен');
    };

    const handleEdit = (form) => {
        adminStore.updateTeamMember(editItem.id, form);
        refresh();
        setEditItem(null);
        show('Данные обновлены');
    };

    const handleDelete = () => {
        adminStore.deleteTeamMember(deleteId);
        refresh();
        setDeleteId(null);
        show('Сотрудник удален', 'error');
    };

    return (
        <div>
            <SectionHeader
                title="Наша команда"
                subtitle={`${items.length} сотрудников`}
                action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить сотрудника</Btn>}
            />

            {/* Grid cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '14px' }}>
                {items.length === 0 && (
                    <div style={{ gridColumn: '1/-1' }}>
                        <Empty icon="👥" message="Команда не добавлена" action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить первого</Btn>} />
                    </div>
                )}
                {items.map(member => (
                    <div key={member.id} style={{
                        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '14px', padding: '20px',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', marginBottom: '14px' }}>
                            <Avatar name={member.name} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ color: '#fff', fontWeight: '700', fontSize: '0.95rem', marginBottom: '3px' }}>{member.name}</div>
                                <div style={{ color: T.green, fontSize: '0.82rem', fontWeight: '500' }}>{member.position}</div>
                            </div>
                            <Badge color="#6b7280">#{member.order}</Badge>
                        </div>
                        <p style={{ color: T.textMuted, fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '14px' }}>
                            {member.bio}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {member.email && (
                                    <a href={`mailto:${member.email}`} style={{ color: T.textMuted, fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Mail size={13} />{member.email}
                                    </a>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <Btn size="sm" variant="secondary" onClick={() => setEditItem({ ...member })}>
                                    <Pencil size={13} />
                                </Btn>
                                <Btn size="sm" variant="danger" onClick={() => setDeleteId(member.id)}>
                                    <Trash2 size={13} />
                                </Btn>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить сотрудника">
                <MemberForm onSubmit={handleAdd} onClose={() => setAddOpen(false)} />
            </Modal>
            <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Редактировать сотрудника">
                {editItem && <MemberForm initial={editItem} onSubmit={handleEdit} onClose={() => setEditItem(null)} />}
            </Modal>
            <Confirm open={!!deleteId} message="Удалить этого сотрудника?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminTeam;
