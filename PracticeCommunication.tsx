import React, { useState } from 'react';
import './Practice.css';
import { Mic, Square, Sparkles, CheckCircle } from 'lucide-react';

const PracticeCommunication: React.FC = () => {
    const [transcript, setTranscript] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);

    const toggleRecording = () => {
        if (isRecording) {
            setIsRecording(false);
            // Simulate AI transcription completion
            setTranscript("My greatest strength is my problem-solving ability. I deeply enjoy tackling complex challenges and finding efficient, scalable solutions. For example, in my last project, I optimized a database query that reduced load times by 40%.");
        } else {
            setIsRecording(true);
            setTranscript('');
            setFeedback(null);
        }
    };

    const analyzeResponse = () => {
        setAnalyzing(true);
        setTimeout(() => {
            setFeedback("Excellent clarity and confidence! You structured your answer well using the STAR method (Situation, Task, Action, Result). \n\nStrengths:\n- Clear articulation of the core skill.\n- Provided a specific, quantifiable example (40% reduction).\n\nSuggestion:\n- You could briefly mention how this strength aligns with the specific role you are applying for to make it even more relevant.");
            setAnalyzing(false);
        }, 1500);
    };

    return (
        <div className="comm-container">
            <header className="comm-header">
                <h1 className="comm-title">Communication Coach</h1>
                <p className="comm-subtitle">Master your interview presence with real-time AI feedback.</p>
            </header>

            <div className="comm-card">
                <div className="question-box">
                    <span className="question-label">Current Question</span>
                    <h2 className="question-text">"What is your greatest strength?"</h2>
                </div>

                <div className="recording-area">
                    <div className="mic-wrapper">
                        <button
                            className={`mic-button ${isRecording ? 'recording' : 'idle'}`}
                            onClick={toggleRecording}
                            title={isRecording ? "Stop Recording" : "Start Recording"}
                        >
                            {isRecording ? <Square size={32} fill="white" /> : <Mic size={32} />}
                        </button>
                    </div>
                    <p style={{ color: isRecording ? '#ef4444' : '#64748b', fontWeight: 500 }}>
                        {isRecording ? "Listening... (Click to stop)" : "Tap microphone to answer"}
                    </p>

                    <div className="transcript-box">
                        <textarea
                            className="transcript-editor"
                            value={transcript}
                            onChange={(e) => setTranscript(e.target.value)}
                            placeholder="Your transcript will appear here..."
                            disabled={isRecording}
                        />
                    </div>

                    <div className="action-bar">
                        <button
                            className="analyze-btn"
                            onClick={analyzeResponse}
                            disabled={!transcript || isRecording || analyzing}
                        >
                            {analyzing ? (
                                <>Analyzing...</>
                            ) : (
                                <><Sparkles size={18} /> Analyze Answer</>
                            )}
                        </button>
                    </div>
                </div>

                {feedback && (
                    <div className="feedback-card">
                        <div className="feedback-header">
                            <CheckCircle size={24} color="#166534" />
                            <span>AI Feedback Generated</span>
                        </div>
                        <div className="feedback-content" style={{ whiteSpace: 'pre-line' }}>
                            {feedback}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PracticeCommunication;
