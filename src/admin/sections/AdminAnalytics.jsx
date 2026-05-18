import React, { useState } from 'react';
import adminStore from '../store/adminStore';
import { SectionHeader, Btn, Field, Input, useToast, T } from '../ui/AdminUI';
import { BarChart2, Save, Globe, TrendingUp, ExternalLink, Eye, Activity } from 'lucide-react';

const ANALYTICS_KEY = 'asr_admin_analytics_config';

function loadConfig() {
    try {
        const raw = localStorage.getItem(ANALYTICS_KEY);
        return raw ? JSON.parse(raw) : {
            googleTrackingId: '',
            yandexMetrikaId: '',
            googleEnabled: false,
            yandexEnabled: false,
        };
    } catch {
        return { googleTrackingId: '', yandexMetrikaId: '', googleEnabled: false, yandexEnabled: false };
    }
}

function saveConfig(data) {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(data));
}

function AnalyticsCard({ logo, name, color, children }) {
    return (
        <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            overflow: 'hidden',
        }}>
            <div style={{
                padding: '16px 20px',
                background: `linear-gradient(135deg, ${color}15, ${color}05)`,
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', gap: '12px',
            }}>
                <div style={{
                    width: '42px', height: '42px', borderRadius: '12px',
                    background: `${color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.4rem',
                }}>
                    {logo}
                </div>
                <div>
                    <div style={{ color: '#fff', fontWeight: '700', fontSize: '1rem' }}>{name}</div>
                    <div style={{ color: T.textMuted, fontSize: '0.8rem' }}>Аналитика трафика</div>
                </div>
            </div>
            <div style={{ padding: '20px' }}>{children}</div>
        </div>
    );
}

function AdminAnalytics() {
    const [config, setConfig] = useState(loadConfig());
    const { show, Toast } = useToast();

    const set = (k, v) => setConfig(c => ({ ...c, [k]: v }));

    const handleSave = () => {
        saveConfig(config);
        show('Настройки аналитики сохранены');
    };

    const googleEmbedUrl = config.googleTrackingId
        ? `https://analytics.google.com/analytics/web/#/p${config.googleTrackingId}/reports/intelligenthome`
        : null;

    const yandexEmbedUrl = config.yandexMetrikaId
        ? `https://metrika.yandex.ru/dashboard?id=${config.yandexMetrikaId}`
        : null;

    return (
        <div>
            <SectionHeader
                title="Аналитика и статистика"
                subtitle="Подключите Google Analytics и Яндекс.Метрику для отслеживания трафика"
                action={
                    <Btn onClick={handleSave}>
                        <Save size={16} /> Сохранить настройки
                    </Btn>
                }
            />

            {/* Info */}
            <div style={{
                background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
                borderRadius: '12px', padding: '14px 18px', marginBottom: '28px',
                fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)',
                display: 'flex', alignItems: 'flex-start', gap: '10px',
            }}>
                <Activity size={16} style={{ marginTop: '1px', flexShrink: 0, color: '#60a5fa' }} />
                <div>
                    <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Как подключить аналитику:</strong>
                    <ol style={{ margin: '8px 0 0', paddingLeft: '16px', lineHeight: '1.8' }}>
                        <li>Зарегистрируйтесь в Google Analytics / Яндекс.Метрика</li>
                        <li>Создайте новый ресурс для вашего сайта</li>
                        <li>Скопируйте ID счётчика и вставьте ниже</li>
                        <li>Нажмите "Сохранить" — счётчики будут добавлены на сайт автоматически</li>
                    </ol>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
                {/* Google Analytics */}
                <AnalyticsCard logo="📊" name="Google Analytics 4" color="#EA4335">
                    <Field
                        label="Tracking ID / Measurement ID"
                        hint="Формат: G-XXXXXXXXXX (GA4) или UA-XXXXXXXXX (Universal)"
                    >
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Input
                                value={config.googleTrackingId}
                                onChange={e => set('googleTrackingId', e.target.value)}
                                placeholder="G-XXXXXXXXXX"
                            />
                        </div>
                    </Field>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <div
                                onClick={() => set('googleEnabled', !config.googleEnabled)}
                                style={{
                                    width: '40px', height: '22px', borderRadius: '11px',
                                    background: config.googleEnabled ? '#EA4335' : 'rgba(255,255,255,0.12)',
                                    position: 'relative', transition: 'background 0.25s', cursor: 'pointer',
                                }}
                            >
                                <div style={{
                                    position: 'absolute', top: '3px',
                                    left: config.googleEnabled ? '20px' : '3px',
                                    width: '16px', height: '16px', borderRadius: '50%',
                                    background: '#fff', transition: 'left 0.25s',
                                }} />
                            </div>
                            <span style={{ color: T.textMuted, fontSize: '0.85rem' }}>
                                {config.googleEnabled ? 'Включён' : 'Отключён'}
                            </span>
                        </label>

                        {config.googleTrackingId && (
                            <a
                                href={`https://analytics.google.com`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                                    color: '#EA4335', textDecoration: 'none', fontSize: '0.82rem',
                                    padding: '5px 12px', borderRadius: '8px',
                                    background: 'rgba(234,67,53,0.1)',
                                    transition: 'all 0.2s',
                                }}
                            >
                                <ExternalLink size={13} /> Открыть
                            </a>
                        )}
                    </div>

                    {config.googleEnabled && config.googleTrackingId && (
                        <div style={{
                            marginTop: '14px', padding: '10px 14px', borderRadius: '8px',
                            background: 'rgba(234,67,53,0.08)', border: '1px solid rgba(234,67,53,0.2)',
                            fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)',
                        }}>
                            ✅ Google Analytics подключён: <strong style={{ color: '#EA4335' }}>{config.googleTrackingId}</strong>
                        </div>
                    )}
                </AnalyticsCard>

                {/* Yandex Metrika */}
                <AnalyticsCard logo="📈" name="Яндекс.Метрика" color="#FFCC00">
                    <Field
                        label="Номер счётчика"
                        hint="Число из URL счётчика в Яндекс.Метрике (например: 12345678)"
                    >
                        <Input
                            value={config.yandexMetrikaId}
                            onChange={e => set('yandexMetrikaId', e.target.value)}
                            placeholder="12345678"
                        />
                    </Field>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '4px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                            <div
                                onClick={() => set('yandexEnabled', !config.yandexEnabled)}
                                style={{
                                    width: '40px', height: '22px', borderRadius: '11px',
                                    background: config.yandexEnabled ? '#FFCC00' : 'rgba(255,255,255,0.12)',
                                    position: 'relative', transition: 'background 0.25s', cursor: 'pointer',
                                }}
                            >
                                <div style={{
                                    position: 'absolute', top: '3px',
                                    left: config.yandexEnabled ? '20px' : '3px',
                                    width: '16px', height: '16px', borderRadius: '50%',
                                    background: '#fff', transition: 'left 0.25s',
                                }} />
                            </div>
                            <span style={{ color: T.textMuted, fontSize: '0.85rem' }}>
                                {config.yandexEnabled ? 'Включён' : 'Отключён'}
                            </span>
                        </label>

                        {config.yandexMetrikaId && (
                            <a
                                href={`https://metrika.yandex.ru/dashboard?id=${config.yandexMetrikaId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                                    color: '#FFCC00', textDecoration: 'none', fontSize: '0.82rem',
                                    padding: '5px 12px', borderRadius: '8px',
                                    background: 'rgba(255,204,0,0.1)',
                                }}
                            >
                                <ExternalLink size={13} /> Открыть
                            </a>
                        )}
                    </div>

                    {config.yandexEnabled && config.yandexMetrikaId && (
                        <div style={{
                            marginTop: '14px', padding: '10px 14px', borderRadius: '8px',
                            background: 'rgba(255,204,0,0.08)', border: '1px solid rgba(255,204,0,0.2)',
                            fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)',
                        }}>
                            ✅ Яндекс.Метрика подключена: счётчик <strong style={{ color: '#FFCC00' }}>{config.yandexMetrikaId}</strong>
                        </div>
                    )}
                </AnalyticsCard>
            </div>

            {/* Embedded dashboards */}
            {(config.googleEnabled && config.googleTrackingId) || (config.yandexEnabled && config.yandexMetrikaId) ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: '0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <TrendingUp size={20} color="#00A651" /> Дашборды
                    </h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                        {config.googleEnabled && config.googleTrackingId && (
                            <a
                                href="https://analytics.google.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ textDecoration: 'none' }}
                            >
                                <div style={{
                                    background: 'rgba(234,67,53,0.08)', border: '1px solid rgba(234,67,53,0.2)',
                                    borderRadius: '14px', padding: '20px',
                                    display: 'flex', alignItems: 'center', gap: '14px',
                                    transition: 'all 0.2s', cursor: 'pointer',
                                }}
                                    onMouseOver={e => e.currentTarget.style.background = 'rgba(234,67,53,0.14)'}
                                    onMouseOut={e => e.currentTarget.style.background = 'rgba(234,67,53,0.08)'}
                                >
                                    <div style={{ fontSize: '2rem' }}>📊</div>
                                    <div>
                                        <div style={{ color: '#fff', fontWeight: '600' }}>Google Analytics</div>
                                        <div style={{ color: T.textMuted, fontSize: '0.82rem' }}>{config.googleTrackingId}</div>
                                        <div style={{ color: '#EA4335', fontSize: '0.78rem', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <ExternalLink size={11} /> Открыть дашборд →
                                        </div>
                                    </div>
                                </div>
                            </a>
                        )}
                        {config.yandexEnabled && config.yandexMetrikaId && (
                            <a
                                href={`https://metrika.yandex.ru/dashboard?id=${config.yandexMetrikaId}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ textDecoration: 'none' }}
                            >
                                <div style={{
                                    background: 'rgba(255,204,0,0.06)', border: '1px solid rgba(255,204,0,0.15)',
                                    borderRadius: '14px', padding: '20px',
                                    display: 'flex', alignItems: 'center', gap: '14px',
                                    transition: 'all 0.2s', cursor: 'pointer',
                                }}
                                    onMouseOver={e => e.currentTarget.style.background = 'rgba(255,204,0,0.1)'}
                                    onMouseOut={e => e.currentTarget.style.background = 'rgba(255,204,0,0.06)'}
                                >
                                    <div style={{ fontSize: '2rem' }}>📈</div>
                                    <div>
                                        <div style={{ color: '#fff', fontWeight: '600' }}>Яндекс.Метрика</div>
                                        <div style={{ color: T.textMuted, fontSize: '0.82rem' }}>Счётчик #{config.yandexMetrikaId}</div>
                                        <div style={{ color: '#FFCC00', fontSize: '0.78rem', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <ExternalLink size={11} /> Открыть дашборд →
                                        </div>
                                    </div>
                                </div>
                            </a>
                        )}
                    </div>
                </div>
            ) : (
                <div style={{
                    textAlign: 'center', padding: '48px 20px',
                    border: '1px dashed rgba(255,255,255,0.12)', borderRadius: '16px',
                    color: T.textMuted,
                }}>
                    <div style={{ fontSize: '3rem', marginBottom: '14px' }}>📊</div>
                    <p style={{ fontSize: '0.95rem' }}>Подключите хотя бы один сервис аналитики выше</p>
                    <p style={{ fontSize: '0.82rem', marginTop: '6px', color: 'rgba(255,255,255,0.25)' }}>
                        После сохранения появятся ссылки на дашборды
                    </p>
                </div>
            )}

            {Toast}
        </div>
    );
}

export default AdminAnalytics;
