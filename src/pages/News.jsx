import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, X } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function News() {
    const [newsData, setNewsData] = useState([]);
    const [selectedNews, setSelectedNews] = useState(null);

    const loadData = () => {
        const allNews = adminStore.getNews();
        setNewsData(allNews.filter(n => n.published));
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <div className="mobile-padding-top" style={{ backgroundColor: '#FAFAFA', minHeight: '100vh', padding: '140px 0 80px 0' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' }}>
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <h1 className="mobile-title-huge" style={{ fontSize: '3.5rem', fontWeight: '800', color: '#111', margin: 0 }}>Пресс-центр</h1>
                        <p style={{ fontSize: '1.2rem', color: '#666', marginTop: '10px' }}>Следите за развитием компании и рынка</p>
                    </motion.div>
                </div>

                <div className="news-grid-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '30px' }}>
                    {newsData.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="news-card"
                            style={{
                                cursor: 'pointer',
                                display: 'block',
                                gridColumn: item.featured ? 'span 12' : 'span 4',
                                backgroundColor: '#FFF',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                boxShadow: item.featured ? '0 20px 40px rgba(0,0,0,0.08)' : '0 10px 30px rgba(0,0,0,0.04)',
                                border: '1px solid #E5E7EB',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                            }}
                            onClick={() => setSelectedNews(item)}
                            onMouseOver={e => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 25px 50px rgba(0, 166, 81, 0.15)';
                            }}
                            onMouseOut={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = item.featured ? '0 20px 40px rgba(0,0,0,0.08)' : '0 10px 30px rgba(0,0,0,0.04)';
                            }}
                        >
                            <div className={item.featured ? "news-card-inner-featured" : ""} style={{
                                display: 'flex',
                                flexDirection: item.featured ? 'row' : 'column',
                                height: '100%'
                            }}>
                                {/* Изображение */}
                                <div className={item.featured ? "news-image-featured" : ""} style={{
                                    width: item.featured ? '55%' : '100%',
                                    height: item.featured ? 'auto' : '220px',
                                    flexShrink: 0,
                                    position: 'relative'
                                }}>
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                    <div style={{
                                        position: 'absolute',
                                        top: '20px', left: '20px',
                                        backgroundColor: '#00A651',
                                        color: '#FFF',
                                        padding: '6px 14px',
                                        borderRadius: '30px',
                                        fontSize: '0.85rem',
                                        fontWeight: 'bold',
                                        textTransform: 'uppercase',
                                        letterSpacing: '1px'
                                    }}>
                                        {item.category}
                                    </div>
                                </div>

                                {/* Текст */}
                                <div className={item.featured ? "news-content-featured" : ""} style={{
                                    padding: item.featured ? '50px 60px' : '30px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    flexGrow: 1
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', fontSize: '0.9rem', marginBottom: '15px' }}>
                                        <Clock size={16} /> {item.date}
                                    </div>
                                    <h2 className={item.featured ? "mobile-title-huge" : ""} style={{
                                        fontSize: item.featured ? '2.4rem' : '1.4rem',
                                        fontWeight: '800',
                                        color: '#111',
                                        marginBottom: '15px',
                                        lineHeight: '1.3'
                                    }}>
                                        {item.title}
                                    </h2>
                                    <p style={{
                                        color: '#666',
                                        fontSize: item.featured ? '1.1rem' : '1rem',
                                        lineHeight: '1.6',
                                        marginBottom: '25px',
                                        display: '-webkit-box',
                                        WebkitLineClamp: item.featured ? 3 : 4,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>
                                        {item.excerpt}
                                    </p>
                                    <div
                                        className="read-more-btn"
                                        style={{
                                            marginTop: 'auto',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            color: '#00A651',
                                            fontWeight: '600',
                                            fontSize: '1rem',
                                            gap: '8px'
                                        }}
                                    >
                                        Читать статью <ArrowRight size={18} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* News Modal */}
            {selectedNews && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '20px'
                }} onClick={() => setSelectedNews(null)}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        style={{
                            backgroundColor: '#FFF',
                            width: '100%',
                            maxWidth: '800px',
                            maxHeight: '90vh',
                            borderRadius: '30px',
                            overflow: 'auto',
                            position: 'relative',
                            boxShadow: '0 30px 60px rgba(0,0,0,0.3)'
                        }}
                        onClick={e => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setSelectedNews(null)}
                            style={{
                                position: 'absolute',
                                top: '20px', right: '20px',
                                background: '#FFF',
                                border: 'none',
                                width: '40px', height: '40px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                zIndex: 10
                            }}
                        >
                            <X size={20} />
                        </button>

                        <div style={{ width: '100%', height: '350px' }}>
                            <img src={selectedNews.image} alt={selectedNews.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>

                        <div style={{ padding: '40px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#888', marginBottom: '20px' }}>
                                <span style={{ backgroundColor: '#E8F5ED', color: '#00A651', padding: '4px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                    {selectedNews.category}
                                </span>
                                <span>•</span>
                                <span>{selectedNews.date}</span>
                            </div>

                            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '25px', lineHeight: '1.3' }}>{selectedNews.title}</h2>

                            {selectedNews.videoUrl && (
                                <div style={{ 
                                    width: '100%', 
                                    aspectRatio: '16/9', 
                                    marginBottom: '30px', 
                                    borderRadius: '16px', 
                                    overflow: 'hidden',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                                }}>
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`https://www.youtube.com/embed/${selectedNews.videoUrl.split('v=')[1]?.split('&')[0] || selectedNews.videoUrl.split('/').pop()}`}
                                        title="YouTube video player"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            )}

                            <div 
                                style={{ 
                                    fontSize: '1.1rem', 
                                    color: '#444', 
                                    lineHeight: '1.8', 
                                    wordBreak: 'break-word',
                                    overflowWrap: 'break-word'
                                }}
                                className="news-article-content"
                                dangerouslySetInnerHTML={{ 
                                    __html: '<p>' + (selectedNews.content || selectedNews.excerpt)
                                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                                        .replace(/_(.*?)_/g, '<em>$1</em>')
                                        .replace(/^## (.*$)/gm, '<h2 style="color:#111;margin:30px 0 15px;font-size:1.6rem">$1</h2>')
                                        .replace(/^### (.*$)/gm, '<h3 style="color:#111;margin:25px 0 12px;font-size:1.3rem">$1</h3>')
                                        .replace(/^> (.*$)/gm, '<blockquote style="border-left:4px solid #00A651;padding:10px 20px;margin:20px 0;color:#666;font-style:italic;background:#F9F9F9;border-radius:0 8px 8px 0">$1</blockquote>')
                                        .replace(/^- (.*$)/gm, '<li style="margin:8px 0;padding-left:5px">$1</li>')
                                        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" style="color:#00A651;text-decoration:underline">$1</a>')
                                        .replace(/!\[\]\((.*?)\)/g, '<img src="$1" style="max-width:100%;border-radius:12px;margin:20px 0;display:block" />')
                                        .replace(/\n\n/g, '</p><p style="margin-bottom:20px">')
                                        .replace(/\n/g, '<br/>') + '</p>'
                                }}
                            />
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}

export default News;
