import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: "What's your typical project timeline?",
    answer: "Project timelines vary depending on complexity. A landing page typically takes 1-2 weeks, while a full website can take 4-8 weeks. I always provide clear timelines upfront and keep you updated throughout the process."
  },
  {
    question: "Do you provide ongoing support after project completion?",
    answer: "Yes! I offer 30 days of free support after project delivery. I also provide ongoing maintenance packages for updates, security, and performance optimization."
  },
  {
    question: "What's included in your web development service?",
    answer: "My web development service includes responsive design, SEO optimization, performance optimization, cross-browser compatibility, basic analytics setup, and mobile-first approach. Source code and documentation are always included."
  },
  {
    question: "How do you handle revisions?",
    answer: "I include up to 3 rounds of revisions in all packages. Additional revisions can be requested at a small additional cost. I always aim to get it right the first time by understanding your vision clearly upfront."
  },
  {
    question: "What platforms do you work with?",
    answer: "I work with modern technologies including React, Next.js, WordPress, Shopify, and custom HTML/CSS/JavaScript. I choose the best platform based on your specific needs and goals."
  },
  {
    question: "Do you work with international clients?",
    answer: "Absolutely! I work with clients worldwide across different time zones. I'm fluent in English and provide clear communication throughout the project via KWORK messaging, email, or video calls."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about working with me
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border border-border/50 rounded-lg bg-white/50 dark:bg-card/50 backdrop-blur-sm px-6">
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}