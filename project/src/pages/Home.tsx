import { FileText, MessageSquare, Layout, TrendingUp, Check, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase, BlogPost } from '../lib/supabase';
import { useNavigate } from '../hooks/useNavigate';

export default function Home() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(3);

    if (data) {
      setBlogPosts(data);
    }
  };

  return (
    <div className="pt-16">
      <section id="home" className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in">
              Transform Your Career with
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> AI-Powered </span>
              Coaching
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Ace interviews, perfect your resume, and land your dream job with our advanced AI Resume Analyzer and Interview Practice tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/signup')}
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg"
              >
                Get Started Free
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById('services');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all transform hover:scale-105"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About AI Career Coach</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage cutting-edge artificial intelligence to help job seekers stand out in today's competitive market.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Career Coaching"
                className="rounded-2xl shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900">Empowering Your Career Journey</h3>
              <p className="text-gray-600 leading-relaxed">
                Founded by career experts and AI specialists, we've helped thousands of professionals land their dream jobs. Our platform combines years of recruiting experience with state-of-the-art AI technology.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Check className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">AI-powered resume analysis with instant feedback</p>
                </div>
                <div className="flex items-start">
                  <Check className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Realistic interview simulations with adaptive questions</p>
                </div>
                <div className="flex items-start">
                  <Check className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                  <p className="text-gray-700">Expert career guidance available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools to accelerate your career success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Resume Analyzer</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Upload your resume and get instant AI-powered feedback on formatting, keywords, and ATS optimization.
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                Upload Resume →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Interview Practice</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Practice with our AI interviewer that adapts to your responses with intelligent follow-up questions.
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                Start Interview →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <Layout className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Resume Templates</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Access professional, ATS-friendly resume templates designed for various industries and experience levels.
              </p>
              <button
                onClick={() => navigate('/signup')}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                View Templates →
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Career Tips Blog</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Stay updated with the latest career advice, job search strategies, and industry insights from experts.
              </p>
              <button
                onClick={() => {
                  const element = document.getElementById('blog');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                Read Blog →
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the plan that fits your career goals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Basic</h3>
              <p className="text-gray-600 mb-6">Perfect for getting started</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">$0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">2 Resume Analyses</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">1 Interview Practice</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Basic Templates</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Email Support</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/signup')}
                className="w-full bg-gray-200 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                Get Started
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-8 transform scale-105 shadow-2xl">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-2xl font-bold">Professional</h3>
                <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">Popular</span>
              </div>
              <p className="text-blue-100 mb-6">Best for job seekers</p>
              <div className="mb-6">
                <span className="text-5xl font-bold">$29</span>
                <span className="text-blue-100">/month</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                  <span>Unlimited Resume Analyses</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                  <span>Unlimited Interview Practice</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                  <span>Premium Templates</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                  <span>Priority Support</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                  <span>Career Roadmap</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/signup')}
                className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all"
              >
                Join Now
              </button>
            </div>

            <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:shadow-xl transition-all">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Enterprise</h3>
              <p className="text-gray-600 mb-6">For teams and organizations</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-gray-900">Custom</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Everything in Professional</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Team Management</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Custom Integrations</span>
                </li>
                <li className="flex items-start">
                  <Check className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Dedicated Support</span>
                </li>
              </ul>
              <button
                onClick={() => navigate('/contact')}
                className="w-full bg-gray-200 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied professionals who landed their dream jobs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "The AI Resume Analyzer helped me optimize my resume for ATS systems. I got 3x more interview callbacks!"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  SM
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Sarah Martinez</h4>
                  <p className="text-gray-600 text-sm">Software Engineer</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "The interview practice feature is amazing! It prepared me for tough questions and I aced my interview at Google."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  JC
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">James Chen</h4>
                  <p className="text-gray-600 text-sm">Product Manager</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Worth every penny! The professional templates and AI feedback transformed my job search completely."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  EP
                </div>
                <div className="ml-4">
                  <h4 className="font-semibold text-gray-900">Emily Parker</h4>
                  <p className="text-gray-600 text-sm">Marketing Director</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="blog" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Latest Career Tips</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert advice to help you succeed in your career journey
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2">
                <img
                  src={post.image_url || 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800'}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="text-sm text-blue-600 font-semibold">{post.category}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    Read More →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
