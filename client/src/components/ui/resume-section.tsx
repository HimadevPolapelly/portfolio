import { FileText, Download } from "lucide-react";

const ResumeSection = () => {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Himadev_Polapelly_Resume.pdf';
    link.click();
  };

  const competencies = [
    'Full-Stack Web Development (MERN Stack)',
    'RESTful API Design & Development',
    'Database Design & Management',
    'Version Control (Git/GitHub)',
    'Responsive Web Design',
    'Problem Solving & Debugging'
  ];

  const certifications = [
    'MongoDB Certified Developer',
    'React.js Fundamentals Certification',
    'Node.js Application Development'
  ];

  return (
    <section id="resume" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Resume</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Download my complete resume or view key highlights below
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Resume Download */}
          <div className="text-center lg:text-left">
            <div className="bg-gray-50 rounded-xl p-8 mb-8">
              <div className="mb-6">
                <FileText className="w-16 h-16 text-red-500 mb-4 mx-auto lg:mx-0" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Download Resume</h3>
                <p className="text-gray-600">Get the complete PDF version of my resume</p>
              </div>
              <button
                onClick={downloadResume}
                className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
                data-testid="button-resume-download"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </button>
            </div>
          </div>
          
          {/* Key Highlights */}
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">Key Highlights</h3>
            
            <div className="space-y-6">
              {/* Education */}
              <div className="border-l-4 border-primary pl-4">
                <h4 className="text-lg font-medium text-slate-900 mb-1">Education</h4>
                <p className="text-primary font-medium">Bachelor of Computer Science</p>
                <p className="text-gray-600">University Name</p>
                <p className="text-sm text-gray-500">2020 - 2024</p>
              </div>
              
              {/* Skills Summary */}
              <div className="border-l-4 border-accent pl-4">
                <h4 className="text-lg font-medium text-slate-900 mb-2">Core Competencies</h4>
                <ul className="text-gray-600 space-y-1">
                  {competencies.map((competency, index) => (
                    <li key={index} data-testid={`competency-${index}`}>
                      • {competency}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* Certifications */}
              <div className="border-l-4 border-green-500 pl-4">
                <h4 className="text-lg font-medium text-slate-900 mb-2">Certifications</h4>
                <ul className="text-gray-600 space-y-1">
                  {certifications.map((certification, index) => (
                    <li key={index} data-testid={`certification-${index}`}>
                      • {certification}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
