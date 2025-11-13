import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { FileText, MessageSquare, Layout, BarChart3, Upload, PlayCircle } from 'lucide-react';
import { supabase, Resume, InterviewSession } from '../lib/supabase';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [interviews, setInterviews] = useState<InterviewSession[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchResumes();
      fetchInterviews();
    }
  }, [user]);

  const fetchResumes = async () => {
    const { data } = await supabase
      .from('resumes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);

    if (data) {
      setResumes(data);
    }
  };

  const fetchInterviews = async () => {
    const { data } = await supabase
      .from('interview_sessions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);

    if (data) {
      setInterviews(data);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
          <p className="text-gray-600">Here's your career development dashboard</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div
            onClick={() => navigate('/resume-analyzer')}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Resume Analyzer</h3>
            <p className="text-gray-600 text-sm mb-4">Upload and analyze your resume</p>
            <div className="text-blue-600 font-semibold text-sm">Upload Resume →</div>
          </div>

          <div
            onClick={() => navigate('/interview-practice')}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <PlayCircle className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Interview Practice</h3>
            <p className="text-gray-600 text-sm mb-4">Practice with AI interviewer</p>
            <div className="text-blue-600 font-semibold text-sm">Start Interview →</div>
          </div>

          <div
            onClick={() => navigate('/templates')}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer transform hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Layout className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Templates</h3>
            <p className="text-gray-600 text-sm mb-4">Browse resume templates</p>
            <div className="text-blue-600 font-semibold text-sm">View Templates →</div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Progress</h3>
            <p className="text-gray-600 text-sm mb-4">Track your improvement</p>
            <div className="text-2xl font-bold text-blue-600">{resumes.length + interviews.length}</div>
            <div className="text-gray-600 text-xs">Total activities</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Resumes</h2>
              <FileText className="w-6 h-6 text-blue-600" />
            </div>

            {resumes.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No resumes uploaded yet</p>
                <button
                  onClick={() => navigate('/resume-analyzer')}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
                >
                  Upload Your First Resume
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {resumes.map((resume) => (
                  <div key={resume.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">{resume.title}</h3>
                        <p className="text-sm text-gray-600">
                          Score: <span className="font-semibold text-blue-600">{resume.analysis_score}/100</span>
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(resume.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Interview Sessions</h2>
              <MessageSquare className="w-6 h-6 text-blue-600" />
            </div>

            {interviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 mb-4">No interview practice sessions yet</p>
                <button
                  onClick={() => navigate('/interview-practice')}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all"
                >
                  Start Your First Interview
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {interviews.map((interview) => (
                  <div key={interview.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-900">{interview.job_role}</h3>
                        <p className="text-sm text-gray-600">
                          {interview.difficulty} • {interview.completed_at ? 'Completed' : 'In Progress'}
                        </p>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(interview.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
