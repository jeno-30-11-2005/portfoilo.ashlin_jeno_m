
import { motion } from 'framer-motion';
import { Code2, Brain, Database, LineChart } from 'lucide-react';

const About = () => {
  const cards = [
    {
      icon: <Brain className="text-purple-400" size={32} />,
      title: 'Machine Learning',
      description: 'Building predictive models and exploring neural networks.',
    },
    {
      icon: <Code2 className="text-blue-400" size={32} />,
      title: 'Python Development',
      description: 'Creating scripts, automations, and robust applications.',
    },
    {
      icon: <Database className="text-purple-400" size={32} />,
      title: 'Data Science',
      description: 'Extracting actionable insights from complex datasets.',
    },
    {
      icon: <LineChart className="text-blue-400" size={32} />,
      title: 'Data Analytics',
      description: 'Cleaning, analyzing, and visualizing data trends.',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I am an Artificial Intelligence and Data Science undergraduate with hands-on experience in Machine Learning and Python development. I enjoy exploring emerging technologies, building data-driven solutions, and continuously improving my technical and analytical skills.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              My interests include Machine Learning, Data Analytics, Python Programming, and AI-powered applications. I am constantly seeking new challenges and opportunities to apply my knowledge to solve real-world problems.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="mb-4">{card.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-white">{card.title}</h3>
                <p className="text-gray-400 text-sm">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
