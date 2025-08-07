import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Absolutely incredible work! The website exceeded all my expectations and the results speak for themselves - 300% increase in conversions within the first month.',
    project: 'E-commerce Platform'
  },
  {
    name: 'Michael Chen',
    role: 'Marketing Director',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Professional, creative, and delivers on time. The branding package completely transformed our company image. Highly recommend!',
    project: 'Brand Identity'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Founder, GrowthCo',
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'The SEO work was phenomenal. We went from page 3 to #1 on Google for our main keywords. Traffic increased by 400% in just 2 months.',
    project: 'SEO Optimization'
  },
  {
    name: 'David Park',
    role: 'Product Manager',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Outstanding attention to detail and user experience. The landing page design increased our signup rate by 250%. Will definitely work again!',
    project: 'Landing Page Design'
  },
  {
    name: 'Lisa Thompson',
    role: 'Small Business Owner',
    image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Best investment I made for my business. The website looks amazing and functions perfectly. Customer service was exceptional throughout.',
    project: 'Web Development'
  },
  {
    name: 'James Wilson',
    role: 'Startup Founder',
    image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=100',
    rating: 5,
    text: 'Creative genius! The design perfectly captured our brand vision. Every detail was thoughtfully considered. Couldn\'t be happier with the results.',
    project: 'UI/UX Design'
  }
];

export default function Testimonials() {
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
            What Clients Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it - hear from satisfied clients who've seen real results
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-0 bg-white/80 dark:bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-2 w-8 h-8 text-primary/20" />
                    <p className="text-muted-foreground italic pl-6">
                      "{testimonial.text}"
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      <p className="text-xs text-primary font-medium">{testimonial.project}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}