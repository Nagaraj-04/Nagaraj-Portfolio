import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, FileDown } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = [
    'Full-Stack Developer',
    'Software Engineer Apprentice',
    'React and Node.js Developer',
    'Problem Solver'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 50 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
              Nagaraj
            </h1>
            <div className="h-8 md:h-10">
              <p className="text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold">
                {text}
                <span className="animate-pulse">|</span>
              </p>
            </div>
          </div>

          <p className="text-lg md:text-xl text-gray-300 mb-4 max-w-2xl mx-auto animate-fade-in-up">
            Information Science Engineering Graduate | Software Engineer Apprentice at Target
          </p>
          <p className="text-md text-gray-400 mb-8 animate-fade-in-up">
            Dayananda Sagar College of Engineering, Bengaluru | CGPA: 8.9/10
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-12 animate-fade-in-up">
            <a
              href="#contact"
              className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get In Touch
            </a>
            <a
              href="/resume/NAGARAJ_RESUME.pdf"
              download
              className="px-8 py-3 border-2 border-gray-600 text-gray-300 rounded-full font-semibold hover:bg-gray-800 hover:border-gray-500 transform transition-all duration-300 flex items-center gap-2"
            >
              <FileDown size={20} />
              Download Resume
            </a>

          </div>

          <div className="flex gap-6 justify-center animate-fade-in-up">
            <a
              href="https://github.com/Nagaraj-04"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transform hover:scale-110 transition-all duration-300"
            >
              <Github className="text-white" size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/nagaraj-m-396bb3304"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transform hover:scale-110 transition-all duration-300"
            >
              <Linkedin className="text-white" size={24} />
            </a>
            <a
              href="mailto:nagaraj666444@gmail.com"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transform hover:scale-110 transition-all duration-300"
            >
              <Mail className="text-white" size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-gray-400 hover:text-white transition-colors">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default Hero;
