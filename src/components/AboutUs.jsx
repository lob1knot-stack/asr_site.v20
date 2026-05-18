import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle, ArrowRight } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './AboutUs.css';
import carImage from '../assets/img/img_us.png'; // Keeping existing image for now as requested in Option A (partially)

function AboutUs() {
    const [blockData, setBlockData] = useState({});
    const [features, setFeatures] = useState([]);

    const loadData = () => {
        setBlockData(adminStore.getBlocks().aboutUs || {});
        setFeatures(adminStore.getAboutFeatures() || []);
    };

    React.useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    const stats = [
        { value: "2013", label: "Год основания" },
        { value: "$3M+", label: "Капитал" },
        { value: "500+", label: "Клиентов" },
        { value: "10+", label: "Лет опыта" }
    ];

    const keyPoints = [
        "Поддержка Исламской Корпорации (ICD)",
        "Партнерство с Eurasia Group AG",
        "Уставной капитал $3 миллиона",
        "Поддержка МСБ по всему Таджикистану",
        "100% Шариатское финансирование"
    ];

    return (
        <section className="section about-us" id="about">
            <div className="container">

                {/* Main Content & Image Split */}
                <div className="about-split-layout">

                    {/* Content Side */}
                    <motion.div
                        className="about-content-side"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="section-tag">{blockData.tag || 'О КОМПАНИИ'}</div>
                        <h2 className="about-main-title">
                            {blockData.title || 'Создаем'} <span className="text-primary">{blockData.titleHighlight || 'надежный мост'}</span> {blockData.titleAfter || 'для вашего бизнеса'}
                        </h2>

                        {/* Stats Bar */}
                        <div className="about-stats-bar">
                            {stats.map((stat, index) => (
                                <div key={index} className="about-stat-item">
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Key Points */}
                        <ul className="about-key-points">
                            {keyPoints.map((point, index) => (
                                <li key={index}>
                                    <CheckCircle size={20} className="point-icon" />
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>

                        <p className="about-focus-text" dangerouslySetInnerHTML={{ __html: blockData.text1 || 'Компания <b>ASR Лизинг</b> была основана...' }} />
                        {blockData.text2 && <p className="about-focus-text" dangerouslySetInnerHTML={{ __html: blockData.text2 }} />}

                        <motion.button
                            className="btn btn-primary mt-4"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Узнать больше <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                        </motion.button>
                    </motion.div>

                    {/* Image Side */}
                    <motion.div
                        className="about-image-side"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="about-image-wrapper">
                            <img src={carImage} alt="ASR Leasing" className="about-hero-image" />
                            <div className="founded-badge">
                                <span className="badge-year">2013</span>
                                <span className="badge-text">Год</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Mission & Vision Section */}
                <div className="mission-vision-grid">
                    {features.slice(0, 2).map((feature, index) => (
                        <motion.div
                            key={index}
                            className="mv-card"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 + (index * 0.2) }}
                        >
                            <div className="mv-icon-box">
                                {index === 0 ? <Target size={32} /> : <Eye size={32} />}
                            </div>
                            <h3 className="mv-title">{feature.title}</h3>
                            <p className="mv-text">{feature.text}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Trust Indicators (Placeholder for logos) */}
                {/* Trust Indicators (Partners Conveyor) */}
                <motion.div
                    className="trust-indicators"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                </motion.div>

            </div>
        </section>
    );
}

export default AboutUs;
