import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Trophy, CheckCircle, XCircle, Code, BookOpen, MessageSquare, Brain } from 'lucide-react';
import './AssessmentResult.css';

interface AssessmentData {
    id: number;
    aptitude_score: number;
    coding_score: number;
    cs_basics_score: number;
    communication_score: number;
    detailed_feedback: {
        aptitude: string;
        coding: string;
        cs: string;
        communication: string;
    };
    created_at: string;
}

const AssessmentResult = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [result, setResult] = useState<AssessmentData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResult = async () => {
            if (!user?.id) return;
            try {
                const res = await fetch(`http://localhost:5000/api/assessment/latest/${user.id}`);
                if (!res.ok) throw new Error('Failed to fetch results');
                const data = await res.json();
                setResult(data);
            } catch (err) {
                console.error(err);
                // navigate('/dashboard'); // Optionally redirect if no result
            } finally {
                setLoading(false);
            }
        };

        fetchResult();
    }, [user, navigate]);

    if (loading) return <div style={{ textAlign: 'center', marginTop: '4rem' }}>Loading Results...</div>;

    if (!result) return (
        <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h2>No Assessment Found</h2>
            <p>You haven't taken the baseline assessment yet.</p>
            <button className="btn btn-primary" onClick={() => navigate('/assessment')} style={{ marginTop: '1rem' }}>
                Take Assessment
            </button>
        </div>
    );

    const getScoreColor = (score: number) => {
        if (score >= 80) return '#22c55e'; // Green
        if (score >= 60) return '#3b82f6'; // Blue
        if (score >= 40) return '#eab308'; // Yellow
        return '#ef4444'; // Red
    };

    const overallScore = Math.round((result.aptitude_score + result.coding_score + result.cs_basics_score + result.communication_score) / 4);

    return (
        <div className="container result-container animate-fade-in">
            <div className="result-header">
                <h1>Assessment Analysis</h1>
                <p style={{ color: '#64748b' }}>Completed on {new Date(result.created_at).toLocaleDateString()}</p>
                <div style={{ marginTop: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', padding: '1rem 2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
                    <Trophy size={32} color={getScoreColor(overallScore)} />
                    <div style={{ textAlign: 'left' }}>
                        <div style={{ fontSize: '0.875rem', color: '#64748b' }}>Overall Score</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0f172a' }}>{overallScore}%</div>
                    </div>
                </div>
            </div>

            <div className="score-grid">
                <div className="score-card">
                    <div className="score-circle" style={{ background: getScoreColor(result.aptitude_score) }}>
                        {result.aptitude_score}%
                    </div>
                    <Brain size={24} style={{ marginBottom: '0.5rem', color: '#64748b' }} />
                    <h3>Aptitude</h3>
                </div>
                <div className="score-card">
                    <div className="score-circle" style={{ background: getScoreColor(result.coding_score) }}>
                        {result.coding_score}%
                    </div>
                    <Code size={24} style={{ marginBottom: '0.5rem', color: '#64748b' }} />
                    <h3>Coding</h3>
                </div>
                <div className="score-card">
                    <div className="score-circle" style={{ background: getScoreColor(result.cs_basics_score) }}>
                        {result.cs_basics_score}%
                    </div>
                    <BookOpen size={24} style={{ marginBottom: '0.5rem', color: '#64748b' }} />
                    <h3>CS Basics</h3>
                </div>
                <div className="score-card">
                    <div className="score-circle" style={{ background: getScoreColor(result.communication_score) }}>
                        {result.communication_score}%
                    </div>
                    <MessageSquare size={24} style={{ marginBottom: '0.5rem', color: '#64748b' }} />
                    <h3>Communication</h3>
                </div>
            </div>

            <div className="feedback-section">
                <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle size={24} color="#22c55e" /> Detailed Feedback
                </h2>
                <div className="feedback-grid">
                    <div className="feedback-item">
                        <h4><Brain size={18} /> Aptitude & Logic</h4>
                        <p>{result.detailed_feedback.aptitude || "No specific feedback provided."}</p>
                    </div>
                    <div className="feedback-item">
                        <h4><Code size={18} /> Coding Skills</h4>
                        <p>{result.detailed_feedback.coding || "No specific feedback provided."}</p>
                    </div>
                    <div className="feedback-item">
                        <h4><BookOpen size={18} /> Computer Science</h4>
                        <p>{result.detailed_feedback.cs || "No specific feedback provided."}</p>
                    </div>
                    <div className="feedback-item">
                        <h4><MessageSquare size={18} /> Communication</h4>
                        <p>{result.detailed_feedback.communication || "No specific feedback provided."}</p>
                    </div>
                </div>
            </div>

            <div className="action-buttons">
                <button className="btn btn-primary" onClick={() => navigate('/roadmap')}>
                    View Personalized Roadmap
                </button>
                <button className="btn btn-outline" onClick={() => navigate('/dashboard')}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default AssessmentResult;
