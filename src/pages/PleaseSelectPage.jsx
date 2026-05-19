import React from 'react';

// Placeholder page shown when a navigation link has no real destination yet.
// Text is intentionally Russian-only (not i18n) by request.
function PleaseSelectPage() {
    return (
        <div
            style={{
                minHeight: 'calc(100vh - 80px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 20px',
                background: '#FAFAFA',
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '900px',
                    minHeight: '320px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '60px 40px',
                    background: '#FFFFFF',
                    border: '2px solid #00A651',
                    borderRadius: '24px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.06)',
                }}
            >
                <h1
                    style={{
                        margin: 0,
                        color: '#1B3C35',
                        fontWeight: 800,
                        lineHeight: 1.25,
                        fontSize: 'clamp(1.6rem, 4vw, 3rem)',
                        textTransform: 'uppercase',
                    }}
                >
                    ПОЖАЛУЙСТА ВЫБЕРИТЕ ССЫЛКУ НА СТРАНИЦУ ЧЕРЕЗ АДМИН ПАНЕЛЬ
                </h1>
            </div>
        </div>
    );
}

export default PleaseSelectPage;
