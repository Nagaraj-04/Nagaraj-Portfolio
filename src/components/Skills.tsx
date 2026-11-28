import { Code, Database, Wrench, Layers } from 'lucide-react';

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  text: string;
  bg: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    icon: <Code size={28} />,
    text: 'text-blue-400',
    bg: 'bg-blue-500/10',
    skills: ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    icon: <Layers size={28} />,
    text: 'text-purple-400',
    bg: 'bg-purple-500/10',
    skills: ['React', 'Node.js', 'Express.js', 'Micronaut', 'Bootstrap', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    icon: <Database size={28} />,
    text: 'text-green-400',
    bg: 'bg-green-500/10',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    title: 'Tools & Practices',
    icon: <Wrench size={28} />,
    text: 'text-orange-400',
    bg: 'bg-orange-500/10',
    skills: ['Git', 'GitHub', 'Postman', 'RESTful APIs', 'Data Structures & Algorithms'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 ${category.bg} rounded-lg ${category.text}`}>{category.icon}</div>
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gray-900/80 text-gray-200 text-sm rounded-full border border-gray-700 hover:border-gray-500 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
