import { motion } from 'framer-motion';
import { MOCK_CLUBS } from '../data/mockData';
import { Search, Plus, MapPin, Users } from 'lucide-react';

const Clubs = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="clubs-view"
        >
            <header className="header" style={{ padding: '1.5rem' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>部活動を探す</h1>
                <button className="glass" style={{ padding: '0.6rem', borderRadius: '50%', border: 'none' }}>
                    <Plus size={24} color="var(--primary)" />
                </button>
            </header>

            <div style={{ padding: '0 1rem' }}>
                <div className="glass" style={{ padding: '1rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                    <Search size={20} color="var(--text-muted)" />
                    <input
                        type="text"
                        placeholder="部活動や興味のあることを検索..."
                        style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '1rem' }}
                    />
                </div>

                <div className="club-grid">
                    {MOCK_CLUBS.map((club) => (
                        <motion.div
                            key={club.id}
                            whileHover={{ y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            className="card glass card-with-img"
                            style={{ marginBottom: '2rem' }}
                        >
                            <img src={club.image} alt={club.name} className="card-img-top" style={{ height: '200px' }} />
                            <div className="card-body">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', letterSpacing: '0.05em' }}>{club.category.toUpperCase()}</span>
                                        <h3 style={{ fontSize: '1.4rem', marginTop: '0.2rem' }}>{club.name}</h3>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', color: 'var(--text-muted)', background: 'rgba(0,0,0,0.05)', padding: '4px 10px', borderRadius: '20px' }}>
                                        <Users size={14} /> {club.memberCount}
                                    </div>
                                </div>

                                <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>{club.description}</p>

                                <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--primary)' }}>
                                        <MapPin size={14} />
                                        <span>{club.company}</span>
                                    </div>
                                    <button className="btn-primary" style={{ padding: '0.6rem 1.2rem', borderRadius: '12px' }}>詳細を見る</button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default Clubs;
