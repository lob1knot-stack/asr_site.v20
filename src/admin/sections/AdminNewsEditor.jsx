import React, { useState, useRef } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, Textarea, RichTextarea, Select, Toggle, Badge, useToast, T, Confirm, ImageUpload } from '../ui/AdminUI';
import {
    PlusCircle, Pencil, Trash2, Star, Eye, EyeOff, ArrowLeft,
    Bold, Italic, List, Link, Image, AlignLeft, AlignCenter,
    Quote, Heading2, Heading3, Save, Calendar, Tag, User,
    LayoutList, Maximize2
} from 'lucide-react';

const CATEGORIES = ['Награды', 'Продукты', 'Новости компании', 'Филиалы', 'Мероприятия', 'Партнерство'];

const emptyArticle = () => ({
    title: '',
    content: '',
    excerpt: '',
    date: new Date().toLocaleDateString('ru-RU', { day: '2-digit', month: 'long', year: 'numeric' }),
    image: '',
    category: CATEGORIES[2],
    author: 'Редакция ASR',
    featured: false,
    published: false,
    slug: '',
    videoUrl: '',
});

// ─── Панель форматирования ──────────────────────────────────────────────────
function ToolbarBtn({ icon: Icon, label, onClick, active }) {
    const [hov, setHov] = useState(false);
    return (
        <button
            type="button"
            title={label}
            onClick={onClick}
            onMouseOver={() => setHov(true)}
            onMouseOut={() => setHov(false)}
            style={{
                width: '32px', height: '32px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: active ? 'rgba(0,166,81,0.2)' : hov ? 'rgba(255,255,255,0.08)' : 'transparent',
                border: active ? '1px solid rgba(0,166,81,0.4)' : '1px solid transparent',
                borderRadius: '6px',
                color: active ? '#00A651' : 'rgba(255,255,255,0.6)',
                cursor: 'pointer',
                transition: 'all 0.15s',
                flexShrink: 0,
            }}
        >
            <Icon size={15} />
        </button>
    );
}

function insertAtCursor(textareaRef, before, after = '', defaultText = 'текст') {
    const el = textareaRef.current;
    if (!el) return null;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = el.value.slice(start, end) || defaultText;
    const newVal = el.value.slice(0, start) + before + selected + after + el.value.slice(end);
    el.focus();
    // Trigger React onChange
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    nativeInputValueSetter.call(el, newVal);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    // Restore selection
    setTimeout(() => {
        el.selectionStart = start + before.length;
        el.selectionEnd = start + before.length + selected.length;
        el.focus();
    }, 0);
    return newVal;
}

// ─── Полный редактор отдельной статьи ───────────────────────────────────────
function ArticleEditor({ initial, onSave, onClose }) {
    const [article, setArticle] = useState(initial);
    const [preview, setPreview] = useState(false);
    const [fullscreen, setFullscreen] = useState(false);
    const contentRef = useRef(null);
    const { show, Toast } = useToast();

    const set = (k, v) => setArticle(f => ({ ...f, [k]: v }));

    const generateSlug = (title) => {
        return title.toLowerCase()
            .replace(/[^a-zа-яё0-9\s]/g, '')
            .replace(/\s+/g, '-')
            .slice(0, 60);
    };

    const handleTitleChange = (v) => {
        set('title', v);
        if (!article.slug || article.slug === generateSlug(article.title)) {
            set('slug', generateSlug(v));
        }
    };

    const handleSave = (publish = null) => {
        if (!article.title.trim()) { show('Введите заголовок', 'error'); return; }
        const toSave = { ...article };
        if (publish !== null) toSave.published = publish;
        onSave(toSave);
        show('Статья сохранена ✓');
    };

    const toolbar = [
        { icon: Bold, label: 'Жирный', action: () => insertAtCursor(contentRef, '**', '**', 'жирный текст') },
        { icon: Italic, label: 'Курсив', action: () => insertAtCursor(contentRef, '_', '_', 'курсив') },
        { icon: Heading2, label: 'Заголовок H2', action: () => insertAtCursor(contentRef, '\n## ', '', 'Заголовок') },
        { icon: Heading3, label: 'Заголовок H3', action: () => insertAtCursor(contentRef, '\n### ', '', 'Подзаголовок') },
        { icon: Quote, label: 'Цитата', action: () => insertAtCursor(contentRef, '\n> ', '', 'цитата') },
        { icon: List, label: 'Список', action: () => insertAtCursor(contentRef, '\n- ', '', 'элемент списка') },
        { icon: Link, label: 'Ссылка', action: () => insertAtCursor(contentRef, '[', '](https://)', 'текст ссылки') },
        { icon: Image, label: 'Изображение', action: () => insertAtCursor(contentRef, '![](', ')', 'https://...') },
    ];

    // Simple markdown-to-preview renderer
    const renderPreview = (text) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/_(.*?)_/g, '<em>$1</em>')
            .replace(/^## (.*$)/gm, '<h2 style="color:#fff;margin:20px 0 10px;font-size:1.4rem">$1</h2>')
            .replace(/^### (.*$)/gm, '<h3 style="color:#fff;margin:16px 0 8px;font-size:1.15rem">$1</h3>')
            .replace(/^> (.*$)/gm, '<blockquote style="border-left:3px solid #00A651;padding:8px 16px;margin:12px 0;color:rgba(255,255,255,0.6);font-style:italic">$1</blockquote>')
            .replace(/^- (.*$)/gm, '<li style="color:rgba(255,255,255,0.75);margin:4px 0;padding-left:4px">$1</li>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" style="color:#00A651">$1</a>')
            .replace(/!\[\]\((.*?)\)/g, '<img src="$1" style="max-width:100%;border-radius:8px;margin:12px 0" />')
            .replace(/\n\n/g, '</p><p style="color:rgba(255,255,255,0.75);line-height:1.7;margin:10px 0">')
            .replace(/\n/g, '<br/>');
    };

    const editorStyle = {
        position: fullscreen ? 'fixed' : 'relative',
        inset: fullscreen ? 0 : 'auto',
        zIndex: fullscreen ? 500 : 'auto',
        background: '#0f1117',
        display: 'flex',
        flexDirection: 'column',
        height: fullscreen ? '100vh' : 'auto',
    };

    return (
        <div style={editorStyle}>
            {/* Top bar */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: fullscreen ? '14px 24px' : '0 0 20px',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
                flexShrink: 0,
                background: '#0f1117',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button onClick={onClose} style={{
                        background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '8px',
                        color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: '7px 12px',
                        display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem',
                        fontFamily: "'Inter', sans-serif",
                    }}>
                        <ArrowLeft size={15} /> Назад
                    </button>
                    <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
                        {article.id ? 'Редактирование' : 'Новая статья'}
                    </span>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <badge style={{
                        padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: '600',
                        background: article.published ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.06)',
                        color: article.published ? '#00A651' : 'rgba(255,255,255,0.4)',
                        border: article.published ? '1px solid rgba(0,166,81,0.25)' : '1px solid rgba(255,255,255,0.1)',
                    }}>
                        {article.published ? '● Опубликовано' : '○ Черновик'}
                    </badge>
                    <button onClick={() => setFullscreen(f => !f)} style={{
                        background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '8px',
                        color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '7px',
                        display: 'flex', alignItems: 'center',
                    }}>
                        <Maximize2 size={15} />
                    </button>
                    <Btn variant="secondary" onClick={() => handleSave(false)}>
                        <Save size={15} /> Черновик
                    </Btn>
                    <Btn onClick={() => handleSave(true)}>
                        <Eye size={15} /> Опубликовать
                    </Btn>
                </div>
            </div>

            {/* Main layout */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 300px',
                gap: '0',
                flex: 1,
                overflow: fullscreen ? 'hidden' : 'visible',
            }}>
                {/* Editor area */}
                <div style={{
                    display: 'flex', flexDirection: 'column',
                    borderRight: '1px solid rgba(255,255,255,0.06)',
                    overflow: fullscreen ? 'auto' : 'visible',
                    padding: fullscreen ? '24px' : '24px 24px 24px 0',
                }}>
                    {/* Title */}
                    <textarea
                        value={article.title}
                        onChange={e => handleTitleChange(e.target.value)}
                        placeholder="Введите заголовок статьи..."
                        rows={2}
                        style={{
                            width: '100%', boxSizing: 'border-box',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: '2px solid rgba(255,255,255,0.07)',
                            color: '#fff',
                            fontSize: '1.8rem',
                            fontWeight: '700',
                            fontFamily: "'Inter', sans-serif",
                            outline: 'none',
                            resize: 'none',
                            paddingBottom: '16px',
                            marginBottom: '16px',
                            lineHeight: '1.3',
                        }}
                        onFocus={e => e.target.style.borderBottomColor = '#00A651'}
                        onBlur={e => e.target.style.borderBottomColor = 'rgba(255,255,255,0.07)'}
                    />

                    {/* Cover image */}
                    {article.image && (
                        <div style={{ marginBottom: '16px', position: 'relative' }}>
                            <img src={article.image} alt="cover" style={{
                                width: '100%', height: '240px', objectFit: 'cover',
                                borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)'
                            }} />
                            <button onClick={() => set('image', '')} style={{
                                position: 'absolute', top: '10px', right: '10px',
                                background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '6px',
                                color: '#fff', cursor: 'pointer', padding: '6px 10px', fontSize: '0.8rem',
                                fontFamily: "'Inter', sans-serif",
                            }}>✕ Удалить</button>
                        </div>
                    )}

                    {/* Formatting toolbar */}
                    <div style={{
                        display: 'flex', alignItems: 'center', gap: '4px',
                        padding: '8px 12px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '10px 10px 0 0',
                        flexWrap: 'wrap',
                        marginBottom: '0',
                    }}>
                        {toolbar.map((t, i) => (
                            <ToolbarBtn key={i} icon={t.icon} label={t.label} onClick={t.action} />
                        ))}
                        <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.1)', margin: '0 4px' }} />
                        <button
                            type="button"
                            onClick={() => setPreview(p => !p)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                padding: '5px 12px', borderRadius: '6px',
                                background: preview ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.05)',
                                border: preview ? '1px solid rgba(0,166,81,0.3)' : '1px solid rgba(255,255,255,0.1)',
                                color: preview ? '#00A651' : 'rgba(255,255,255,0.5)',
                                cursor: 'pointer', fontSize: '0.8rem',
                                fontFamily: "'Inter', sans-serif",
                            }}
                        >
                            {preview ? <LayoutList size={14} /> : <Eye size={14} />}
                            {preview ? 'Редактор' : 'Предпросмотр'}
                        </button>
                    </div>

                    {/* Content area */}
                    {preview ? (
                        <div style={{
                            minHeight: '400px', padding: '24px',
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(255,255,255,0.07)',
                            borderTop: 'none',
                            borderRadius: '0 0 10px 10px',
                            color: 'rgba(255,255,255,0.75)',
                            fontSize: '1rem', lineHeight: '1.7',
                            overflowY: 'auto',
                        }}
                            dangerouslySetInnerHTML={{ __html: '<p>' + renderPreview(article.content) + '</p>' }}
                        />
                    ) : (
                        <textarea
                            ref={contentRef}
                            value={article.content}
                            onChange={e => set('content', e.target.value)}
                            placeholder={`Начните писать статью...\n\n## Используйте заголовки\n\nПишите **жирный** или _курсив_ текст.\n\n- Создавайте списки\n- Добавляйте ссылки\n\n> Цитируйте важные мысли`}
                            style={{
                                width: '100%', boxSizing: 'border-box',
                                minHeight: '400px',
                                padding: '20px',
                                background: 'rgba(255,255,255,0.02)',
                                border: '1px solid rgba(255,255,255,0.07)',
                                borderTop: 'none',
                                borderRadius: '0 0 10px 10px',
                                color: 'rgba(255,255,255,0.85)',
                                fontSize: '1rem',
                                lineHeight: '1.75',
                                outline: 'none',
                                resize: 'vertical',
                                fontFamily: "'JetBrains Mono', 'Courier New', Consolas, monospace",
                                transition: 'border-color 0.2s',
                            }}
                            onFocus={e => e.target.style.borderColor = 'rgba(0,166,81,0.3)'}
                            onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.07)'}
                        />
                    )}

                    {/* Excerpt */}
                    <div style={{ marginTop: '20px' }}>
                        <Field label="Краткое описание (анонс)" hint="Показывается в списке новостей. Макс. 200 символов.">
                            <RichTextarea
                                value={article.excerpt}
                                onChange={e => set('excerpt', e.target.value)}
                                placeholder="Краткий анонс статьи..."
                                rows={3}
                            />
                        </Field>
                    </div>
                </div>

                {/* Sidebar panel */}
                <div style={{
                    padding: '24px 20px',
                    display: 'flex', flexDirection: 'column', gap: '16px',
                    overflowY: fullscreen ? 'auto' : 'visible',
                }}>
                    {/* Publish */}
                    <div style={{
                        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '12px', padding: '16px',
                    }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 14px' }}>Публикация</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <Toggle checked={article.published} onChange={v => set('published', v)} label="Опубликовано" />
                            <Toggle checked={article.featured} onChange={v => set('featured', v)} label="Главная новость" />
                        </div>
                        <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <Btn onClick={() => handleSave(true)} style={{ width: '100%', justifyContent: 'center' }}>
                                <Eye size={15} /> Опубликовать
                            </Btn>
                            <Btn variant="secondary" onClick={() => handleSave(false)} style={{ width: '100%', justifyContent: 'center' }}>
                                <Save size={15} /> Сохранить черновик
                            </Btn>
                        </div>
                    </div>

                    {/* Category */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 12px' }}>
                            <Tag size={12} style={{ display: 'inline', marginRight: '6px' }} />Категория
                        </h4>
                        <Select value={article.category} onChange={e => set('category', e.target.value)}>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </Select>
                    </div>

                    {/* Date & Author */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 12px' }}>Атрибуты</h4>
                        <Field label={<><Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />Дата</>}>
                            <Input value={article.date} onChange={e => set('date', e.target.value)} placeholder="05 Апреля 2026" />
                        </Field>
                        <Field label={<><User size={12} style={{ display: 'inline', marginRight: '4px' }} />Автор</>}>
                            <Input value={article.author} onChange={e => set('author', e.target.value)} placeholder="Редакция ASR" />
                        </Field>
                    </div>

                    {/* Cover image */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 12px' }}>
                            <Image size={12} style={{ display: 'inline', marginRight: '6px' }} />Обложка
                        </h4>
                        <ImageUpload
                            value={article.image || ''}
                            onChange={v => set('image', v)}
                            placeholder="Файл или URL"
                        />
                        {!article.image && (
                            <div style={{
                                marginTop: '10px', padding: '16px', borderRadius: '8px',
                                border: '2px dashed rgba(255,255,255,0.1)',
                                textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem',
                            }}>
                                <Image size={24} style={{ marginBottom: '6px', opacity: 0.3 }} />
                                <br />Укажите URL изображения
                            </div>
                        )}
                    </div>

                    {/* URL Slug */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 12px' }}>URL (Slug)</h4>
                        <Input
                            value={article.slug}
                            onChange={e => set('slug', e.target.value)}
                            placeholder="url-stati"
                        />
                        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.73rem', margin: '6px 0 0' }}>
                            /news/{article.slug || 'url-stati'}
                        </p>
                    </div>

                    {/* Video URL */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '16px' }}>
                        <h4 style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 12px' }}>YouTube Видео</h4>
                        <Input
                            value={article.videoUrl}
                            onChange={e => set('videoUrl', e.target.value)}
                            placeholder="https://www.youtube.com/watch?v=..."
                        />
                        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.73rem', margin: '6px 0 0' }}>
                            Ссылка на видео (будет встроено в статью)
                        </p>
                    </div>
                </div>
            </div>
            {Toast}
        </div>
    );
}

// ─── Список новостей ─────────────────────────────────────────────────────────
function AdminNews() {
    const [items, setItems] = useState(adminStore.getNews());
    const [editingArticle, setEditingArticle] = useState(null);
    const [newArticle, setNewArticle] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [filter, setFilter] = useState('all');
    const { show, Toast } = useToast();

    const refresh = () => setItems(adminStore.getNews());

    const handleAdd = (article) => {
        adminStore.addNews(article);
        refresh();
        setNewArticle(false);
        show('Статья добавлена');
    };

    const handleEdit = (article) => {
        adminStore.updateNews(article.id, article);
        refresh();
        setEditingArticle(null);
        show('Статья обновлена');
    };

    const handleDelete = () => {
        adminStore.deleteNews(deleteId);
        refresh();
        setDeleteId(null);
        show('Статья удалена', 'error');
    };

    const handleToggle = (item, key) => {
        adminStore.updateNews(item.id, { [key]: !item[key] });
        refresh();
    };

    const filtered = filter === 'all' ? items
        : filter === 'published' ? items.filter(n => n.published)
            : filter === 'featured' ? items.filter(n => n.featured)
                : items.filter(n => !n.published);

    // Если идёт редактирование — показываем редактор
    if (newArticle) {
        return <ArticleEditor initial={emptyArticle()} onSave={handleAdd} onClose={() => setNewArticle(false)} />;
    }
    if (editingArticle) {
        return <ArticleEditor initial={editingArticle} onSave={handleEdit} onClose={() => setEditingArticle(null)} />;
    }

    return (
        <div>
            <SectionHeader
                title="Новости"
                subtitle={`${items.length} публикаций · ${items.filter(n => n.published).length} опубликовано`}
                action={
                    <Btn onClick={() => setNewArticle(true)}>
                        <PlusCircle size={16} /> Написать статью
                    </Btn>
                }
            />

            {/* Info banner */}
            <div style={{
                background: 'rgba(0,166,81,0.06)', border: '1px solid rgba(0,166,81,0.15)',
                borderRadius: '10px', padding: '12px 16px', marginBottom: '20px',
                fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)',
                display: 'flex', alignItems: 'center', gap: '10px',
            }}>
                ✍️ Поддерживается Markdown форматирование: **жирный**, _курсив_, ## заголовки, - списки, &gt; цитаты
            </div>

            {/* Filter tabs */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
                {[
                    { k: 'all', l: `Все (${items.length})` },
                    { k: 'published', l: `Опубликованные (${items.filter(n => n.published).length})` },
                    { k: 'draft', l: `Черновики (${items.filter(n => !n.published).length})` },
                    { k: 'featured', l: `Главные (${items.filter(n => n.featured).length})` },
                ].map(f => (
                    <button key={f.k} onClick={() => setFilter(f.k)} style={{
                        padding: '7px 16px', borderRadius: '8px', fontSize: '0.83rem',
                        border: filter === f.k ? '1px solid rgba(0,166,81,0.3)' : '1px solid rgba(255,255,255,0.08)',
                        cursor: 'pointer',
                        background: filter === f.k ? 'rgba(0,166,81,0.15)' : 'rgba(255,255,255,0.03)',
                        color: filter === f.k ? '#00A651' : T.textMuted,
                        fontFamily: "'Inter', sans-serif", fontWeight: '500', transition: 'all 0.2s',
                    }}>
                        {f.l}
                    </button>
                ))}
            </div>

            {/* Articles list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '60px 20px', color: T.textMuted }}>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📰</div>
                        <p>Нет статей в этой категории</p>
                        <Btn onClick={() => setNewArticle(true)} style={{ marginTop: '16px' }}>
                            <PlusCircle size={16} /> Написать первую
                        </Btn>
                    </div>
                )}
                {filtered.map(item => (
                    <div key={item.id} style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: '14px', padding: '16px 20px',
                        display: 'flex', alignItems: 'center', gap: '16px',
                        transition: 'all 0.2s',
                        cursor: 'pointer',
                    }}
                        onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                        onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                        onClick={() => setEditingArticle({ ...item })}
                    >
                        {item.image && (
                            <img src={item.image} alt="" style={{
                                width: '80px', height: '60px', borderRadius: '10px',
                                objectFit: 'cover', flexShrink: 0
                            }} />
                        )}
                        {!item.image && (
                            <div style={{
                                width: '80px', height: '60px', borderRadius: '10px', flexShrink: 0,
                                background: 'rgba(255,255,255,0.05)', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                            }}>
                                <Image size={20} style={{ opacity: 0.2 }} />
                            </div>
                        )}
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                                {item.featured && <Star size={14} color="#f59e0b" fill="#f59e0b" />}
                                <span style={{
                                    color: '#fff', fontWeight: '600', fontSize: '0.95rem',
                                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                                }}>{item.title}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                                <Badge color={T.green}>{item.category}</Badge>
                                <span style={{ color: T.textMuted, fontSize: '0.78rem' }}>{item.date}</span>
                                {item.author && <span style={{ color: T.textMuted, fontSize: '0.78rem' }}>· {item.author}</span>}
                                <Badge color={item.published ? T.green : '#6b7280'}>
                                    {item.published ? '● Опубликовано' : '○ Черновик'}
                                </Badge>
                            </div>
                            {item.excerpt && (
                                <p style={{
                                    color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem',
                                    margin: '6px 0 0', overflow: 'hidden', textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap', maxWidth: '500px',
                                }}>{item.excerpt}</p>
                            )}
                        </div>
                        <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }} onClick={e => e.stopPropagation()}>
                            <Btn size="sm" variant="secondary" onClick={() => handleToggle(item, 'published')} title={item.published ? 'Снять с публикации' : 'Опубликовать'}>
                                {item.published ? <EyeOff size={14} /> : <Eye size={14} />}
                            </Btn>
                            <Btn size="sm" variant="secondary" onClick={() => setEditingArticle({ ...item })}>
                                <Pencil size={14} />
                            </Btn>
                            <Btn size="sm" variant="danger" onClick={() => setDeleteId(item.id)}>
                                <Trash2 size={14} />
                            </Btn>
                        </div>
                    </div>
                ))}
            </div>

            <Confirm open={!!deleteId} message="Удалить эту статью? Действие необратимо." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
            {Toast}
        </div>
    );
}

export default AdminNews;
