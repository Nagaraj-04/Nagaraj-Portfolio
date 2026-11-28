import { Code2, Rocket, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-gray-700 hover:border-gray-600 transition-all duration-300">
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Information Science Engineering graduate and Software Engineer Apprentice at Target, working with JavaScript, React, TypeScript, Kotlin and Micronaut.
              I build full-stack applications and RESTful APIs, and care about clean, maintainable software.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-full">
                    <Code2 className="text-blue-400" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-center">Full-Stack Development</h3>
                <p className="text-gray-400 text-sm text-center">
                  Building end-to-end web applications with modern technologies
                </p>
              </div>

              <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-purple-500/10 rounded-full">
                    <Rocket className="text-purple-400" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-center">Fast Learner</h3>
                <p className="text-gray-400 text-sm text-center">
                  Constantly exploring new technologies and best practices
                </p>
              </div>

              <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-700 hover:border-green-500 transition-all duration-300 hover:transform hover:scale-105">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-green-500/10 rounded-full">
                    <Target className="text-green-400" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2 text-center">Problem Solver</h3>
                <p className="text-gray-400 text-sm text-center">
                  Strong foundation in DSA and algorithmic thinking
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-700">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Education</h4>
                  <p className="text-gray-300">B.E. in Information Science Engineering</p>
                  <p className="text-gray-400 text-sm">Dayananda Sagar College of Engineering</p>
                  <p className="text-gray-400 text-sm">Bengaluru | CGPA: 8.9/10</p>
                  <p className="text-gray-500 text-sm">Nov 2022 - July 2026</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Coursework</h4>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• Object-Oriented Programming</li>
                    <li>• Database Management Systems</li>
                    <li>• Data Structures & Algorithms</li>
                    <li>• Software Engineering</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
