
import { motion } from 'framer-motion';
import { Award, BookOpen, Mic2, Languages } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications & <span className="text-gradient">Achievements</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Award className="text-blue-400 mr-3" /> Certifications
            </h3>
            <div className="space-y-4">
              {[
                { title: 'Diploma in Python', date: 'August 2023' },
                { title: 'Post Diploma in Computer Applications (PDCA)', date: 'August 2023' },
                { title: 'Machine Learning with Python Internship', date: 'April 2024' },
              ].map((cert, idx) => (
                <div key={idx} className="glass p-5 rounded-2xl flex justify-between items-center border-l-4 border-l-purple-500 hover:bg-white/5 transition-colors">
                  <span className="font-medium text-gray-200">{cert.title}</span>
                  <span className="text-sm text-gray-400 bg-black/30 px-3 py-1 rounded-full">{cert.date}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="space-y-12">
            {/* Research & Publications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <BookOpen className="text-purple-400 mr-3" /> Research & Publications
              </h3>
              <div className="glass p-6 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-all duration-500"></div>
                <h4 className="text-lg font-bold text-white mb-2">Proactive Vehicle Safety System</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Research focused on applying intelligent technologies to improve vehicle safety and accident prevention.
                </p>
                <span className="inline-block px-3 py-1 bg-white/5 text-purple-300 text-xs rounded-md border border-purple-500/20">Published Paper</span>
              </div>
            </motion.div>

            {/* Conferences */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Mic2 className="text-blue-400 mr-3" /> Conferences
              </h3>
              <div className="glass p-6 rounded-3xl">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-bold text-white max-w-[70%]">International Conference on Future of Connected Systems</h4>
                  <span className="text-sm text-gray-400 bg-white/5 px-2 py-1 rounded text-right whitespace-nowrap">May 2025</span>
                </div>
                <p className="text-sm text-gray-400 mb-4 flex items-center">
                  <span className="text-blue-400 mr-2">📍</span> Kanyakumari
                </p>
                <div className="flex flex-wrap gap-2">
                  {['IoT', 'Artificial Intelligence', '5G Technologies'].map((topic, i) => (
                    <span key={i} className="text-xs bg-blue-500/10 text-blue-300 px-2.5 py-1 rounded border border-blue-500/20">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-8 flex justify-center items-center">
            <Languages className="text-blue-400 mr-3" /> Languages
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'Tamil', level: 'Native' },
              { name: 'English', level: 'Fluent' },
              { name: 'Malayalam', level: 'Proficient' },
              { name: 'Hindi', level: 'Basic' },
            ].map((lang, index) => (
              <div key={index} className="glass px-6 py-4 rounded-2xl flex flex-col items-center justify-center min-w-[120px] hover:bg-white/10 transition-colors">
                <span className="font-bold text-white mb-1">{lang.name}</span>
                <span className="text-xs text-blue-400">{lang.level}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Achievements;
