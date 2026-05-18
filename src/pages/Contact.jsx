import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';
import ApplicationForm from '../components/ApplicationForm';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function Contact() {
    const [contacts, setContacts] = useState(adminStore.getContacts());

    useEffect(() => {
        setContacts(adminStore.getContacts());
        const unsub = subscribeToAdminChanges(() => {
            setContacts(adminStore.getContacts());
        });
        return unsub;
    }, []);

    return (
        <div className="mobile-padding-top" style={{ backgroundColor: '#FAFAFA', minHeight: '100vh', paddingTop: '120px' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '60px' }}
                >
                    <h1 className="mobile-title-huge" style={{ fontSize: '3.5rem', fontWeight: '800', color: '#111', marginBottom: '15px' }}>
                        Свяжитесь с нами
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: '#666' }}>
                        Мы всегда готовы ответить на ваши вопросы и обсудить условия финансирования
                    </p>
                </motion.div>

                {/* 1. Адрес & 2. Номер и почта */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '60px' }}>
                    {/* Адрес */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{
                            backgroundColor: '#FFF', padding: '40px 30px', borderRadius: '24px',
                            textAlign: 'center', border: '1px solid #E5E7EB', boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                        }}
                    >
                        <div style={{ width: '70px', height: '70px', backgroundColor: '#E8F5ED', color: '#00A651', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px auto' }}>
                            <MapPin size={32} />
                        </div>
                        <h3 className="mobile-title-huge" style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '15px' }}>Наш адрес</h3>
                        <p style={{ color: '#666', fontSize: '1.1rem', lineHeight: '1.6', margin: 0, whiteSpace: 'pre-line' }}>
                            {contacts.address}
                        </p>
                    </motion.div>

                    {/* Номер и почта */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        style={{
                            backgroundColor: '#FFF', padding: '40px 30px', borderRadius: '24px',
                            textAlign: 'center', border: '1px solid #E5E7EB', boxShadow: '0 10px 30px rgba(0,0,0,0.03)'
                        }}
                    >
                        <div style={{ width: '70px', height: '70px', backgroundColor: '#E8F5ED', color: '#00A651', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px auto' }}>
                            <Phone size={32} />
                        </div>
                        <h3 className="mobile-title-huge" style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '15px' }}>Контакты</h3>
                        <div style={{ color: '#666', fontSize: '1.1rem', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <a href={`tel:${contacts.phone.replace(/[^0-9+]/g, '')}`} style={{ color: '#111', textDecoration: 'none', fontWeight: '600' }}>{contacts.phone}</a>
                            <a href={`mailto:${contacts.email}`} style={{ color: '#00A651', textDecoration: 'none' }}>{contacts.email}</a>
                            <span style={{ fontSize: '0.9rem', marginTop: '4px' }}>{contacts.workingHours}</span>
                        </div>
                    </motion.div>
                </div>

                {/* 3. Карта */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="contact-map-iframe"
                    style={{
                        height: '450px',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                        marginBottom: '80px',
                        border: '6px solid #FFF',
                        backgroundColor: '#E5E7EB'
                    }}
                >
                    <iframe
                        src={contacts.mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Office Location"
                    ></iframe>
                </motion.div>
            </div>

            {/* 4. CTA */}
            <div style={{ marginTop: '-40px' }}>
                <ApplicationForm />
            </div>
        </div>
    );
}

export default Contact;
