import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Route, GraduationCap, Mic, Target, TrendingUp } from 'lucide-react';
import './LandingPage.css';

import AIChatbotWidget from '../components/AIChatbotWidget';

const LandingPage = () => {
    return (
        <div className='container'>
            <AIChatbotWidget />
            <section className='hero'>
                <div style={{ marginBottom: '2rem', position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        zIndex: -1,
                        backgroundColor: 'rgba(99, 102, 241, 0.2)', // Indigo 500 equivalent
                        filter: 'blur(64px)',
                        width: '16rem',
                        height: '16rem',
                        borderRadius: '9999px',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                    }}></div>
                    <h1 className='hero-title-main'>
                        AI powered placement prep tailored just for you.
                    </h1>
                </div>

                <p className='hero-subtitle'>
                    Personalized roadmaps, skill assessments, and AI-powered mock interviews to land your dream job.
                </p>

                <div className='cta-group'>
                    <Link to='/assessment' className='btn btn-primary' style={{ textDecoration: 'none' }}>
                        <Sparkles size={20} />
                        Start Free Assessment
                    </Link>
                    <Link to='/signup' className='btn btn-outline' style={{ textDecoration: 'none' }}>
                        Login / Sign up
                    </Link>
                </div>
            </section>

            <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4f46e5', margin: 0 }}>10,000+</h3>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Students Placed</p>
                    </div>
                    <div style={{ width: '1px', height: '40px', background: '#e2e8f0' }}></div>
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981', margin: 0 }}>150%</h3>
                        <p style={{ color: '#64748b', fontSize: '0.875rem' }}>Average Package Increase</p>
                    </div>
                </div>

                <p style={{ color: '#64748b', marginBottom: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.875rem' }}>Trusted by students from</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap', opacity: 0.6, filter: 'grayscale(100%)' }}>
                    {/* Placeholders for logos */}
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>IIT Bombay</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>BITS Pilani</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>VIT</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>SRM</span>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>NIT Trichy</span>
                </div>
            </section>

            <section id="demo" style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>Experience the Future of Prep</h2>
                <div style={{
                    maxWidth: '800px',
                    margin: '0 auto',
                    aspectRatio: '16/9',
                    background: '#1e293b',
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    padding: '2rem'
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', width: '100%' }}>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px' }}>
                            <Mic size={32} style={{ marginBottom: '0.5rem', color: '#60a5fa' }} />
                            <p style={{ fontWeight: 600 }}>AI Mock Interview</p>
                            <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>Real-time voice feedback</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px' }}>
                            <Route size={32} style={{ marginBottom: '0.5rem', color: '#a78bfa' }} />
                            <p style={{ fontWeight: 600 }}>Personalized Roadmap</p>
                            <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>Weekly study plans</p>
                        </div>
                        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1rem', borderRadius: '8px' }}>
                            <Target size={32} style={{ marginBottom: '0.5rem', color: '#f472b6' }} />
                            <p style={{ fontWeight: 600 }}>Live Feedback</p>
                            <p style={{ fontSize: '0.75rem', opacity: 0.7 }}>Instant code analysis</p>
                        </div>
                    </div>
                    <div style={{ marginTop: '2rem' }}>
                        <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>* Interactive Demo Preview *</p>
                    </div>
                </div>
            </section>

            <div id='features' className='features-section'>
                <FeatureCard
                    icon={<Route size={28} color="#a78bfa" />}
                    title="Personalized Roadmap"
                    desc="AI generates a unique study plan based on your skills, dream role, and available time."
                />
                <FeatureCard
                    icon={<Target size={28} color="#f472b6" />}
                    title="Skill Gap Analysis"
                    desc="Identify weak areas with AI-powered aptitude and technical tests."
                />
                <FeatureCard
                    icon={<Mic size={28} color="#60a5fa" />}
                    title="AI Mock Interviews"
                    desc="Practice with our voice-enabled AI interviewer and get instant feedback."
                />
                <FeatureCard
                    icon={<TrendingUp size={28} color="#2dd4bf" />}
                    title="Progress Tracking"
                    desc="Visualize your improvement with daily streaks and readiness scores."
                />
                <FeatureCard
                    icon={<GraduationCap size={28} color="#facc15" />}
                    title="Resume Optimizer"
                    desc="Get ATS-friendly tips and an AI score for your resume instantly."
                />
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) => (
    <div className='feature-card'>
        <div className='icon-wrapper'>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#333' }}>{title}</h3>
        <p style={{ color: '#64748b' }}>{desc}</p>
    </div>
);

export default LandingPage;
