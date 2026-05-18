import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function Articles() {
    const articles = [
        {
            title: "Преимущества исламского лизинга для МСБ",
            excerpt: "Узнайте, как финансирование по схеме Ижара помогает малому бизнесу получать необходимые активы, не нарушая этические принципы.",
            date: "28 августа 2025",
            category: "Бизнес",
            image: "https://placehold.co/600x400?text=SME+Leasing"
        },
        {
            title: "Разница между обычным кредитом и Ижарой",
            excerpt: "Подробное сравнение традиционных процентных займов и исламского лизинга с активами в качестве залога.",
            date: "15 июля 2025",
            category: "Образование",
            image: "https://placehold.co/600x400?text=Islamic+vs+Conventional"
        },
        {
            title: "ASR Leasing расширяет операции в Хатлонской области",
            excerpt: "Мы рады сообщить об открытии нового филиала для лучшего обслуживания наших клиентов на юге страны.",
            date: "2 июня 2025",
            category: "Новости компании",
            image: "https://placehold.co/600x400?text=New+Branch"
        }
    ];

    return (
        <div className="page-container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="section-title text-center mb-4">Статьи и аналитика</h1>
                    <p className="text-center mb-4" style={{ maxWidth: '700px', margin: '0 auto 3rem' }}>
                        Читайте наши последние новости, образовательные статьи и обзоры рынка.
                    </p>

                    <div className="articles-grid" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
                        {articles.map((item, index) => (
                            <motion.div
                                key={index}
                                className="article-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                style={{
                                    background: 'var(--white)',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-md)',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                <div style={{ height: '200px', overflow: 'hidden' }}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                                        className="article-image"
                                    />
                                </div>
                                <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--gray-500)' }}>
                                        <span style={{ color: 'var(--primary-green)', fontWeight: '600' }}>{item.category}</span>
                                        <span>{item.date}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--black)', lineHeight: '1.3' }}>{item.title}</h3>
                                    <p style={{ color: 'var(--gray-600)', marginBottom: '1.5rem', flex: 1 }}>{item.excerpt}</p>

                                    <a href="#" style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        color: 'var(--primary-green)',
                                        fontWeight: '700',
                                        textDecoration: 'none'
                                    }}>
                                        Подробнее <ArrowRight size={18} />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default Articles;
