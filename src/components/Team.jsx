import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';
import adminStore, { subscribeToAdminChanges } from '../admin/store/adminStore';
import './Team.css';

function Team() {
    const [teamMembers, setTeamMembers] = useState([]);

    const loadData = () => {
        const team = adminStore.getTeam();
        setTeamMembers(team.sort((a, b) => (a.order || 0) - (b.order || 0)));
    };

    useEffect(() => {
        loadData();
        const unsub = subscribeToAdminChanges(loadData);
        return unsub;
    }, []);

    return (
        <section className="team-section" style={{ paddingTop: '150px' }}>
            <div className="container">
                <motion.div
                    className="team-header"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="team-title" style={{ fontSize: '2.5rem' }}>Наша команда</h2>
                    <p className="team-subtitle">
                        Эксперты-практики, ежедневно работающие над тем, чтобы предоставлять вам лучшие условия халяль-лизинга
                    </p>
                </motion.div>

                <div className="team-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '30px',
                    marginTop: '50px'
                }}>
                    {teamMembers.map((member, index) => {
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.06)' }}
                                style={{
                                    backgroundColor: '#FFF',
                                    borderRadius: '24px',
                                    padding: '40px 30px',
                                    textAlign: 'center',
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                                    border: '1px solid #F3F4F6',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#111', marginBottom: '5px' }}>
                                    {member.name}
                                </h3>
                                <p style={{ color: '#00A651', fontWeight: '600', fontSize: '0.95rem', marginBottom: '15px' }}>
                                    {member.position}
                                </p>
                                <p style={{ color: '#666', fontSize: '1rem', lineHeight: '1.6', marginBottom: '25px', minHeight: '50px' }}>
                                    "{member.bio}"
                                </p>

                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    gap: '12px',
                                    paddingTop: '20px',
                                    borderTop: '1px solid #F3F4F6'
                                }}>
                                    <a
                                        href={member.linkedin}
                                        style={{
                                            width: '40px', height: '40px',
                                            borderRadius: '50%', backgroundColor: '#F8F9FA',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: '#00A651', transition: 'all 0.2s'
                                        }}
                                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#00A651'; e.currentTarget.style.color = '#FFF'; }}
                                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#F8F9FA'; e.currentTarget.style.color = '#00A651'; }}
                                    >
                                        <Linkedin size={18} />
                                    </a>
                                    <a
                                        href={`mailto:${member.email}`}
                                        style={{
                                            width: '40px', height: '40px',
                                            borderRadius: '50%', backgroundColor: '#F8F9FA',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: '#00A651', transition: 'all 0.2s'
                                        }}
                                        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#00A651'; e.currentTarget.style.color = '#FFF'; }}
                                        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#F8F9FA'; e.currentTarget.style.color = '#00A651'; }}
                                    >
                                        <Mail size={18} />
                                    </a>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default Team;
