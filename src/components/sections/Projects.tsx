
import { motion } from 'framer-motion';
import { ExternalLink, Database, Cpu, Activity } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Proactive Vehicle Safety System',
      description: 'An AI-based vehicle safety solution focused on enhancing road safety through proactive monitoring and intelligent alert systems.',
      tags: ['Python', 'Machine Learning', 'Data Analysis'],
      status: 'Published Research Project',
      link: '#',
      icon: <Activity className="text-blue-400 mb-4" size={40} />
    },
    // Add a placeholder project to show grid layout
    {
      title: 'Data Analytics Dashboard',
      description: 'A comprehensive dashboard for visualizing complex datasets, tracking KPIs, and extracting actionable business insights using modern data tools.',
      tags: ['Python', 'Pandas', 'Seaborn', 'Matplotlib'],
      status: 'Academic Project',
      link: '#',
      icon: <Database className="text-purple-400 mb-4" size={40} />
    },
    {
      title: 'Predictive Maintenance Model',
      description: 'Developed a machine learning model to predict equipment failure based on sensor data, reducing downtime and maintenance costs.',
      tags: ['Machine Learning', 'Scikit-learn', 'Feature Engineering'],
      status: 'Personal Project',
      link: '#',
      icon: <Cpu className="text-blue-400 mb-4" size={40} />
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-3xl p-8 hover:-translate-y-2 transition-all duration-300 group flex flex-col h-full"
            >
              {project.icon}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                {project.title}
              </h3>
              
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">
                  {project.status}
                </span>
              </div>
              
              <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-xs text-gray-300 bg-white/5 px-2.5 py-1 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              
              <a
                href={project.link}
                className="mt-auto inline-flex items-center text-sm font-medium text-white hover:text-blue-400 transition-colors"
              >
                View Project <ExternalLink size={16} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
