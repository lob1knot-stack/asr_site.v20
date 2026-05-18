import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, ExternalLink } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function Reports() {
    const [reports, setReports] = useState([]);

    const loadData = () => {
        const data = adminStore.getReports();
        const groupedMap = data.reduce((acc, item) => {
            if (!acc[item.year]) acc[item.year] = [];
            acc[item.year].push(item);
            return acc;
        }, {});
        const groupedArr = Object.keys(groupedMap)
            .sort((a, b) => b - a)
            .map(year => ({ year, docs: groupedMap[year] }));
        setReports(groupedArr);
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <div className="mobile-padding-top" style={{ backgroundColor: '#FAFAFA', minHeight: '100vh', padding: '150px 0 80px 0' }}>
            <div className="container" style={{ maxWidth: '900px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h1 className="mobile-title-huge" style={{ fontSize: '3rem', fontWeight: '800', color: '#111', marginBottom: '15px' }}>
                        Финансовая отчетность
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                        Прозрачность и доверие — наши главные приоритеты. Ознакомьтесь с актуальными документами компании.
                    </p>
                </motion.div>

                {reports.map((group, groupIndex) => (
                    <motion.div
                        key={groupIndex}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: groupIndex * 0.1 }}
                        style={{ marginBottom: '50px' }}
                    >
                        <h2 style={{
                            fontSize: '1.8rem',
                            fontWeight: '700',
                            color: '#00A651',
                            marginBottom: '25px',
                            borderBottom: '2px solid #E8F5ED',
                            paddingBottom: '10px'
                        }}>
                            Результаты за {group.year} год
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {group.docs.map((doc, idx) => (
                                <a
                                    key={idx}
                                    href={doc.url && doc.url !== "#" ? doc.url : "#pdf"}
                                    target={doc.url && doc.url !== "#" ? "_blank" : "_self"}
                                    onClick={(e) => {
                                        if (!doc.url || doc.url === "#") {
                                            e.preventDefault();
                                            alert("Открытие PDF: " + doc.title);
                                        }
                                    }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        backgroundColor: '#FFF',
                                        padding: '25px 30px',
                                        borderRadius: '16px',
                                        border: '1px solid #E5E7EB',
                                        textDecoration: 'none',
                                        color: 'inherit',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.02)'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.borderColor = '#00A651';
                                        e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 166, 81, 0.08)';
                                        e.currentTarget.style.transform = 'translateY(-2px)';
                                        const icon = e.currentTarget.querySelector('.download-icon');
                                        if (icon) {
                                            icon.style.color = '#FFF';
                                            icon.style.backgroundColor = '#00A651';
                                        }
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.borderColor = '#E5E7EB';
                                        e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.02)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        const icon = e.currentTarget.querySelector('.download-icon');
                                        if (icon) {
                                            icon.style.color = '#00A651';
                                            icon.style.backgroundColor = '#E8F5ED';
                                        }
                                    }}
                                >
                                    <div className="reports-doc-row" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                        <div className="reports-icon-block" style={{
                                            width: '50px', height: '50px',
                                            backgroundColor: '#F3F4F6', color: '#555',
                                            borderRadius: '12px', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            <FileText size={24} />
                                        </div>
                                        <div>
                                            <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#222', marginBottom: '8px' }}>
                                                {doc.title}
                                            </h3>
                                            <div className="reports-meta" style={{ display: 'flex', gap: '15px', color: '#888', fontSize: '0.9rem', alignItems: 'center' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    <Calendar size={14} /> {doc.date}
                                                </span>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                    <Download size={14} /> {doc.size} (PDF)
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="download-icon reports-download-btn"
                                        style={{
                                            width: '40px', height: '40px',
                                            backgroundColor: '#E8F5ED', color: '#00A651',
                                            borderRadius: '50%', display: 'flex',
                                            alignItems: 'center', justifyContent: 'center',
                                            transition: 'all 0.3s'
                                        }}
                                    >
                                        <ExternalLink size={20} />
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

export default Reports;
