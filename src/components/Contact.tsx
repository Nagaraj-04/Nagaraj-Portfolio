import { Mail, MapPin, Phone, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm currently looking for full-time software development roles. Feel free to reach out if you'd like to connect!
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-blue-500/10 rounded-lg group-hover:bg-blue-500/20 transition-all duration-300">
                    <Mail className="text-blue-400" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Email</p>
                    <a href="mailto:nagaraj666444@gmail.com" className="text-white hover:text-blue-400 transition-colors">
                      nagaraj666444@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-purple-500/10 rounded-lg group-hover:bg-purple-500/20 transition-all duration-300">
                    <Phone className="text-purple-400" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Phone</p>
                    <a href="tel:+919353640031" className="text-white hover:text-purple-400 transition-colors">
                      +91 9353640031
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="p-3 bg-green-500/10 rounded-lg group-hover:bg-green-500/20 transition-all duration-300">
                    <MapPin className="text-green-400" size={24} />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Location</p>
                    <p className="text-white">Bengaluru, Karnataka, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-gray-700">
              <h4 className="text-lg font-semibold text-white mb-3">Open to Opportunities</h4>
              <p className="text-gray-400 text-sm">
                I'm actively seeking full-time software development roles.
                Looking forward to contributing to innovative projects and learning from experienced teams.
              </p>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">Reach Me Directly</h3>
            <div className="space-y-4">
              <a
                href="mailto:nagaraj666444@gmail.com"
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Mail size={18} />
                Email Me
              </a>
              <a
                href="tel:+919353640031"
                className="w-full px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold border border-gray-700 hover:border-gray-500 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Call +91 9353640031
              </a>
              <a
                href="https://www.linkedin.com/in/nagaraj-m-396bb3304"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold border border-gray-700 hover:border-gray-500 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a
                href="https://github.com/Nagaraj-04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-6 py-3 bg-gray-900 text-white rounded-lg font-semibold border border-gray-700 hover:border-gray-500 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
