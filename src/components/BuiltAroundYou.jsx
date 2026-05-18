import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, CreditCard, PartyPopper, Check, Gift, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './BuiltAroundYou.css';

function BuiltAroundYou() {
    const navigate = useNavigate();
    const defaultSteps = [
        { icon: Search, title: 'Вы выбираете', subtitle: 'Авто из партнерского автосалона', number: '1' },
        { icon: FileText, title: 'Мы приообретаем', subtitle: 'И передаем вам в пользование', number: '2' },
        { icon: CreditCard, title: 'Вносите платежи', subtitle: 'Ежемесячно до конца срока', number: '3' },
        { icon: PartyPopper, title: 'Автомобиль ваш', subtitle: 'После погашения всех выплат', number: '4' },
        { icon: CheckCircle, title: 'Полная собственность', subtitle: 'Оформление на ваше имя', number: '5' }
    ];

    const iconMap = [Search, FileText, CreditCard, PartyPopper, Gift, CheckCircle];

    const [blockData, setBlockData] = useState(adminStore.getBlocks().builtAroundYou || {});
    const [processSteps, setProcessSteps] = useState(adminStore.getBuiltSteps());
    const [benefits, setBenefits] = useState(adminStore.getBuiltBenefits());

    const loadData = () => {
        setBlockData(adminStore.getBlocks().builtAroundYou || {});
        setProcessSteps(adminStore.getBuiltSteps() || []);
        setBenefits(adminStore.getBuiltBenefits() || []);
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <section className="section built-around">
            <div className="container">
                <div className="built-grid">
                    <motion.div
                        className="content-side"
                        initial={{ opacity: 1, x: 0 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="section-title">
                            {blockData.title || 'Как работает'}<br />
                            <span className="text-primary">{blockData.titleHighlight || 'исламский лизинг?'}</span>
                        </h2>
                        <p className="mt-3" style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#555' }}>
                            {blockData.content || 'Понятная схема: вы пользуетесь автомобилем на условиях лизинга, вносите арендные платежи, а после завершения договора автомобиль переходит в вашу собственность.'}
                        </p>
                        <button className="btn btn-primary mt-4" onClick={() => navigate('/#application-form')}>Оставить заявку</button>

                        <div className="floating-elements">
                            <motion.div
                                className="floating-card"
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 3 }}
                            >

                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="chart-side"
                        initial={{ opacity: 1, x: 0 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="chart-container">
                            <motion.div
                                initial={{ opacity: 1, y: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3 }}
                                className="tab-content"
                            >
                                {/* Card Content */}

                                {/* Process Steps */}
                                <div className="process-steps">
                                    {processSteps.map((step, index) => {
                                        const StepIcon = iconMap[index % iconMap.length];
                                        return (
                                            <React.Fragment key={index}>
                                                <div className="process-step">
                                                    <div className="step-icon">
                                                        <StepIcon size={32} />
                                                    </div>
                                                    <div className="step-number" style={{ display: 'none' }}>{step.number}</div>
                                                    <div className="step-title" style={{ fontSize: '1.1rem', fontWeight: 700, margin: '15px 0 5px 0', whiteSpace: 'normal', lineHeight: '1.3' }}>{step.title}</div>
                                                    <div className="step-subtitle" style={{ fontSize: '0.85rem', whiteSpace: 'normal', lineHeight: '1.4', color: '#777' }}>{step.subtitle}</div>
                                                </div>
                                                {index < processSteps.length - 1 && (
                                                    <div className="step-arrow">→</div>
                                                )}
                                            </React.Fragment>
                                        );
                                    })}
                                </div>

                                {/* Benefits */}
                                <div className="benefits-row">
                                    {benefits.map((benefit, index) => (
                                        <div className="benefit-item" key={index}>
                                            <Check size={18} className="benefit-icon" />
                                            <span>{benefit.text}</span>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ marginTop: '20px', fontSize: '0.85rem', color: '#888', fontStyle: 'italic' }}>
                                    *Лизинг доступен только через проверенных партнёров-автодилеров
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default BuiltAroundYou;
