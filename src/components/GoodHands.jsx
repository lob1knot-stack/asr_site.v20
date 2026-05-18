import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './GoodHands.css';

function GoodHands({ partnerType }) {
    const [blockData, setBlockData] = useState(adminStore.getBlocks().goodHands || {});
    const [partners, setPartners] = useState(adminStore.getPartners());

    const loadData = () => {
        setBlockData(adminStore.getBlocks().goodHands || {});
        setPartners(adminStore.getPartners());
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    const images = import.meta.glob('../assets/img/partners/*.{png,jpg,jpeg,svg}', { eager: true });
    
    const activePartners = partners
        .filter(p => p.active)
        .filter(p => !partnerType || partnerType === 'all' || p.type === partnerType || p.type === 'all');

    const partnerItems = activePartners.length > 0 
        ? activePartners.map(p => ({ logo: p.logo, name: p.name }))
        : Object.values(images).map((img, i) => ({ logo: img.default, name: `Partner ${i+1}` }));

    // Duplicate for seamless loop
    const duplicatedPartners = [...partnerItems, ...partnerItems, ...partnerItems];

    return (
        <section className="section good-hands bg-light">
            <div className="container">
                <motion.h2
                    className="section-title text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    {blockData.titleText1 || "Выбирайте авто у"} <span className="text-primary">{blockData.titleHighlight || 'наших партнёров'}</span>
                </motion.h2>

                <div className="marquee-wrapper">
                    <div className="marquee-track">
                        {duplicatedPartners.map((item, index) => (
                            <div className="brand-item" key={index}>
                                {item.url ? (
                                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="brand-link">
                                        {item.logo ? (
                                            <img src={item.logo} alt={item.name} className="brand-logo" />
                                        ) : (
                                            <div className="brand-text-logo">{item.name}</div>
                                        )}
                                    </a>
                                ) : (
                                    <>
                                        {item.logo ? (
                                            <img src={item.logo} alt={item.name} className="brand-logo" />
                                        ) : (
                                            <div className="brand-text-logo">{item.name}</div>
                                        )}
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default GoodHands;