import { motion } from 'framer-motion';
import { Card, SectionHeading, Button } from '../components/ui';
import {
  HiCode,
  HiChip,
  HiAcademicCap,
  HiDeviceMobile,
  HiCloud,
  HiCog,
  HiDatabase,
  HiShieldCheck,
} from 'react-icons/hi';

const services = [
  {
    icon: HiCode,
    title: 'Custom Software Development',
    description: 'Tailored software solutions built from the ground up to meet your unique business requirements.',
    features: [
      'Full-stack web applications',
      'Enterprise solutions',
      'API development & integration',
      'Legacy system modernization',
    ],
  },
  {
    icon: HiChip,
    title: 'AI & Machine Learning',
    description: 'Leverage the power of artificial intelligence to automate processes and gain valuable insights.',
    features: [
      'Predictive analytics',
      'Natural language processing',
      'Computer vision solutions',
      'Intelligent automation',
    ],
  },
  {
    icon: HiAcademicCap,
    title: 'Learning Management Systems',
    description: 'Comprehensive LMS platforms for educational institutions and corporate training programs.',
    features: [
      'Course management',
      'Student progress tracking',
      'Interactive assessments',
      'Mobile learning support',
    ],
  },
  {
    icon: HiDeviceMobile,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android devices.',
    features: [
      'iOS & Android apps',
      'React Native development',
      'App store optimization',
      'Push notifications',
    ],
  },
  {
    icon: HiCloud,
    title: 'Cloud Solutions',
    description: 'Scalable cloud infrastructure and migration services for modern businesses.',
    features: [
      'Cloud migration',
      'AWS & Azure expertise',
      'DevOps automation',
      'Serverless architecture',
    ],
  },
  {
    icon: HiDatabase,
    title: 'Data Engineering',
    description: 'Build robust data pipelines and analytics solutions for data-driven decision making.',
    features: [
      'Data warehouse design',
      'ETL pipeline development',
      'Real-time analytics',
      'Business intelligence',
    ],
  },
  {
    icon: HiCog,
    title: 'System Integration',
    description: 'Seamlessly connect your existing systems and third-party services.',
    features: [
      'API integration',
      'Microservices architecture',
      'Middleware development',
      'Data synchronization',
    ],
  },
  {
    icon: HiShieldCheck,
    title: 'Cybersecurity',
    description: 'Protect your digital assets with comprehensive security solutions.',
    features: [
      'Security audits',
      'Penetration testing',
      'Compliance management',
      'Incident response',
    ],
  },
];

const process = [
  {
    step: '01',
    title: 'Discovery',
    description: 'We start by understanding your business goals, challenges, and requirements.',
  },
  {
    step: '02',
    title: 'Planning',
    description: 'Our team creates a detailed roadmap and technical architecture for your project.',
  },
  {
    step: '03',
    title: 'Development',
    description: 'We build your solution using agile methodologies and best practices.',
  },
  {
    step: '04',
    title: 'Testing',
    description: 'Rigorous testing ensures your solution is reliable, secure, and performant.',
  },
  {
    step: '05',
    title: 'Deployment',
    description: 'We launch your solution and provide ongoing support and maintenance.',
  },
];

export const Services = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our <span className="text-gradient">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive technology solutions to power your digital transformation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full group">
                  <div className="w-14 h-14 mb-4 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-white">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Process"
            subtitle="A proven approach to delivering exceptional results"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <div className="text-5xl font-bold text-gradient mb-4">{step.step}</div>
                  <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-gray-400 text-sm">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-600/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Let's Build Something Great
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Ready to transform your ideas into reality? Get in touch with our team.
              </p>
              <Button size="lg" variant="secondary" onClick={() => window.location.href = '/contact'}>
                Start Your Project
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
