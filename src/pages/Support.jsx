import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  LifebuoyIcon, 
  ChatBubbleLeftRightIcon, 
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import DashboardLayout from '../components/Dashboard/DashboardLayout';
import SupportTickets from './SupportTickets';

const Support = () => {
  const [activeTab, setActiveTab] = useState('tickets');

  const supportOptions = [
    {
      id: 'tickets',
      title: 'Support Tickets',
      description: 'Create and manage your support requests',
      icon: DocumentTextIcon,
      color: 'from-blue-500 to-cyan-500',
      glowColor: 'shadow-blue-500/25'
    },
    {
      id: 'live-chat',
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      icon: ChatBubbleLeftRightIcon,
      color: 'from-green-500 to-emerald-500',
      glowColor: 'shadow-green-500/25'
    },
    {
      id: 'faq',
      title: 'FAQ',
      description: 'Find answers to common questions',
      icon: QuestionMarkCircleIcon,
      color: 'from-purple-500 to-pink-500',
      glowColor: 'shadow-purple-500/25'
    },
    {
      id: 'contact',
      title: 'Contact Info',
      description: 'Reach us through various channels',
      icon: PhoneIcon,
      color: 'from-orange-500 to-red-500',
      glowColor: 'shadow-orange-500/25'
    }
  ];

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      label: 'Email Support',
      value: 'support@digilinex.com',
      description: 'Get help via email'
    },
    {
      icon: PhoneIcon,
      label: 'Phone Support',
      value: '+1 (555) 123-4567',
      description: 'Call us for urgent issues'
    },
    {
      icon: ClockIcon,
      label: 'Business Hours',
      value: '24/7 Support',
      description: 'We\'re always here to help'
    }
  ];

  const faqItems = [
    {
      question: 'How do I track my order status?',
      answer: 'You can track your order status in the Orders section of your dashboard. You\'ll receive real-time updates on your order progress.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and cryptocurrency payments including Bitcoin, Ethereum, and USDT.'
    },
    {
      question: 'How long does service delivery take?',
      answer: 'Delivery times vary by service type. Most services are completed within 3-7 business days. Premium services may take longer for quality assurance.'
    },
    {
      question: 'Can I request revisions?',
      answer: 'Yes! Most services include 2-3 free revisions. Additional revisions may be available for a small fee depending on the service.'
    },
    {
      question: 'How do I join the affiliate program?',
      answer: 'Visit our Affiliate Program page and click "Join Now". You\'ll need to complete an application and wait for approval.'
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'tickets':
        return <SupportTickets />;
      
      case 'live-chat':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/25">
                  <ChatBubbleLeftRightIcon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Live Chat Support</h3>
                <p className="text-gray-300 mb-8">Connect with our support team instantly for real-time assistance</p>
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(34, 197, 94, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-green-500/25 transition-all duration-300"
                >
                  Start Live Chat
                </motion.button>
              </div>
            </div>
          </div>
        );
      
      case 'faq':
        return (
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Frequently Asked Questions</h3>
            {faqItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                  <QuestionMarkCircleIcon className="w-5 h-5 text-blue-400 mr-2" />
                  {item.question}
                </h4>
                <p className="text-gray-300 leading-relaxed">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        );
      
      case 'contact':
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {contactInfo.map((contact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 text-center"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-500/25">
                    <contact.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{contact.label}</h4>
                  <p className="text-blue-400 font-medium mb-2">{contact.value}</p>
                  <p className="text-gray-400 text-sm">{contact.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        );
      
      default:
        return <SupportTickets />;
    }
  };

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
                <LifebuoyIcon className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Support Center
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Get the help you need, when you need it. Our support team is here to assist you 24/7.
            </p>
          </motion.div>

          {/* Support Options Navigation */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {supportOptions.map((option, index) => (
              <motion.button
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(option.id)}
                className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                  activeTab === option.id
                    ? `bg-gradient-to-br ${option.color} border-transparent shadow-xl ${option.glowColor}`
                    : 'bg-gradient-to-br from-gray-900/90 to-gray-800/90 backdrop-blur-xl border-gray-700/50 hover:border-gray-600/50'
                }`}
              >
                <div className="text-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                    activeTab === option.id ? 'bg-white/20' : 'bg-gradient-to-br from-blue-500/20 to-purple-500/20'
                  }`}>
                    <option.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{option.title}</h3>
                  <p className="text-sm text-gray-300">{option.description}</p>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Content Area */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderContent()}
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Support;