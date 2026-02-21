import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Rocket, FileText, Briefcase, Award, Settings, User, Cpu } from 'lucide-react';
import './Navbar.css';

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    const isActive = (path: string) => location.pathname === path ? 'nav-link active' : 'nav-link';

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="nav-brand">
                    <div className="brand-icon">
                        <Rocket size={24} />
                    </div>
                    <span className="brand-text">PrepPath.ai</span>
                </Link>

                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <div className={`nav-menu ${isOpen ? 'active' : ''} `}>
                    {!user ? (
                        <>
                            <Link to="/login" className="btn btn-outline" style={{ border: 'none' }} onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/signup" className="btn btn-primary" onClick={() => setIsOpen(false)}>Sign Up</Link>
                        </>
                    ) : (
                        <>
                            <Link to="/dashboard" className={isActive('/dashboard')} onClick={() => setIsOpen(false)}>
                                <Cpu className="nav-link-icon" /> Dashboard
                            </Link>
                            <Link to="/practice/coding" className={isActive('/practice/coding')} onClick={() => setIsOpen(false)}>
                                <Award className="nav-link-icon" /> Practice
                            </Link>
                            <Link to="/assessment" className={isActive('/assessment')} onClick={() => setIsOpen(false)}>
                                <FileText className="nav-link-icon" /> Assessment
                            </Link>
                            <Link to="/resume" className={isActive('/resume')} onClick={() => setIsOpen(false)}>
                                <FileText className="nav-link-icon" /> Resume
                            </Link>
                            <Link to="/settings" className={isActive('/settings')} onClick={() => setIsOpen(false)}>
                                <Settings className="nav-link-icon" /> Settings
                            </Link>
                            <Link to="/jobs" className={isActive('/jobs')} onClick={() => setIsOpen(false)}>
                                <Briefcase className="nav-link-icon" /> Jobs
                            </Link>
                            <button className="nav-link" onClick={() => { logout(); navigate('/login'); setIsOpen(false); }} style={{ background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                                <User className="nav-link-icon" /> Logout
                            </button>
                        </>
                    )}
                </div>
            </div>

        </nav>
    );
};

export default Navbar;
