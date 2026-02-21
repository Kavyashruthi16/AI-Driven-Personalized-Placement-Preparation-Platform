import { useState, useEffect } from 'react';
import './BackupPlan.css';

import { useAuth } from '../context/AuthContext';

const BackupPlan = () => {
    const { user } = useAuth();
    const [plan, setPlan] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchPlan = async () => {
            if (!user?.id) return;
            setLoading(true);
            try {
                const response = await fetch(`http://localhost:5000/api/backup-plan/${user.id}`);
                const data = await response.json();
                setPlan(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchPlan();
    }, [user]);

    if (loading) return <div className="backup-container">Loading your personalized backup strategy...</div>;
    if (!plan) return <div className="backup-container">No backup plan available.</div>;

    return (
        <div className="backup-container">
            <h1>AI Backup Plan Generator</h1>
            <p className="subtitle">"There is always more than one path to success."</p>

            <div className="plan-section">
                <h2>Alternative Career Paths</h2>
                <ul className="alternatives-list">
                    {plan.alternative_paths?.map((path: string, i: number) => (
                        <li key={i}>{path}</li>
                    ))}
                </ul>
            </div>

            <div className="plan-section">
                <h2>Short-Term Options (Immediate Income)</h2>
                <div className="option-tags">
                    {plan.short_term_options?.map((opt: string, i: number) => (
                        <span key={i} className="tag">{opt}</span>
                    ))}
                </div>
            </div>

            <div className="timeline-container">
                <div className="timeline-block">
                    <h3>30-Day Survival Plan</h3>
                    <ul>
                        {plan.survival_plan_30_days?.map((task: string, i: number) => (
                            <li key={i}>{task}</li>
                        ))}
                    </ul>
                </div>
                <div className="timeline-block">
                    <h3>90-Day Upskilling Plan</h3>
                    <ul>
                        {plan.upskilling_plan_90_days?.map((task: string, i: number) => (
                            <li key={i}>{task}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default BackupPlan;
