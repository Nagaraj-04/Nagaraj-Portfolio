import { useState, useEffect, useRef } from 'react';
import { Code, Database, Wrench, BookOpen } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories: SkillCategory[] = [
    {
      title: 'Languages',
      icon: <Code size={24} />,
      color: 'blue',
      skills: [
        { name: 'JavaScript', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'SQL', level: 75 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'C', level: 70 },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Wrench size={24} />,
      color: 'purple',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 85 },
        { name: 'Bootstrap', level: 75 },
      ],
    },
    {
      title: 'Databases',
      icon: <Database size={24} />,
      color: 'green',
      skills: [
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'MySQL', level: 75 },
      ],
    },
    {
      title: 'Tools & Others',
      icon: <BookOpen size={24} />,
      color: 'orange',
      skills: [
        { name: 'Git & GitHub', level: 85 },
        { name: 'Postman', level: 80 },
        { name: 'VS Code', level: 90 },
        { name: 'RESTful APIs', level: 85 },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; gradient: string } } = {
      blue: {
        bg: 'bg-blue-500/10',
        text: 'text-blue-400',
        gradient: 'from-blue-500 to-blue-600',
      },
      purple: {
        bg: 'bg-purple-500/10',
        text: 'text-purple-400',
        gradient: 'from-purple-500 to-purple-600',
      },
      green: {
        bg: 'bg-green-500/10',
        text: 'text-green-400',
        gradient: 'from-green-500 to-green-600',
      },
      orange: {
        bg: 'bg-orange-500/10',
        text: 'text-orange-400',
        gradient: 'from-orange-500 to-orange-600',
      },
    };
    return colors[color] || colors.blue;
  };

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => {
            const colors = getColorClasses(category.color);
            return (
              <div
                key={categoryIndex}
                className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 ${colors.bg} rounded-lg ${colors.text}`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className={`${colors.text} font-semibold`}>{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${colors.gradient} rounded-full transition-all duration-1000 ease-out`}
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${skillIndex * 100}ms`,
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
