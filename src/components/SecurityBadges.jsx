import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Landmark, ScrollText, ShieldCheck } from 'lucide-react';
import './SecurityBadges.css';

function SecurityBadges() {
    const badges = [
        {
            icon: <Lock size={24} />,
            label: "SSL-защита",
            description: "256-битное шифрование"
        },
        {
            icon: <Landmark size={24} />,
            label: "Регулируется НБТ",
            description: "Авторизованная компания"
        },
        {
            icon: <ScrollText size={24} />,
            label: "Совет по Шариату",
            description: "Сертифицировано"
        },
        {
            icon: <ShieldCheck size={24} />,
            label: "Защита данных",
            description: "GDPR соответствие"
        }
    ];

    return (
        <section className="security-section">
            <div className="container">
                <motion.div
                    className="security-content"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="security-header">
                        <h2 className="security-title">Ваши данные в безопасности</h2>
                        <p className="security-subtitle">
                            Мы используем банковское шифрование для защиты вашей информации
                        </p>
                    </div>

                    <div className="badges-grid">
                        {badges.map((badge, index) => (
                            <motion.div
                                key={index}
                                className="security-badge"
                                whileHover={{ y: -5 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="badge-icon">
                                    {badge.icon}
                                </div>
                                <div className="badge-info">
                                    <span className="badge-label">{badge.label}</span>
                                    <span className="badge-desc">{badge.description}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default SecurityBadges;
