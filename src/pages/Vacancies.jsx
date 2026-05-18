import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import '../styles/Vacancies.css';

function Vacancies() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [vacancies, setVacancies] = useState([]);

  const loadData = () => {
    const allVacs = adminStore.getVacancies();
    setVacancies(allVacs.filter(v => v.active));
  };

  useEffect(() => {
    loadData();
    const unsub = subscribeToAdminChanges(loadData);
    return unsub;
  }, []);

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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const handleApply = (vacancy) => {
    window.open(window.location.origin + '/apply', '_blank');
  };

  return (
    <div className="vacancies-page">
      <section className="vacancies-hero">
        <motion.div
          className="vacancies-hero-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="vacancies-title">Присоединяйтесь к нашей команде</h1>
          <p className="vacancies-subtitle">
            Станьте частью динамичной команды, преобразующей отрасль лизинга в Центральной Азии
          </p>
        </motion.div>
      </section>

      <section className="vacancies-section">
        <div className="container">
          <motion.div
            className="vacancies-grid"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {vacancies.map((vacancy) => (
              <motion.div
                key={vacancy.id}
                className="vacancy-card"
                variants={cardVariants}
                onMouseEnter={() => setHoveredCard(vacancy.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="vacancy-card-header">
                  <div className="vacancy-header-top">
                    <h3 className="vacancy-title">{vacancy.title}</h3>
                    <span className="vacancy-type">{vacancy.type}</span>
                  </div>
                  <p className="vacancy-department">{vacancy.department}</p>
                </div>

                <div className="vacancy-info">
                  <div className="info-item">
                    <MapPin size={16} className="info-icon" />
                    <span>{vacancy.location}</span>
                  </div>
                  <div className="info-item">
                    <Briefcase size={16} className="info-icon" />
                    <span>{vacancy.experience}</span>
                  </div>
                </div>

                <p className="vacancy-description">{vacancy.description}</p>

                <div className="vacancy-skills">
                  {vacancy.skills.map((skill, idx) => (
                    <span key={idx} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>

                <motion.button
                  className="btn btn-primary vacancy-btn"
                  onClick={() => handleApply(vacancy)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Подать заявку
                  <ArrowRight size={18} />
                </motion.button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Vacancies;
