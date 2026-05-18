import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import { Link } from 'react-router-dom';

function WhyUs() {
    const [blockData, setBlockData] = useState({ title: "Почему мы?", subtitle: "Преимущества, которые делают наше исламское финансирование лучшим выбором..." });
    const [reasons, setReasons] = useState(adminStore.getWhyUsItems());

    const loadData = () => {
        const blocks = adminStore.getBlocks();
        if (blocks.whyUs) setBlockData(blocks.whyUs);
        setReasons(adminStore.getWhyUsItems());
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    const renderIcon = (iconName) => {
        const IconComponent = LucideIcons[iconName] || LucideIcons.Zap;
        return <IconComponent size={48} strokeWidth={1.5} />;
    };

    return (
        <section className="section why-us" style={{ padding: '3.5rem 0' }}>
            <div className="container">
                <motion.div
                    className="section-header text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ marginBottom: '3rem' }}
                >
                    <h2 className="section-title">{blockData.title}</h2>
                    <p className="text-muted mt-2" style={{ maxWidth: '600px', margin: '0 auto', whiteSpace: 'pre-line' }}>
                        {blockData.subtitle || blockData.content}
                    </p>
                </motion.div>

                <div className="reasons-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '2rem'
                }}>
                    {reasons.map((reason, index) => {
                        const CardContent = (
                            <motion.div
                                className="reason-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                style={{
                                    padding: '2.5rem 2rem',
                                    backgroundColor: (reason.pdfUrl || reason.isLink) ? '#00A651' : '#F8F9FA',
                                    color: (reason.pdfUrl || reason.isLink) ? '#FFF' : '#333',
                                    borderRadius: '16px',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                    cursor: (reason.pdfUrl || reason.isLink) ? 'pointer' : 'default',
                                    boxShadow: (reason.pdfUrl || reason.isLink) ? '0 10px 30px rgba(0, 166, 81, 0.25)' : 'none'
                                }}
                                whileHover={(reason.pdfUrl || reason.isLink) ? { y: -5 } : {}}
                            >
                                <div style={{
                                    marginBottom: '1.5rem',
                                    color: (reason.pdfUrl || reason.isLink) ? '#FFF' : '#00A651',
                                    display: 'inline-flex'
                                }}>
                                    {renderIcon(reason.icon)}
                                </div>
                                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '1rem' }}>
                                    {reason.title}
                                </h3>
                                <p style={{
                                    fontSize: '1rem',
                                    lineHeight: '1.6',
                                    color: (reason.pdfUrl || reason.isLink) ? 'rgba(255,255,255,0.9)' : '#666',
                                    margin: 0
                                }}>
                                    {reason.text}
                                </p>
                                {reason.pdfUrl && (
                                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>

                                    </div>
                                )}
                                {!reason.pdfUrl && reason.isLink && (
                                    <div style={{ marginTop: 'auto', paddingTop: '1.5rem', fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                        Посмотреть сертификат →
                                    </div>
                                )}
                            </motion.div>
                        );

                        return reason.pdfUrl ? (
                            <a href={reason.pdfUrl} key={index} style={{ textDecoration: 'none' }} target="_blank" rel="noreferrer">
                                {CardContent}
                            </a>
                        ) : reason.isLink ? (
                            <a href={reason.link} key={index} style={{ textDecoration: 'none' }} target="_blank" rel="noreferrer">
                                {CardContent}
                            </a>
                        ) : (
                            <div key={index}>
                                {CardContent}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default WhyUs;
