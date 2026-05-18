import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import RequiredDocs from '../components/RequiredDocs';
import ApplicationForm from '../components/ApplicationForm';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import SectionSeparator from '../components/SectionSeparator';

function Terms() {
    const [blockData, setBlockData] = useState(adminStore.getBlocks().termsPage || {});
    const [generalTerms, setGeneralTerms] = useState(adminStore.getTermsGeneralItems() || []);

    const loadData = () => {
        setBlockData(adminStore.getBlocks().termsPage || {});
        setGeneralTerms(adminStore.getTermsGeneralItems() || []);
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <div className="terms-page" style={{ backgroundColor: '#FAFAFA', paddingTop: '100px' }}>

            {/* Page Header */}
            <div className="container" style={{ textAlign: 'center', marginBottom: '20px' }}>
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ fontSize: '3rem', fontWeight: '800', color: '#1B3c35', marginBottom: '1rem' }}
                >
                    {blockData.title || 'Условия финансирования'}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    style={{ fontSize: '1.2rem', color: '#666', maxWidth: '700px', margin: '0 auto' }}
                >
                    {blockData.subtitle || 'Ознакомьтесь с необходимыми документами и общими правилами предоставления исламского лизинга'}
                </motion.p>
            </div>
            <SectionSeparator />

            {/* 1. Необходимые документы */}
            <RequiredDocs />
            <SectionSeparator />

            {/* 2. Общие условия */}
            <section style={{ padding: '5rem 0', backgroundColor: '#FFF' }}>
                <div className="container">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
                        <AlertCircle size={32} color="#00A651" />
                        <h2 className="section-title" style={{ margin: 0, fontSize: '2.2rem' }}>{blockData.generalTermsTitle || 'Общие условия'}</h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '20px',
                        background: '#FAFAFA',
                        padding: '40px',
                        borderRadius: '24px',
                        border: '1px solid #E5E7EB'
                    }}>
                        {generalTerms.map((term, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'baseline',
                                    gap: '12px'
                                }}
                            >
                                <CheckCircle2 size={20} color="#00A651" style={{ flexShrink: 0, transform: 'translateY(4px)' }} />
                                <span style={{ fontSize: '1.05rem', color: '#333', lineHeight: '1.5', fontWeight: '500' }}>
                                    {term.text}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
            <SectionSeparator />

            {/* 3. CTA */}
            <ApplicationForm />
        </div>
    );
}

export default Terms;
