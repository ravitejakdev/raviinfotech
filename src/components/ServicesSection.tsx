import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Cog, Layers } from 'lucide-react';

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Code2,
      title: 'Digital Build Solutions',
      description:
        'Modern web development with frontend and backend expertise. High-performance applications that scale with your business.',
    },
    {
      icon: Cog,
      title: 'Process Optimization',
      description:
        'Intelligent automation solutions designed to reduce manual work and improve operational efficiency.',
    },
    {
      icon: Layers,
      title: 'Custom Combinations',
      description:
        'Tailored solutions that seamlessly combine web development and automation for your unique requirements.',
    },
  ];

  return (
    <section id="services" className="section-padding relative" ref={ref}>
      <div className="container-tight relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Comprehensive digital solutions tailored to your business needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group card-premium p-8 relative overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Icon */}
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-glow">
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="relative font-display text-xl font-bold text-foreground mb-4">
                {service.title}
              </h3>

              <p className="relative text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Decorative corner glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
