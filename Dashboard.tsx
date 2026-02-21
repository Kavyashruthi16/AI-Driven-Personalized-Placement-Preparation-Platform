import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Trophy, Flame, BarChart2 } from 'lucide-react';
import './Dashboard.css';

import { useAuth } from '../context/AuthContext';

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

interface CategoryProgress {
    completed: number;
    total: number;
}

const Dashboard = () => {
    const [today, setToday] = useState<DayPlan | null>(null);
    const [completedTasks, setCompletedTasks] = useState<string[]>([]);
    const [streak, setStreak] = useState(0);
    const [xp, setXp] = useState(0);
    const [level, setLevel] = useState(1);
    const [readiness, setReadiness] = useState(0);
    const [progress, setProgress] = useState<Record<string, CategoryProgress> | null>(null);
    const [nudge, setNudge] = useState<string>("");
    const [quests, setQuests] = useState<any[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        if (user?.id) {
            fetchDashboardData(user.id);
            fetchNudge(user.id);
            fetchQuests(user.id);
        }
    }, [user]);

    const fetchNudge = async (userId: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/nudge/${userId}`);
            const data = await res.json();
            if (data.nudge) setNudge(data.nudge);
        } catch (error) {
            console.error("Failed to fetch nudge", error);
        }
    }

    const fetchQuests = async (userId: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/quests/${userId}`);
            const data = await res.json();
            if (data.quests) setQuests(data.quests);
        } catch (error) {
            console.error("Failed to fetch quests", error);
        }
    }

    const fetchDashboardData = async (userId: number) => {
        try {
            const res = await fetch(`http://localhost:5000/api/dashboard/${userId}`);
            const data = await res.json();

            if (data.stats) {
                setStreak(data.stats.streak || 0);
                setXp(data.stats.total_xp || 0);
                setLevel(data.stats.current_level || 1);
            }
            if (data.completed_tasks) {
                setCompletedTasks(data.completed_tasks);
            }
            if (data.today) {
                // If the backend returns the new format directly or needs mapping
                setToday(data.today);
            }
            if (data.readiness !== undefined) {
                setReadiness(data.readiness);
            }
            if (data.progress) {
                setProgress(data.progress);
            }
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        }
    };

    const handleTaskComplete = async (taskDesc: string, type: string, dayNumber: number = 1) => {
        if (completedTasks.includes(taskDesc)) return;

        // Optimistic update
        setCompletedTasks(prev => [...prev, taskDesc]);
        setXp(prev => prev + 10);

        if (!user?.id) return;
        try {
            const res = await fetch('http://localhost:5000/api/progress/complete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id: user.id, task: taskDesc, type: type, day_number: dayNumber })
            });
            const data = await res.json();
            if (data.streak !== undefined) setStreak(data.streak);

            // Refresh quests to show progress
            fetchQuests(user.id);

            if (data.quest_updates && data.quest_updates.length > 0) {
                alert(data.quest_updates.join('\n')); // Simple notification
            }

        } catch (error) {
            console.error(error);
        }
    };

    if (!user) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    // Helper to render task item
    const renderTaskItem = (type: string, detail: TaskDetail | undefined) => {
        if (!detail) return null;
        const taskKey = `${type}: ${detail.desc}`; // unique identifier logic
        const isCompleted = completedTasks.includes(detail.desc) || completedTasks.includes(taskKey);

        // Map type to route
        const routeMap: Record<string, string> = {
            'aptitude': '/practice/aptitude',
            'coding': '/practice/coding',
            'cs': '/practice/cs',
            'communication': '/practice/communication'
        };

        return (
            <li className='task-item' style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div>
                        <p style={{ fontWeight: 600, textDecoration: isCompleted ? 'line-through' : 'none', color: isCompleted ? '#94a3b8' : '#1e293b' }}>
                            <span style={{ textTransform: 'capitalize', color: '#6366f1' }}>{type}</span>: {detail.desc}
                        </p>
                        <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Estimated time: {detail.time}</p>
                    </div>
                </div>
                {!isCompleted && (
                    <Link
                        to={routeMap[type] || '/dashboard'}
                        className='btn btn-sm btn-outline'
                        onClick={() => handleTaskComplete(detail.desc, type, today?.day_number)}
                    >
                        Start
                    </Link>
                )}
                {isCompleted && (
                    <span style={{ color: '#10b981', fontWeight: 600, fontSize: '0.85rem' }}>Completed</span>
                )}
            </li>
        );
    };

    return (
        <div className='container'>
            <header className="dashboard-header">
                <div className="header-content">
                    <h1>Welcome back, {user.name || 'Aspiring Pro'}!</h1>
                    <p>Level {level} • {xp} XP</p>
                </div>
                <div className="streak-badge">
                    <Flame size={24} fill="#ea580c" />
                    <span>{streak} Day Streak</span>
                </div>
            </header>

            {/* Daily Quests Section */}
            {quests.length > 0 && (
                <section className="quests-section">
                    <h2 className="section-title">
                        <Trophy size={20} color="#f59e0b" /> Daily Quests
                    </h2>
                    <div className="quests-grid">
                        {quests.map((quest) => (
                            <div key={quest.id} className={`quest-card ${quest.is_completed ? 'completed' : ''}`}>
                                <div className="quest-info">
                                    <span className="quest-desc">{quest.description}</span>
                                    <span className="quest-progress">
                                        {quest.is_completed ? 'Completed' : `${quest.current_count} / ${quest.target_count}`}
                                    </span>
                                </div>
                                <div className={`quest-xp ${quest.is_completed ? 'earned' : ''}`}>
                                    +{quest.reward_xp} XP
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {nudge && (
                <div className="nudge-banner">
                    <div className="nudge-icon">
                        <Trophy size={20} color="white" />
                    </div>
                    <span className="nudge-text">{nudge}</span>
                </div>
            )}

            <div className='dashboard-grid'>
                {/* Daily Plan */}
                <div className='stat-card' style={{ gridColumn: 'span 2' }}>
                    <div className='stat-header'>
                        <span className='stat-title'>Today's Mission (Day {today?.day_number || 1})</span>
                        <Calendar size={20} color="#0ea5e9" />
                    </div>

                    {today && today.tasks ? (
                        <ul className='task-list' style={{ listStyle: 'none', padding: 0 }}>
                            {renderTaskItem('aptitude', today.tasks.aptitude)}
                            {renderTaskItem('coding', today.tasks.coding)}
                            {renderTaskItem('cs', today.tasks.cs)}
                            {renderTaskItem('communication', today.tasks.communication)}
                        </ul>
                    ) : (
                        <p style={{ color: '#64748b', padding: '1rem' }}>No plan generated yet. Take the assessment or check your roadmap.</p>
                    )}

                    {today && (
                        <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                            <button className='btn btn-primary' onClick={() => alert("Starting full sequence - Feature coming soon!")}>
                                Start all in sequence
                            </button>
                        </div>
                    )}
                </div>

                {/* Readiness */}
                <div className='stat-card' style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div className='stat-header' style={{ width: '100%' }}>
                        <span className='stat-title'>Readiness</span>
                        <Trophy size={20} color="#facc15" />
                    </div>
                    <div className='progress-circle' style={{ background: `conic-gradient(var(--primary) ${readiness}%, #f1f5f9 0)` }}>
                        <div className='progress-inner'>
                            <span>{readiness}%</span>
                        </div>
                    </div>
                </div>

                {/* New Analytics & Quick Links */}
                <div className='stat-card' style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className='stat-header'>
                        <span className='stat-title'>Quick Actions</span>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <Link to="/analytics" style={{ flex: 1, minWidth: '150px', padding: '1rem', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', color: 'white', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', transition: 'transform 0.2s', boxShadow: '0 4px 6px -1px rgba(99, 102, 241, 0.4)' }}>
                            <BarChart2 size={24} />
                            <span style={{ marginTop: '0.5rem', fontWeight: 600 }}>View Analytics</span>
                        </Link>
                        <Link to="/roadmap" style={{ flex: 1, minWidth: '150px', padding: '1rem', background: 'white', color: '#1e293b', border: '1px solid #e2e8f0', borderRadius: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
                            <Calendar size={24} color="#0ea5e9" />
                            <span style={{ marginTop: '0.5rem', fontWeight: 600 }}>Update Roadmap</span>
                        </Link>
                    </div>
                </div>

                {/* Progress Overview (New) */}
                <div className='stat-card' style={{ gridColumn: 'span 3' }}>
                    <div className='stat-header'>
                        <span className='stat-title'>Topic Progress</span>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Completed / Total</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        {progress && Object.entries(progress).map(([key, value]) => (
                            <div key={key}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ textTransform: 'capitalize', fontWeight: 500, color: '#334155' }}>{key}</span>
                                    <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 600 }}>
                                        {Math.round((value.total > 0 ? value.completed / value.total : 0) * 100)}%
                                    </span>
                                </div>
                                <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{
                                        width: `${value.total > 0 ? (value.completed / value.total) * 100 : 0}%`,
                                        height: '100%',
                                        background: key === 'aptitude' ? '#3b82f6' :
                                            key === 'coding' ? '#8b5cf6' :
                                                key === 'cs' ? '#10b981' : '#f59e0b',
                                        transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)'
                                    }} />
                                </div>
                                <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>
                                    {value.completed} / {value.total} Tasks
                                </div>
                            </div>
                        ))}
                        {!progress && <p style={{ color: '#94a3b8' }}>No progress data available yet.</p>}
                    </div>
                </div>

                {/* Quick Links */}
                <div className='stat-card' style={{ gridColumn: 'span 3', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    {/* New Analytics Link */}
                    <Link to="/analytics" className='btn btn-primary' style={{ flex: 1, textAlign: 'center', minWidth: '200px', background: 'linear-gradient(135deg, #0ea5e9, #3b82f6)' }}>
                        View Detailed Analytics
                    </Link>
                    <Link to="/roadmap" className='btn btn-primary' style={{ flex: 1, textAlign: 'center', minWidth: '200px', background: 'linear-gradient(135deg, #8b5cf6, #d946ef)' }}>
                        View Personalized Roadmap
                    </Link>
                    <Link to="/assessment" className='btn btn-outline' style={{ flex: 1, textAlign: 'center', minWidth: '200px' }}>
                        Retake Assessment
                    </Link>
                    <Link to="/assessment/result" className='btn btn-outline' style={{ flex: 1, textAlign: 'center', minWidth: '200px', borderColor: '#22c55e', color: '#15803d' }}>
                        View Analysis
                    </Link>
                    <Link to="/career-advisor" className='btn btn-outline' style={{ flex: 1, textAlign: 'center', minWidth: '200px' }}>
                        AI Career Advisor
                    </Link>
                    <Link to="/backup-plan" className='btn btn-outline' style={{ flex: 1, textAlign: 'center', minWidth: '200px' }}>
                        Generate Backup Plan
                    </Link>
                    <Link to="/interview" className='btn btn-primary' style={{ flex: 1, textAlign: 'center', minWidth: '200px' }}>
                        Start AI Interview
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
