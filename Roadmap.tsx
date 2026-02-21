import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { RefreshCw, Map } from 'lucide-react';
import './Roadmap.css';

interface TaskDetail {
    desc: string;
    time: string;
}

interface DayPlan {
    day_number: number;
    theme: string;
    tasks: {
        aptitude: TaskDetail;
        coding: TaskDetail;
        cs: TaskDetail;
        communication: TaskDetail;
    };
}

interface WeekPlan {
    days: DayPlan[];
}

interface StudyPlan {
    weeks: WeekPlan[];
    readiness_score: number;
}

const Roadmap = () => {
    const { user } = useAuth();
    const [plan, setPlan] = useState<StudyPlan | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (user?.id) {
            fetchPlan(user.id);
        }
    }, [user]);

    const fetchPlan = async (userId: number) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:5000/api/plan/${userId}`);
            if (res.ok) {
                const data = await res.json();
                setPlan(data);
            } else {
                setPlan(null);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const generatePlan = async () => {
        if (!user?.id) return;
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('http://localhost:5000/api/roadmap/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: user.id })
            });

            if (!res.ok) throw new Error("Failed to generate plan");

            const data = await res.json();
            setPlan(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loader"></div>
                <p>Curating your personalized path to success...</p>
                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>This uses AI to analyze your goals and skills.</p>
            </div>
        );
    }

    if (!plan) {
        return (
            <div className="roadmap-container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <Map size={64} color="#0ea5e9" style={{ marginBottom: '1rem' }} />
                <h1>Your Personalized Roadmap</h1>
                <p style={{ marginBottom: '2rem', color: '#64748b' }}>Get a tailored 6-week study plan based on your skills and dream role.</p>
                <button className="btn btn-primary" onClick={generatePlan} style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
                    Generate Roadmap
                </button>
                {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
            </div>
        );
    }

    return (
        <div className="roadmap-container">
            <header className="roadmap-header">
                <h1>Your AI Personalized Roadmap</h1>
                <p>Readiness Score: <span style={{ fontWeight: 'bold', color: '#0ea5e9' }}>{plan.readiness_score}%</span></p>
                <button onClick={generatePlan} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '1rem auto' }}>
                    <RefreshCw size={16} /> Regenerate Plan
                </button>
            </header>

            <div className="timeline">
                {plan.weeks && plan.weeks.map((week, idx) => (
                    <div key={idx} className={`week-container ${idx % 2 === 0 ? 'left' : 'right'}`}>
                        <div className="week-content">
                            <h2 className="week-title">Week {idx + 1}</h2>
                            <ul className="day-list">
                                {week.days && week.days.map((day, dIdx) => (
                                    <li key={dIdx} className="day-item">
                                        <div className="day-header">
                                            <span>Day {day.day_number}:</span> <span style={{ fontWeight: 'normal', fontSize: '0.9em', marginLeft: '0.5em' }}>{day.theme}</span>
                                        </div>
                                        <div className="day-tasks">
                                            {day.tasks && Object.entries(day.tasks).map(([type, detail]) => (
                                                <div key={type} style={{ fontSize: '0.8rem', marginTop: '0.25rem', display: 'flex', justifyContent: 'space-between' }}>
                                                    <span style={{ textTransform: 'capitalize', color: '#475569' }}>{type}:</span>
                                                    <span style={{ color: '#0f172a' }}>{(detail as TaskDetail).desc}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Roadmap;
