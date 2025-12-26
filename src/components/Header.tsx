import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Header = () => {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="glass-card px-6 py-3 flex items-center justify-between">
          <motion.a
            href="#"
            className="flex items-center gap-3 text-foreground font-display font-bold text-xl"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-glow">
              <span className="text-primary-foreground font-bold text-lg">R</span>
            </div>
            <span className="hidden sm:inline">Ravi Infotech</span>
          </motion.a>

          <nav className="flex items-center gap-8">
            <ul className="hidden md:flex items-center gap-8 text-sm font-medium">
              <li>
                <a 
                  href="#about" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                >
                  About
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                >
                  Services
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                </a>
              </li>
              <li>
                <a 
                  href="#consultation" 
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 relative group"
                >
                  Consultation
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            </ul>
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
