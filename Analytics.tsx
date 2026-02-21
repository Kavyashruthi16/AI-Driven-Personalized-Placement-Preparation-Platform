
import React, { useState, useEffect } from 'react';
import './Analytics.css';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Trophy, TrendingUp, Activity, Award, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Analytics = () => {
    const { user } = useAuth();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            fetchAnalytics(user.id);
        }
    }, [user]);

    const fetchAnalytics = async (userId: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/analytics/${userId}`);
            const result = await res.json();
            setData(result);
        } catch (error) {
            console.error("Failed to load analytics", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="analytics-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
                <div className="animate-spin" style={{ fontSize: '2rem' }}>📊</div>
            </div>
        );
    }

    if (!data) return <div className="analytics-container">No data available.</div>;

    return (
        <div className="analytics-container">
            <header className="analytics-header">
                <div>
                    <h1 style={{ margin: 0, fontSize: '2rem' }}>Performance Analytics</h1>
                    <p style={{ opacity: 0.9, marginTop: '0.5rem' }}>Track your progress and celebrate milestones.</p>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Trophy size={24} color="#fcd34d" />
                        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{data.counts?.coding_problems || 0} Problems Solved</span>
                    </div>
                </div>
            </header>

            {/* Key Metrics Overview */}
            <div className="stat-overview">
                <div className="overview-card">
                    <div className="overview-value">{data.counts?.coding_problems || 0}</div>
                    <div className="overview-label">Coding Problems</div>
                </div>
                <div className="overview-card">
                    <div className="overview-value">{data.counts?.interviews || 0}</div>
                    <div className="overview-label">Mock Interviews</div>
                </div>
                <div className="overview-card">
                    <div className="overview-value">
                        {data.aptitude && data.aptitude.length > 0
                            ? data.aptitude[data.aptitude.length - 1].score
                            : '-'}
                    </div>
                    <div className="overview-label">Latest Aptitude Score</div>
                </div>
                <div className="overview-card">
                    <div className="overview-value" style={{ color: '#22c55e' }}>
                        {data.coding && data.coding.length > 0
                            ? data.coding[data.coding.length - 1].level
                            : '-'}
                    </div>
                    <div className="overview-label">Coding Proficiency</div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="chart-grid">
                {/* Aptitude Progression */}
                <div className="chart-card">
                    <div className="chart-title">
                        <TrendingUp size={20} color="#4f46e5" />
                        Aptitude Score Progression
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.aptitude}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} activeDot={{ r: 8 }} name="Aptitude Score" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Coding Progression */}
                <div className="chart-card">
                    <div className="chart-title">
                        <Activity size={20} color="#8b5cf6" />
                        Coding Proficiency Trend
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={data.coding}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Legend />
                                <Line type="monotone" dataKey="level" stroke="#8b5cf6" strokeWidth={3} name="Proficiency Level" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Interview Ratings */}
                <div className="chart-card" style={{ gridColumn: '1 / -1' }}>
                    <div className="chart-title">
                        <Calendar size={20} color="#0ea5e9" />
                        Mock Interview Performance
                    </div>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.interviews}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 12 }} />
                                <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px' }} />
                                <Legend />
                                <Bar dataKey="score" fill="#0ea5e9" radius={[4, 4, 0, 0]} name="Interview Score" barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Milestones */}
            <div className="milestones-section">
                <div className="chart-title">
                    <Award size={24} color="#f59e0b" />
                    Achieved Milestones
                </div>
                {data.milestones && data.milestones.length > 0 ? (
                    <div className="milestone-list">
                        {data.milestones.map((m: string, i: number) => (
                            <div key={i} className="milestone-badge animate-slide-in" style={{ animationDelay: `${i * 0.1}s` }}>
                                <Trophy size={16} />
                                {m}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p style={{ color: '#64748b', fontStyle: 'italic' }}>Keep practicing to unlock your first milestone!</p>
                )}
            </div>
        </div>
    );
};

export default Analytics;
