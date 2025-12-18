import { motion } from 'framer-motion';
import { Card, Button } from '../components/ui';
import {
  HiAcademicCap,
  HiSparkles,
  HiTrendingUp,
  HiCheckCircle,
} from 'react-icons/hi';

const products = [
  {
    icon: HiAcademicCap,
    name: 'Poorvadi LMS',
    tagline: 'Next-Generation Learning Platform',
    description:
      'A comprehensive learning management system designed for modern education and corporate training.',
    status: 'Available Now',
    statusColor: 'green',
    features: [
      'Interactive course builder',
      'Real-time progress tracking',
      'Gamification & rewards',
      'Mobile-first design',
      'AI-powered recommendations',
      'Advanced analytics dashboard',
      'Live video classes',
      'Collaborative learning spaces',
    ],
    benefits: [
      'Boost engagement by 70%',
      'Reduce training costs',
      'Track learning outcomes',
      'Scale effortlessly',
    ],
  },
  {
    icon: HiSparkles,
    name: 'AI Assistant Platform',
    tagline: 'Intelligent Customer Engagement',
    description:
      'Build and deploy intelligent chatbots and virtual assistants across multiple channels.',
    status: 'Coming Soon',
    statusColor: 'blue',
    features: [
      'Natural language understanding',
      'Multi-channel support',
      'Custom training models',
      'Sentiment analysis',
      'Automated workflows',
      'Rich media responses',
      'Live agent handoff',
      'Analytics & insights',
    ],
    benefits: [
      '24/7 customer support',
      'Reduce response time',
      'Improve satisfaction',
      'Lower operational costs',
    ],
  },
  {
    icon: HiTrendingUp,
    name: 'Analytics Suite',
    tagline: 'Data-Driven Decision Making',
    description:
      'Comprehensive business intelligence platform with powerful visualization and predictive analytics.',
    status: 'Coming Soon',
    statusColor: 'purple',
    features: [
      'Real-time data processing',
      'Custom dashboards',
      'Predictive analytics',
      'Data visualization',
      'Report automation',
      'Multi-source integration',
      'Collaborative workspaces',
      'Export & sharing',
    ],
    benefits: [
      'Make informed decisions',
      'Identify trends early',
      'Optimize performance',
      'Increase ROI',
    ],
  },
];

const statusColors = {
  green: 'bg-green-500/20 text-green-400',
  blue: 'bg-blue-500/20 text-blue-400',
  purple: 'bg-purple-500/20 text-purple-400',
};

export const Products = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"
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
              Our <span className="text-gradient">Products</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Innovative solutions designed to solve real-world challenges
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {products.map((product) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div>
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                          <product.icon className="w-8 h-8 text-white" />
                        </div>
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-medium ${
                            statusColors[product.statusColor as keyof typeof statusColors]
                          }`}
                        >
                          {product.status}
                        </span>
                      </div>

                      <h2 className="text-4xl font-bold mb-2 text-white">{product.name}</h2>
                      <p className="text-xl text-purple-400 mb-4">{product.tagline}</p>
                      <p className="text-gray-300 text-lg mb-6">{product.description}</p>

                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-white mb-3">Key Benefits</h3>
                        <div className="grid grid-cols-2 gap-3">
                          {product.benefits.map((benefit) => (
                            <div
                              key={benefit}
                              className="flex items-center text-gray-300 text-sm"
                            >
                              <HiCheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0" />
                              {benefit}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          size="lg"
                          onClick={() => window.location.href = '/contact'}
                          disabled={product.status === 'Coming Soon'}
                        >
                          {product.status === 'Available Now' ? 'Get Started' : 'Join Waitlist'}
                        </Button>
                        <Button size="lg" variant="outline" onClick={() => window.location.href = '/contact'}>
                          Learn More
                        </Button>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-4">Features</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.features.map((feature) => (
                          <motion.div
                            key={feature}
                            whileHover={{ x: 5 }}
                            className="flex items-start glass rounded-lg p-3"
                          >
                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 mt-1.5 mr-3 flex-shrink-0" />
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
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
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 to-blue-600/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Want a Custom Solution?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                We can build tailored products specifically for your business needs.
              </p>
              <Button size="lg" onClick={() => window.location.href = '/contact'}>
                Contact Us
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
