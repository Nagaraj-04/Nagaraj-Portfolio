import { Briefcase } from 'lucide-react';

interface Role {
  title: string;
  company: string;
  period: string;
  ongoing?: boolean;
  points: string[];
  tech: string[];
}

const roles: Role[] = [
  {
    title: 'Software Engineer Apprentice',
    company: 'Target Corporation India Private Limited',
    period: 'July 2026 - Present',
    ongoing: true,
    points: [
      'Built a two-option Excel export in the MMF vendor invoice application (List Only / List with Deduction Details), with generated timestamps in exported reports.',
      'Improved Synergy case reporting: added a Latest Reopen Date column to Excel exports and updated case-aging logic to calculate aging from the latest reopen date.',
      'Implemented API-driven auto-population of Claim/DocType from Vendor ID and Document Number for SPM/VC document identification for domestic vendors.',
    ],
    tech: ['JavaScript', 'React', 'TypeScript', 'Kotlin', 'Micronaut'],
  },
  {
    title: 'Full Stack Development Intern',
    company: 'KodNest Technologies',
    period: 'Feb 2026 - May 2026',
    points: [
      'Developed web applications using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.',
    ],
    tech: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {roles.map((role) => (
            <div
              key={role.title + role.company}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700 hover:border-gray-600 transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{role.title}</h3>
                    <p className="text-gray-400">{role.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400 text-sm">{role.period}</span>
                  {role.ongoing && (
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-green-500/10 text-green-400 border border-green-500/30">
                      Ongoing
                    </span>
                  )}
                </div>
              </div>
              <ul className="space-y-2 mb-5">
                {role.points.map((point) => (
                  <li key={point} className="text-gray-300 text-sm flex items-start">
                    <span className="text-blue-400 mr-2">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {role.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-gray-900/80 text-gray-300 text-xs rounded-full border border-gray-700">
                    {t}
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

export default Experience;
