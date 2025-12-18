import { motion } from 'framer-motion';
import { Card, Button } from '../components/ui';
import { HiClock, HiUser, HiArrowRight } from 'react-icons/hi';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Education',
    excerpt:
      'Exploring how artificial intelligence is transforming the way we learn and teach in the digital age.',
    author: 'Sarah Johnson',
    date: 'Dec 10, 2025',
    readTime: '5 min read',
    category: 'AI & Technology',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
  },
  {
    id: 2,
    title: 'Building Scalable Web Applications',
    excerpt:
      'Best practices and architectural patterns for creating web applications that can handle millions of users.',
    author: 'Michael Chen',
    date: 'Dec 8, 2025',
    readTime: '8 min read',
    category: 'Development',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
  },
  {
    id: 3,
    title: 'The Rise of No-Code Platforms',
    excerpt:
      'How no-code and low-code platforms are democratizing software development and empowering non-technical users.',
    author: 'Emily Rodriguez',
    date: 'Dec 5, 2025',
    readTime: '6 min read',
    category: 'Innovation',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
  },
  {
    id: 4,
    title: 'Cybersecurity in 2025',
    excerpt:
      'Key trends and challenges in cybersecurity that every organization should be aware of.',
    author: 'David Park',
    date: 'Dec 3, 2025',
    readTime: '7 min read',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=500&fit=crop',
  },
  {
    id: 5,
    title: 'Cloud Computing Best Practices',
    excerpt:
      'Essential strategies for optimizing your cloud infrastructure and reducing costs.',
    author: 'Lisa Thompson',
    date: 'Dec 1, 2025',
    readTime: '9 min read',
    category: 'Cloud',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=500&fit=crop',
  },
  {
    id: 6,
    title: 'UX Design Trends for 2025',
    excerpt:
      'Discover the latest design trends that are shaping user experiences across digital platforms.',
    author: 'Alex Kumar',
    date: 'Nov 28, 2025',
    readTime: '4 min read',
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=500&fit=crop',
  },
];

const categories = [
  'All',
  'AI & Technology',
  'Development',
  'Innovation',
  'Security',
  'Cloud',
  'Design',
];

export const Blog = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 animated-gradient" />

        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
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
              Our <span className="text-gradient">Blog</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Insights, stories, and ideas from the world of technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  category === 'All'
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'glass text-gray-300 hover:text-white hover:glass-strong'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="overflow-hidden cursor-pointer group">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                <div className="relative h-64 lg:h-full overflow-hidden">
                  <img
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 rounded-full text-sm font-medium bg-purple-600 text-white">
                      Featured
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="text-sm text-purple-400 font-medium mb-2">
                    {blogPosts[0].category}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white group-hover:text-gradient transition-all">
                    {blogPosts[0].title}
                  </h2>
                  <p className="text-gray-400 text-lg mb-6">{blogPosts[0].excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center">
                        <HiUser className="w-4 h-4 mr-1" />
                        {blogPosts[0].author}
                      </div>
                      <div className="flex items-center">
                        <HiClock className="w-4 h-4 mr-1" />
                        {blogPosts[0].readTime}
                      </div>
                    </div>
                    <div className="text-purple-400 font-medium group-hover:translate-x-2 transition-transform flex items-center">
                      Read More <HiArrowRight className="ml-2" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full cursor-pointer group overflow-hidden">
                  <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="text-sm text-purple-400 font-medium mb-2">
                    {post.category}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-gradient transition-all">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-400 pt-4 border-t border-white/10">
                    <div className="flex items-center">
                      <HiClock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                    <div className="text-purple-400 font-medium group-hover:translate-x-2 transition-transform flex items-center">
                      Read <HiArrowRight className="ml-1" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get the latest insights, updates, and stories delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <Button size="lg">Subscribe</Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};
