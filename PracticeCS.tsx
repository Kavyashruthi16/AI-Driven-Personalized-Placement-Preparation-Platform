import React, { useState } from 'react';
import './Practice.css';
import { MessageSquare } from 'lucide-react';

const topics = [
    {
        id: 1,
        title: "Database Normalization",
        content: "Normalization is the process of organizing data in a database. It includes creating tables and establishing relationships between those tables according to rules designed both to protect the data and to make the database more flexible by eliminating redundancy and inconsistent dependency.",
        keyPoints: ["1NF: Atomic values", "2NF: No partial dependency", "3NF: No transitive dependency"]
    },
    {
        id: 2,
        title: "Operating Systems - Deadlock",
        content: "A deadlock is a situation in computing where two or more processes are each waiting for the other to release a resource, or more than two processes are waiting for resources in a circular chain.",
        keyPoints: ["Mutual Exclusion", "Hold and Wait", "No Preemption", "Circular Wait"]
    }
];

const PracticeCS: React.FC = () => {
    const [currentTopic, setCurrentTopic] = useState(0);
    // const [showChat, setShowChat] = useState(false); // Unused
    const [chatMessage, setChatMessage] = useState('');
    const [chatHistory, setChatHistory] = useState<{ role: string, text: string }[]>([]);

    const handleNext = () => {
        setCurrentTopic((prev) => (prev + 1) % topics.length);
        setChatHistory([]);
    };

    const handleSendMessage = async () => {
        if (!chatMessage.trim()) return;

        const currentMsg = { role: 'user', text: chatMessage };
        setChatHistory(prev => [...prev, currentMsg]);
        setChatMessage('');

        // Prepare history for API
        const history = chatHistory.map(m => ({
            role: m.role === 'ai' ? 'model' : 'user',
            parts: [{ text: m.text }]
        }));

        try {
            const res = await fetch('http://localhost:5000/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: `Context: Topic is ${topics[currentTopic].title}. User Question: ${chatMessage}`,
                    history: history,
                    type: 'Technical' // Reusing technical interview type or can add specific 'Tutor' handling in backend
                })
            });
            const data = await res.json();

            if (data.text) {
                setChatHistory(prev => [...prev, { role: 'ai', text: data.text }]);
            }
        } catch (err) {
            console.error(err);
            setChatHistory(prev => [...prev, { role: 'ai', text: "Sorry, I'm having trouble connecting to the server." }]);
        }
    };

    const topic = topics[currentTopic];

    return (
        <div className="practice-container">
            <header className="practice-header">
                <h1 className="practice-title">CS Fundamentals</h1>
                <p className="practice-subtitle">Master core concepts with AI Tutor.</p>
            </header>

            <div className="split-view">
                <div className="problem-statement">
                    <h2>{topic.title}</h2>
                    <p>{topic.content}</p>
                    <h3>Key Concepts:</h3>
                    <ul>
                        {topic.keyPoints.map((point, idx) => <li key={idx}>{point}</li>)}
                    </ul>

                    <button className="run-button" style={{ marginTop: '2rem' }} onClick={handleNext}>
                        Next Topic
                    </button>
                </div>

                <div className="editor-section">
                    <div className="editor-container" style={{ background: 'white', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ padding: '1rem', borderBottom: '1px solid #eee', background: '#f8f9fa', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={18} /> AI Tutor
                        </div>

                        <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', maxHeight: '400px' }}>
                            {chatHistory.length === 0 && <p style={{ color: '#999', textAlign: 'center' }}>Ask me anything about {topic.title}!</p>}
                            {chatHistory.map((msg, idx) => (
                                <div key={idx} style={{
                                    marginBottom: '1rem',
                                    textAlign: msg.role === 'user' ? 'right' : 'left'
                                }}>
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '0.5rem 1rem',
                                        background: msg.role === 'user' ? '#007bff' : '#eee',
                                        color: msg.role === 'user' ? 'white' : '#333',
                                        borderRadius: '12px'
                                    }}>
                                        {msg.text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div style={{ padding: '1rem', borderTop: '1px solid #eee', display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                className="auth-input"
                                style={{ flex: 1 }}
                                placeholder="Ask a doubt..."
                                value={chatMessage}
                                onChange={(e) => setChatMessage(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                            />
                            <button className="run-button" onClick={handleSendMessage} disabled={!chatMessage}>
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PracticeCS;
