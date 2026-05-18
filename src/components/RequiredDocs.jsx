import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function RequiredDocs() {
    const [blockData, setBlockData] = useState(adminStore.getBlocks().requiredDocs || {});
    const [docs, setDocs] = useState(adminStore.getRequiredDocsItems());

    const loadData = () => {
        setBlockData(adminStore.getBlocks().requiredDocs || {});
        setDocs(adminStore.getRequiredDocsItems() || []);
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    const renderIcon = (iconName, idx) => {
        const IconComponent = LucideIcons[iconName] || LucideIcons.FileText;
        return <IconComponent size={32} />;
    };

    return (
        <section className="section" style={{ padding: '5rem 0', backgroundColor: '#FFFFFF' }}>
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="section-title">{blockData.title || 'Необходимые документы'}</h2>
                    <p className="text-muted mt-2" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        {blockData.subtitle || 'Минимальный пакет документов для быстрого одобрения вашей заявки'}
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '40px' }}>
                    {docs.map((doc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            style={{
                                background: 'white',
                                padding: '40px 30px',
                                borderRadius: '24px',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                textAlign: 'center',
                                gap: '20px',
                                border: '1px solid #F1F1F1'
                            }}
                        >
                            <div style={{
                                width: '64px',
                                height: '64px',
                                borderRadius: '20px',
                                backgroundColor: '#E8F5ED',
                                color: '#00A651',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                {renderIcon(doc.icon)}
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', margin: 0, color: '#111' }}>{doc.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default RequiredDocs;
