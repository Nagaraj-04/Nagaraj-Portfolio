import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  gradient: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'GoCart',
      description: 'AI-Powered Multi-Vendor E-commerce Platform',
      technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Google Gemini AI'],
      features: [
        'AI-powered auto product description generation',
        'Role-based authentication system',
        'Real-time inventory management',
        'Order tracking & management',
      ],
      githubUrl: 'https://github.com/Nagaraj-04/GoCart',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Wandernest',
      description: 'Travel Listing Platform',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
      features: [
        'Interactive map integration with Mapbox',
        'RESTful API architecture',
        'Cloudinary image upload',
        'Responsive UI design',
      ],
      githubUrl: 'https://github.com/Nagaraj-04/Wandernest',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      title: 'IPCC Marks Entry System',
      description: 'Academic Marks Management System',
      technologies: ['JavaScript', 'Node.js', 'Express.js', 'CSV Processing'],
      features: [
        'Multi-step form with validation',
        'CSV upload with backend validation',
        'Automated mark normalization',
        'Grand total calculation',
      ],
      githubUrl: 'https://github.com/Nagaraj-04/IPCC-MARKS-ENTRY',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-gray-600 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4 text-sm">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-300 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-400 text-sm flex items-start">
                        <span className="text-blue-400 mr-2">▹</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-900/80 text-gray-300 text-xs rounded-full border border-gray-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-all duration-300 border border-gray-700"
                    >
                      <Github size={18} />
                      <span className="text-sm">Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition-all duration-300"
                    >
                      <ExternalLink size={18} />
                      <span className="text-sm">Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
