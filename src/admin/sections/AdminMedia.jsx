import React, { useState } from 'react';
import { SectionHeader, Btn, Field, Input, useToast, T } from '../ui/AdminUI';
import { Image, Upload, Trash2, Search, Grid, List, ExternalLink, Copy, Check } from 'lucide-react';

const MEDIA_KEY = 'asr_admin_media';

function loadMedia() {
    try {
        const raw = localStorage.getItem(MEDIA_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch { return []; }
}

function saveMedia(items) {
    localStorage.setItem(MEDIA_KEY, JSON.stringify(items));
}

function AdminMedia() {
    const [items, setItems] = useState(loadMedia);
    const [urlInput, setUrlInput] = useState('');
    const [view, setView] = useState('grid');
    const [search, setSearch] = useState('');
    const [copiedId, setCopiedId] = useState(null);
    const { show, Toast } = useToast();

    const handleAddUrl = () => {
        if (!urlInput.trim()) return;
        const newItem = {
            id: Date.now(),
            url: urlInput.trim(),
            name: urlInput.split('/').pop().split('?')[0] || 'image',
            type: 'url',
            addedAt: new Date().toLocaleDateString('ru-RU'),
        };
        const updated = [...items, newItem];
        setItems(updated);
        saveMedia(updated);
        setUrlInput('');
        show('Изображение добавлено');
    };

    const handleFileUpload = (e) => {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const newItem = {
                    id: Date.now() + Math.random(),
                    url: reader.result,
                    name: file.name,
                    type: 'file',
                    size: (file.size / 1024).toFixed(0) + ' KB',
                    addedAt: new Date().toLocaleDateString('ru-RU'),
                };
                setItems(prev => {
                    const updated = [...prev, newItem];
                    saveMedia(updated);
                    return updated;
                });
            };
            reader.readAsDataURL(file);
        });
        show(`${files.length} файл(а) загружено`);
    };

    const handleDelete = (id) => {
        const updated = items.filter(i => i.id !== id);
        setItems(updated);
        saveMedia(updated);
        show('Удалено', 'error');
    };

    const handleCopy = (url, id) => {
        navigator.clipboard.writeText(url);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const filtered = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div>
            <SectionHeader
                title="Медиафайлы"
                subtitle={`${items.length} файлов в библиотеке`}
                action={
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <label style={{
                            padding: '10px 18px', borderRadius: '10px', cursor: 'pointer',
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                            color: '#fff', fontSize: '0.9rem', fontWeight: '600',
                            display: 'inline-flex', alignItems: 'center', gap: '7px',
                            transition: 'all 0.2s',
                        }}>
                            <Upload size={16} /> Загрузить файл
                            <input type="file" accept="image/*" multiple onChange={handleFileUpload} style={{ display: 'none' }} />
                        </label>
                    </div>
                }
            />

            {/* Upload URL */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                <Input
                    value={urlInput}
                    onChange={e => setUrlInput(e.target.value)}
                    placeholder="Вставьте URL изображения (https://...)"
                    onKeyDown={e => e.key === 'Enter' && handleAddUrl()}
                />
                <Btn onClick={handleAddUrl} disabled={!urlInput.trim()}>Добавить</Btn>
            </div>

            {/* Search & view toggle */}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', alignItems: 'center' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                    <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: T.textMuted }} />
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Поиск по имени..."
                        style={{
                            width: '100%', boxSizing: 'border-box', padding: '10px 14px 10px 36px',
                            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '10px', color: '#fff', fontSize: '0.9rem', outline: 'none',
                            fontFamily: "'Inter', sans-serif",
                        }}
                    />
                </div>
                <div style={{ display: 'flex', gap: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' }}>
                    {[{ v: 'grid', Icon: Grid }, { v: 'list', Icon: List }].map(({ v, Icon }) => (
                        <button key={v} onClick={() => setView(v)} style={{
                            padding: '6px', borderRadius: '6px', border: 'none',
                            background: view === v ? 'rgba(255,255,255,0.1)' : 'transparent',
                            color: view === v ? '#fff' : T.textMuted, cursor: 'pointer',
                        }}>
                            <Icon size={16} />
                        </button>
                    ))}
                </div>
            </div>

            {/* Media grid/list */}
            {filtered.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: T.textMuted }}>
                    <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🖼️</div>
                    <p>{items.length === 0 ? 'Библиотека пуста. Загрузите первое изображение.' : 'Ничего не найдено'}</p>
                </div>
            ) : view === 'grid' ? (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
                    {filtered.map(item => (
                        <div key={item.id} style={{
                            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '12px', overflow: 'hidden',
                            transition: 'all 0.2s',
                        }}
                            onMouseOver={e => e.currentTarget.style.border = '1px solid rgba(0,166,81,0.3)'}
                            onMouseOut={e => e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)'}
                        >
                            <div style={{ position: 'relative', height: '120px' }}>
                                <img src={item.url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.style.display = 'none'} />
                                <div style={{
                                    position: 'absolute', inset: 0,
                                    background: 'rgba(0,0,0,0)', transition: 'background 0.2s',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                }}
                                    onMouseOver={e => e.currentTarget.style.background = 'rgba(0,0,0,0.6)'}
                                    onMouseOut={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}
                                >
                                    <button onClick={() => handleCopy(item.url, item.id)} style={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '6px', padding: '6px', cursor: 'pointer', opacity: 0 }}
                                        onMouseOver={e => e.currentTarget.style.opacity = '1'}
                                    >
                                        {copiedId === item.id ? <Check size={14} color="#00A651" /> : <Copy size={14} color="#000" />}
                                    </button>
                                </div>
                            </div>
                            <div style={{ padding: '10px 12px' }}>
                                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', alignItems: 'center' }}>
                                    <button onClick={() => handleCopy(item.url, item.id)} style={{ background: 'none', border: 'none', color: '#00A651', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px', padding: 0, fontFamily: "'Inter', sans-serif" }}>
                                        {copiedId === item.id ? <><Check size={12} /> Скопировано</> : <><Copy size={12} /> Копировать</>}
                                    </button>
                                    <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '2px' }}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {filtered.map(item => (
                        <div key={item.id} style={{
                            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: '10px', padding: '12px 16px',
                            display: 'flex', alignItems: 'center', gap: '14px',
                        }}>
                            <img src={item.url} alt={item.name} style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} onError={e => e.target.style.display = 'none'} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <div style={{ color: '#fff', fontSize: '0.88rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                                <div style={{ color: T.textMuted, fontSize: '0.75rem', marginTop: '3px' }}>{item.addedAt} {item.size ? `· ${item.size}` : ''}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                                <button onClick={() => handleCopy(item.url, item.id)} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: copiedId === item.id ? '#00A651' : '#fff', cursor: 'pointer', padding: '7px 12px', fontSize: '0.8rem', fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    {copiedId === item.id ? <><Check size={13} /> Скопировано</> : <><Copy size={13} /> URL</>}
                                </button>
                                <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '7px' }}>
                                    <Trash2 size={15} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            {Toast}
        </div>
    );
}

export default AdminMedia;
