import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button, Card, SEO } from '../components/ui';
import {
  HiCode,
  HiChip,
  HiAcademicCap,
  HiArrowRight,
} from 'react-icons/hi';

const features = [
  {
    icon: HiCode,
    title: 'Software Development',
    description: 'Custom solutions built with cutting-edge technology',
  },
  {
    icon: HiChip,
    title: 'AI & Machine Learning',
    description: 'Intelligent automation and data-driven insights',
  },
  {
    icon: HiAcademicCap,
    title: 'Learning Management',
    description: 'Modern LMS platforms for education and training',
  },
];

export const Home = () => {
  return (
    <>
      <SEO />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 animated-gradient" />

          {/* Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(124, 58, 237, 0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(124, 58, 237, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px'
            }}
          />

          {/* Floating Elements - Tech Feel */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotate: [0, 5, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                y: [0, 20, 0],
                rotate: [0, -5, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
            />

            {/* Geometric Shapes - Scientific */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-1/4 right-1/4 w-32 h-32 border border-purple-500/20"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute bottom-1/3 left-1/3 w-24 h-24 border border-pink-500/20 rounded-full"
            />
          </div>

          {/* Content - AI/Scientific Feel */}
          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* AI Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 mb-8 px-4 py-2 glass rounded-full border border-purple-500/30"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
                <span className="text-sm font-mono text-purple-400 tracking-wider">
                  AI-POWERED TECHNOLOGY
                </span>
              </motion.div>

              {/* Main Heading with Glitch Effect */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="block text-white font-mono"
                >
                  BUILDING
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="block"
                >
                  <span className="text-gradient relative">
                    THE FUTURE
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="absolute -right-1 top-0 text-purple-400"
                    >
                      _
                    </motion.span>
                  </span>
                </motion.span>
              </h1>

              {/* Subheading with Typing Animation Feel */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mb-12"
              >
                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4 font-light">
                  <span className="text-purple-400 font-mono">&gt;</span> Transforming businesses with{' '}
                  <span className="text-gradient font-semibold">intelligent solutions</span>
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 font-mono">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    AI/ML
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                    Cloud Native
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                    Scalable
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
                    Secure
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              >
                <Button size="lg" onClick={() => window.location.href = '/contact'}>
                  <span className="font-mono">INITIALIZE PROJECT</span>
                </Button>
                <Button size="lg" variant="outline" onClick={() => window.location.href = '/services'}>
                  <span className="font-mono">EXPLORE_TECH</span>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 rounded-full border-2 border-purple-400 flex justify-center">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-3 bg-purple-400 rounded-full mt-2"
              />
            </div>
          </motion.div>
        </section>

        {/* What We Do - Simplified */}
        <section className="py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">
                What We Do
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Comprehensive technology solutions for modern businesses
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full text-center group">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Link to="/services">
                <Button size="lg" variant="outline">
                  View All Services
                  <HiArrowRight className="ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Featured Product - Single Focus */}
        <section className="py-32 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div>
                    <div className="inline-block px-4 py-1.5 rounded-full bg-green-500/20 text-green-400 text-sm font-medium mb-4">
                      Available Now
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                      Poorvadi LMS
                    </h2>
                    <p className="text-gray-300 text-lg mb-6">
                      Next-generation learning management system with AI-powered personalization,
                      real-time analytics, and mobile-first design.
                    </p>
                    <div className="flex gap-4">
                      <Button onClick={() => window.location.href = '/products'}>
                        Learn More
                      </Button>
                      <Button variant="outline" onClick={() => window.location.href = '/contact'}>
                        Request Demo
                      </Button>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center">
                      <HiAcademicCap className="w-32 h-32 text-purple-400 opacity-50" />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Simple Stats */}
        <section className="py-20 relative">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-3xl p-12 md:p-16"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">100+</div>
                  <div className="text-gray-400">Projects</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">50+</div>
                  <div className="text-gray-400">Clients</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">15+</div>
                  <div className="text-gray-400">Team</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">5+</div>
                  <div className="text-gray-400">Years</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section - Simplified */}
        <section className="py-32 relative">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how we can help transform your business
              </p>
              <Button size="lg" onClick={() => window.location.href = '/contact'}>
                Contact Us
              </Button>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};
