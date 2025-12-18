import { motion } from 'framer-motion';
import { Card, SectionHeading, Button } from '../components/ui';
import { HiHeart, HiLightBulb, HiShieldCheck, HiUsers } from 'react-icons/hi';

const values = [
  {
    icon: HiLightBulb,
    title: 'Innovation',
    description: 'We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.',
  },
  {
    icon: HiShieldCheck,
    title: 'Quality',
    description: 'Excellence is not an act but a habit. We maintain the highest standards in everything we do.',
  },
  {
    icon: HiUsers,
    title: 'Collaboration',
    description: 'We believe in the power of teamwork and building strong partnerships with our clients.',
  },
  {
    icon: HiHeart,
    title: 'Customer Success',
    description: 'Your success is our success. We are committed to delivering value and exceeding expectations.',
  },
];

const timeline = [
  {
    year: '2019',
    title: 'The Beginning',
    description: 'Poorvadi was founded with a vision to revolutionize software development.',
  },
  {
    year: '2020',
    title: 'Growth & Expansion',
    description: 'Expanded our team and launched our first major product - Poorvadi LMS.',
  },
  {
    year: '2022',
    title: 'AI Integration',
    description: 'Introduced AI-powered solutions and automation tools for businesses.',
  },
  {
    year: '2025',
    title: 'Global Reach',
    description: 'Serving clients worldwide with innovative technology solutions.',
  },
];

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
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
              About <span className="text-gradient">Poorvadi</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Building the future, one innovation at a time
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">Our Story</h2>
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  Poorvadi was born from a simple yet powerful vision: to empower businesses with
                  innovative technology solutions that drive real results.
                </p>
                <p>
                  What started as a small team of passionate developers has grown into a full-service
                  technology company, serving clients across the globe. We specialize in custom software
                  development, AI-powered solutions, and cutting-edge learning management systems.
                </p>
                <p>
                  Our journey has been driven by a commitment to excellence, continuous innovation,
                  and an unwavering focus on customer success. Today, we're proud to be a trusted
                  partner for businesses looking to transform their digital presence.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8">
                <h3 className="text-3xl font-bold mb-6 text-white">Our Mission</h3>
                <p className="text-gray-300 text-lg mb-6">
                  To deliver world-class software solutions that empower businesses to achieve their
                  full potential through innovation, quality, and exceptional service.
                </p>
                <div className="h-1 w-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-6" />
                <h3 className="text-3xl font-bold mb-6 text-white">Our Vision</h3>
                <p className="text-gray-300 text-lg">
                  To be the global leader in innovative technology solutions, setting new standards
                  for excellence and transforming the way businesses operate in the digital age.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide everything we do"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-400">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Journey" subtitle="Milestones that shaped our story" />

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 to-pink-600" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="p-6">
                      <div className="text-2xl font-bold text-gradient mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </Card>
                  </div>

                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 transform -translate-x-1/2 shadow-lg" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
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
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Join Our Journey
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Be part of something amazing. Explore career opportunities or partner with us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" onClick={() => window.location.href = '/careers'}>
                  View Careers
                </Button>
                <Button size="lg" variant="outline" onClick={() => window.location.href = '/contact'}>
                  Partner With Us
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
