import {
  ExternalLink,
  Github,
  ShoppingCart,
  CheckSquare,
  BookOpen,
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  icon: React.ReactNode;
  gradient: string;
}

const ProjectsSection = () => {
  const projects: Project[] = [
    {
      id: "ecommerce",
      name: "E-Commerce Platform",
      description:
        "A full-stack e-commerce application with user authentication, product management, shopping cart functionality, and secure payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      githubUrl: "https://github.com/HimadevPolapelly/ecommerce-app",
      liveUrl: "#",
      icon: <ShoppingCart className="text-white text-4xl" size={48} />,
      gradient: "bg-gradient-to-br from-blue-400 to-purple-500",
    },
    {
      id: "taskmanager",
      name: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, team collaboration features, and intuitive drag-and-drop functionality.",
      technologies: ["React", "Socket.io", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/HimadevPolapelly/task-manager",
      liveUrl: "#",
      icon: <CheckSquare className="text-white text-4xl" size={48} />,
      gradient: "bg-gradient-to-br from-green-400 to-blue-500",
    },
    {
      id: "blog",
      name: "Personal Blog Platform",
      description:
        "A modern blogging platform with markdown support, comment system, user profiles, and responsive design for optimal reading experience.",
      technologies: ["React", "Express", "MongoDB", "JWT"],
      githubUrl: "https://github.com/HimadevPolapelly/blog-platform",
      liveUrl: "#",
      icon: <BookOpen className="text-white text-4xl" size={48} />,
      gradient: "bg-gradient-to-br from-purple-400 to-pink-500",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in
            full-stack development
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
              data-testid={`card-project-${project.id}`}
            >
              <div className={`h-48 ${project.gradient} relative`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  {project.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {project.name}
                </h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      data-testid={`tech-${project.id}-${tech.toLowerCase()}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {/* <div className="flex gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:text-blue-700 font-medium transition-colors duration-200 flex items-center"
                    data-testid={`link-github-${project.id}`}
                  >
                    <Github className="w-4 h-4 mr-1" />
                    GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-sky-700 font-medium transition-colors duration-200 flex items-center"
                      data-testid={`link-demo-${project.id}`}
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      Live Demo
                    </a>
                  )}
                </div> */}
              </div>
            </div>
          ))}
        </div>

        {/* <div className="text-center mt-12">
          <a
            href="https://github.com/HimadevPolapelly"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-xl"
            data-testid="link-github-more"
          >
            <Github className="w-5 h-5 mr-2" />
            View More on GitHub
          </a>
        </div> */}
      </div>
    </section>
  );
};

export default ProjectsSection;
