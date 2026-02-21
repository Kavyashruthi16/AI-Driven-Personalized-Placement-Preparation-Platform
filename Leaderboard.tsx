import { useState, useEffect } from 'react';
import { Trophy, Medal, Crown } from 'lucide-react';
import './Leaderboard.css';

interface LeaderboardEntry {
    name: string;
    total_xp: number;
    current_level: number;
    streak: number;
}

const Leaderboard = () => {
    const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/leaderboard');
                const data = await res.json();
                setLeaders(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    const getRankIcon = (index: number) => {
        if (index === 0) return <Crown color="#eab308" size={24} />;
        if (index === 1) return <Medal color="#94a3b8" size={24} />;
        if (index === 2) return <Medal color="#b45309" size={24} />;
        return <span style={{ fontWeight: 'bold', width: '24px', textAlign: 'center' }}>{index + 1}</span>;
    };

    if (loading) return <div className="leaderboard-container">Loading rankings...</div>;

    return (
        <div className="leaderboard-container">
            <header className="leaderboard-header">
                <Trophy size={48} color="#eab308" />
                <h1>Global Leaderboard</h1>
                <p>See who's leading the race to their dream job!</p>
            </header>

            <div className="leaderboard-table">
                <div className="table-header">
                    <span>Rank</span>
                    <span>Student</span>
                    <span>Level</span>
                    <span>XP</span>
                </div>
                {leaders.map((entry, index) => (
                    <div key={index} className={`table-row rank-${index + 1}`}>
                        <div className="rank-col">{getRankIcon(index)}</div>
                        <div className="name-col">{entry.name}</div>
                        <div className="level-col">Lvl {entry.current_level}</div>
                        <div className="xp-col">{entry.total_xp} XP</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Leaderboard;
