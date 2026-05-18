import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalculatorIcon, TrendingUp } from 'lucide-react';
import '../styles/Calculator.css';
import ApplicationForm from '../components/ApplicationForm';
import SectionSeparator from '../components/SectionSeparator';

// Same base as adminStore.js. In production VITE_API_URL is the relative
// "/api/store" (proxied by nginx), so this becomes "/api/currency" on the
// site's own origin. In local dev it falls back to the backend's dev port.
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/store';
const CURRENCY_URL = API_BASE.replace(/\/store$/, '/currency');

// Custom debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

function Calculator() {
  const [currency, setCurrency] = useState('TJS'); // 'TJS' or 'USD'
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanTerm, setLoanTerm] = useState(24);
  const [downPayment, setDownPayment] = useState(25000);

  // Debounce values for heavy calculations
  const debouncedLoanAmount = useDebounce(loanAmount, 50);
  const debouncedLoanTerm = useDebounce(loanTerm, 50);
  const debouncedDownPayment = useDebounce(downPayment, 50);

  const [rates, setRates] = useState({
    USD: { value: '12.85', change: '+0.05' }
  });
  const [loadingRates, setLoadingRates] = useState(true);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoadingRates(true);

        // 1. Пытаемся получить курс с нашего нового сервера (с тайм-аутом 3с)
        try {
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 3000);

          const serverResponse = await fetch(CURRENCY_URL, { signal: controller.signal });
          clearTimeout(timeoutId);

          if (serverResponse.ok) {
            const serverData = await serverResponse.json();
            if (serverData && serverData.rate) {
              setRates(prev => ({
                ...prev,
                USD: { value: serverData.rate.toFixed(4), change: '' }
              }));
              setLoadingRates(false);
              return;
            }
          }
        } catch (serverErr) {
          console.warn("Локальный сервер недоступен или долго отвечает, используем резервный канал");
        }

        // 2. Резервный канал (AllOrigins + NBT напрямую), если сервер не ответил
        const date = new Date().toISOString().split('T')[0];
        const targetUrl = `https://www.nbt.tj/ru/kurs/export_xml.php?date=${date}&export=xmlout`;
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`;

        const response = await fetch(proxyUrl);
        const data = await response.json();

        if (data.contents) {
          const parser = new DOMParser();
          const xmlDoc = parser.parseFromString(data.contents, "text/xml");
          const valutes = xmlDoc.getElementsByTagName("Valute");

          let newRates = { ...rates };

          for (let i = 0; i < valutes.length; i++) {
            const charCodeNode = valutes[i].getElementsByTagName("CharCode")[0];
            const valueNode = valutes[i].getElementsByTagName("Value")[0];
            if (!charCodeNode || !valueNode) continue;

            const charCode = charCodeNode.textContent;
            const value = valueNode.textContent;

            if (charCode === 'USD') {
              newRates[charCode] = {
                value: parseFloat(value).toFixed(4),
                change: 'Обновлено'
              };
            }
          }
          setRates(newRates);
        }
      } catch (error) {
        console.error("Error fetching NBT rates:", error);
      } finally {
        setLoadingRates(false);
      }
    };

    fetchRates();
  }, []);

  // Constants for limits
  const limits = useMemo(() => ({
    amount: {
      min: currency === 'USD' ? 1000 : 10000,
      max: currency === 'USD' ? 100000 : 1000000,
      step: currency === 'USD' ? 500 : 1000
    },
    term: {
      min: 12,
      max: 48
    },
    downPayment: {
      minRate: 0.15,
      maxRate: 0.90
    }
  }), [currency]);

  // Clamp values when currency changes
  useEffect(() => {
    setLoanAmount(prev => Math.min(Math.max(prev, limits.amount.min), limits.amount.max));
    setDownPayment(prev => {
      const minDown = Math.ceil(loanAmount * limits.downPayment.minRate);
      const maxDown = Math.floor(loanAmount * limits.downPayment.maxRate);
      return Math.min(Math.max(prev, minDown), maxDown);
    });
  }, [currency, limits]);

  // Логика расчета по новой формуле
  // Наценка: USD = 8%, TJS = 13%
  const interestRate = currency === 'USD' ? 8 : 13;

  const calculateResults = () => {
    const amount = Number(debouncedLoanAmount) || 0;
    const payment = Number(debouncedDownPayment) || 0;
    const term = Number(debouncedLoanTerm) || 1;

    const principal = amount - payment;
    const years = term / 12;
    const markupAmount = principal * (interestRate / 100) * years;
    const totalAmount = principal + markupAmount;
    const monthlyPayment = term > 0 ? totalAmount / term : 0;

    return {
      monthly: Math.round(monthlyPayment),
      total: Math.round(totalAmount),
      markup: Math.round(markupAmount),
      principal: Math.max(0, principal)
    };
  };

  const results = useMemo(() => calculateResults(), [debouncedLoanAmount, debouncedLoanTerm, debouncedDownPayment, currency]);

  // Handle input changes
  const handleLoanAmountChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setLoanAmount('');
      return;
    }
    let newAmount = Number(val);
    if (newAmount > limits.amount.max) newAmount = limits.amount.max;
    setLoanAmount(newAmount);
    
    // Update min down payment if needed
    const minDown = Math.ceil(newAmount * limits.downPayment.minRate);
    if (downPayment < minDown && downPayment !== '') {
      setDownPayment(minDown);
    }
  };

  const handleLoanAmountBlur = () => {
    let val = Number(loanAmount);
    if (isNaN(val) || val < limits.amount.min) val = limits.amount.min;
    if (val > limits.amount.max) val = limits.amount.max;
    setLoanAmount(val);
    
    const minDown = Math.ceil(val * limits.downPayment.minRate);
    if (downPayment < minDown) {
      setDownPayment(minDown);
    }
    const maxDown = Math.floor(val * limits.downPayment.maxRate);
    if (downPayment > maxDown) {
      setDownPayment(maxDown);
    }
  };

  const handleDownPaymentChange = (e) => {
    const val = e.target.value;
    if (val === '') {
      setDownPayment('');
      return;
    }
    let newVal = Number(val);
    const maxDown = Math.floor(loanAmount * limits.downPayment.maxRate);
    if (newVal > maxDown) newVal = maxDown;
    setDownPayment(newVal);
  };

  const handleDownPaymentBlur = () => {
    let val = Number(downPayment);
    const minDown = Math.ceil(loanAmount * limits.downPayment.minRate);
    const maxDown = Math.floor(loanAmount * limits.downPayment.maxRate);
    
    if (isNaN(val) || val < minDown) val = minDown;
    if (val > maxDown) val = maxDown;
    setDownPayment(val);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const terms = [12, 24, 36, 48];

  return (
    <div className="calculator-page">
      <section className="calculator-hero">
        <motion.div
          className="calculator-hero-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <CalculatorIcon size={48} className="hero-icon" />
          <h1 className="calculator-title">Калькулятор лизинга</h1>
          <p className="calculator-subtitle">
            Рассчитайте ежемесячные платежи согласно нормам Исламского финансирования
          </p>
        </motion.div>
      </section>
      <SectionSeparator />

      {/* Currency Rates Section */}
      <section className="currency-rates-section">
        <div className="container">
          <motion.div
            className="currency-rates-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="usd-rate-widget">
              <div className="usd-rate-header">
                <span className="usd-pulse-dot"></span>
                <span className="usd-rate-label">Курс валюты НБТ</span>
              </div>
              <div className="usd-rate-content">
                <span className="usd-flag">🇺🇸</span>
                <span className="usd-code">1 USD</span>
                <span className="usd-arrow">→</span>
                <span className="usd-value">{rates.USD.value}</span>
                <span className="usd-currency">TJS</span>
              </div>
              <div className="usd-rate-footer">
                <span>Обновлено автоматически</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <SectionSeparator />

      <section className="calculator-section">
        <div className="container">
          <motion.div
            className="calculator-wrapper"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Input Section */}
            <motion.div className="calculator-inputs" variants={itemVariants}>
              <h2 className="section-title">Параметры лизинга</h2>

              {/* Currency Selector */}
              <div className="input-group">
                <label className="input-label">Валюта лизинга</label>
                <div style={{ display: 'flex', gap: '24px', marginTop: '12px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: '#1A1A1A', fontWeight: '500' }}>
                    <input
                      type="radio"
                      name="currency"
                      checked={currency === 'TJS'}
                      onChange={() => setCurrency('TJS')}
                      style={{ accentColor: '#00A651', width: '20px', height: '20px' }}
                    />
                    Сомони (TJS)
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', color: '#1A1A1A', fontWeight: '500' }}>
                    <input
                      type="radio"
                      name="currency"
                      checked={currency === 'USD'}
                      onChange={() => setCurrency('USD')}
                      style={{ accentColor: '#00A651', width: '20px', height: '20px' }}
                    />
                    Доллар (USD)
                  </label>
                </div>
                <div className="input-hint">Ставка наценки: {interestRate}% годовых</div>
              </div>

              <div className="input-group">
                <label htmlFor="loanAmount" className="input-label">
                  Стоимость предмета лизинга ({currency})
                </label>
                <div className="input-wrapper">
                  <input type="range" id="loanAmount" min={limits.amount.min} max={limits.amount.max} step={limits.amount.step} value={loanAmount || 0} onChange={handleLoanAmountChange} className="range-input" />
                  <input type="number" value={loanAmount} onChange={handleLoanAmountChange} onBlur={handleLoanAmountBlur} className="number-input" />
                </div>
              </div>

              <div className="input-group">
                <label htmlFor="downPayment" className="input-label">
                  Сумма предоплаты ({currency})
                </label>
                <div className="input-wrapper">
                   <input
                    type="range"
                    id="downPayment"
                    min={Math.ceil((loanAmount || 0) * limits.downPayment.minRate)}
                    max={Math.floor((loanAmount || 0) * limits.downPayment.maxRate)}
                    step={limits.amount.step}
                    value={downPayment || 0}
                    onChange={handleDownPaymentChange}
                    className="range-input"
                  />
                  <input
                    type="number"
                    value={downPayment}
                    onChange={handleDownPaymentChange}
                    onBlur={handleDownPaymentBlur}
                    className="number-input"
                  />
                </div>
                <div className="input-hint">
                  Минимум 15% ({(loanAmount * limits.downPayment.minRate).toLocaleString()} {currency})
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Срок лизинга (месяцев)</label>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '12px', alignItems: 'center' }}>
                  {terms.map(t => (
                    <button
                      key={t}
                      onClick={() => setLoanTerm(t)}
                      style={{
                        padding: '10px 20px',
                        borderRadius: '10px',
                        border: '2px solid',
                        borderColor: loanTerm === t ? '#00A651' : '#E5E7EB',
                        background: loanTerm === t ? 'rgba(0,166,81,0.08)' : '#fff',
                        color: loanTerm === t ? '#00A651' : '#4B5563',
                        cursor: 'pointer',
                        fontWeight: '700',
                        fontSize: '0.9rem',
                        transition: 'all 0.2s',
                        boxShadow: loanTerm === t ? '0 4px 10px rgba(0,166,81,0.05)' : 'none'
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Results Section */}
            <motion.div className="calculator-results" variants={itemVariants}>
              <h2 className="section-title">Результаты расчёта</h2>

              <div className="results-grid">
                <div className="result-card primary">
                  <div className="result-label">Ежемесячный платеж</div>
                  <div className="result-value">
                    {results.monthly.toLocaleString()} <span style={{ fontSize: '1.2rem' }}>{currency}</span>
                  </div>
                  <div className="result-hint">Округлено до целого</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Срок лизинга</div>
                  <div className="result-value" style={{ fontSize: '1.8rem' }}>{loanTerm} мес.</div>
                  <div className="result-hint">{(loanTerm / 12).toFixed(1)} года</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Сумма финансирования</div>
                  <div className="result-value" style={{ fontSize: '1.8rem' }}>
                    {results.principal.toLocaleString()}
                  </div>
                  <div className="result-hint">Валюта: {currency}</div>
                </div>

                <div className="result-card">
                  <div className="result-label">Ставка наценки</div>
                  <div className="result-value" style={{ fontSize: '1.8rem' }}>{interestRate}%</div>
                  <div className="result-hint">Годовых ({currency})</div>
                </div>

                <div className="result-card total-amount-card">
                  <div className="result-label">Общая сумма лизинга</div>
                  <div className="result-value" style={{ fontSize: '1.8rem' }}>
                    {results.total.toLocaleString()}
                  </div>
                  <div className="result-hint">С учётом наценки</div>
                </div>
              </div>



            </motion.div>
          </motion.div>
        </div>
      </section>
      <SectionSeparator />
      {/* CTA Section as prescribed */}
      <ApplicationForm />
    </div>
  );
}

export default Calculator;
