import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Chatbot.css';

const MOCK_ANSWERS = [
  { keywords: ['visa', 'passport', 'document'], answer: "For international travel, ensure your passport is valid for at least 6 months. Visa requirements vary heavily by destination. Always check the official consulate website before booking!" },
  { keywords: ['pack', 'bring', 'clothes'], answer: "Pack light and layer up! Always bring comfortable walking shoes, a universal power adapter, and essential medications. If you're going to a beach destination, reef-safe sunscreen is a must." },
  { keywords: ['cheap', 'budget', 'discount', 'affordable'], answer: "To save money, try booking flights on Tuesdays or Wednesdays. Also, check out our Deals section or monitor the 'Smart Search' engine for Trending packages that drop in price!" },
  { keywords: ['weather', 'season', 'rain', 'sun'], answer: "Weather is tricky! Generally, shoulder seasons (Spring/Fall) offer the best balance of good weather and fewer crowds. Where are you heading?" },
  { keywords: ['hotel', 'stay', 'accommodation'], answer: "You can find all our premium verified stays in the Hotels tab. Don't forget, you can sort them by 'Highest Rated' to see what other travelers loved!" },
  { keywords: ['flight', 'airline', 'ticket', 'baggage'], answer: "Flight details like baggage allowance depend heavily on the airline (Economy vs First Class). Basic Economy often only allows one personal item." },
  { keywords: ['cancel', 'refund', 'change'], answer: "You can easily cancel or reschedule your flights and hotels directly from your Profile > My Bookings menu. Make sure to check the specific 24-hour refund policies!" },
  { keywords: ['hello', 'hi', 'hey'], answer: "Hello! I'm Aura, your Tripsphere Travel Assistant. How can I help you plan your dream vacation today?" },
];

const getBotResponse = (msg) => {
  const lowerMsg = msg.toLowerCase();
  for (let rule of MOCK_ANSWERS) {
    if (rule.keywords.some(kw => lowerMsg.includes(kw))) {
      return rule.answer;
    }
  }
  return "That's a great question! While I don't have a specific answer for that right now, our support team at help@tripsphere.com would be happy to assist you, or you can search for local guides in the 'Experts' tab.";
};

const Chatbot = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: t('chatbotWelcome') }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    
    const query = input;
    setInput('');

    // Simulate thinking delay
    setTimeout(() => {
      const botReply = { sender: 'bot', text: getBotResponse(query) };
      setMessages(prev => [...prev, botReply]);
    }, 800);
  };

  return (
    <div className="chatbot-wrapper">
      {!isOpen && (
        <button className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          🤖
        </button>
      )}

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <h3 className="title-font">🤖 {t('aiGuide')}</h3>
            <button onClick={() => setIsOpen(false)}>×</button>
          </div>
          
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Ask me anything..." 
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <button type="submit" disabled={!input.trim()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
