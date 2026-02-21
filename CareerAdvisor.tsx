import { useState, useEffect } from 'react';
import './CareerAdvisor.css';

import { useAuth } from '../context/AuthContext';

const CareerAdvisor = () => {
    const { user } = useAuth();
    const [advice, setAdvice] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchAdvice = async () => {
            if (!user?.id) return;
            setLoading(true);
            try {
                const response = await fetch(`http://localhost:5000/api/career-advice/${user.id}`);
                const data = await response.json();
                setAdvice(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdvice();
    }, [user]);

    if (loading) return <div className="advisor-container">Loading your personalized career path...</div>;
    if (!advice) return <div className="advisor-container">No advice found. Please complete your profile and assessment first.</div>;

    return (
        <div className="advisor-container">
            <h1>AI Career Advisor</h1>

            <div className="section">
                <h2>Best Fit Roles</h2>
                <div className="card-grid">
                    {advice.best_fit_roles?.map((role: any, idx: number) => (
                        <div key={idx} className="card">
                            <h3>{role.title}</h3>
                            <p>Match: {role.match_score}%</p>
                            <p>{role.reason}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="section">
                <h2>Salary Expectations</h2>
                <p className="highlight">{advice.salary_expectations}</p>
            </div>

            <div className="section">
                <h2>Upskilling Plan</h2>
                <ul>
                    {advice.upskilling_plan?.map((step: string, idx: number) => (
                        <li key={idx}>{step}</li>
                    ))}
                </ul>
            </div>

            <div className="section">
                <h2>Company Match</h2>
                <div className="match-grid">
                    {Object.entries(advice.company_match_score || {}).map(([company, score]: [string, any]) => (
                        <div key={company} className="match-item">
                            <span>{company}</span>
                            <div className="progress-bar">
                                <div className="progress" style={{ width: `${score}%` }}></div>
                            </div>
                            <span>{score}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CareerAdvisor;
