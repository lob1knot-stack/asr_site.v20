import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './Hero.css';

// propsOverride = true means the parent is manually passing title props — skip heroData.title fallback
function Hero({ pageKey, bgContext: propsBgContext, titleLine1: propsTitleLine1, titleLine2: propsTitleLine2, subtitle: propsSubtitle, backgroundImage: propsBackgroundImage, ctaPrimary: propsCtaPrimary, ctaPrimaryUrl: propsCtaPrimaryUrl }) {
    const navigate = useNavigate();
    const propsOverride = propsTitleLine1 !== undefined || propsTitleLine2 !== undefined;
    const [heroData, setHeroData] = useState({});
    const [heroBullets, setHeroBullets] = useState([]);

    const loadData = () => {
        let storeData = null;
        if (pageKey === 'auto') storeData = adminStore.getAutoPage();
        else if (pageKey === 'solar') storeData = adminStore.getSolarPage();
        else if (pageKey === 'special') storeData = adminStore.getSpecialPage();
        else if (pageKey === 'construction') storeData = adminStore.getConstructionPage();
        else if (pageKey === 'agriculture') storeData = adminStore.getAgriculturePage();
        else if (pageKey === 'production') storeData = adminStore.getProductionPage();
        else if (pageKey === 'businessTrade') storeData = adminStore.getBusinessTradePage();

        let targetHeroData = storeData ? storeData.hero : adminStore.getHero();
        setHeroData(targetHeroData || {});

        // Use page-specific bullets if they exist (even if empty). Fallback to global only if they are undefined.
        const specificBullets = targetHeroData?.bullets;
        const sharedBullets = adminStore.getHeroBullets();
        setHeroBullets(specificBullets !== undefined ? specificBullets : (sharedBullets || []));
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, [pageKey]);

    const bgContextResolved = pageKey || propsBgContext;

    const containerClass = bgContextResolved ? `hero-container bg-${bgContextResolved}` : "hero-container";
    
    // Resolve background image: prioritize prop, then heroData, but only if NOT using a pre-defined bg context (or if we want to override it)
    const effectiveBgImg = propsBackgroundImage || heroData.backgroundImage;
    const bgStyle = effectiveBgImg ? {
        '--hero-bg-img': `url(${effectiveBgImg})`
    } : {};

    return (
        <section className="hero-wrapper">
            <div className={containerClass} style={bgStyle}>
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >


                    <h1 className="hero-title" data-editable="hero.title">
                        {/* Основной текст (белый) — приоритет: prop → heroData */}
                        {(propsTitleLine1 || (!propsOverride && heroData.titleLine1)) && (
                            <>{propsTitleLine1 || heroData.titleLine1}<br /></>
                        )}
                        {/* Акцентное слово (зелёное) */}
                        {(propsTitleLine2 || (!propsOverride && heroData.titleLine2)) && (
                            <span className="hero-title-accent">{propsTitleLine2 || heroData.titleLine2}</span>
                        )}
                        {/* Запасной вариант: старое поле title (только если родитель не передал props) */}
                        {!propsOverride && !heroData.titleLine1 && !heroData.titleLine2 && heroData.title}
                    </h1>

                    {heroData.trustText && (
                        <div className="trustpilot-widget">
                            <div className="tp-stars">
                                {[...Array(5)].map((_, i) => <div className="tp-star-box" key={i}><Star size={16} fill="white" color="white" /></div>)}
                            </div>
                            <span className="tp-text">{heroData.trustText}</span>
                        </div>
                    )}

                    <p className="hero-subtitle" data-editable="hero.subtitle">
                        {propsSubtitle || heroData.subtitle}
                    </p>

                    {heroBullets.length > 0 && (
                        <ul className="hero-benefits">
                            {heroBullets.map((b, i) => (
                                <li key={i}><Check size={20} /> {b}</li>
                            ))}
                        </ul>
                    )}

                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        {(propsCtaPrimary !== undefined ? propsCtaPrimary : heroData.ctaPrimary) && (
                            <motion.button
                                className="hero-btn-primary"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                    const url = propsCtaPrimaryUrl || heroData.ctaPrimaryUrl || '/#application-form';
                                    if (url.startsWith('/')) navigate(url);
                                    else window.location.href = url;
                                }}
                            >
                                {propsCtaPrimary || heroData.ctaPrimary}
                            </motion.button>
                        )}
                        {heroData.ctaSecondary && (
                            <motion.button
                                className="hero-btn-secondary"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => {
                                    const url = heroData.ctaSecondaryUrl || '/leasing/auto';
                                    if (url.startsWith('/')) navigate(url);
                                    else window.location.href = url;
                                }}
                            >
                                {heroData.ctaSecondary}
                            </motion.button>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;
