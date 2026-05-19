import React, { useState } from 'react';
import adminStore from './store/adminStore';
import { Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';

function AdminLogin({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const ok = await adminStore.login(username, password);
            if (ok) {
                onLogin();
            } else {
                setError('Неверный логин или пароль');
            }
        } catch {
            setError('Ошибка входа. Попробуйте позже.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0f1117 0%, #1a1f2e 50%, #0f1117 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
            padding: '20px',
        }}>
            {/* Background decoration */}
            <div style={{
                position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0,
            }}>
                <div style={{
                    position: 'absolute', top: '-20%', right: '-10%',
                    width: '600px', height: '600px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0,166,81,0.12) 0%, transparent 70%)',
                }} />
                <div style={{
                    position: 'absolute', bottom: '-20%', left: '-10%',
                    width: '500px', height: '500px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0,166,81,0.08) 0%, transparent 70%)',
                }} />
            </div>

            <div style={{
                position: 'relative', zIndex: 1,
                width: '100%', maxWidth: '420px',
            }}>
                {/* Logo / Title */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <div style={{
                        width: '70px', height: '70px', borderRadius: '20px',
                        background: 'linear-gradient(135deg, #00A651, #007a3d)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 20px',
                        boxShadow: '0 20px 40px rgba(0,166,81,0.3)',
                    }}>
                        <Lock size={32} color="#fff" />
                    </div>
                    <h1 style={{
                        fontSize: '1.9rem', fontWeight: '800', color: '#fff', margin: '0 0 8px',
                        letterSpacing: '-0.5px',
                    }}>ASR Admin</h1>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.95rem', margin: 0 }}>
                        Панель управления контентом
                    </p>
                </div>

                {/* Card */}
                <div style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '24px',
                    padding: '40px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
                }}>
                    {error && (
                        <div style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
                            borderRadius: '12px', padding: '12px 16px',
                            color: '#f87171', marginBottom: '24px', fontSize: '0.9rem',
                        }}>
                            <AlertCircle size={18} />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Username */}
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: '500' }}>
                                Логин
                            </label>
                            <div style={{ position: 'relative' }}>
                                <User size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={e => setUsername(e.target.value)}
                                    placeholder="admin"
                                    required
                                    style={{
                                        width: '100%', boxSizing: 'border-box',
                                        padding: '14px 14px 14px 44px',
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.12)',
                                        borderRadius: '12px',
                                        color: '#fff', fontSize: '0.95rem',
                                        outline: 'none',
                                        transition: 'border-color 0.2s',
                                    }}
                                    onFocus={e => { e.target.style.borderColor = '#00A651'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; }}
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div style={{ marginBottom: '30px' }}>
                            <label style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '8px', fontWeight: '500' }}>
                                Пароль
                            </label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    style={{
                                        width: '100%', boxSizing: 'border-box',
                                        padding: '14px 44px 14px 44px',
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.12)',
                                        borderRadius: '12px',
                                        color: '#fff', fontSize: '0.95rem',
                                        outline: 'none',
                                        transition: 'border-color 0.2s',
                                    }}
                                    onFocus={e => { e.target.style.borderColor = '#00A651'; }}
                                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.12)'; }}
                                />
                                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                                    position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', padding: 0,
                                }}>
                                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%', padding: '15px',
                                background: loading ? 'rgba(0,166,81,0.5)' : 'linear-gradient(135deg, #00A651, #007a3d)',
                                border: 'none', borderRadius: '12px',
                                color: '#fff', fontSize: '1rem', fontWeight: '700',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                transition: 'all 0.2s',
                                boxShadow: '0 8px 24px rgba(0,166,81,0.3)',
                                letterSpacing: '0.5px',
                            }}
                            onMouseOver={e => { if (!loading) { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 12px 30px rgba(0,166,81,0.4)'; } }}
                            onMouseOut={e => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 8px 24px rgba(0,166,81,0.3)'; }}
                        >
                            {loading ? 'Входим...' : 'Войти в систему'}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem', marginTop: '24px', marginBottom: 0 }}>
                        admin / asr2024
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;
