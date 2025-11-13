import { Download, FileText, Briefcase, Code, TrendingUp, Users } from 'lucide-react';

interface Template {
  id: number;
  name: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const templates: Template[] = [
  {
    id: 1,
    name: 'Professional Executive',
    category: 'Executive',
    description: 'Perfect for C-level executives and senior management positions',
    icon: <Briefcase className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    name: 'Modern Tech',
    category: 'Technology',
    description: 'Designed for software engineers, developers, and IT professionals',
    icon: <Code className="w-8 h-8" />,
    color: 'from-green-500 to-green-600',
  },
  {
    id: 3,
    name: 'Creative Designer',
    category: 'Creative',
    description: 'Showcase your portfolio with this visually appealing design',
    icon: <FileText className="w-8 h-8" />,
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 4,
    name: 'Sales & Marketing',
    category: 'Sales',
    description: 'Highlight your achievements and sales performance',
    icon: <TrendingUp className="w-8 h-8" />,
    color: 'from-orange-500 to-orange-600',
  },
  {
    id: 5,
    name: 'Entry Level',
    category: 'Students',
    description: 'Great for recent graduates and career starters',
    icon: <Users className="w-8 h-8" />,
    color: 'from-teal-500 to-teal-600',
  },
  {
    id: 6,
    name: 'ATS Optimized',
    category: 'General',
    description: 'Maximized for Applicant Tracking Systems compatibility',
    icon: <FileText className="w-8 h-8" />,
    color: 'from-blue-500 to-blue-600',
  },
];

export default function Templates() {
  const handleDownload = (templateName: string) => {
    alert(`Downloading ${templateName} template...`);
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Resume Templates</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional, ATS-friendly templates designed to help you stand out
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div
              key={template.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className={`bg-gradient-to-br ${template.color} p-8 text-white`}>
                <div className="flex justify-center mb-4">{template.icon}</div>
                <h3 className="text-2xl font-bold text-center">{template.name}</h3>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {template.category}
                  </span>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">{template.description}</p>

                <div className="space-y-3">
                  <button
                    onClick={() => handleDownload(template.name)}
                    className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Template
                  </button>

                  <button className="w-full bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition-all">
                    Preview
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Template Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">ATS Friendly</h3>
              <p className="text-gray-600 text-sm">Optimized for Applicant Tracking Systems</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Easy to Edit</h3>
              <p className="text-gray-600 text-sm">Simple customization in Word or Google Docs</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Professional Design</h3>
              <p className="text-gray-600 text-sm">Modern layouts that impress recruiters</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Proven Success</h3>
              <p className="text-gray-600 text-sm">Used by thousands of successful job seekers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
