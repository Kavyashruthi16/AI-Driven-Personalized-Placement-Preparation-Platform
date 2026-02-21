import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import './AIChatbotWidget.css';

const AIChatbotWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: string, text: string }[]>([
        { role: 'ai', text: 'Ask me how I’ll help you crack placements.' }
    ]);
    const [input, setInput] = useState('');

    const toggleOpen = () => setIsOpen(!isOpen);

    const handleSend = () => {
        if (!input.trim()) return;

        setMessages(prev => [...prev, { role: 'user', text: input }]);
        const userMsg = input;
        setInput('');

        // Mock response for landing page demo
        setTimeout(() => {
            let aiResponse = "I can create a personalized study plan for you. Sign up to get started!";
            if (userMsg.toLowerCase().includes('help') || userMsg.toLowerCase().includes('how')) {
                aiResponse = "I can guide you through a personalized roadmap. Take a 10 minute skill scan to get started.";
            } else if (userMsg.toLowerCase().includes('assessment')) {
                aiResponse = "Our baseline assessment covers Aptitude, Coding, CS, and Communication. It takes about 20 minutes.";
            } else if (userMsg.toLowerCase().includes('price') || userMsg.toLowerCase().includes('free')) {
                aiResponse = "The platform is currently free for early access students!";
            }
            setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
        }, 1000);
    };

    return (
        <div className="chatbot-widget">
            {!isOpen && (
                <button className="chatbot-toggle" onClick={toggleOpen}>
                    <MessageSquare size={24} />
                    <span className="tooltip">Need help?</span>
                </button>
            )}

            {isOpen && (
                <div className="chatbot-window">
                    <div className="chatbot-header">
                        <span style={{ fontWeight: 600 }}>PrepPath AI Assistant</span>
                        <button onClick={toggleOpen} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                            <X size={18} />
                        </button>
                    </div>
                    <div className="chatbot-messages">
                        {messages.map((msg, idx) => (
                            <div key={idx} className={`message ${msg.role}`}>
                                {msg.text}
                            </div>
                        ))}
                    </div>
                    <div className="chatbot-input">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Type a question..."
                        />
                        <button onClick={handleSend} disabled={!input}>
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AIChatbotWidget;
