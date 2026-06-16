import { Mail, Heart, Globe, Briefcase } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black/50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-6 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold text-gradient mb-2">Ashlin Jeno M</h2>
          <p className="text-gray-400 text-sm">
            AI & Data Science Student | Python Developer
          </p>
        </div>

        <div className="flex space-x-6 mb-6 md:mb-0">
          <a
            href="#"
            className="text-gray-400 hover:text-blue-400 transition-colors"
            aria-label="LinkedIn"
          >
            <Briefcase size={24} />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-purple-400 transition-colors"
            aria-label="GitHub"
          >
            <Globe size={24} />
          </a>
          <a
            href="mailto:ashlinjeno1234@gmail.com"
            className="text-gray-400 hover:text-red-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>

        <div className="text-gray-500 text-sm flex items-center">
          Built with <Heart size={16} className="mx-1 text-red-500" /> by Ashlin Jeno
        </div>
      </div>
    </footer>
  );
};

export default Footer;
