
import './Footer.css';
import { Rocket } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
                    <Rocket size={20} color="#8b5cf6" />
                    <span className="brand-text">PrepPath.ai</span>
                </div>
                <div className="footer-nav">
                    <a href="/features" className="footer-link">Features</a>
                    <a href="/pricing" className="footer-link">Pricing</a>
                    <a href="/about" className="footer-link">About Us</a>
                    <a href="/contact" className="footer-link">Contact</a>
                </div>
                <div className="copyright">
                    <p>&copy; 2024 PrepPath.ai. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
