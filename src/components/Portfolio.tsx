import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Eye } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    client: 'TechStore Inc.',
    preview: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web Development',
    description: 'A complete e-commerce solution with payment integration, inventory management, and responsive design.',
    tech: ['React', 'Node.js', 'Stripe', 'MongoDB'],
    result: '300% increase in online sales',
    duration: '6 weeks'
  },
  {
    id: 2,
    title: 'Brand Identity Package',
    client: 'Creative Agency',
    preview: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Branding',
    description: 'Complete brand overhaul including logo design, color palette, and brand guidelines.',
    tech: ['Figma', 'Adobe Creative Suite', 'Brand Strategy'],
    result: '150% brand recognition increase',
    duration: '4 weeks'
  },
  {
    id: 3,
    title: 'Landing Page Optimization',
    client: 'SaaS Startup',
    preview: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Landing Page',
    description: 'High-converting landing page with A/B testing and conversion optimization.',
    tech: ['Next.js', 'Tailwind CSS', 'Analytics'],
    result: '250% conversion rate improvement',
    duration: '3 weeks'
  },
  {
    id: 4,
    title: 'SEO Campaign',
    client: 'Local Business',
    preview: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'SEO',
    description: 'Comprehensive SEO strategy and implementation for local search dominance.',
    tech: ['SEO Tools', 'Content Strategy', 'Local SEO'],
    result: '400% organic traffic increase',
    duration: '8 weeks'
  },
  {
    id: 5,
    title: 'Mobile App Design',
    client: 'FinTech Company',
    preview: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'UI/UX Design',
    description: 'Modern mobile app interface with focus on user experience and accessibility.',
    tech: ['Figma', 'Prototyping', 'User Testing'],
    result: '95% user satisfaction rate',
    duration: '5 weeks'
  },
  {
    id: 6,
    title: 'Corporate Website',
    client: 'Professional Services',
    preview: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Web Development',
    description: 'Professional corporate website with CMS integration and multi-language support.',
    tech: ['WordPress', 'Custom Theme', 'Multilingual'],
    result: '200% lead generation increase',
    duration: '7 weeks'
  }
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            My Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real projects, real results. See how I've helped businesses transform their digital presence.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-0 bg-white/80 dark:bg-card/80 backdrop-blur-sm">
                <div className="relative overflow-hidden">
                  <img
                    src={project.preview}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          className="bg-white/20 text-white border-white/30 hover:bg-white hover:text-black backdrop-blur-sm"
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-2xl mb-4">{project.title}</DialogTitle>
                        </DialogHeader>
                        {selectedProject && (
                          <div className="space-y-6">
                            <img
                              src={selectedProject.preview}
                              alt={selectedProject.title}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="font-semibold mb-2">Project Details</h4>
                                <p className="text-sm text-muted-foreground mb-4">{selectedProject.description}</p>
                                <div className="space-y-2">
                                  <p><span className="font-medium">Client:</span> {selectedProject.client}</p>
                                  <p><span className="font-medium">Duration:</span> {selectedProject.duration}</p>
                                  <p><span className="font-medium">Result:</span> {selectedProject.result}</p>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Technologies Used</h4>
                                <div className="flex flex-wrap gap-2 mb-4">
                                  {selectedProject.tech.map((tech) => (
                                    <Badge key={tech} variant="secondary">{tech}</Badge>
                                  ))}
                                </div>
                                <Button className="w-full">
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  View Live Project
                                </Button>
                              </div>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
                <CardContent className="p-6">
                  <Badge variant="outline" className="mb-3">
                    {project.category}
                  </Badge>
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{project.client}</p>
                  <p className="text-sm font-medium text-primary">{project.result}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}