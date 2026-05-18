import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, FileCheck, Clock, Key } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function LeaseSteps({ pageKey }) {
    const [steps, setSteps] = useState([]);
    const [blockData, setBlockData] = useState({});

    const loadData = () => {
        let storeData = null;
        if (pageKey === 'auto') storeData = adminStore.getAutoPage();
        else if (pageKey === 'solar') storeData = adminStore.getSolarPage();
        else if (pageKey === 'special') storeData = adminStore.getSpecialPage();
        else if (pageKey === 'construction') storeData = adminStore.getConstructionPage();
        else if (pageKey === 'agriculture') storeData = adminStore.getAgriculturePage();
        else if (pageKey === 'production') storeData = adminStore.getProductionPage();
        else if (pageKey === 'businessTrade') storeData = adminStore.getBusinessTradePage();

        if (storeData && storeData.steps) {
            setSteps(storeData.steps);
            setBlockData({
                title: storeData.stepsTitle,
                subtitle: storeData.stepsSubtitle
            });
        } else {
            setSteps(adminStore.getSteps());
            if (adminStore.getBlocks().leaseSteps) {
                setBlockData(adminStore.getBlocks().leaseSteps);
            }
        }
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, [pageKey]);

    const stepIcons = [Car, FileCheck, Clock, Key];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section className="section bg-light" style={{ padding: '3.5rem 0' }}>
            <div className="container">
                <motion.div
                    className="text-center mb-5"
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">{blockData?.title || 'Шаги к вашему новому автомобилю'}</h2>
                    <p className="text-muted mt-2" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        {blockData?.subtitle || 'Простой и понятный процесс оформления лизинга без лишних сложностей'}
                    </p>
                </motion.div>

                <motion.div
                    className="steps-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '2rem',
                        marginTop: '3rem'
                    }}
                >
                    {steps.map((step, index) => {
                        const Icon = stepIcons[index % stepIcons.length];
                        return (
                            <motion.div key={index} variants={itemVariants} className="step-card card" style={{ padding: '2rem', textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <div className="icon-wrapper" style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#E8F5ED', color: '#00A74F', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                                    <Icon size={40} />
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: '700' }}>{step.title}</h3>
                                <p style={{ color: '#666', lineHeight: '1.6', flexGrow: 1 }}>{step.text}</p>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default LeaseSteps;
