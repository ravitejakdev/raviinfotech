import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ConsultationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="consultation" className="section-padding relative">
      <div className="max-w-[900px] mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Project <span className="text-gradient">Consultation</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Share your requirements for an initial discussion
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Glow effect behind card */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-3xl opacity-50 -z-10" />
          
          {/* Glass card container */}
          <div className="glass-card overflow-visible shadow-glow">
            {/* Light background for form readability */}
            <div className="bg-white dark:bg-white rounded-2xl">
              <iframe
                src="https://docs.google.com/forms/d/e/1FAIpQLScba7X6KuaCaO33T89RcMk3oF7hhApVNS_16z4LjI_oKCLFDw/viewform?embedded=true"
                width="100%"
                height="2100"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                title="Project Consultation Form"
                className="block"
              >
                Loading…
              </iframe>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ConsultationSection;
