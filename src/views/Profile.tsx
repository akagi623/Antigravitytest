import { motion } from 'framer-motion';
import { MOCK_USER, MOCK_CLUBS } from '../data/mockData';
import { Settings, Edit3, Briefcase, Mail, Heart, Building2 } from 'lucide-react';

const Profile = () => {
    const joinedClubs = MOCK_CLUBS.filter(club => MOCK_USER.clubs.includes(club.id));

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="profile-view"
        >
            <header className="header" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>プロフィール</h1>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="glass" style={{ padding: '0.6rem', borderRadius: '12px', border: 'none' }}>
                        <Settings size={20} color="var(--text-muted)" />
                    </button>
                </div>
            </header>

            <div style={{ padding: '0 1rem', marginBottom: '6rem' }}>
                <div className="card glass" style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                    <div style={{ position: 'relative', width: '100px', height: '100px', margin: '0 auto 1.5rem' }}>
                        <img
                            src={MOCK_USER.avatar}
                            alt={MOCK_USER.name}
                            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '4px solid white', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                        />
                        <button style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '50%', padding: '6px', cursor: 'pointer', boxShadow: '0 2px 10px rgba(99, 102, 241, 0.3)' }}>
                            <Edit3 size={14} />
                        </button>
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>{MOCK_USER.name}</h2>
                    <p style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.5rem' }}>{MOCK_USER.company}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', textAlign: 'left', background: 'rgba(0,0,0,0.02)', padding: '1rem', borderRadius: '16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                            <Briefcase size={16} color="var(--text-muted)" />
                            <span>{MOCK_USER.department}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                            <Mail size={16} color="var(--text-muted)" />
                            <span>{MOCK_USER.email}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                            <Building2 size={16} color="var(--text-muted)" />
                            <span>渋谷フューチャータワー 12F</span>
                        </div>
                    </div>
                </div>

                <section className="section" style={{ marginTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', paddingLeft: '0.5rem' }}>自己紹介</h3>
                    <div className="card glass" style={{ padding: '1rem' }}>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.95rem' }}>{MOCK_USER.bio}</p>
                    </div>
                </section>

                <section className="section" style={{ marginTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', paddingLeft: '0.5rem' }}>参加中の部活動</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {joinedClubs.map(club => (
                            <div key={club.id} className="card glass" style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <img src={club.image} alt={club.name} style={{ width: '50px', height: '50px', borderRadius: '12px', objectFit: 'cover' }} />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontSize: '1rem', margin: 0 }}>{club.name}</h4>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{club.memberCount} 人が参加中</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="section" style={{ marginTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', paddingLeft: '0.5rem' }}>興味・関心</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingLeft: '0.5rem' }}>
                        {MOCK_USER.interests.map(interest => (
                            <span
                                key={interest}
                                className="glass"
                                style={{ padding: '6px 16px', borderRadius: '100px', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600, border: '1px solid rgba(99, 102, 241, 0.2)' }}
                            >
                                {interest}
                            </span>
                        ))}
                    </div>
                </section>
            </div>
        </motion.div>
    );
};

export default Profile;
