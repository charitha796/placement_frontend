import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const InterviewPrep = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [questionCount, setQuestionCount] = useState(0);
    const [isInterviewCompleted, setIsInterviewCompleted] = useState(false);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    const MAX_QUESTIONS = 5;

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        // Initial AI message
        const initialGreet = async () => {
            setIsLoading(true);
            try {
                const res = await api.post('/ai/chat', { message: "Hello, I'm ready to start the mock interview." });
                setMessages([{ role: 'ai', text: res.data.response }]);
            } catch (err) {
                setMessages([{ role: 'ai', text: "Hello! I'm your AI Interviewer. How are you today? Let me know when you're ready to start." }]);
            } finally {
                setIsLoading(false);
            }
        };
        initialGreet();
    }, []);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim() || isLoading || isInterviewCompleted) return;

        const userMsg = input;
        setInput('');
        
        // Include previous messages as history (excluding the new one being added)
        const chatHistory = messages.map(msg => ({ role: msg.role === 'ai' ? 'assistant' : 'user', content: msg.text }));
        
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setIsLoading(true);

        try {
            const currentCount = questionCount + 1;
            setQuestionCount(currentCount);

            if (currentCount >= MAX_QUESTIONS) {
                setIsInterviewCompleted(true);
                // Send final evaluation prompt implicitly
                const finalPrompt = userMsg + "\n\n[SYSTEM] The candidate has answered 5 questions. The interview is now completed. Evaluate the candidate's performance based on their previous answers. Provide a short, concise, and easy-to-understand feedback in a few sentences, and give a score out of 10. Do not ask any more questions and do not write long paragraphs.";
                const response = await api.post('/ai/chat', { message: finalPrompt, history: chatHistory });
                setMessages(prev => [...prev, { role: 'ai', text: response.data.response }]);
            } else {
                const response = await api.post('/ai/chat', { message: userMsg, history: chatHistory });
                setMessages(prev => [...prev, { role: 'ai', text: response.data.response }]);
            }
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I'm having trouble connecting to the brain. Please try again later." }]);
            // Rollback count if API fails so they can retry
            setQuestionCount(prev => prev - 1);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="dashboard-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2rem' }}>
                <button 
                    onClick={() => navigate('/student')}
                    className="btn btn-secondary" 
                    style={{ width: 'auto', marginRight: '1rem' }}
                >
                    ← Back
                </button>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>AI Mock Interview</h1>
            </div>

            <div className="card" style={{ height: '500px', display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
                <div style={{ flex: 1, overflowY: 'auto', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {messages.map((msg, i) => (
                        <div key={i} style={{ 
                            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                            backgroundColor: msg.role === 'user' ? '#e2e8f0' : '#f1f1f1',
                            color: msg.role === 'user' ? '#000' : 'var(--text-color)',
                            padding: '1rem',
                            borderRadius: '1rem',
                            borderTopRightRadius: msg.role === 'user' ? '0' : '1rem',
                            borderTopLeftRadius: msg.role === 'ai' ? '0' : '1rem',
                            maxWidth: '80%',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                        }}>
                            {msg.text}
                        </div>
                    ))}
                    {isLoading && (
                        <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', fontStyle: 'italic' }}>AI is thinking...</div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSend} style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={isInterviewCompleted ? "Interview completed" : "Type your response..."}
                        className="form-control"
                        style={{ marginBottom: 0 }}
                        disabled={isLoading || isInterviewCompleted}
                    />
                    <button 
                        type="submit" 
                        className="btn btn-primary" 
                        style={{ width: '100px' }}
                        disabled={isLoading || !input.trim() || isInterviewCompleted}
                    >
                        Send
                    </button>
                </form>
            </div>
            
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <div>Powered by Hugging Face • Practice and improve your interview skills!</div>
                <div>Questions: {questionCount} / {MAX_QUESTIONS}</div>
            </div>
        </div>
    );
};

export default InterviewPrep;
