import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Modal, Field, Input, Select, Badge, Confirm, useToast, Empty, T } from '../ui/AdminUI';
import { PlusCircle, Pencil, Trash2, FileText, Calendar, Download } from 'lucide-react';

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 8 }, (_, i) => String(currentYear - i));

const emptyForm = () => ({
    year: String(currentYear), title: '', date: '', size: '', url: '#',
});

function ReportForm({ initial = emptyForm(), onSubmit, onClose }) {
    const [form, setForm] = useState(initial);
    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                set('url', reader.result);
                // Автоматически ставим размер
                const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
                set('size', `${sizeMb} MB`);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <form onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Год отчета" required>
                    <Select value={form.year} onChange={e => set('year', e.target.value)}>
                        {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                    </Select>
                </Field>
                <Field label="Дата публикации">
                    <Input value={form.date} onChange={e => set('date', e.target.value)} placeholder="05 Апреля 2025" />
                </Field>
            </div>
            <Field label="Название документа" required>
                <Input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Аудированный финансовый отчет (МСФО)..." required />
            </Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Field label="Размер файла" hint="Например: 3.2 MB">
                    <Input value={form.size} onChange={e => set('size', e.target.value)} placeholder="3.2 MB" />
                </Field>
                <Field label="URL файла / загрузка">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <Input value={form.url} onChange={e => set('url', e.target.value)} placeholder="https://... или #" />
                        <div style={{
                            background: 'rgba(255,255,255,0.05)', padding: '6px 12px',
                            borderRadius: '8px', border: '1px dashed rgba(255,255,255,0.2)'
                        }}>
                            <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} style={{ color: '#fff', fontSize: '0.8rem', outline: 'none', cursor: 'pointer' }} />
                        </div>
                    </div>
                </Field>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                <Btn variant="secondary" onClick={onClose} type="button">Отмена</Btn>
                <Btn type="submit" variant="primary">Сохранить</Btn>
            </div>
        </form>
    );
}

function AdminReports() {
    const [items, setItems] = useState(adminStore.getReports());
    const [addOpen, setAddOpen] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [deleteId, setDeleteId] = useState(null);
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getReports());

    const handleAdd = (form) => {
        adminStore.addReport(form);
        refresh();
        setAddOpen(false);
        show('Отчет добавлен');
    };

    const handleEdit = (form) => {
        adminStore.updateReport(editItem.id, form);
        refresh();
        setEditItem(null);
        show('Отчет обновлен');
    };

    const handleDelete = () => {
        adminStore.deleteReport(deleteId);
        refresh();
        setDeleteId(null);
        show('Отчет удален', 'error');
    };

    // Group by year
    const grouped = items.reduce((acc, item) => {
        if (!acc[item.year]) acc[item.year] = [];
        acc[item.year].push(item);
        return acc;
    }, {});
    const years = Object.keys(grouped).sort((a, b) => b - a);

    return (
        <div>
            <SectionHeader
                title="Финансовая отчетность"
                subtitle={`${items.length} документов. Вы можете загружать PDF-файлы прямо с компьютера.`}
                action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить отчет</Btn>}
            />

            {items.length === 0 && <Empty icon="📄" message="Отчеты не добавлены" action={<Btn onClick={() => setAddOpen(true)}><PlusCircle size={16} /> Добавить первый</Btn>} />}

            {years.map(year => (
                <div key={year} style={{ marginBottom: '28px' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '14px',
                        marginBottom: '14px',
                        paddingBottom: '12px',
                        borderBottom: '1px solid rgba(255,255,255,0.07)',
                    }}>
                        <h2 style={{ color: T.green, fontWeight: '700', fontSize: '1.1rem', margin: 0 }}>
                            Результаты за {year} год
                        </h2>
                        <Badge color={T.green}>{grouped[year].length} документ(а)</Badge>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {grouped[year].map(item => (
                            <div key={item.id} style={{
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.07)',
                                borderRadius: '12px', padding: '16px 18px',
                                display: 'flex', alignItems: 'center', gap: '14px',
                            }}>
                                <div style={{
                                    width: '40px', height: '40px', borderRadius: '10px',
                                    background: 'rgba(0,166,81,0.12)', display: 'flex', alignItems: 'center',
                                    justifyContent: 'center', flexShrink: 0,
                                }}>
                                    <FileText size={18} color={T.green} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ color: '#fff', fontWeight: '600', fontSize: '0.9rem', marginBottom: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {item.title}
                                    </div>
                                    <div style={{ display: 'flex', gap: '14px', color: T.textMuted, fontSize: '0.78rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                        {item.date && (
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Calendar size={12} /> {item.date}
                                            </span>
                                        )}
                                        {item.size && (
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <Download size={12} /> {item.size} (PDF)
                                            </span>
                                        )}
                                        {item.url && item.url !== '#' && (
                                            <a href={item.url} download={item.url.startsWith('data:') ? `${item.title}.pdf` : undefined} target="_blank" rel="noreferrer" style={{ color: T.green, fontSize: '0.78rem' }}>
                                                Открыть/Скачать файл →
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                                    <Btn size="sm" variant="secondary" onClick={() => setEditItem({ ...item })}>
                                        <Pencil size={13} />
                                    </Btn>
                                    <Btn size="sm" variant="danger" onClick={() => setDeleteId(item.id)}>
                                        <Trash2 size={13} />
                                    </Btn>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Добавить отчет">
                <ReportForm onSubmit={handleAdd} onClose={() => setAddOpen(false)} />
            </Modal>
            <Modal open={!!editItem} onClose={() => setEditItem(null)} title="Редактировать отчет">
                {editItem && <ReportForm initial={editItem} onSubmit={handleEdit} onClose={() => setEditItem(null)} />}
            </Modal>
            <Confirm open={!!deleteId} message="Удалить этот отчет?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminReports;
