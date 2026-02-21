import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Send, MessageSquare, Settings, CheckCircle, XCircle, Volume2, VolumeX } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Interview.css';

const Interview = () => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<{ role: 'ai' | 'user' | 'model', text: string }[]>([
        { role: 'model', text: "Hello! I'm your AI Interviewer. Please select an interview type to begin." }
    ]);
    const [inputText, setInputText] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [interviewType, setInterviewType] = useState('General');
    const [started, setStarted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [feedback, setFeedback] = useState<any>(null);
    const [isMuted, setIsMuted] = useState(false);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognitionRef = useRef<any>(null);

    // Text-to-Speech function
    const speak = (text: string) => {
        if (isMuted || !('speechSynthesis' in window)) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1; // Normal speed
        utterance.pitch = 1;

        // Optional: Select a specific voice if available (e.g., Google US English)
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice = voices.find(v => v.name.includes('Google US English')) || voices[0];
        if (preferredVoice) utterance.voice = preferredVoice;

        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    };

    // Auto-speak new AI messages
    useEffect(() => {
        const lastMessage = messages[messages.length - 1];
        if (lastMessage && (lastMessage.role === 'model' || lastMessage.role === 'ai') && started) {
            speak(lastMessage.text);
        }
    }, [messages, started, isMuted]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            stopSpeaking();
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, []);

    const startInterview = (type: string) => {
        setInterviewType(type);
        setStarted(true);
        setFeedback(null);
        const introMsg = `Starting ${type} Interview. I'm ready when you are. Tell me about yourself.`;
        setMessages([
            { role: 'model', text: introMsg }
        ]);
        // speak(introMsg); // Handled by useEffect now
    };

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const currentInput = inputText;
        const newHistory = [...messages, { role: 'user' as const, text: currentInput }];

        setMessages(newHistory);
        setInputText('');
        stopSpeaking(); // Stop AI if it's still talking when user interrupts

        try {
            const history = messages.map(m => ({
                role: m.role === 'ai' ? 'model' : (m.role === 'model' ? 'model' : 'user'),
                parts: [{ text: m.text }]
            }));

            const response = await api.chat(currentInput, history, interviewType);

            if (response && response.text) {
                setMessages(prev => [...prev, { role: 'model', text: response.text }]);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const endInterview = async () => {
        if (!confirm("Are you sure you want to end the interview?")) return;
        stopSpeaking();
        setLoading(true);
        try {
            const history = messages.map(m => ({
                role: m.role === 'ai' ? 'model' : (m.role === 'model' ? 'model' : 'user'),
                text: m.text
            }));

            const res = await fetch('http://localhost:5000/api/interview/end', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    user_id: user?.id || 1, // Fallback ID
                    history: history,
                    type: interviewType
                })
            });
            const data = await res.json();
            setFeedback(data);
        } catch (error) {
            console.error("Failed to end interview", error);
        } finally {
            setLoading(false);
            setStarted(false);
        }
    };

    const toggleMic = () => {
        if (isListening) {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            setIsListening(false);
            return;
        }

        if (!('webkitSpeechRecognition' in window)) {
            alert("Speech recognition not supported in this browser.");
            return;
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const SpeechRecognition = (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
            stopSpeaking(); // Stop AI speech when user starts talking
        };

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInputText(transcript);
            // Optional: Auto-send could be enabled here
            // handleSend(transcript); 
        };

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        recognition.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    if (feedback) {
        return (
            <div className='container interview-container'>
                <div className="feedback-card animate-fade-in">
                    <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>Interview Feedback</h2>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <span style={{ fontSize: '3rem', fontWeight: 'bold', color: feedback.score >= 70 ? '#22c55e' : '#eab308' }}>
                            {feedback.score}
                        </span>
                        <span style={{ fontSize: '1.5rem', color: '#64748b' }}>/100</span>
                    </div>

                    <div className="feedback-section">
                        <h3><CheckCircle size={20} color="#22c55e" style={{ marginRight: '0.5rem' }} /> Strengths</h3>
                        <ul>
                            {feedback.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>

                    <div className="feedback-section">
                        <h3><XCircle size={20} color="#ef4444" style={{ marginRight: '0.5rem' }} /> Areas for Improvement</h3>
                        <ul>
                            {feedback.areas_for_improvement?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>

                    <div className="feedback-section">
                        <h3>Overall Feedback</h3>
                        <p>{feedback.overall_feedback}</p>
                    </div>

                    <button className="btn btn-primary" onClick={() => { setStarted(false); setFeedback(null); }} style={{ marginTop: '2rem', width: '100%' }}>
                        Start New Interview
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='container interview-container'>
            {!started ? (
                <div className="mode-selection animate-fade-in">
                    <h2>Choose Interview Mode</h2>
                    <div className="mode-grid">
                        <button className="mode-card" onClick={() => startInterview('Technical')}>
                            <Settings size={32} style={{ marginBottom: '1rem', color: '#0ea5e9' }} />
                            <h3>Technical</h3>
                            <p>Coding, System Design, and CS Fundamentals.</p>
                        </button>
                        <button className="mode-card" onClick={() => startInterview('Behavioral')}>
                            <MessageSquare size={32} style={{ marginBottom: '1rem', color: '#8b5cf6' }} />
                            <h3>Behavioral</h3>
                            <p>Leadership, conflict resolution, and soft skills.</p>
                        </button>
                        <button className="mode-card" onClick={() => startInterview('HR')}>
                            <Mic size={32} style={{ marginBottom: '1rem', color: '#f43f5e' }} />
                            <h3>HR</h3>
                            <p>Culture fit, salary negotiation, and strengths.</p>
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="interview-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span className="mode-badge">{interviewType} Interview</span>
                            <button onClick={() => {
                                const newState = !isMuted;
                                setIsMuted(newState);
                                if (newState) stopSpeaking();
                            }} className="btn-icon" title={isMuted ? "Unmute AI" : "Mute AI"}>
                                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            </button>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button onClick={endInterview} className="btn-sm btn-danger" disabled={loading}>
                                {loading ? 'Ending...' : 'End Interview'}
                            </button>
                            <button onClick={() => { setStarted(false); stopSpeaking(); }} className="btn-sm btn-outline">
                                Cancel
                            </button>
                        </div>
                    </div>

                    <div className='chat-window'>
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message ${msg.role === 'model' || msg.role === 'ai' ? 'ai' : 'user'}`}>
                                <div className='message-avatar'>
                                    {msg.role === 'model' || msg.role === 'ai' ? <MessageSquare size={20} /> : <div className='user-avatar'>You</div>}
                                </div>
                                <div className='message-bubble'>
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className='input-area'>
                        <button onClick={toggleMic} className={`mic-btn ${isListening ? 'active' : ''}`}>
                            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        </button>
                        <input
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder='Type your answer...'
                            className='chat-input'
                        />
                        <button onClick={handleSend} className='send-btn'>
                            <Send size={20} />
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Interview;
