import { useState, useEffect } from 'react';
import { Building, CheckCircle, AlertOctagon, Loader } from 'lucide-react';
import './Jobs.css';

interface Job {
    title: string;
    company: string;
    type: string;
    match_score: number;
    missing_skills: string[];
    checklist: string[];
}

const Jobs = () => {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const userProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
                // Use default if no profile
                const payload = {
                    dream_role: userProfile.dreamRole || 'Software Engineer',
                    skills: userProfile.skills || ['React', 'JavaScript']
                };

                const response = await fetch('http://localhost:5000/api/jobs', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();
                if (data.jobs) {
                    setJobs(data.jobs);
                } else if (data.error) {
                    setError(data.error);
                }
            } catch (err) {
                console.error(err);
                setError('Failed to fetch job recommendations.');
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, []);

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'score-high';
        if (score >= 60) return 'score-med';
        return 'score-low';
    };

    return (
        <div className="container jobs-container">
            <header className="page-header">
                <h1>Career Opportunities</h1>
                <p>Curated job roles and internships based on your profile and skills.</p>
            </header>

            {loading ? (
                <div className="loading-state">
                    <Loader className="animate-spin" size={40} color="var(--primary)" />
                    <p>AI is finding the best matches for you...</p>
                </div>
            ) : error ? (
                <div className="error-message">
                    <AlertOctagon size={24} /> {error}
                </div>
            ) : (
                <div className="jobs-grid">
                    {jobs.map((job, index) => (
                        <div key={index} className="job-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="job-header">
                                <div>
                                    <h2 className="job-title">{job.title}</h2>
                                    <div className="company-info">
                                        <Building size={16} />
                                        <span>{job.company}</span>
                                        <span className="job-type tag">{job.type}</span>
                                    </div>
                                </div>
                                <div className={`match-badge ${getScoreColor(job.match_score)}`}>
                                    {job.match_score}% Match
                                </div>
                            </div>

                            <div className="job-section">
                                <h3>Missing Skills</h3>
                                <div className="skill-tags">
                                    {job.missing_skills.map((skill, i) => (
                                        <span key={i} className="skill-tag missing">{skill}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="job-section">
                                <h3>Prep Checklist</h3>
                                <ul className="checklist">
                                    {job.checklist.map((item, i) => (
                                        <li key={i}>
                                            <CheckCircle size={14} className="check-icon" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            <button className="btn btn-primary apply-btn">
                                Prepare & Apply
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Jobs;
