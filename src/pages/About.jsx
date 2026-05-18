import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Target, Shield, TrendingUp } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import SectionSeparator from '../components/SectionSeparator';

function About() {
    const defaultFeatures = [
        { icon: Shield, title: "100% Шариат", desc: "Все сделки проверены сертификационным советом." },
        { icon: Target, title: "Точность", desc: "Индивидуальный расчет под каждый бизнес." },
        { icon: TrendingUp, title: "Рост", desc: "Реально помогаем наращивать капитал." }
    ];

    const iconMap = [Shield, Target, TrendingUp];

    const [blockData, setBlockData] = useState(adminStore.getBlocks().aboutUs || {});
    const [features, setFeatures] = useState(adminStore.getAboutFeatures());

    useEffect(() => {
        const load = () => {
            setBlockData(adminStore.getBlocks().aboutUs || {});
            setFeatures(adminStore.getAboutFeatures() || []);
        };
        load();
        const unsub = subscribeToAdminChanges(load);
        return unsub;
    }, []);

    return (
        <div className="page-about" style={{ backgroundColor: '#FAFAFA' }}>
            <Hero
                bgContext="about"
                titleLine1={blockData.hero?.titleLine1 !== undefined ? blockData.hero.titleLine1 : "История и миссия"}
                titleLine2={blockData.hero?.titleLine2 !== undefined ? blockData.hero.titleLine2 : "ASR Лизинг"}
                subtitle={blockData.hero?.subtitle || ""}
                backgroundImage={blockData.hero?.backgroundImage || ""}
                ctaPrimary={blockData.hero?.ctaPrimary || ""}
                ctaPrimaryUrl={blockData.hero?.ctaPrimaryUrl || ""}
            />
            <SectionSeparator />

            <div className="container mobile-padding-top" style={{ padding: '80px 20px', maxWidth: '1200px' }}>
                <div className="about-split-wrap" style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center' }}>

                    {/* Левая часть: Красивый текст */}
                    <motion.div
                        className="about-split-item"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ flex: '1 1 500px' }}
                    >
                        <div style={{ display: 'inline-block', padding: '8px 16px', backgroundColor: '#E8F5ED', color: '#00A651', borderRadius: '100px', fontWeight: 'bold', marginBottom: '20px' }}>
                            {blockData.tag || 'О КОМПАНИИ'}
                        </div>
                        <h2 className="mobile-title-huge" style={{ fontSize: '3rem', fontWeight: '800', color: '#111', marginBottom: '30px', lineHeight: '1.2' }}>
                            {blockData.title || 'Создаем'} <span style={{ color: '#00A651' }}>{blockData.titleHighlight || 'надежный мост'}</span> {blockData.titleAfter || 'для вашего бизнеса'}
                        </h2>

                        <div style={{ fontSize: '1.15rem', color: '#555', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <p dangerouslySetInnerHTML={{ __html: blockData.text1 || 'Компания <b>ASR Лизинг</b> была основана в 2013 году с целью предоставления бизнесу прозрачного, современного и на 100% соответствующего нормам Шариата финансирования. Мы помогаем корпорациям и частным предпринимателям безопасно обновлять автопарк и закупать спецтехнику.' }}></p>
                            <p>
                                {blockData.text2 || 'Наша миссия — стать топливом для роста вашего дела без скрытых комиссий, штрафов и непредсказуемых переплат. Все наши продукты сертифицированы независимыми шариатскими экспертами.'}
                            </p>
                        </div>
                    </motion.div>

                    {/* Правая часть: Карточки преимуществ */}
                    <motion.div
                        className="about-split-item"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                    >
                        {features.map((f, idx) => {
                            const FeatureIcon = iconMap[idx % iconMap.length];
                            return (
                                <div key={idx} style={{
                                    backgroundColor: '#FFF',
                                    padding: '30px',
                                    borderRadius: '20px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '20px',
                                    borderLeft: '4px solid #00A651'
                                }}>
                                    <div style={{ backgroundColor: '#E8F5ED', width: '60px', height: '60px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00A651', flexShrink: 0 }}>
                                        <FeatureIcon size={30} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '5px' }}>{f.title}</h3>
                                        <p style={{ margin: 0, color: '#666', fontSize: '0.95rem' }}>{f.text}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default About;
