import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { CheckCircle, Globe, Star, Clock } from 'lucide-react';

const stats = [
  {
    icon: CheckCircle,
    number: 50,
    suffix: '+',
    label: 'Projects Completed',
    description: 'Successful deliveries'
  },
  {
    icon: Globe,
    number: 15,
    suffix: '+',
    label: 'Countries',
    description: 'Global client reach'
  },
  {
    icon: Star,
    number: 5.0,
    suffix: '',
    label: 'KWORK Rating',
    description: 'Perfect satisfaction'
  },
  {
    icon: Clock,
    number: 48,
    suffix: 'h',
    label: 'Avg Response Time',
    description: 'Quick turnaround'
  }
];

function AnimatedNumber({ number, suffix, inView }: { number: number; suffix: string; inView: boolean }) {
  const [displayNumber, setDisplayNumber] = useState(0);

  useEffect(() => {
    if (inView) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = number / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setDisplayNumber(number);
          clearInterval(timer);
        } else {
          setDisplayNumber(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [inView, number]);

  return (
    <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
      {displayNumber}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section className="py-24 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Proven Results
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Numbers that showcase my commitment to excellence and client satisfaction
          </p>
        </motion.div>
        
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="mb-2">
                <AnimatedNumber number={stat.number} suffix={stat.suffix} inView={inView} />
              </div>
              <h3 className="text-lg font-semibold mb-1">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}