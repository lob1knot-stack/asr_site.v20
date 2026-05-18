import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './StatsCounter.css';


function StatsCounter({ pageKey }) {
    const [stats, setStats] = useState([]);
    const [statsTitle, setStatsTitle] = useState('Условия финансирования');
    const [statsSubtitle, setStatsSubtitle] = useState('Конкурентные условия для вашего роста');

    const loadData = () => {
        let storeData = null;
        if (pageKey === 'auto') storeData = adminStore.getAutoPage();
        else if (pageKey === 'solar') storeData = adminStore.getSolarPage();
        else if (pageKey === 'special') storeData = adminStore.getSpecialPage();
        else if (pageKey === 'construction') storeData = adminStore.getConstructionPage();
        else if (pageKey === 'agriculture') storeData = adminStore.getAgriculturePage();
        else if (pageKey === 'production') storeData = adminStore.getProductionPage();
        else if (pageKey === 'businessTrade') storeData = adminStore.getBusinessTradePage();

        if (storeData && storeData.stats) {
            setStats(storeData.stats);
            setStatsTitle(storeData.statsTitle || 'Условия финансирования');
            setStatsSubtitle(storeData.statsSubtitle || 'Конкурентные условия для вашего роста');
        } else {
            setStats(adminStore.getStats());
        }
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, [pageKey]);

    const containerVariants = {
        hidden: { opacity: 1 }, // Fallback to visible if observer fails
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 1, y: 0 }, // Fallback
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section className="stats-counter-section">
            <div className="container">
                <div className="stats-header" style={{ marginBottom: '40px' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#111', marginBottom: '10px' }}>{statsTitle}</h2>
                    <p style={{ color: '#666', fontSize: '1.1rem' }}>{statsSubtitle}</p>
                </div>
                <motion.div
                    className="stats-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {stats.map((stat, index) => {
                        const IconComponent = LucideIcons[stat.icon] || LucideIcons.BarChart2;
                        return (
                            <motion.div
                                key={index}
                                className="stat-card"
                                variants={itemVariants}
                                whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 166, 81, 0.2)" }}
                            >
                                <div className="stat-card-deco"></div>
                                <div className="stat-icon-wrapper">
                                    <IconComponent size={24} />
                                </div>
                                <div className="stat-content">
                                    <h3 className="stat-value" style={{ color: '#ffffff', display: 'block', fontSize: '28px', marginBottom: '8px' }}>
                                        {stat.value}{stat.suffix}
                                    </h3>
                                    <p className="stat-label" style={{ color: '#ffffff', display: 'block', opacity: 0.9 }}>{stat.label}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}

export default StatsCounter;
