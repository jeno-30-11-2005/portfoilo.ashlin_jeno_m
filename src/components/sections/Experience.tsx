
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Python Intern',
      company: 'Keltron Knowledge Centre',
      location: 'Thiruvananthapuram, India',
      date: 'June 2025',
      responsibilities: [
        'Developed Python scripts for workflow automation.',
        'Worked with functions, loops, file handling, and exception handling.',
        'Applied data structures including lists, dictionaries, and sets.',
        'Improved programming and problem-solving skills through practical tasks.',
      ],
    },
    {
      title: 'Machine Learning Intern',
      company: 'Acutro Technologies',
      location: 'Thiruvananthapuram, India',
      date: 'April 2024',
      responsibilities: [
        'Preprocessed datasets using Python, Pandas, and NumPy.',
        'Worked with Machine Learning algorithms including Linear Regression, Decision Trees, and K-Nearest Neighbors.',
        'Performed feature selection and data cleaning on real-world datasets.',
        'Created visualizations using Matplotlib and Seaborn.',
        'Participated in model training, testing, and evaluation workflows.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional <span className="text-gradient">Experience</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-12 border-l-2 border-blue-500/30 pl-8 relative ml-4 md:ml-0">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full bg-blue-500 border-4 border-[#0B0F19] shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>

                <div className="glass p-8 rounded-3xl hover:bg-white/[0.08] transition-colors duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                      <h4 className="text-lg text-purple-400 font-medium flex items-center">
                        <Briefcase size={18} className="mr-2" />
                        {exp.company}
                      </h4>
                    </div>
                    <div className="mt-4 md:mt-0 flex flex-col space-y-2">
                      <span className="flex items-center text-gray-300 bg-white/5 px-4 py-2 rounded-full text-sm">
                        <Calendar size={16} className="mr-2 text-blue-400" />
                        {exp.date}
                      </span>
                    </div>
                  </div>

                  <div className="mb-6 flex items-center text-gray-400">
                    <MapPin size={18} className="mr-2 text-blue-400" />
                    {exp.location}
                  </div>

                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start text-gray-300">
                        <CheckCircle2 size={20} className="mr-3 text-blue-500 flex-shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
