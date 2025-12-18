import { motion } from 'framer-motion';
import { Card, SectionHeading, Button } from '../components/ui';
import {
  HiUsers,
  HiLightningBolt,
  HiAcademicCap,
  HiTrendingUp,
  HiLocationMarker,
  HiBriefcase,
} from 'react-icons/hi';

const benefits = [
  {
    icon: HiTrendingUp,
    title: 'Competitive Salary',
    description: 'Industry-leading compensation packages with performance bonuses.',
  },
  {
    icon: HiAcademicCap,
    title: 'Learning & Growth',
    description: 'Continuous learning opportunities and professional development programs.',
  },
  {
    icon: HiLightningBolt,
    title: 'Flexible Work',
    description: 'Remote work options and flexible hours for work-life balance.',
  },
  {
    icon: HiUsers,
    title: 'Great Culture',
    description: 'Collaborative environment with talented and passionate team members.',
  },
];

const openings = [
  {
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Remote / Bangalore',
    type: 'Full-time',
    description:
      'We are looking for an experienced full-stack developer to join our engineering team and build scalable web applications.',
    requirements: [
      '5+ years of experience with React and Node.js',
      'Strong knowledge of TypeScript',
      'Experience with cloud platforms (AWS/Azure)',
      'Excellent problem-solving skills',
    ],
  },
  {
    title: 'AI/ML Engineer',
    department: 'Engineering',
    location: 'Remote / Bangalore',
    type: 'Full-time',
    description:
      'Join our AI team to develop and deploy machine learning models and intelligent automation solutions.',
    requirements: [
      'MS/PhD in Computer Science or related field',
      'Experience with TensorFlow or PyTorch',
      'Strong Python programming skills',
      'Knowledge of NLP and computer vision',
    ],
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote / Bangalore',
    type: 'Full-time',
    description:
      'Create beautiful and intuitive user experiences for our products and client projects.',
    requirements: [
      '3+ years of UI/UX design experience',
      'Proficiency in Figma and design tools',
      'Strong portfolio demonstrating your work',
      'Understanding of user-centered design',
    ],
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote / Bangalore',
    type: 'Full-time',
    description:
      'Build and maintain our cloud infrastructure and CI/CD pipelines for seamless deployments.',
    requirements: [
      'Experience with AWS/Azure/GCP',
      'Knowledge of Docker and Kubernetes',
      'Proficiency in scripting (Bash, Python)',
      'Understanding of security best practices',
    ],
  },
];

export const Careers = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 left-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"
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
              Join <span className="text-gradient">Our Team</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Build the future with passionate innovators and cutting-edge technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                Why Poorvadi?
              </h2>
              <div className="space-y-4 text-gray-300 text-lg">
                <p>
                  At Poorvadi, we believe in creating an environment where innovation thrives
                  and talent flourishes. We're more than just a company - we're a family of
                  passionate individuals driven by a common goal.
                </p>
                <p>
                  Whether you're just starting your career or you're a seasoned professional,
                  you'll find opportunities to learn, grow, and make a real impact.
                </p>
                <p>
                  Join us in building the future of technology and transforming businesses
                  around the world.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10" />
                <div className="relative z-10">
                  <h3 className="text-3xl font-bold mb-6 text-white">Our Values</h3>
                  <ul className="space-y-4">
                    {[
                      'Innovation and continuous improvement',
                      'Collaboration and teamwork',
                      'Integrity and transparency',
                      'Customer-first mindset',
                      'Work-life balance',
                    ].map((value) => (
                      <li key={value} className="flex items-start text-gray-300">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 mt-2 mr-3 flex-shrink-0" />
                        {value}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Benefits */}
          <SectionHeading title="Benefits & Perks" subtitle="What we offer to our team members" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                    <benefit.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{benefit.title}</h3>
                  <p className="text-gray-400 text-sm">{benefit.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Open Positions"
            subtitle="Find your next career opportunity"
          />

          <div className="space-y-6">
            {openings.map((job, index) => (
              <motion.div
                key={job.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-xl transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/20 text-purple-400">
                          {job.department}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 text-gray-400 text-sm mb-4">
                        <div className="flex items-center">
                          <HiLocationMarker className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <HiBriefcase className="w-4 h-4 mr-1" />
                          {job.type}
                        </div>
                      </div>

                      <p className="text-gray-300 mb-4">{job.description}</p>

                      <div>
                        <h4 className="font-semibold text-white mb-2">Requirements:</h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req) => (
                            <li key={req} className="flex items-start text-sm text-gray-400">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 mr-2 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="lg:ml-6">
                      <Button onClick={() => window.location.href = '/contact'}>
                        Apply Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-gray-400 mb-4">Don't see a position that fits?</p>
            <Button size="lg" variant="outline" onClick={() => window.location.href = '/contact'}>
              Send Us Your Resume
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
