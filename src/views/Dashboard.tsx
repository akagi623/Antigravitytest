import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db, auth } from '../lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { MOCK_BUILDING } from '../data/mockData';
import { MapPin, Bell, Users, Bookmark, X, Calendar, Clock, ChevronRight, Database, Loader2 } from 'lucide-react';
import { seedDatabase } from '../seed';

const Dashboard = () => {
    const [selectedEvent, setSelectedEvent] = useState<any>(null);
    const [events, setEvents] = useState<any[]>([]);
    const [clubs, setClubs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Anonymous Login
        signInAnonymously(auth).catch(console.error);

        // 2. Fetch Events
        const eventsQuery = query(collection(db, 'events'), orderBy('createdAt', 'desc'), limit(5));
        const unsubscribeEvents = onSnapshot(eventsQuery, (snapshot) => {
            const eventData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setEvents(eventData);
        });

        // 3. Fetch Clubs
        const clubsQuery = query(collection(db, 'clubs'), limit(10));
        const unsubscribeClubs = onSnapshot(clubsQuery, (snapshot) => {
            const clubData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setClubs(clubData);
            setLoading(false);
        });

        return () => {
            unsubscribeEvents();
            unsubscribeClubs();
        };
    }, []);

    if (loading) {
        return (
            <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
                <Loader2 className="animate-spin" size={32} color="var(--primary)" />
                <p style={{ color: 'var(--text-muted)' }}>データを読み込み中...</p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="dashboard"
        >
            <div className="hero-banner" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80)' }}>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <p style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>
                        <MapPin size={14} /> {MOCK_BUILDING.name}
                    </p>
                    <h1 style={{ color: 'white', fontSize: '2rem', fontWeight: 800 }}>Office Hive</h1>
                    <p style={{ color: 'rgba(255,255,255,0.8)' }}>Firebase連動ダッシュボード</p>

                    <button
                        onClick={seedDatabase}
                        className="glass"
                        style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px', padding: '0.4rem 0.8rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)', border: 'none', borderRadius: '100px' }}
                    >
                        <Database size={12} />
                        データを再同期
                    </button>
                </div>
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', zIndex: 20 }}>
                    <div className="glass" style={{ padding: '0.5rem', borderRadius: '50%', color: 'white' }}>
                        <Bell size={20} />
                    </div>
                </div>
            </div>

            <section className="section" style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', marginBottom: '1rem' }}>
                    <h2 style={{ margin: 0 }}>注目のイベント</h2>
                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>すべて見る</span>
                </div>

                <div style={{ padding: '0 0.5rem' }}>
                    {events.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>イベントがありません</p>}
                    {events.map((event) => (
                        <motion.div
                            key={event.id}
                            whileHover={{ y: -4 }}
                            className="card glass card-with-img"
                            style={{ marginBottom: '1.5rem', cursor: 'pointer' }}
                            onClick={() => setSelectedEvent(event)}
                        >
                            <img src={event.image} alt={event.title} className="card-img-top" />
                            <div className="card-body">
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--primary)', background: 'rgba(99, 102, 241, 0.1)', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>
                                        {event.type}
                                    </span>
                                </div>
                                <h3>{event.title}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                                    <p style={{ fontSize: '0.85rem' }}>{event.club} · {event.time}</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                        <Users size={14} /> {event.attendees}
                                    </div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                    <p style={{ fontSize: '0.8rem' }}>📍 {event.location}</p>
                                    <Bookmark size={18} color="var(--text-muted)" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="section" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', marginBottom: '1rem' }}>
                    <h2 style={{ margin: 0 }}>注目のサークル</h2>
                    <span style={{ color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 600 }}>すべて見る</span>
                </div>

                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '0 1.5rem 1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {clubs.map((club) => (
                        <motion.div
                            key={club.id}
                            whileHover={{ scale: 1.02 }}
                            className="card glass"
                            style={{ flex: '0 0 200px', padding: 0, overflow: 'hidden', borderRadius: '20px' }}
                        >
                            <img src={club.image} alt={club.name} style={{ width: '100%', height: '120px', objectFit: 'cover' }} />
                            <div style={{ padding: '1rem' }}>
                                <h4 style={{ margin: '0 0 0.5rem', fontSize: '0.95rem', fontWeight: 700 }}>{club.name}</h4>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                    <Users size={12} />
                                    <span>{club.memberCount} メンバー</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div style={{ flex: '0 0 100px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div className="glass" style={{ width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}>
                            <ChevronRight size={24} color="var(--primary)" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section" style={{ padding: '0 1rem', marginBottom: '6rem' }}>
                <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary), #818cf8)', color: 'white', textAlign: 'center', padding: '2rem 1.5rem' }}>
                    <h2 style={{ color: 'white' }}>新しい部活を始めませんか？</h2>
                    <p style={{ color: 'rgba(255,255,255,0.9)', marginTop: '0.5rem' }}>
                        あなたの「好き」が、ビルをクリエイティブな場所に変えます。
                    </p>
                    <button className="btn-primary" style={{ background: 'white', color: 'var(--primary)', marginTop: '1.5rem', width: '100%', maxWidth: '200px' }}>
                        部活動を作成
                    </button>
                </div>
            </section>

            {/* Event Detail Modal */}
            <AnimatePresence>
                {selectedEvent && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="modal-overlay"
                            onClick={() => setSelectedEvent(null)}
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="modal-content glass"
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

                                <div style={{ marginTop: '2rem' }}>
                                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>詳細</h3>
                                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>{selectedEvent.description}</p>
                                </div>

                                <div style={{ marginTop: '2.5rem', display: 'flex', gap: '12px' }}>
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

export default Dashboard;
