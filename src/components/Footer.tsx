import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto py-12 px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <motion.a
            href="#"
            className="flex items-center gap-2 text-foreground font-display font-semibold text-xl"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">R</span>
            </div>
            <span>Ravi Infotech</span>
          </motion.a>
          
          <p className="text-sm text-muted-foreground">
            Digital services only
          </p>
          
          <p className="text-xs text-muted-foreground mt-4">
            © {new Date().getFullYear()} Ravi Infotech. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
