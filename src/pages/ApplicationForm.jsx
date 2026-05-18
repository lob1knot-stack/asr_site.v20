import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ChevronRight, Lightbulb } from 'lucide-react';
import '../styles/ApplicationForm.css';

function ApplicationForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    position: '',
    assetType: '',
    assetPrice: '',
    loanTerm: '',
    downPayment: '',
    purpose: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const assetTypes = [
    'Транспортное средство',
    'Строительная техника',
    'Сельхозяйственная техника',
    'Производственное оборудование',
    'Бизнес-оборудование',
    'Другое',
  ];

  const loanTerms = ['12 месяцев', '24 месяца', '36 месяцев', '48 месяцев', '60 месяцев'];

  const steps = [
    {
      title: 'Контактные данные',
      description: 'Укажите ваши контактные данные',
      fields: ['fullName', 'email', 'phone'],
    },
    {
      title: 'О компании',
      description: 'Расскажите о вашей организации',
      fields: ['company', 'position'],
    },
    {
      title: 'Информация об активе',
      description: 'Что вы хотите получить в лизинг?',
      fields: ['assetType', 'assetPrice'],
    },
    {
      title: 'Условия финансирования',
      description: 'Выберите удобные условия',
      fields: ['loanTerm', 'downPayment'],
    },
    {
      title: 'Дополнительная информация',
      description: 'Есть что-то ещё, что мы должны знать?',
      fields: ['purpose', 'message'],
    },
  ];

  const validateStep = (stepIndex) => {
    const newErrors = {};
    const stepFields = steps[stepIndex].fields;

    stepFields.forEach((field) => {
      if (field === 'fullName' && !formData.fullName.trim())
        newErrors.fullName = 'Имя обязательно';
      if (field === 'email' && !formData.email.trim())
        newErrors.email = 'Email обязателен';
      if (field === 'email' && formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = 'Неверный формат email';
      if (field === 'phone' && !formData.phone.trim())
        newErrors.phone = 'Номер телефона обязателен';
      if (field === 'assetType' && !formData.assetType)
        newErrors.assetType = 'Тип актива обязателен';
      if (field === 'assetPrice' && !formData.assetPrice.trim())
        newErrors.assetPrice = 'Стоимость актива обязательна';
      if (field === 'loanTerm' && !formData.loanTerm)
        newErrors.loanTerm = 'Срок лизинга обязателен';
      if (field === 'downPayment' && !formData.downPayment.trim())
        newErrors.downPayment = 'Первоначальный взнос обязателен';
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Form submitted:', formData);
      setSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          company: '',
          position: '',
          assetType: '',
          assetPrice: '',
          loanTerm: '',
          downPayment: '',
          purpose: '',
          message: '',
        });
        setSubmitted(false);
        setCurrentStep(0);
      }, 3000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  if (submitted) {
    return (
      <div className="application-page">
        <section className="application-hero">
          <motion.div
            className="success-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            >
              <CheckCircle size={80} className="success-icon" />
            </motion.div>
            <h1 className="success-title">Заявка отправлена!</h1>
            <p className="success-message">
              Спасибо за вашу заявку. Наш специалист рассмотрит её и свяжется с вами
              в течение 24 часов.
            </p>
            <p className="success-email">Обновления отправим на: <strong>{formData.email}</strong></p>
          </motion.div>
        </section>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="application-page">
      <section className="application-hero">
        <motion.div
          className="application-hero-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="application-title">Оформить заявку</h1>
          <p className="application-subtitle">
            Быстрый и удобный процесс подачи заявки
          </p>
        </motion.div>
      </section>

      <section className="application-section">
        <div className="container">
          <motion.div
            className="multi-step-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Progress Bar */}
            <div className="progress-bar-container">
              <div className="progress-bar">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="progress-text">Шаг {currentStep + 1} из {steps.length}</p>
            </div>

            {/* Form Card */}
            <motion.div
              className="form-card"
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Step Header */}
              <div className="step-header">
                <h2 className="step-title">{step.title}</h2>
                <p className="step-description">{step.description}</p>
              </div>

              {/* Step Content */}
              <div className="step-content">
                {/* Render fields based on current step */}
                {currentStep === 0 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="fullName" className="form-label">Номер телефона</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        placeholder="+998 (90) 123-45-67"
                      />
                      {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-hint">
                      <Lightbulb size={16} />
                      Это поможет нам быть на связи с вами
                    </div>
                  </>
                )}

                {currentStep === 1 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="company" className="form-label">Название организации</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Your Company"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="position" className="form-label">Должность</label>
                      <input
                        type="text"
                        id="position"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="Your Position"
                      />
                    </div>
                  </>
                )}

                {currentStep === 2 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="assetType" className="form-label">Тип актива *</label>
                      <select
                        id="assetType"
                        name="assetType"
                        value={formData.assetType}
                        onChange={handleChange}
                        className={`form-input form-select ${errors.assetType ? 'error' : ''}`}
                      >
                        <option value="">Выберите тип актива</option>
                        {assetTypes.map((type) => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                      {errors.assetType && <span className="form-error">{errors.assetType}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="assetPrice" className="form-label">Стоимость актива (ТДЖ) *</label>
                      <input
                        type="number"
                        id="assetPrice"
                        name="assetPrice"
                        value={formData.assetPrice}
                        onChange={handleChange}
                        className={`form-input ${errors.assetPrice ? 'error' : ''}`}
                        placeholder="50,000,000"
                      />
                      {errors.assetPrice && <span className="form-error">{errors.assetPrice}</span>}
                    </div>
                  </>
                )}

                {currentStep === 3 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="loanTerm" className="form-label">Срок лизинга *</label>
                      <select
                        id="loanTerm"
                        name="loanTerm"
                        value={formData.loanTerm}
                        onChange={handleChange}
                        className={`form-input form-select ${errors.loanTerm ? 'error' : ''}`}
                      >
                        <option value="">Выберите срок</option>
                        {loanTerms.map((term) => (
                          <option key={term} value={term}>{term}</option>
                        ))}
                      </select>
                      {errors.loanTerm && <span className="form-error">{errors.loanTerm}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="downPayment" className="form-label">Первоначальный взнос (%) *</label>
                      <input
                        type="number"
                        id="downPayment"
                        name="downPayment"
                        value={formData.downPayment}
                        onChange={handleChange}
                        className={`form-input ${errors.downPayment ? 'error' : ''}`}
                        placeholder="20"
                        min="0"
                        max="100"
                      />
                      {errors.downPayment && <span className="form-error">{errors.downPayment}</span>}
                    </div>
                  </>
                )}

                {currentStep === 4 && (
                  <>
                    <div className="form-group">
                      <label htmlFor="purpose" className="form-label">Цель лизинга</label>
                      <input
                        type="text"
                        id="purpose"
                        name="purpose"
                        value={formData.purpose}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="например: Расширение бизнеса"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Дополнительное</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="form-input form-textarea"
                        placeholder="Расскажите подробнее..."
                        rows="4"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="form-navigation">
                <motion.button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Назад
                </motion.button>

                <motion.button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleNext}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? 'Отправка...' : currentStep === steps.length - 1 ? 'Отправить' : 'Далее'}
                  {currentStep < steps.length - 1 && <ChevronRight size={18} />}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default ApplicationForm;
