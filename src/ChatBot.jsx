import React, { useState } from 'react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I am LoadMatch Assistant. Need help finding a return cargo or listing your fleet?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMsg]);

    // Simulated AI response (Replace with your Gemini/LLM endpoint later)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { 
          sender: 'bot', 
          text: `Thanks for asking! LoadMatch AI automatically matches trucks with return loads within a 15km detour radius.` 
        }
      ]);
    }, 800);

    setInput('');
  };

  return (
    <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1050 }}>
      {/* TOGGLE BUTTON */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          className="btn btn-primary rounded-circle p-3 shadow-lg fs-4 d-flex align-items-center justify-content-center"
          style={{ width: '60px', height: '60px' }}
        >
          💬
        </button>
      )}

      {/* CHAT WINDOW */}
      {isOpen && (
        <div className="card shadow-lg border-0" style={{ width: '320px', borderRadius: '12px' }}>
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center py-2">
            <h6 className="mb-0 fw-bold">🤖 LoadMatch AI Assistant</h6>
            <button 
              onClick={() => setIsOpen(false)} 
              className="btn-close btn-close-white btn-sm"
            ></button>
          </div>

          <div className="card-body overflow-auto p-3" style={{ height: '250px' }}>
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`d-flex mb-2 ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div 
                  className={`p-2 rounded-3 small ${
                    msg.sender === 'user' ? 'bg-primary text-white' : 'bg-light text-dark border'
                  }`}
                  style={{ maxWidth: '80%' }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} className="card-footer p-2 bg-white border-top">
            <div className="input-group">
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Ask something..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button className="btn btn-primary btn-sm" type="submit">
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}