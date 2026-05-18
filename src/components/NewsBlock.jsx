import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function NewsBlock() {
    const [newsItems, setNewsItems] = useState([]);

    const loadData = () => {
        const allNews = adminStore.getNews();
        setNewsItems(allNews.filter(n => n.published).slice(0, 3)); // Show only top 3 published news
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <section className="section bg-light py-5">
            <div className="container">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="section-title">Последние новости</h2>
                    <p className="text-muted mt-2">Будьте в курсе наших новых программ и специальных предложений</p>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
                    {newsItems.map((news, index) => (
                        <motion.div
                            key={news.id}
                            className="card news-card-horizontal"
                            style={{ 
                                padding: 0, 
                                overflow: 'hidden', 
                                display: 'flex', 
                                flexDirection: window.innerWidth > 768 ? 'row' : 'column',
                                minHeight: '220px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                borderRadius: '20px'
                            }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div style={{ flex: '0 0 300px', height: window.innerWidth > 768 ? 'auto' : '200px' }}>
                                <img src={news.image} alt={news.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', color: '#879097', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
                                    <Calendar size={14} style={{ marginRight: '6px' }} />
                                    <span>{news.date}</span>
                                </div>
                                <h4 style={{ fontSize: '1.35rem', marginBottom: '0.75rem', lineHeight: '1.3', fontWeight: '700' }}>{news.title}</h4>
                                <p style={{ fontSize: '1rem', color: '#666', marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{news.excerpt}</p>
                                <a href="#" style={{ display: 'flex', alignItems: 'center', color: '#00A74F', fontWeight: '600', textDecoration: 'none' }}>
                                    Читать полностью <ArrowRight size={16} style={{ marginLeft: '4px' }} />
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default NewsBlock;
