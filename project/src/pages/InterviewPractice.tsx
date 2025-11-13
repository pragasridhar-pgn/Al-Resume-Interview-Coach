import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { Send, PlayCircle, StopCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Message {
  role: 'interviewer' | 'candidate';
  content: string;
}

const jobRoles = ['Software Engineer', 'Product Manager', 'Data Scientist', 'Marketing Manager', 'Sales Representative'];
const difficulties = ['Easy', 'Medium', 'Hard'];

const interviewQuestions: Record<string, string[]> = {
  'Software Engineer': [
    'Tell me about yourself and your experience in software development.',
    'Can you explain a challenging technical problem you solved recently?',
    'How do you approach code reviews and ensure code quality?',
    'What\'s your experience with agile methodologies?',
  ],
  'Product Manager': [
    'Tell me about yourself and your product management experience.',
    'How do you prioritize features for a product roadmap?',
    'Describe a time when you had to make a difficult product decision.',
    'How do you gather and incorporate user feedback?',
  ],
  'Data Scientist': [
    'Tell me about yourself and your background in data science.',
    'What machine learning algorithms are you most familiar with?',
    'How do you handle missing or inconsistent data?',
    'Describe a data science project you\'re proud of.',
  ],
  'Marketing Manager': [
    'Tell me about yourself and your marketing experience.',
    'How do you measure the success of a marketing campaign?',
    'What\'s your approach to digital marketing strategy?',
    'Describe a successful campaign you led.',
  ],
  'Sales Representative': [
    'Tell me about yourself and your sales experience.',
    'How do you handle rejection from potential clients?',
    'What\'s your approach to building relationships with clients?',
    'Describe your most successful sale.',
  ],
};

export default function InterviewPractice() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobRole, setJobRole] = useState('Software Engineer');
  const [difficulty, setDifficulty] = useState('Medium');
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const startInterview = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    const { data } = await supabase
      .from('interview_sessions')
      .insert([
        {
          user_id: user.id,
          job_role: jobRole,
          difficulty,
          messages: [],
        },
      ])
      .select()
      .single();

    if (data) {
      setSessionId(data.id);
    }

    const welcomeMessage: Message = {
      role: 'interviewer',
      content: `Hello! I'll be conducting your ${jobRole} interview today. This will be a ${difficulty.toLowerCase()} level interview. Let's begin with the first question: ${interviewQuestions[jobRole][0]}`,
    };

    setMessages([welcomeMessage]);
    setIsActive(true);
    setQuestionIndex(0);
  };

  const endInterview = async () => {
    if (sessionId && user) {
      const score = Math.floor(Math.random() * 30) + 70;
      const feedback = `Great job! You demonstrated strong communication skills and relevant experience. Keep working on providing more specific examples with quantifiable results.`;

      await supabase
        .from('interview_sessions')
        .update({
          messages,
          score,
          feedback,
          completed_at: new Date().toISOString(),
        })
        .eq('id', sessionId);

      const finalMessage: Message = {
        role: 'interviewer',
        content: `Thank you for completing the interview! Your score: ${score}/100. ${feedback}`,
      };

      setMessages((prev) => [...prev, finalMessage]);
    }

    setTimeout(() => {
      setIsActive(false);
      setMessages([]);
      setQuestionIndex(0);
      setSessionId(null);
    }, 5000);
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const candidateMessage: Message = { role: 'candidate', content: input };
    const updatedMessages = [...messages, candidateMessage];
    setMessages(updatedMessages);
    setInput('');

    if (sessionId) {
      await supabase
        .from('interview_sessions')
        .update({ messages: updatedMessages })
        .eq('id', sessionId);
    }

    setTimeout(() => {
      const nextIndex = questionIndex + 1;
      const questions = interviewQuestions[jobRole];

      if (nextIndex < questions.length) {
        const interviewerMessage: Message = {
          role: 'interviewer',
          content: questions[nextIndex],
        };
        const newMessages = [...updatedMessages, interviewerMessage];
        setMessages(newMessages);
        setQuestionIndex(nextIndex);

        if (sessionId) {
          supabase
            .from('interview_sessions')
            .update({ messages: newMessages })
            .eq('id', sessionId);
        }
      } else {
        const followUpMessage: Message = {
          role: 'interviewer',
          content: "That's interesting. Can you elaborate on that with a specific example?",
        };
        const newMessages = [...updatedMessages, followUpMessage];
        setMessages(newMessages);

        if (sessionId) {
          supabase
            .from('interview_sessions')
            .update({ messages: newMessages })
            .eq('id', sessionId);
        }
      }
    }, 1500);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Interview Practice</h1>
          <p className="text-gray-600">Practice your interview skills with our intelligent AI interviewer</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Interview Settings</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Role</label>
                  <select
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    disabled={isActive}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {jobRoles.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    disabled={isActive}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {difficulties.map((diff) => (
                      <option key={diff} value={diff}>
                        {diff}
                      </option>
                    ))}
                  </select>
                </div>

                {!isActive ? (
                  <button
                    onClick={startInterview}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Start Interview
                  </button>
                ) : (
                  <button
                    onClick={endInterview}
                    className="w-full bg-red-500 text-white font-semibold py-3 rounded-lg hover:bg-red-600 transition-all flex items-center justify-center"
                  >
                    <StopCircle className="w-5 h-5 mr-2" />
                    End Interview
                  </button>
                )}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Tips:</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Take your time to think before answering</li>
                  <li>• Use the STAR method for behavioral questions</li>
                  <li>• Be specific with examples</li>
                  <li>• Show enthusiasm and confidence</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl flex flex-col h-[600px]">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-t-2xl">
                <h2 className="text-white text-xl font-bold">
                  {isActive ? `Interview in Progress - ${jobRole}` : 'Interview Simulation'}
                </h2>
                {isActive && (
                  <p className="text-blue-100 text-sm mt-1">Difficulty: {difficulty}</p>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <PlayCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p>Configure your interview settings and click "Start Interview" to begin</p>
                    </div>
                  </div>
                ) : (
                  messages.map((message, index) => (
                    <div
                      key={index}
                      className={`flex ${message.role === 'candidate' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-4 rounded-lg ${
                          message.role === 'candidate'
                            ? 'bg-blue-500 text-white rounded-br-none'
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm font-semibold mb-1">
                          {message.role === 'candidate' ? 'You' : 'Interviewer'}
                        </p>
                        <p className="leading-relaxed">{message.content}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {isActive && (
                <div className="p-6 border-t border-gray-200">
                  <div className="flex space-x-4">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Type your answer..."
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleSend}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
