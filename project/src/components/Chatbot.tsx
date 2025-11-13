import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface Message {
  role: 'user' | 'bot';
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', content: 'Hi! I\'m your AI Career Assistant. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages((prev) => [...prev, { role: 'bot', content: botResponse }]);
    }, 500);

    setInput('');
  };

  const getBotResponse = (question: string): string => {
    const q = question.toLowerCase();

    if (q.includes('resume') || q.includes('cv')) {
      return 'I can help you with resume optimization! Our AI Resume Analyzer checks your resume for ATS compatibility, keyword optimization, and formatting. Upload your resume in the Resume Analyzer section to get detailed feedback.';
    } else if (q.includes('interview')) {
      return 'Looking to practice interviews? Try our AI Interview Practice feature! It simulates real interview scenarios with intelligent follow-up questions based on your responses. You can choose different difficulty levels and job roles.';
    } else if (q.includes('price') || q.includes('cost')) {
      return 'We offer three plans: Basic (Free) for limited access, Professional ($29/month) for unlimited features, and Enterprise (Custom pricing) for teams. Check out our Pricing section for more details!';
    } else if (q.includes('template')) {
      return 'We have a gallery of professional resume templates optimized for different industries. Visit our Templates section to browse and download templates that suit your needs.';
    } else if (q.includes('job') || q.includes('career')) {
      return 'I can provide career guidance! Check our Blog section for tips on job searching, career development, and industry insights. You can also use our Resume Analyzer to improve your job application materials.';
    } else if (q.includes('hello') || q.includes('hi')) {
      return 'Hello! How can I assist you with your career today? I can help with resumes, interview prep, career advice, and more!';
    } else {
      return 'Great question! I can help you with resume analysis, interview preparation, career tips, and more. Try asking me about our services, pricing, or any career-related questions!';
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-t-2xl flex justify-between items-center">
            <div className="flex items-center">
              <MessageCircle className="w-6 h-6 text-white mr-2" />
              <h3 className="text-white font-semibold">Career Assistant</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white hover:bg-blue-700 rounded-full p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.role === 'user'
                      ? 'bg-blue-500 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-800 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <button
                onClick={handleSend}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
