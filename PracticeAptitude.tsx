import React, { useState, useEffect } from 'react';
import './PracticeAptitude.css';
import { Clock, CheckCircle2, AlertCircle, BarChart, ChevronRight, RotateCcw } from 'lucide-react';

const questions = [
    { id: 1, question: "What is the probability of getting a sum of 7 when two dice are thrown?", options: ["1/6", "1/12", "1/36", "5/36"], answer: "1/6", topic: "Probability" },
    { id: 2, question: "If A can do a piece of work in 10 days and B in 15 days, in how many days can they complete it together?", options: ["6 days", "8 days", "5 days", "7.5 days"], answer: "6 days", topic: "Time & Work" },
    { id: 3, question: "A train 240 m long passes a pole in 24 seconds. How long will it take to pass a platform 650 m long?", options: ["65 sec", "89 sec", "100 sec", "150 sec"], answer: "89 sec", topic: "Trains" },
    { id: 4, question: "The average of first 50 natural numbers is?", options: ["25.30", "25.5", "25.00", "12.25"], answer: "25.5", topic: "Average" },
    { id: 5, question: "If selling price is doubled, the profit triples. Find the profit percent.", options: ["66.66", "100", "120", "150"], answer: "100", topic: "Profit & Loss" },
    { id: 6, question: "A man buys a cycle for Rs. 1400 and sells it at a loss of 15%. What is the selling price?", options: ["Rs. 1090", "Rs. 1160", "Rs. 1190", "Rs. 1202"], answer: "Rs. 1190", topic: "Profit & Loss" },
    { id: 7, question: "Two numbers are in ratio 5:4. If they differ by 10, what are the numbers?", options: ["40, 50", "50, 40", "30, 40", "50, 60"], answer: "50, 40", topic: "Ratio" },
    { id: 8, question: "Find sum of all odd numbers between 100 and 200.", options: ["6200", "7500", "3750", "2500"], answer: "7500", topic: "Number System" }
];

const PracticeAptitude: React.FC = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [showResult, setShowResult] = useState(false);
    const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes in seconds
    const [aiAnalysis, setAiAnalysis] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (timeLeft > 0 && !showResult) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0) {
            finishTest();
        }
    }, [timeLeft, showResult]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);
    };

    const finishTest = async () => {
        setShowResult(true);
        setLoading(true);
        try {
            // Calculate mock breakdown
            // In a real app, track performance per topic
            const breakdown = {
                "Probability": "1/1",
                "Time & Work": "1/1",
                "General": `${score}/${questions.length}`
            };

            const res = await fetch('http://localhost:5000/api/practice/aptitude/result', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ total: questions.length, score: score, breakdown: breakdown })
            });
            const data = await res.json();
            setAiAnalysis(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (selectedOption === questions[currentQuestion].answer) {
            setScore(score + 1);
        }

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
        } else {
            finishTest();
        }
    };

    if (showResult) {
        return (
            <div className="practice-container">
                <div className="practice-card">
                    <div className="score-display">
                        <div className="score-circle" style={{ '--score-pct': `${(score / questions.length) * 100}%` } as React.CSSProperties}>
                            <div className="score-inner">
                                <span className="score-number">{Math.round((score / questions.length) * 100)}%</span>
                                <span className="score-label">Score</span>
                            </div>
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0' }}>Practice Complete!</h2>
                        <p style={{ color: 'var(--text-muted)' }}>You answered {score} out of {questions.length} questions correctly.</p>
                    </div>

                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                            <div className="animate-spin" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>⏳</div>
                            <p>Analyzing performance with AI...</p>
                        </div>
                    ) : (
                        aiAnalysis && (
                            <div className="ai-feedback-card animate-fade-in">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                                    <BarChart size={20} />
                                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>AI Tutor Feedback</h3>
                                </div>

                                <p style={{ fontStyle: 'italic', color: '#475569', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                                    "{aiAnalysis.message}"
                                </p>

                                {aiAnalysis.weak_topics && aiAnalysis.weak_topics.length > 0 && (
                                    <div className="feedback-section">
                                        <span className="feedback-label">Focus Areas</span>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                            {aiAnalysis.weak_topics.map((topic: string, i: number) => (
                                                <span key={i} className="weak-tag">
                                                    <AlertCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />
                                                    {topic}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="feedback-section">
                                    <span className="feedback-label">Recommended Next Step</span>
                                    <div style={{ background: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)', display: 'flex', alignItems: 'start', gap: '0.75rem' }}>
                                        <CheckCircle2 color="var(--success)" size={20} style={{ marginTop: '2px' }} />
                                        <span style={{ color: 'var(--text-main)' }}>{aiAnalysis.next_steps}</span>
                                    </div>
                                </div>
                            </div>
                        )
                    )}

                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                        <button onClick={() => window.location.reload()} className="btn btn-outline" style={{ gap: '0.5rem' }}>
                            <RotateCcw size={18} /> Retry Test
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const q = questions[currentQuestion];
    const progressPct = ((currentQuestion + 1) / questions.length) * 100;

    return (
        <div className="practice-container">
            <div className="practice-card">
                {/* Header */}
                <header className="practice-header">
                    <div>
                        <h1 className="practice-title">
                            Aptitude Practice
                        </h1>
                        <p className="practice-subtitle">Topic: Mixed Bag • {questions.length} Questions</p>
                    </div>
                    <div className={`timer-badge ${timeLeft < 60 ? 'low-time' : ''}`}>
                        <Clock size={16} />
                        {formatTime(timeLeft)}
                    </div>
                </header>

                {/* Progress Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>Question {currentQuestion + 1} of {questions.length}</span>
                    <span>{Math.round(progressPct)}%</span>
                </div>
                <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${progressPct}%` }}></div>
                </div>

                {/* Question Section */}
                <div className="problem-statement animate-slide-in" key={currentQuestion}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem', color: '#1e293b' }}>
                        {currentQuestion + 1}. {q.question}
                    </h3>

                    <div className="options-grid">
                        {q.options.map((opt, idx) => (
                            <button
                                key={idx}
                                className={`option-btn ${selectedOption === opt ? 'selected' : ''}`}
                                onClick={() => handleOptionClick(opt)}
                            >
                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{
                                        width: '24px', height: '24px', borderRadius: '50%', border: '1px solid #cbd5e1',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: '600',
                                        background: selectedOption === opt ? 'var(--primary)' : 'transparent',
                                        color: selectedOption === opt ? 'white' : '#64748b',
                                        borderColor: selectedOption === opt ? 'var(--primary)' : '#cbd5e1'
                                    }}>
                                        {String.fromCharCode(65 + idx)}
                                    </span>
                                    {opt}
                                </span>
                                {selectedOption === opt && <CheckCircle2 size={18} color="var(--primary)" />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Actions */}
                <div className="nav-actions">
                    <button
                        className="btn btn-primary"
                        onClick={handleNext}
                        disabled={!selectedOption}
                        style={{ paddingLeft: '2rem', paddingRight: '2rem' }}
                    >
                        {currentQuestion === questions.length - 1 ? "Finish Test" : "Next Question"}
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PracticeAptitude;
