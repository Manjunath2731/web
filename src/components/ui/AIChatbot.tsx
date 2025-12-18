import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiSparkles, HiPaperAirplane } from 'react-icons/hi';
import { Button } from './Button';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const quickQuestions = [
  'What services do you offer?',
  'Tell me about Poorvadi LMS',
  'How can AI help my business?',
  'What industries do you serve?',
  'How do I get started?',
];

// Simple AI response logic (replace with actual API call in production)
const getAIResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();

  if (message.includes('service') || message.includes('what do you')) {
    return "Poorvadi offers comprehensive technology solutions including:\n\n• Custom Software Development\n• AI & Machine Learning Solutions\n• Learning Management Systems (LMS)\n• Mobile App Development\n• Cloud Solutions\n• Data Engineering\n\nWe specialize in building scalable, innovative solutions tailored to your business needs. Would you like to know more about any specific service?";
  }

  if (message.includes('lms') || message.includes('learning')) {
    return "Poorvadi LMS is our flagship learning management system featuring:\n\n• AI-powered personalization\n• Interactive course builder\n• Real-time progress tracking\n• Gamification & rewards\n• Mobile-first design\n• Advanced analytics\n• Live video classes\n\nIt's designed for both educational institutions and corporate training. Would you like to schedule a demo?";
  }

  if (message.includes('ai') || message.includes('artificial intelligence') || message.includes('machine learning')) {
    return "Our AI solutions can transform your business through:\n\n• Predictive Analytics - Forecast trends and make data-driven decisions\n• Process Automation - Reduce manual work and increase efficiency\n• Natural Language Processing - Build intelligent chatbots and virtual assistants\n• Computer Vision - Automate image and video analysis\n• Recommendation Systems - Personalize user experiences\n\nAI can help reduce costs, improve accuracy, and unlock new insights from your data. What's your specific use case?";
  }

  if (message.includes('industry') || message.includes('industries') || message.includes('who')) {
    return "We serve clients across multiple industries:\n\n• Education & E-learning\n• Healthcare & Medical\n• Finance & Banking\n• E-commerce & Retail\n• Manufacturing & Logistics\n• Technology & SaaS\n\nOur solutions are adaptable to any industry's unique requirements. We've delivered 100+ successful projects worldwide!";
  }

  if (message.includes('price') || message.includes('cost') || message.includes('pricing')) {
    return "Our pricing is tailored to each project based on:\n\n• Project scope and complexity\n• Technology requirements\n• Timeline and resources needed\n• Ongoing support needs\n\nWe offer flexible engagement models including fixed-price, time & materials, and dedicated teams. I'd recommend scheduling a consultation with our team to discuss your specific needs and get a custom quote. Shall I help you connect with our team?";
  }

  if (message.includes('start') || message.includes('begin') || message.includes('contact')) {
    return "Getting started is easy! Here's how:\n\n1. Tell us about your project through our contact form\n2. Schedule a free consultation call\n3. Receive a detailed proposal and timeline\n4. Start building your solution!\n\nYou can reach us at contact@poorvadi.com or fill out the contact form on our website. Would you like me to direct you to the contact page?";
  }

  if (message.includes('team') || message.includes('people') || message.includes('developers')) {
    return "Our team consists of 15+ experienced professionals:\n\n• Full-stack developers\n• AI/ML specialists\n• UI/UX designers\n• DevOps engineers\n• Project managers\n\nWith 5+ years of combined experience, we've successfully delivered projects for 50+ happy clients. We believe in collaboration, innovation, and delivering exceptional results!";
  }

  if (message.includes('product') || message.includes('poorvadi')) {
    return "Our key products include:\n\n🎓 Poorvadi LMS - Next-gen learning management system (Available Now)\n\n🤖 AI Assistant Platform - Intelligent chatbots for customer engagement (Coming Soon)\n\n📊 Analytics Suite - Business intelligence and data visualization (Coming Soon)\n\nWhich product interests you the most?";
  }

  if (message.includes('portfolio') || message.includes('projects') || message.includes('work')) {
    return "We've completed 100+ projects including:\n\n• Enterprise LMS platforms for educational institutions\n• AI-powered recommendation systems\n• Custom CRM and ERP solutions\n• E-commerce platforms with ML-based personalization\n• Mobile apps with 100K+ downloads\n\nWe'd be happy to share case studies relevant to your industry. What type of project are you interested in?";
  }

  if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
    return "Hello! 👋 I'm Poorvadi AI, your virtual assistant. I'm here to help you learn about our services, products, and how we can help transform your business with technology. What would you like to know?";
  }

  if (message.includes('thank') || message.includes('thanks')) {
    return "You're welcome! Feel free to ask me anything else about Poorvadi's services, products, or capabilities. I'm here to help! 😊";
  }

  // Default response
  return "That's an interesting question! While I can help with general information about Poorvadi's services, products, and capabilities, I'd recommend connecting with our team for more specific inquiries.\n\nYou can ask me about:\n• Our services and solutions\n• Products like Poorvadi LMS\n• Industries we serve\n• How to get started\n• Our team and experience\n\nOr feel free to contact us directly at contact@poorvadi.com for personalized assistance!";
};

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm Poorvadi AI 👋\n\nI can help you learn about our services, products, and capabilities. What would you like to know?",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      text: getAIResponse(inputValue),
      sender: 'ai',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    setTimeout(() => handleSendMessage(), 100);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-purple-500/50 flex items-center justify-center group"
            aria-label="Open AI Chat"
          >
            <HiSparkles className="w-8 h-8 animate-pulse-glow" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-8 right-8 z-50 w-[400px] h-[600px] glass-strong rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-white/20"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <HiSparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Poorvadi AI</h3>
                  <div className="flex items-center gap-1 text-xs text-white/80">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              >
                <HiX className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                        : 'glass text-gray-200'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="glass rounded-2xl px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.slice(0, 3).map((question) => (
                    <button
                      key={question}
                      onClick={() => handleQuickQuestion(question)}
                      className="text-xs px-3 py-1.5 rounded-full glass hover:glass-strong transition-all text-gray-300 hover:text-white"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-3 rounded-xl glass text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    inputValue.trim()
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50'
                      : 'glass opacity-50 cursor-not-allowed'
                  }`}
                >
                  <HiPaperAirplane className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
