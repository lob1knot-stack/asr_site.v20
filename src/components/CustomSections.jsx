import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function CustomSections({ pageKey }) {
    const [sections, setSections] = useState([]);

    const loadData = () => {
        let storeData = null;
        if (pageKey === 'auto') storeData = adminStore.getAutoPage();
        else if (pageKey === 'solar') storeData = adminStore.getSolarPage();
        else if (pageKey === 'special') storeData = adminStore.getSpecialPage();
        else if (pageKey === 'construction') storeData = adminStore.getConstructionPage();
        else if (pageKey === 'agriculture') storeData = adminStore.getAgriculturePage();
        else if (pageKey === 'production') storeData = adminStore.getProductionPage();
        else if (pageKey === 'businessTrade') storeData = adminStore.getBusinessTradePage();

        setSections(storeData?.customSections || []);
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, [pageKey]);

    if (!sections.length) return null;

    return (
        <>
            {sections.map((sec, idx) => (
                <section key={sec.id || idx} className="section" style={{ padding: '80px 0', backgroundColor: idx % 2 === 0 ? '#fff' : '#FAFAFA' }}>
                    <div className="container">
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: sec.image ? '1fr 1fr' : '1fr', 
                            gap: '60px', 
                            alignItems: 'center' 
                        }}>
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '25px', fontSize: '2.5rem' }}>{sec.title}</h2>
                                <div 
                                    className="rich-text-content"
                                    dangerouslySetInnerHTML={{ __html: sec.content }}
                                    style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#555' }}
                                />
                            </motion.div>
                            
                            {sec.image && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    style={{
                                        borderRadius: '24px',
                                        overflow: 'hidden',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    <img src={sec.image} alt={sec.title} style={{ width: '100%', display: 'block' }} />
                                </motion.div>
                            )}
                        </div>
                    </div>
                </section>
            ))}
        </>
    );
}

export default CustomSections;
