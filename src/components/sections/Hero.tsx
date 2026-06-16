import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      
      {/* Background Workspace Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2852&q=80" 
          alt="Dark Workspace Desktop Setup" 
          className="object-cover object-center w-full h-full opacity-30"
        />
        {/* Dark overlay gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col justify-center h-full">
        <div className="w-full md:w-2/3 lg:w-1/2">
          
          {/* Name Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col mb-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl text-gray-300 font-normal tracking-wide uppercase">
              Ashlin
            </h1>
            <h1 className="text-6xl sm:text-7xl md:text-8xl text-white font-extrabold tracking-tighter uppercase -mt-2">
              Jeno M
            </h1>
          </motion.div>

          {/* Profession Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl font-medium tracking-widest text-gray-400 mb-6 uppercase"
          >
            Data Science & ML Engineer
          </motion.h2>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed"
          >
            Transforming complex data into intelligent solutions. Passionate about machine learning, deep learning, and crafting seamless digital experiences.
          </motion.p>

          {/* Call-to-Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <a
              href="/ashlinjenocv.pdf"
              download="Ashlin_Jeno_CV.pdf"
              className="inline-flex justify-center items-center px-8 py-3.5 rounded-full bg-white text-black font-semibold hover:bg-gray-200 hover:scale-105 transition-all duration-300"
            >
              <Download size={18} className="mr-2" />
              View Resume
            </a>
            <a
              href="#projects"
              className="inline-flex justify-center items-center px-8 py-3.5 rounded-full bg-transparent border border-gray-500 text-white font-semibold hover:bg-white/10 hover:border-white transition-all duration-300 group"
            >
              View Portfolio
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Social Links (Bottom Left) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-6 md:left-12 z-20 flex space-x-6"
      >
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
          <LinkedinIcon />
        </a>
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
          <GithubIcon />
        </a>
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
          <InstagramIcon />
        </a>
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
          <TwitterIcon />
        </a>
        <a href="mailto:ashlinjeno1234@gmail.com" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-200">
          <Mail size={22} />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
