import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Send, User, Phone, DollarSign, Calendar, FileText } from 'lucide-react';
import { submitApplication } from '../admin/store/adminStore';
import './ApplicationForm.css';

// Code → human label so the admin inbox shows readable values, not "30000-50000".
const AMOUNT_LABELS = {
    '0-10000': 'До $10 000',
    '10000-30000': '$10 000 – $30 000',
    '30000-50000': '$30 000 – $50 000',
    '50000+': 'Свыше $50 000',
};
const TERM_LABELS = {
    '1-3': '1–3 года',
    '3-5': '3–5 лет',
    '5-7': '5–7 лет',
    '7+': 'Более 7 лет',
};
const ASSET_LABELS = {
    agricultural: 'Сельскохозяйственная техника',
    medical: 'Медицинское оборудование',
    printing: 'Полиграфическое оборудование',
    construction: 'Строительная техника',
    production: 'Производственное оборудование',
    vehicles: 'Коммерческий транспорт',
    textile: 'Текстильное оборудование',
    office: 'Офисное оборудование',
    other: 'Другое',
};
// Which page the lead came from → the "Продукт" shown in the admin inbox.
const SOURCE_LABELS = {
    '/': 'Главная',
    '/leasing/auto': 'Автолизинг',
    '/leasing/solar': 'Солнечные панели',
    '/leasing/special': 'Спецтехника',
    '/leasing/construction': 'Строительная техника',
    '/leasing/agriculture': 'Сельхозтехника',
    '/leasing/production': 'Производственное оборудование',
    '/leasing/business-trade': 'Бизнес и торговля',
    '/terms': 'Условия',
    '/contact': 'Контакты',
    '/calculator': 'Калькулятор',
};

function ApplicationForm() {
    const location = useLocation();
    const pathname = location.pathname.replace(/\/+$/, '') || '/';
    const productLabel = SOURCE_LABELS[pathname] || pathname;
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        amount: '',
        term: '',
        assetType: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus(null);
        setErrorMsg('');

        try {
            await submitApplication({
                name: formData.fullName,
                phone: formData.phone,
                amount: AMOUNT_LABELS[formData.amount] || formData.amount,
                term: TERM_LABELS[formData.term] || formData.term,
                assetType: ASSET_LABELS[formData.assetType] || formData.assetType,
                message: formData.message,
                product: productLabel,
                source: pathname,
            });

            setSubmitStatus('success');
            setFormData({
                fullName: '',
                phone: '',
                amount: '',
                term: '',
                assetType: '',
                message: ''
            });
            setTimeout(() => setSubmitStatus(null), 5000);
        } catch (err) {
            setSubmitStatus('error');
            setErrorMsg(err.message || 'Не удалось отправить заявку. Попробуйте позже.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="application-form-section" id="application-form">
            <div className="container">
                <motion.div
                    className="form-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="form-title">Готовы начать?</h2>
                    <p className="form-subtitle">
                        Заполните форму, и наш специалист свяжется с вами в течение 24 часов
                    </p>
                </motion.div>

                <motion.div
                    className="form-wrapper"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit} className="application-form">
                        <div className="form-grid">
                            <div className="form-group">
                                <label htmlFor="fullName" className="form-label">
                                    <User size={18} />
                                    Ваше имя *
                                </label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="Иван Иванов"
                                    required
                                />
                            </div>



                            <div className="form-group">
                                <label htmlFor="phone" className="form-label">
                                    <Phone size={18} />
                                    Номер телефона *
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="form-input"
                                    placeholder="+992 XX XXX XXXX"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="amount" className="form-label">
                                    <DollarSign size={18} />
                                    Сумма финансирования *
                                </label>
                                <select
                                    id="amount"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Выберите диапазон суммы</option>
                                    <option value="0-10000">До $10 000</option>
                                    <option value="10000-30000">$10 000 – $30 000</option>
                                    <option value="30000-50000">$30 000 – $50 000</option>
                                    <option value="50000+">Свыше $50 000</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="term" className="form-label">
                                    <Calendar size={18} />
                                    Срок финансирования *
                                </label>
                                <select
                                    id="term"
                                    name="term"
                                    value={formData.term}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Выберите срок</option>
                                    <option value="1-3">1–3 года</option>
                                    <option value="3-5">3–5 лет</option>
                                    <option value="5-7">5–7 лет</option>
                                    <option value="7+">Более 7 лет</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="assetType" className="form-label">
                                    <FileText size={18} />
                                    Тип актива *
                                </label>
                                <select
                                    id="assetType"
                                    name="assetType"
                                    value={formData.assetType}
                                    onChange={handleChange}
                                    className="form-input"
                                    required
                                >
                                    <option value="">Выберите тип актива</option>
                                    <option value="agricultural">Сельскохозяйственная техника</option>
                                    <option value="medical">Медицинское оборудование</option>
                                    <option value="printing">Полиграфическое оборудование</option>
                                    <option value="construction">Строительная техника</option>
                                    <option value="production">Производственное оборудование</option>
                                    <option value="vehicles">Коммерческий транспорт</option>
                                    <option value="textile">Текстильное оборудование</option>
                                    <option value="office">Офисное оборудование</option>
                                    <option value="other">Другое</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group form-group-full">
                            <label htmlFor="message" className="form-label">
                                <FileText size={18} />
                                Дополнительная информация
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="form-textarea"
                                placeholder="Расскажите подробнее о ваших потребностях..."
                                rows="4"
                            />
                        </div>

                        <motion.button
                            type="submit"
                            className="form-submit-btn"
                            disabled={isSubmitting}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="spinner"></span>
                                    Отправка...
                                </>
                            ) : (
                                <>
                                    <Send size={20} />
                                    Отправить заявку
                                </>
                            )}
                        </motion.button>

                        {submitStatus === 'success' && (
                            <motion.div
                                className="success-message"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                ✓ Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в течение 24 часов.
                            </motion.div>
                        )}

                        {submitStatus === 'error' && (
                            <motion.div
                                className="success-message"
                                style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                ⚠ {errorMsg}
                            </motion.div>
                        )}
                    </form>

                </motion.div>
            </div>
        </section>
    );
}

export default ApplicationForm;
