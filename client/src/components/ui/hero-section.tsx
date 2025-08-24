import { Code, Download, Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Himadev_Polapelly_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
            Hi, I'm <span className="text-primary">Himadev Polapelly</span>
          </h1>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-secondary mb-6">
            MERN Stack Developer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Passionate about building modern web applications with clean code and intuitive user experiences. 
            Always eager to learn new technologies and solve complex problems.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToProjects}
            className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            data-testid="button-view-projects"
          >
            <Code className="w-4 h-4 mr-2 inline" />
            View Projects
          </button>
          <button
            onClick={downloadResume}
            className="bg-white text-primary border-2 border-primary px-8 py-3 rounded-lg font-medium hover:bg-primary hover:text-white transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            data-testid="button-download-resume"
          >
            <Download className="w-4 h-4 mr-2 inline" />
            Download Resume
          </button>
        </div>
        
        {/* Social Links */}
        <div className="mt-12 flex justify-center space-x-6">
          <a
            href="https://github.com/HimadevPolapelly"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-primary transition-colors duration-200 hover:scale-110"
            data-testid="link-github"
          >
            <Github size={32} />
          </a>
          <a
            href="https://linkedin.com/in/himadev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-primary transition-colors duration-200 hover:scale-110"
            data-testid="link-linkedin"
          >
            <Linkedin size={32} />
          </a>
          <a
            href="mailto:himadev@example.com"
            className="text-gray-600 hover:text-primary transition-colors duration-200 hover:scale-110"
            data-testid="link-email"
          >
            <Mail size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
