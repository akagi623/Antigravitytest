import { NavLink } from 'react-router-dom';
import { Home, Users, User, Calendar } from 'lucide-react';

const Navigation = () => {
    return (
        <nav className="nav-bar glass">
            <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Home size={24} />
                <span>ホーム</span>
            </NavLink>
            <NavLink to="/clubs" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Users size={24} />
                <span>部活動</span>
            </NavLink>
            <NavLink to="/events" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <Calendar size={24} />
                <span>イベント</span>
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                <User size={24} />
                <span>プロフ</span>
            </NavLink>
        </nav>
    );
};

export default Navigation;
