import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function Partners({ type }) {
    const [partners, setPartners] = useState([]);
    const [pageContent, setPageContent] = useState({
        title: "",
        subtitle: ""
    });

    const loadData = () => {
        const allPartners = adminStore.getPartners().filter(p => p.active);
        if (type === 'all') {
            setPartners(allPartners);
        } else {
            setPartners(allPartners.filter(p => p.type === type));
        }

        const blocks = adminStore.getBlocks();
        const content = blocks.partnersPage || {};
        
        // Default values based on type
        let defaultTitle = "";
        let defaultSubtitle = "";
        
        if (type === 'dealers') {
            defaultTitle = "Автосалоны-партнеры";
            defaultSubtitle = "Выберите логотип автосалона для перехода в каталог автомобилей";
        } else if (type === 'suppliers') {
            defaultTitle = "Наши поставщики";
            defaultSubtitle = "Перейдите на страницу поставщика для ознакомления с продукцией";
        } else {
            defaultTitle = "Все партнеры";
            defaultSubtitle = "Наши проверенные автосалоны и надежные поставщики спецтехники";
        }

        setPageContent({
            title: content.title ?? defaultTitle,
            subtitle: content.subtitle ?? defaultSubtitle
        });
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, [type]);

    return (
        <div style={{ backgroundColor: '#FAFAFA', minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px' }}>
            <div className="container">
                <div className="text-center mb-5">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: '3rem', fontWeight: '800', color: '#1B3c35', marginBottom: '1rem' }}
                    >
                        {pageContent.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '1.2rem', color: '#666', maxWidth: '700px', margin: '0 auto' }}
                    >
                        {pageContent.subtitle}
                    </motion.p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                    gap: '30px',
                    marginTop: '50px'
                }}>
                    {partners.map((partner, index) => {
                        const isDealer = partner.type === 'dealers';
                        const linkDestination = isDealer ? '/product' : '#partner-website';

                        return (
                            <motion.a
                                href={partner.url || linkDestination}
                                key={index}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ y: -5, boxShadow: '0 15px 30px rgba(0,166,81,0.1)' }}
                                style={{
                                    backgroundColor: 'white',
                                    borderRadius: '24px',
                                    padding: '40px 20px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    textDecoration: 'none',
                                    border: '1px solid #E5E7EB',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <div style={{ height: '100px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                                    {partner.logo ? (
                                        <img
                                            src={partner.logo}
                                            alt={partner.name}
                                            style={{
                                                maxWidth: '200px',
                                                maxHeight: '80px',
                                                objectFit: 'contain'
                                            }}
                                        />
                                    ) : (
                                        <h3 style={{ margin: 0, color: '#1B3c35', fontSize: '1.5rem', textAlign: 'center', fontWeight: '800' }}>
                                            {partner.name}
                                        </h3>
                                    )}
                                </div>
                                <div style={{ 
                                    color: '#00A651', 
                                    fontWeight: '600', 
                                    fontSize: '0.95rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>
                                    {isDealer ? 'Смотреть авто' : 'Перейти на сайт'} 
                                    <span style={{ fontSize: '1.2rem' }}>→</span>
                                </div>
                            </motion.a>
                        )
                    })}
                </div>

                {partners.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '100px', color: '#999' }}>
                        Партнеры не найдены.
                    </div>
                )}
            </div>
        </div>
    );
}

export default Partners;
