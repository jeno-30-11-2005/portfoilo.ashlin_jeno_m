
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My <span className="text-gradient">Education</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass p-8 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all duration-500"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Engineering (B.E)</h3>
                <h4 className="text-xl text-blue-400 font-medium">Artificial Intelligence & Data Science</h4>
              </div>
              <div className="mt-4 md:mt-0 flex flex-col space-y-2">
                <span className="flex items-center text-gray-300 bg-white/5 px-4 py-2 rounded-full text-sm">
                  <Calendar size={16} className="mr-2 text-purple-400" />
                  2023 – Present
                </span>
              </div>
            </div>

            <div className="mb-6 flex flex-col space-y-2">
              <span className="flex items-center text-gray-400">
                <GraduationCap size={18} className="mr-3 text-blue-400" />
                Noorul Islam Centre for Higher Education
              </span>
              <span className="flex items-center text-gray-400">
                <MapPin size={18} className="mr-3 text-blue-400" />
                Kanyakumari, Tamil Nadu, India
              </span>
            </div>

            <p className="text-gray-300 leading-relaxed relative z-10">
              Currently pursuing a degree focused on Artificial Intelligence, Machine Learning, Data Science, Programming, Database Management Systems, and emerging technologies.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
