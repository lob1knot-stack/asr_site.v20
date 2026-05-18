import React, { useState, useRef, useEffect } from 'react';
import adminStore from '../admin/store/adminStore';
import { Edit3, X, Save, Check, Eye, ChevronDown, Settings } from 'lucide-react';

/**
 * Visual Editor — inline редактирование прямо на странице сайта.
 * Активируется кнопкой "Редактировать" в правом нижнем углу.
 * Редактируемые элементы помечаются атрибутом data-editable="ключ"
 */

const EDITABLE_FIELDS = {
    'hero.title': { label: 'Заголовок Hero', path: ['hero', 'title'] },
    'hero.subtitle': { label: 'Подзаголовок Hero', path: ['hero', 'subtitle'] },
    'hero.ctaPrimary': { label: 'Кнопка 1', path: ['hero', 'ctaPrimary'] },
    'hero.ctaSecondary': { label: 'Кнопка 2', path: ['hero', 'ctaSecondary'] },
    'hero.badge': { label: 'Бейдж сертификации', path: ['hero', 'badge'] },
};

function InlineEditPopup({ target, field, value, onSave, onClose }) {
    const [editVal, setEditVal] = useState(value);
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) ref.current.focus();
    }, []);

    const rect = target?.getBoundingClientRect();
    const top = rect ? Math.min(rect.bottom + window.scrollY + 8, window.innerHeight + window.scrollY - 160) : 200;
    const left = rect ? Math.min(rect.left, window.innerWidth - 340) : 20;

    return (
        <div style={{
            position: 'absolute',
            top: `${top}px`,
            left: `${Math.max(10, left)}px`,
            zIndex: 10000,
            background: '#1a1f2e',
            border: '1px solid rgba(0,166,81,0.4)',
            borderRadius: '14px',
            padding: '16px',
            width: '320px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
            animation: 'slideUp 0.15s ease',
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ color: '#00A651', fontSize: '0.78rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    ✏️ {field}
                </span>
                <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: '1.1rem', padding: '2px' }}>×</button>
            </div>
            <textarea
                ref={ref}
                value={editVal}
                onChange={e => setEditVal(e.target.value)}
                rows={3}
                style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px',
                    background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(0,166,81,0.3)',
                    borderRadius: '8px', color: '#fff', fontSize: '0.9rem',
                    outline: 'none', resize: 'vertical', lineHeight: '1.5',
                    fontFamily: "'Inter', sans-serif",
                }}
            />
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', justifyContent: 'flex-end' }}>
                <button onClick={onClose} style={{
                    padding: '7px 14px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)',
                    background: 'transparent', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', fontSize: '0.85rem',
                    fontFamily: "'Inter', sans-serif",
                }}>Отмена</button>
                <button onClick={() => onSave(editVal)} style={{
                    padding: '7px 18px', borderRadius: '8px', border: 'none',
                    background: '#00A651', color: '#fff', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600',
                    fontFamily: "'Inter', sans-serif",
                    display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                    <Check size={14} /> Сохранить
                </button>
            </div>
        </div>
    );
}

function VisualEditorToolbar({ active, onToggle, savedCount, onGoToAdmin }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div style={{
            position: 'fixed', bottom: '24px', right: '24px',
            zIndex: 9999,
            display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px',
        }}>
            {/* Tips tooltip */}
            {active && expanded && (
                <div style={{
                    background: '#1a1f2e', border: '1px solid rgba(0,166,81,0.3)',
                    borderRadius: '14px', padding: '14px 16px',
                    fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)',
                    maxWidth: '240px', lineHeight: '1.6',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
                }}>
                    <div style={{ color: '#00A651', fontWeight: '600', marginBottom: '8px' }}>💡 Как редактировать</div>
                    Нажмите на <strong style={{ color: '#fff' }}>любой выделенный зелёным</strong> элемент, чтобы отредактировать его прямо здесь.
                    <div style={{ marginTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '10px' }}>
                        {savedCount > 0 && <span style={{ color: '#00A651' }}>✓ {savedCount} изменений сохранено</span>}
                    </div>
                </div>
            )}

            {/* Admin link */}
            {active && (
                <button onClick={onGoToAdmin} style={{
                    padding: '8px 16px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)',
                    background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)',
                    cursor: 'pointer', fontSize: '0.82rem', fontWeight: '500',
                    fontFamily: "'Inter', sans-serif", display: 'flex', alignItems: 'center', gap: '6px',
                }}>
                    <Settings size={14} /> Открыть CMS
                </button>
            )}

            {/* Main toggle button */}
            <button
                onClick={onToggle}
                style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '12px 20px', borderRadius: '50px',
                    border: 'none',
                    background: active
                        ? 'linear-gradient(135deg, #00A651, #007a3d)'
                        : 'linear-gradient(135deg, #1a2535, #0f1a25)',
                    boxShadow: active
                        ? '0 8px 24px rgba(0,166,81,0.4), 0 0 0 2px rgba(0,166,81,0.2)'
                        : '0 8px 24px rgba(0,0,0,0.4)',
                    color: '#fff', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600',
                    fontFamily: "'Inter', sans-serif",
                    transition: 'all 0.3s',
                    transform: active ? 'scale(1.05)' : 'scale(1)',
                }}
            >
                {active ? <X size={16} /> : <Edit3 size={16} />}
                {active ? 'Выйти из редактора' : '✏️ Редактировать'}
                {active && (
                    <button onClick={e => { e.stopPropagation(); setExpanded(ex => !ex); }} style={{
                        background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%',
                        width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', color: '#fff', marginLeft: '2px',
                        transition: 'transform 0.2s',
                        transform: expanded ? 'rotate(180deg)' : 'none',
                    }}>
                        <ChevronDown size={12} />
                    </button>
                )}
            </button>
        </div>
    );
}

/**
 * HOC-компонент или хук для добавления visual editing к конкретному элементу
 */
export function useVisualEditor() {
    const [editMode, setEditMode] = useState(false);

    // Проверяем sessionStorage
    useEffect(() => {
        const stored = sessionStorage.getItem('asr_visual_edit');
        if (stored === 'true') setEditMode(true);
    }, []);

    const toggle = () => {
        setEditMode(v => {
            sessionStorage.setItem('asr_visual_edit', String(!v));
            return !v;
        });
    };

    return { editMode, toggle };
}

/**
 * EditableText — обёртка для редактируемого текста
 */
export function EditableText({ storeKey, value, children, tag: Tag = 'span', className, style, onSave }) {
    const [editing, setEditing] = useState(false);
    const [currentVal, setCurrentVal] = useState(value);
    const editMode = sessionStorage.getItem('asr_visual_edit') === 'true';
    const ref = useRef(null);

    if (!editMode) return <Tag className={className} style={style}>{children || currentVal}</Tag>;

    return (
        <>
            <Tag
                ref={ref}
                className={className}
                style={{
                    ...style,
                    outline: editing ? '2px solid #00A651' : '2px dashed rgba(0,166,81,0.5)',
                    outlineOffset: '3px',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    position: 'relative',
                }}
                onClick={() => setEditing(true)}
                title="Нажмите для редактирования"
            >
                {children || currentVal}
                {!editing && (
                    <span style={{
                        position: 'absolute', top: '-20px', left: 0,
                        background: '#00A651', color: '#fff', fontSize: '0.65rem', padding: '2px 6px',
                        borderRadius: '4px', whiteSpace: 'nowrap', fontFamily: "'Inter', sans-serif",
                        pointerEvents: 'none',
                    }}>✏️ {storeKey}</span>
                )}
            </Tag>
            {editing && (
                <InlineEditPopup
                    target={ref.current}
                    field={storeKey}
                    value={currentVal}
                    onSave={(v) => {
                        setCurrentVal(v);
                        onSave?.(v);
                        setEditing(false);
                    }}
                    onClose={() => setEditing(false)}
                />
            )}
        </>
    );
}

/**
 * VisualEditorOverlay — главный компонент, вставляется в App.jsx
 * Обеспечивает кнопку включения режима редактирования и глобальные стили
 */
function VisualEditorOverlay() {
    const [active, setActive] = useState(sessionStorage.getItem('asr_visual_edit') === 'true');
    const [savedCount, setSavedCount] = useState(0);

    const toggle = () => {
        const next = !active;
        setActive(next);
        sessionStorage.setItem('asr_visual_edit', String(next));
        // Перезагружаем для применения стилей
        window.location.reload();
    };

    const goToAdmin = () => {
        window.location.href = '/admin';
    };

    if (sessionStorage.getItem('asr_admin_auth') !== 'true') return null;

    return (
        <>
            <style>{`
                @keyframes slideUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
                .ve-active [data-editable] {
                    outline: 2px dashed rgba(0,166,81,0.6) !important;
                    outline-offset: 3px !important;
                    cursor: pointer !important;
                    border-radius: 4px !important;
                    transition: outline-color 0.2s !important;
                }
                .ve-active [data-editable]:hover {
                    outline-color: #00A651 !important;
                    background: rgba(0,166,81,0.05) !important;
                }
                .ve-banner {
                    position: fixed; top: 0; left: 0; right: 0;
                    background: linear-gradient(90deg, #00A651, #007a3d);
                    color: #fff; text-align: center;
                    padding: 8px 16px; font-size: 0.85rem; font-weight: 600;
                    z-index: 9998; font-family: 'Inter', sans-serif;
                    box-shadow: 0 2px 20px rgba(0,166,81,0.4);
                }
            `}</style>

            {active && (
                <div className="ve-banner">
                    ✏️ Режим визуального редактирования активен — нажмите на выделенные элементы для изменения
                </div>
            )}

            <VisualEditorToolbar
                active={active}
                onToggle={toggle}
                savedCount={savedCount}
                onGoToAdmin={goToAdmin}
            />
        </>
    );
}

export default VisualEditorOverlay;
