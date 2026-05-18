import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';
import logo from '../assets/logo_asr.svg';
import GoodHands from './GoodHands';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';

function Footer() {
    const FOOTER_KEY = 'asr_admin_footer';
    const defaultFooter = {
        tagline: 'Исламское бизнес-финансирование без компромиссов',
        copyright: `© ${new Date().getFullYear()} ASR Leasing. Все права защищены.`,
        col1Title: 'Продукты',
        col1Links: [
            { label: 'Автолизинг', url: '/leasing/auto' },
            { label: 'Бизнес-лизинг', url: '/leasing/business' },
            { label: 'Солнечные панели', url: '/leasing/solar' },
        ],
        col2Title: 'Компания',
        col2Links: [
            { label: 'О нас', url: '/about' },
            { label: 'Команда', url: '/team' },
            { label: 'Контакты', url: '/contact' },
        ],
        socialFacebook: '#',
        socialInstagram: '#',
        socialLinkedin: '#',
        socialTelegram: '#',
    };

    const getFooterData = () => {
        try {
            const raw = localStorage.getItem(FOOTER_KEY);
            return raw ? { ...defaultFooter, ...JSON.parse(raw) } : defaultFooter;
        } catch {
            return defaultFooter;
        }
    };

    const [contacts, setContacts] = useState(adminStore.getContacts());
    const [footerData, setFooterData] = useState(getFooterData());

    useEffect(() => {
        const loadData = () => {
            setContacts(adminStore.getContacts());
            setFooterData(getFooterData());
        };

        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    const socialLinks = [
        { key: 'socialFacebook', icon: Facebook, url: footerData.socialFacebook },
        { key: 'socialInstagram', icon: Instagram, url: footerData.socialInstagram },
        { key: 'socialLinkedin', icon: Linkedin, url: footerData.socialLinkedin },
        { key: 'socialTelegram', icon: Youtube, url: footerData.socialTelegram }
    ].filter(s => s.url && s.url !== '#');

    return (
        <>
            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="logo">
                                <img src={logo} alt="ASR Leasing" className="logo-image" style={{ height: '70px', filter: 'brightness(0) invert(1)' }} />
                            </div>
                            <p className="footer-tagline">
                                {footerData.tagline}
                            </p>
                        </div>

                        <div className="footer-links">
                            <div className="footer-column">
                                <h4>{footerData.col1Title}</h4>
                                {footerData.col1Links.map((link, idx) => (
                                    <Link key={idx} to={link.url}>{link.label}</Link>
                                ))}
                            </div>

                            <div className="footer-column">
                                <h4>{footerData.col2Title}</h4>
                                {footerData.col2Links.map((link, idx) => (
                                    <Link key={idx} to={link.url}>{link.label}</Link>
                                ))}
                            </div>

                            <div className="footer-column">
                                <h4>Контакты</h4>
                                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginBottom: '10px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <Phone size={14} /> {contacts.phone}
                                </div>
                                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginBottom: '10px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <Mail size={14} /> {contacts.email}
                                </div>
                                <div style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', marginBottom: '10px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                                    <MapPin size={14} style={{ marginTop: '2px', flexShrink: 0 }} />
                                    <span style={{ lineHeight: '1.4' }}>
                                        г. Душанбе,<br />
                                        {contacts.address.split(',').slice(2).join(',').trim()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="footer-bottom">
                        <div className="social-links">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.url}
                                    className="social-link"
                                    whileHover={{ scale: 1.1, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <social.icon size={24} />
                                </motion.a>
                            ))}
                        </div>

                        <p className="copyright">
                            {footerData.copyright}
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Footer;
