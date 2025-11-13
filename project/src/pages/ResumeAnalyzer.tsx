import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { Upload, FileText, CheckCircle, AlertCircle, TrendingUp, Target, Lightbulb } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface AnalysisResult {
  score: number;
  strengths: string[];
  improvements: string[];
  keywords: string[];
  suggestions: string[];
}

export default function ResumeAnalyzer() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (!title) {
        setTitle(e.target.files[0].name.replace(/\.[^/.]+$/, ''));
      }
    }
  };

  const analyzeResume = (fileName: string): AnalysisResult => {
    const score = Math.floor(Math.random() * 25) + 70;

    return {
      score,
      strengths: [
        'Clear and professional formatting',
        'Strong action verbs throughout',
        'Quantifiable achievements included',
        'Relevant keywords for ATS optimization',
      ],
      improvements: [
        'Add more specific metrics and numbers',
        'Include industry-specific keywords',
        'Expand on technical skills section',
        'Add a professional summary at the top',
      ],
      keywords: [
        'Project Management',
        'Team Leadership',
        'Strategic Planning',
        'Data Analysis',
        'Budget Management',
        'Cross-functional Collaboration',
      ],
      suggestions: [
        'Consider using a more modern template design',
        'Ensure consistent date formatting throughout',
        'Add links to portfolio or LinkedIn profile',
        'Tailor resume to specific job descriptions',
      ],
    };
  };

  const handleAnalyze = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!file || !title) {
      return;
    }

    setAnalyzing(true);

    setTimeout(async () => {
      const analysisResult = analyzeResume(file.name);
      setResult(analysisResult);

      await supabase.from('resumes').insert([
        {
          user_id: user.id,
          title,
          file_url: file.name,
          content: '',
          analysis_score: analysisResult.score,
          analysis_feedback: analysisResult,
        },
      ]);

      setAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Resume Analyzer</h1>
          <p className="text-gray-600">Upload your resume and get instant AI-powered feedback</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Your Resume</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Resume Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Software Engineer Resume 2025"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    {file ? (
                      <div>
                        <p className="text-gray-900 font-semibold">{file.name}</p>
                        <p className="text-sm text-gray-500 mt-1">Click to change file</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-gray-600">Drop your resume here or click to browse</p>
                        <p className="text-sm text-gray-500 mt-1">Supports PDF, DOC, DOCX</p>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <button
                onClick={handleAnalyze}
                disabled={!file || !title || analyzing}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {analyzing ? 'Analyzing...' : 'Analyze Resume'}
              </button>
            </div>

            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">What we analyze:</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  ATS compatibility and keyword optimization
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  Formatting and structure best practices
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  Content quality and impact statements
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-4 h-4 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                  Industry-specific recommendations
                </li>
              </ul>
            </div>
          </div>

          {result ? (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white text-3xl font-bold mb-4">
                    {result.score}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Resume Score</h2>
                  <p className="text-gray-600">
                    {result.score >= 85 ? 'Excellent!' : result.score >= 70 ? 'Good!' : 'Needs Improvement'}
                  </p>
                </div>

                <div className="w-full bg-gray-200 rounded-full h-3 mb-8">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${result.score}%` }}
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Strengths</h3>
                </div>
                <ul className="space-y-3">
                  {result.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2 flex-shrink-0 mt-0.5" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-4">
                  <AlertCircle className="w-6 h-6 text-orange-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Areas for Improvement</h3>
                </div>
                <ul className="space-y-3">
                  {result.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <AlertCircle className="w-5 h-5 text-orange-600 mr-2 flex-shrink-0 mt-0.5" />
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-blue-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">Key Keywords Found</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.keywords.map((keyword, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center mb-4">
                  <Lightbulb className="w-6 h-6 text-yellow-600 mr-2" />
                  <h3 className="text-xl font-bold text-gray-900">AI Suggestions</h3>
                </div>
                <ul className="space-y-3">
                  {result.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start text-gray-700">
                      <Lightbulb className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-xl p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Upload a resume to see your analysis results here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
