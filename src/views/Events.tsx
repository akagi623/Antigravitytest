import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MOCK_EVENTS } from '../data/mockData';
import { MapPin, Users, Bookmark, X, Calendar, Clock, Filter } from 'lucide-react';

const Events = () => {
    const [selectedEvent, setSelectedEvent] = useState<any>(null);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="events-view"
        >
            <header className="header" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>イベント</h1>
                <button className="glass" style={{ padding: '0.6rem', borderRadius: '12px', border: 'none' }}>
                    <Filter size={20} color="var(--primary)" />
                </button>
            </header>

            <div style={{ padding: '0 1rem' }}>
                <div className="section">
                    {MOCK_EVENTS.map((event) => (
                        <motion.div
                            key={event.id}
                            whileHover={{ y: -4 }}
                            className="card glass card-with-img"
                            style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
                            onClick={() => setSelectedEvent(event)}
                        >
                            <img src={event.image} alt={event.title} className="card-img-top" style={{ height: '140px' }} />
                            <div className="card-body">
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.65rem', color: 'var(--primary)', background: 'rgba(99, 102, 241, 0.1)', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                        {event.type}
                                    </span>
                                </div>
                                <h3 style={{ fontSize: '1.1rem' }}>{event.title}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{event.club} · {event.time}</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                                        <Users size={12} /> {event.attendees}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Event Detail Modal (Reusing logic for consistency) */}
            <AnimatePresence>
                {selectedEvent && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="modal-overlay"
                            style={{ zIndex: 1000 }}
                            onClick={() => setSelectedEvent(null)}
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="modal-content glass"
                            style={{ zIndex: 1001 }}
                        >
                            <div className="modal-handle" />
                            <button
                                className="modal-close"
                                onClick={() => setSelectedEvent(null)}
                            >
                                <X size={20} />
                            </button>

                            <img src={selectedEvent.image} alt={selectedEvent.title} className="modal-hero" />

                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', background: 'rgba(99, 102, 241, 0.1)', padding: '4px 12px', borderRadius: '100px', fontWeight: 'bold' }}>
                                        {selectedEvent.type}
                                    </span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.05)', padding: '4px 12px', borderRadius: '100px' }}>
                                        {selectedEvent.club}
                                    </span>
                                </div>

                                <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>{selectedEvent.title}</h2>

                                <div className="info-grid">
                                    <div className="info-item">
                                        <Calendar size={18} color="var(--primary)" />
                                        <div>
                                            <p className="info-label">日程</p>
                                            <p className="info-value">本日開催</p>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <Clock size={18} color="var(--primary)" />
                                        <div>
                                            <p className="info-label">時間</p>
                                            <p className="info-value">{selectedEvent.time}</p>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <MapPin size={18} color="var(--primary)" />
                                        <div>
                                            <p className="info-label">場所</p>
                                            <p className="info-value">{selectedEvent.location}</p>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <Users size={18} color="var(--primary)" />
                                        <div>
                                            <p className="info-label">参加者</p>
                                            <p className="info-value">{selectedEvent.attendees}名が参加予定</p>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ marginTop: '2rem', marginBottom: '8rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>詳細</h3>
                                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{selectedEvent.description}</p>
                                </div>

                                <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '1.5rem', background: 'white', borderTop: '1px solid var(--border)', display: 'flex', gap: '12px' }}>
                                    <button className="btn-primary" style={{ flex: 1, padding: '1rem' }}>参加を申し込む</button>
                                    <button className="glass" style={{ padding: '1rem', borderRadius: '16px' }}>
                                        <Bookmark size={20} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Events;
