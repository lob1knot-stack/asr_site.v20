import React, { useRef } from 'react';
import { Bold, Italic } from 'lucide-react';
import { uploadImage } from '../store/adminStore';

// ─── Theme tokens ─────────────────────────────────────────────────────────────
export const T = {
    bg: '#0f1117',
    surface: 'rgba(255,255,255,0.03)',
    border: 'rgba(255,255,255,0.08)',
    text: '#fff',
    textMuted: 'rgba(255,255,255,0.45)',
    green: '#00A651',
    greenBg: 'rgba(0,166,81,0.12)',
    red: '#ef4444',
    redBg: 'rgba(239,68,68,0.1)',
    amber: '#f59e0b',
};

// ─── Section header ───────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '28px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
                <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: T.text, margin: 0, letterSpacing: '-0.4px' }}>{title}</h1>
                {subtitle && <p style={{ color: T.textMuted, margin: '6px 0 0', fontSize: '0.88rem' }}>{subtitle}</p>}
            </div>
            {action}
        </div>
    );
}

// ─── Button ───────────────────────────────────────────────────────────────────
export function Btn({ children, onClick, variant = 'primary', size = 'md', type = 'button', disabled = false, style: extStyle }) {
    const [hov, setHov] = React.useState(false);
    const styles = {
        primary: { bg: hov ? '#007a3d' : T.green, color: '#fff', border: 'none', shadow: '0 4px 14px rgba(0,166,81,0.3)' },
        secondary: { bg: hov ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.04)', color: T.text, border: T.border, shadow: 'none' },
        danger: { bg: hov ? '#dc2626' : 'rgba(239,68,68,0.12)', color: hov ? '#fff' : T.red, border: 'rgba(239,68,68,0.2)', shadow: 'none' },
    };
    const s = styles[variant];
    const pad = size === 'sm' ? '7px 13px' : size === 'lg' ? '14px 28px' : '10px 18px';
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            onMouseOver={() => setHov(true)}
            onMouseOut={() => setHov(false)}
            style={{
                padding: pad,
                background: s.bg,
                border: `1px solid ${s.border || 'transparent'}`,
                borderRadius: '10px',
                color: s.color,
                fontSize: size === 'sm' ? '0.82rem' : '0.9rem',
                fontWeight: '600',
                cursor: disabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                boxShadow: s.shadow,
                fontFamily: "'Inter', sans-serif",
                opacity: disabled ? 0.5 : 1,
                transform: hov && !disabled ? 'translateY(-1px)' : 'none',
                ...extStyle,
            }}
        >
            {children}
        </button>
    );
}

// ─── Input / Textarea ─────────────────────────────────────────────────────────
export function Field({ label, required, error, children, hint }) {
    return (
        <div style={{ marginBottom: '18px' }}>
            {label && (
                <label style={{
                    display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.83rem',
                    fontWeight: '500', marginBottom: '7px',
                }}>
                    {label} {required && <span style={{ color: T.green }}>*</span>}
                </label>
            )}
            {children}
            {hint && <p style={{ color: T.textMuted, fontSize: '0.78rem', margin: '5px 0 0' }}>{hint}</p>}
            {error && <p style={{ color: T.red, fontSize: '0.78rem', margin: '5px 0 0' }}>{error}</p>}
        </div>
    );
}

const inputBaseStyle = {
    width: '100%', boxSizing: 'border-box',
    padding: '11px 14px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    color: '#fff',
    fontSize: '0.9rem',
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    transition: 'border-color 0.2s',
};

export function Input({ value, onChange, placeholder, type = 'text', required, readOnly, style: ext }) {
    return (
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            readOnly={readOnly}
            style={{ ...inputBaseStyle, ...ext }}
            onFocus={e => { e.target.style.borderColor = T.green; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        />
    );
}

export function ImageUpload({ value, onChange, placeholder = "https://... или выберите файл" }) {
    const [uploading, setUploading] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setError('');
        setUploading(true);
        try {
            const url = await uploadImage(file);
            onChange(url);
        } catch (err) {
            setError('Ошибка загрузки. Попробуйте ещё раз.');
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    return (
        <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                style={{ ...inputBaseStyle }}
                onFocus={e => { e.target.style.borderColor = T.green; }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            />
            <div style={{
                background: 'rgba(255,255,255,0.05)',
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px dashed rgba(255,255,255,0.2)'
            }}>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    disabled={uploading}
                    style={{ color: '#fff', fontSize: '0.85rem', outline: 'none', cursor: uploading ? 'wait' : 'pointer' }}
                />
            </div>
            {uploading && <span style={{ color: T.green, fontSize: '0.8rem' }}>Загрузка…</span>}
            {error && <span style={{ color: '#ff6b6b', fontSize: '0.8rem' }}>{error}</span>}
        </div>
    );
}

export function Textarea({ value, onChange, placeholder, rows = 3, required, style: ext }) {
    return (
        <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            required={required}
            style={{ ...inputBaseStyle, resize: 'vertical', lineHeight: '1.5', ...ext }}
            onFocus={e => { e.target.style.borderColor = T.green; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        />
    );
}

export function RichTextarea({ value, onChange, placeholder, rows = 4, required }) {
    const textareaRef = useRef(null);

    const applyTag = (tag) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = textarea.value;
        const selectedText = text.substring(start, end);
        
        const openTag = `<${tag}>`;
        const closeTag = `</${tag}>`;
        
        const before = text.substring(0, start);
        const after = text.substring(end);
        
        const newValue = `${before}${openTag}${selectedText}${closeTag}${after}`;
        
        // Create a synthetic event for the onChange handler
        const event = {
            target: {
                value: newValue
            }
        };
        onChange(event);

        // Refocus and restore selection
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + openTag.length,
                end + openTag.length
            );
        }, 0);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0', borderRadius: '10px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ 
                display: 'flex', 
                gap: '5px', 
                padding: '6px 10px', 
                background: 'rgba(255,255,255,0.03)', 
                borderBottom: '1px solid rgba(255,255,255,0.07)' 
            }}>
                <button 
                    type="button"
                    onClick={() => applyTag('b')}
                    title="Жирный (<b>)"
                    style={{ 
                        background: 'none', border: 'none', color: '#fff', 
                        cursor: 'pointer', padding: '4px', borderRadius: '4px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'background 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'none'}
                >
                    <Bold size={16} />
                </button>
                <button 
                    type="button"
                    onClick={() => applyTag('i')}
                    title="Курсив (<i>)"
                    style={{ 
                        background: 'none', border: 'none', color: '#fff', 
                        cursor: 'pointer', padding: '4px', borderRadius: '4px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'background 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseOut={e => e.currentTarget.style.background = 'none'}
                >
                    <Italic size={16} />
                </button>
            </div>
            <textarea
                ref={textareaRef}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                required={required}
                style={{ 
                    ...inputBaseStyle, 
                    border: 'none', 
                    borderRadius: '0',
                    resize: 'vertical', 
                    lineHeight: '1.5' 
                }}
                onFocus={e => { e.target.parentElement.style.borderColor = T.green; }}
                onBlur={e => { e.target.parentElement.style.borderColor = 'rgba(255,255,255,0.1)'; }}
            />
        </div>
    );
}

export function Select({ value, onChange, children, required }) {
    return (
        <select
            value={value}
            onChange={onChange}
            required={required}
            style={{
                ...inputBaseStyle,
                cursor: 'pointer',
            }}
            onFocus={e => { e.target.style.borderColor = T.green; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
            {children}
        </select>
    );
}

// ─── Полный список иконок для выбора ──────────────────────────────────────────
const COMMON_ICONS = [
    'Star', 'Shield', 'Car', 'Sun', 'Zap', 'Briefcase', 'Banknote',
    'Percent', 'Clock', 'Coins', 'Key', 'FileText', 'Building2', 'Phone',
    'MapPin', 'Mail', 'User', 'Users', 'Heart', 'CheckCircle', 'Lock',
    'Award', 'ThumbsUp', 'Truck', 'Target', 'Activity'
];

export function IconPicker({ value, onChange }) {
    return (
        <select
            value={value}
            onChange={e => onChange(e.target.value)}
            style={{
                ...inputBaseStyle,
                cursor: 'pointer',
            }}
            onFocus={e => { e.target.style.borderColor = T.green; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
            <option value="">Без иконки</option>
            {COMMON_ICONS.map(icon => (
                <option key={icon} value={icon}>{icon}</option>
            ))}
        </select>
    );
}

// ─── Toggle / Switch ──────────────────────────────────────────────────────────
export function Toggle({ checked, onChange, label }) {
    return (
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', userSelect: 'none' }}>
            <div
                onClick={() => onChange(!checked)}
                style={{
                    width: '42px', height: '24px', borderRadius: '12px',
                    background: checked ? T.green : 'rgba(255,255,255,0.12)',
                    position: 'relative', transition: 'background 0.25s', cursor: 'pointer', flexShrink: 0,
                }}
            >
                <div style={{
                    position: 'absolute', top: '3px',
                    left: checked ? '21px' : '3px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: '#fff', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                }} />
            </div>
            {label && <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem' }}>{label}</span>}
        </label>
    );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({ children, color = T.green }) {
    return (
        <span style={{
            padding: '3px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600',
            background: `${color}18`, color: color, display: 'inline-block',
        }}>
            {children}
        </span>
    );
}

// ─── Card ─────────────────────────────────────────────────────────────────────
export function Card({ children, style: ext }) {
    return (
        <div style={{
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: '16px', padding: '24px',
            ...ext,
        }}>
            {children}
        </div>
    );
}

// ─── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = '560px' }) {
    if (!open) return null;
    return (
        <div
            onClick={e => { if (e.target === e.currentTarget) onClose(); }}
            style={{
                position: 'fixed', inset: 0, zIndex: 1000,
                background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
            }}
        >
            <div style={{
                background: '#1a1f2e', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '20px', width: '100%', maxWidth: width,
                maxHeight: '90vh', overflow: 'auto',
                boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
            }}>
                <div style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '22px 24px', borderBottom: '1px solid rgba(255,255,255,0.07)',
                }}>
                    <h2 style={{ color: '#fff', fontWeight: '700', fontSize: '1.1rem', margin: 0 }}>{title}</h2>
                    <button onClick={onClose} style={{
                        background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '8px',
                        color: 'rgba(255,255,255,0.5)', cursor: 'pointer', width: '32px', height: '32px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
                    }}>×</button>
                </div>
                <div style={{ padding: '24px' }}>{children}</div>
            </div>
        </div>
    );
}

// ─── Confirm dialog ───────────────────────────────────────────────────────────
export function Confirm({ open, message, onConfirm, onCancel }) {
    if (!open) return null;
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 1100,
            background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
        }}>
            <div style={{
                background: '#1a1f2e', border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '16px', padding: '30px', maxWidth: '380px', width: '100%', textAlign: 'center',
            }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>🗑️</div>
                <p style={{ color: '#fff', fontSize: '1rem', marginBottom: '22px' }}>{message}</p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                    <Btn variant="secondary" onClick={onCancel}>Отмена</Btn>
                    <Btn variant="danger" onClick={onConfirm}>Удалить</Btn>
                </div>
            </div>
        </div>
    );
}

// ─── Toast ────────────────────────────────────────────────────────────────────
export function useToast() {
    const [toast, setToast] = React.useState(null);
    const show = (msg, type = 'success') => {
        setToast({ msg, type });
        setTimeout(() => setToast(null), 3000);
    };
    const Toast = toast ? (
        <div style={{
            position: 'fixed', bottom: '24px', right: '24px', zIndex: 2000,
            padding: '14px 22px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '500',
            background: toast.type === 'success' ? 'rgba(0,166,81,0.9)' : 'rgba(239,68,68,0.9)',
            color: '#fff', backdropFilter: 'blur(8px)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
            animation: 'slideIn 0.3s ease',
        }}>
            {toast.type === 'success' ? '✓' : '✕'} {toast.msg}
        </div>
    ) : null;
    return { show, Toast };
}

// ─── Empty state ──────────────────────────────────────────────────────────────
export function Empty({ icon, message, action }) {
    return (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: T.textMuted }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{icon || '📋'}</div>
            <p style={{ fontSize: '0.95rem', marginBottom: '20px' }}>{message}</p>
            {action}
        </div>
    );
}

// ─── Table ────────────────────────────────────────────────────────────────────
export function Table({ headers, children, empty }) {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                    <tr>
                        {headers.map((h, i) => (
                            <th key={i} style={{
                                padding: '10px 14px', textAlign: 'left',
                                color: T.textMuted, fontWeight: '500', fontSize: '0.78rem',
                                textTransform: 'uppercase', letterSpacing: '0.5px',
                                borderBottom: '1px solid rgba(255,255,255,0.06)',
                                whiteSpace: 'nowrap',
                            }}>{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>{children}</tbody>
            </table>
        </div>
    );
}

export function TR({ children, onClick }) {
    const [hov, setHov] = React.useState(false);
    return (
        <tr
            onClick={onClick}
            onMouseOver={() => setHov(true)}
            onMouseOut={() => setHov(false)}
            style={{ background: hov ? 'rgba(255,255,255,0.025)' : 'transparent', cursor: onClick ? 'pointer' : 'default', transition: 'background 0.15s' }}
        >
            {children}
        </tr>
    );
}

export function TD({ children, style: ext }) {
    return (
        <td style={{
            padding: '13px 14px', color: T.text, borderBottom: '1px solid rgba(255,255,255,0.04)',
            verticalAlign: 'middle',
            ...ext,
        }}>
            {children}
        </td>
    );
}
