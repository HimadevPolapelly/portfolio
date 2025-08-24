const AboutSection = () => {
  const frontendSkills = ["React", "JavaScript", "HTML5", "CSS3"];
  const backendSkills = ["Node.js", "Express.js", "MongoDB", "RESTful APIs"];
  const toolsSkills = ["Git", "GitHub", "VS Code", "Postman"];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Hello! I'm Himadev
            </h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                I'm a passionate MERN stack developer who recently completed my
                computer science education. I love creating web applications
                that combine beautiful design with robust functionality.
              </p>
              <p>
                As a self-motivated learner, I'm constantly exploring new
                technologies and best practices in web development. I believe in
                writing clean, maintainable code and creating user-centered
                solutions.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source
                projects, reading tech blogs, or working on personal projects to
                expand my skillset.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">
              Tech Stack
            </h3>

            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Frontend
                </h4>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                      data-testid={`skill-frontend-${skill.toLowerCase().replace(/\./g, "")}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Backend
                </h4>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                      data-testid={`skill-backend-${skill.toLowerCase().replace(/\./g, "")}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-slate-700 mb-3">
                  Tools & Others
                </h4>
                <div className="flex flex-wrap gap-2">
                  {toolsSkills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium"
                      data-testid={`skill-tools-${skill.toLowerCase().replace(/\./g, "")}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
