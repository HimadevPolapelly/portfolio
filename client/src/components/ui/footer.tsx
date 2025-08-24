import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-4">Himadev Polapelly</h3>
          <p className="text-gray-400 mb-6">MERN Stack Developer</p>

          <div className="flex justify-center space-x-6 mb-8">
            <a
              href="https://github.com/HimadevPolapelly"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110"
              data-testid="footer-github"
            >
              <Github size={32} />
            </a>
            <a
              href="https://linkedin.com/in/himadevpolapelly"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110"
              data-testid="footer-linkedin"
            >
              <Linkedin size={32} />
            </a>
            <a
              href="mailto:himadevpolapelly@gmail.com"
              className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110"
              data-testid="footer-email"
            >
              <Mail size={32} />
            </a>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400 text-sm">
              © 2024 Himadev Polapelly. Built with React and deployed on GitHub
              Pages.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
