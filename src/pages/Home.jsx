import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronRightIcon, 
  StarIcon, 
  CheckCircleIcon, 
  ShieldCheckIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  CogIcon,
  ChartBarIcon,
  UserGroupIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  HeartIcon,
  TrophyIcon,
  PlayIcon,
  ArrowRightIcon,
  SparklesIcon,
  BoltIcon,
  FireIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CloudIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  PaintBrushIcon,
  MegaphoneIcon,
  CubeIcon,
  EyeIcon,
  CheckIcon,
  CpuChipIcon,
  ChatBubbleLeftRightIcon,
  WalletIcon,
  BuildingOfficeIcon,
  CommandLineIcon,
  GlobeAsiaAustraliaIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const Home = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { addNotification } = useApp();
  
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentProject, setCurrentProject] = useState(0);
  const [currentTech, setCurrentTech] = useState(0);

  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard');
    }
  }, [currentUser, navigate]);

  // Technology Stack with animated showcase
  const technologies = [
    {
      name: "React",
      icon: "⚛️",
      description: "Modern UI Library",
      color: "from-cyan-400 to-blue-500"
    },
    {
      name: "Node.js",
      icon: "🟢",
      description: "Backend Runtime",
      color: "from-green-400 to-emerald-500"
    },
    {
      name: "Python",
      icon: "🐍",
      description: "AI & Backend",
      color: "from-yellow-400 to-orange-500"
    },
    {
      name: "Ethereum",
      icon: "💎",
      description: "Smart Contracts",
      color: "from-purple-400 to-indigo-500"
    },
    {
      name: "Bitcoin",
      icon: "₿",
      description: "Cryptocurrency",
      color: "from-yellow-500 to-orange-600"
    },
    {
      name: "Android",
      icon: "🤖",
      description: "Mobile Platform",
      color: "from-green-500 to-teal-500"
    },
    {
      name: "iOS",
      icon: "🍎",
      description: "Apple Platform",
      color: "from-gray-400 to-gray-600"
    },
    {
      name: "AWS",
      icon: "☁️",
      description: "Cloud Services",
      color: "from-orange-400 to-red-500"
    }
  ];

  // Partner Companies (8 companies)
  const partnerCompanies = [
    {
      name: "CoinGecko",
      logo: "https://static.coingecko.com/s/thumbnail-007177f3eca19695592f0b8b0eabbdae282b54154e1be912285c9034ea6cbaf2.png",
      description: "Crypto Data Platform"
    },
    {
      name: "CoinMarketCap",
      logo: "https://s2.coinmarketcap.com/static/cloud/img/coinmarketcap_1.svg",
      description: "Market Data Provider"
    },
    {
      name: "PancakeSwap",
      logo: "https://pancakeswap.finance/logo.png",
      description: "DEX Platform"
    },
    {
      name: "Uniswap",
      logo: "https://app.uniswap.org/static/media/uniswap_logo.5f515440.svg",
      description: "DeFi Protocol"
    },
    {
      name: "OpenZeppelin",
      logo: "https://www.openzeppelin.com/hubfs/oz-iso-icon.svg",
      description: "Security Audits"
    },
    {
      name: "Polygon",
      logo: "https://cryptologos.cc/logos/polygon-matic-logo.svg",
      description: "Layer 2 Solution"
    },
    {
      name: "Binance Smart Chain",
      logo: "https://cryptologos.cc/logos/bnb-bnb-logo.svg",
      description: "Blockchain Platform"
    },
    {
      name: "Solana",
      logo: "https://cryptologos.cc/logos/solana-sol-logo.svg",
      description: "High-Speed Blockchain"
    }
  ];

  // Featured On platforms
  const featuredOn = [
    {
      name: "CoinGecko",
      logo: "🦎",
      status: "VERIFIED"
    },
    {
      name: "CoinMarketCap",
      logo: "📊",
      status: "LISTED"
    },
    {
      name: "PancakeSwap",
      logo: "🥞",
      status: "ACTIVE"
    },
    {
      name: "Uniswap",
      logo: "🦄",
      status: "LIVE"
    }
  ];

  // Professional Services Data (8 core services + additional features)
  const services = [
    {
      id: 1,
      icon: CubeIcon,
      title: "Blockchain & Crypto Solutions",
      description: "Complete blockchain ecosystem development with smart contracts, tokens, and DeFi solutions.",
      features: ["Token Creation (BSC, ETH, Solana)", "Smart Contract Audit", "DEX Listing Support", "Multi-chain Integration"],
      gradient: "from-yellow-500 to-orange-600"
    },
    {
      id: 2,
      icon: GlobeAltIcon,
      title: "Modern Website Development",
      description: "Responsive, SEO-optimized websites with custom admin panels and e-commerce integration.",
      features: ["Custom Admin Panel", "E-commerce Integration", "SEO Optimization", "Fast Loading & Secure"],
      gradient: "from-blue-500 to-cyan-600"
    },
    {
      id: 3,
      icon: ChatBubbleLeftRightIcon,
      title: "AI Chatbot Development",
      description: "Intelligent multi-platform chatbots with NLP, automation, and CRM integration.",
      features: ["Multi-platform Support", "NLP & AI Conversation", "CRM Integration", "Analytics Dashboard"],
      gradient: "from-purple-500 to-pink-600"
    },
    {
      id: 4,
      icon: DevicePhoneMobileIcon,
      title: "Mobile Application Development",
      description: "Native and cross-platform mobile apps with secure integrations and store publishing.",
      features: ["Native iOS & Android", "Cross-platform Flutter", "API Integrations", "Store Publishing Support"],
      gradient: "from-green-500 to-teal-600"
    },
    {
      id: 5,
      icon: CogIcon,
      title: "Business Automation",
      description: "Comprehensive automation solutions with CRM, ERP integration, and workflow optimization.",
      features: ["CRM & ERP Integration", "Workflow Automation", "Analytics Dashboards", "Payment Automation"],
      gradient: "from-red-500 to-rose-600"
    },
    {
      id: 6,
      icon: UserGroupIcon,
      title: "MLM Software Development",
      description: "Multi-level marketing platforms with referral systems and commission management.",
      features: ["Multi-level Referral System", "Commission Management", "Real-time Tracking", "Payment Gateway Integration"],
      gradient: "from-indigo-500 to-blue-600"
    },
    {
      id: 7,
      icon: CommandLineIcon,
      title: "Telegram Bots",
      description: "Automated Telegram bots for alerts, engagement, and data collection with API integration.",
      features: ["Automated Alerts", "User Engagement", "Custom Commands", "API Integration"],
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      id: 8,
      icon: WalletIcon,
      title: "Crypto Audits & Wallets",
      description: "Security audits and multi-coin wallet development with KYC and exchange integration.",
      features: ["Smart Contract Audits", "Multi-coin Wallets", "KYC Integration", "Exchange Integration"],
      gradient: "from-emerald-500 to-green-600"
    }
  ];

  // Why Choose Us Benefits
  const benefits = [
    {
      icon: TrophyIcon,
      title: "Trusted Experts",
      description: "5+ years of experience with 200+ successful projects delivered globally.",
      stat: "200+",
      statLabel: "Projects Completed"
    },
    {
      icon: BoltIcon,
      title: "Fast Delivery",
      description: "Rapid development cycles with quality assurance and on-time delivery.",
      stat: "1-2 Weeks",
      statLabel: "Token Creation"
    },
    {
      icon: RocketLaunchIcon,
      title: "Scalable Solutions",
      description: "Future-proof technology stack that grows with your business needs.",
      stat: "$50M+",
      statLabel: "Market Cap Deployed"
    },
    {
      icon: ShieldCheckIcon,
      title: "24/7 Support",
      description: "Round-the-clock technical support with comprehensive maintenance packages.",
      stat: "24/7",
      statLabel: "Support Available"
    }
  ];

  // Expertise levels
  const expertiseLevels = [
    { name: "Blockchain Development", level: 95 },
    { name: "AI & Machine Learning", level: 90 },
    { name: "Mobile App Development", level: 92 },
    { name: "Cloud Computing", level: 88 },
    { name: "Cybersecurity", level: 93 },
    { name: "UI/UX Design", level: 87 }
  ];

  // Awards & Certifications
  const awards = [
    {
      title: "Best Blockchain Development",
      organization: "Tech Innovation Awards 2023",
      status: "VERIFIED",
      icon: "🏆"
    },
    {
      title: "Excellence in AI Solutions",
      organization: "Digital Excellence Awards 2023",
      status: "CERTIFIED",
      icon: "🎖️"
    },
    {
      title: "Top Mobile App Developer",
      organization: "Mobile Innovation Awards 2023",
      status: "WINNER",
      icon: "🥇"
    },
    {
      title: "ISO 27001 Certified",
      organization: "Information Security Management",
      status: "ACCREDITED",
      icon: "🛡️"
    },
    {
      title: "Crypto Innovation Leader",
      organization: "Blockchain Summit 2023",
      status: "GOLD",
      icon: "⭐"
    },
    {
      title: "Startup Technology Partner",
      organization: "Entrepreneur Awards 2023",
      status: "PARTNER",
      icon: "🤝"
    },
    {
      title: "Global Tech Excellence",
      organization: "World Technology Summit",
      status: "EXCELLENCE",
      icon: "🌟"
    },
    {
      title: "Client Satisfaction Award",
      organization: "Customer Choice Awards 2023",
      status: "5-STAR",
      icon: "⭐"
    }
  ];

  // Project Gallery
  const projects = [
    {
      id: 1,
      title: "DeFi Token Platform",
      category: "Blockchain",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
      contract: "0x85C5Fbd34dAB134b867E39A6709962F54F0c442A"
    },
    {
      id: 2,
      title: "AI Trading Bot",
      category: "AI & Automation",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      contract: "0x8f36Cc333F55B09Bb71091409A3d7ADE399e3b1C"
    },
    {
      id: 3,
      title: "Mobile Crypto Wallet",
      category: "Mobile App",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop",
      contract: "0x052Bc78B043be8d39a45Bb33b1fD693d553EAf28"
    },
    {
      id: 4,
      title: "MLM Dashboard",
      category: "Web Platform",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      contract: "0x1234567890123456789012345678901234567890"
    }
  ];

  // Client Testimonials
  const testimonials = [
    {
      id: 1,
      name: "Alex Thompson",
      role: "CEO",
      company: "TechVenture",
      content: "DigiLinex delivered an outstanding blockchain solution for our business. Their expertise in smart contracts and security is unmatched!",
      rating: 5,
      avatar: "/avatar-default.svg"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      role: "Founder",
      company: "StartupMax",
      content: "The AI chatbot they developed has revolutionized our customer service. Response time improved by 300%!",
      rating: 5,
      avatar: "/avatar-default.svg"
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "CTO",
      company: "InnovateCorp",
      content: "Professional team, timely delivery, and exceptional quality. Our mobile app exceeded all expectations!",
      rating: 5,
      avatar: "/avatar-default.svg"
    },
    {
      id: 4,
      name: "Emma Davis",
      role: "Director",
      company: "FinanceFlow",
      content: "Their business automation solution streamlined our entire workflow. ROI was visible within the first month!",
      rating: 5,
      avatar: "/avatar-default.svg"
    },
    {
      id: 5,
      name: "David Rodriguez",
      role: "VP",
      company: "CryptoSphere",
      content: "The crypto audit they performed was thorough and detailed. Their security recommendations saved us from potential vulnerabilities.",
      rating: 5,
      avatar: "/avatar-default.svg"
    },
    {
      id: 6,
      name: "Lisa Wang",
      role: "Founder",
      company: "TechFlow",
      content: "DigiLinex transformed our digital presence completely. Their web development skills are truly exceptional and professional.",
      rating: 5,
      avatar: "/avatar-default.svg"
    }
  ];

  // Process Steps
  const processSteps = [
    {
      step: "1",
      title: "Token Creation",
      description: "Smart contract development with custom features and security audit"
    },
    {
      step: "2",
      title: "Website",
      description: "Professional landing page with whitepaper and roadmap"
    },
    {
      step: "3",
      title: "Listing",
      description: "DEX listing on PancakeSwap, Uniswap and other exchanges"
    },
    {
      step: "4",
      title: "Growth Support",
      description: "Marketing assistance and community building support"
    }
  ];

  // Auto-advance effects
  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    const projectInterval = setInterval(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length);
    }, 3000);

    const techInterval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % technologies.length);
    }, 2000);

    return () => {
      clearInterval(testimonialInterval);
      clearInterval(projectInterval);
      clearInterval(techInterval);
    };
  }, [testimonials.length, projects.length, technologies.length]);

  const handleGetStarted = () => {
    if (currentUser) {
      addNotification('Welcome back! Ready to start your next project?', 'success');
    } else {
      addNotification('Ready to transform your business? Let\'s get started!', 'info');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-600'
        }`}
      />
    ));
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* 1️⃣ Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
              >
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent text-lg font-semibold">
                  Premium Digital Solutions
                </span>
              </motion.div>
              
              <motion.h1 
                className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Transforming Ideas into
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Digital Reality</span>
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-300 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Blockchain | AI | Websites | Mobile Apps | Business Automation
                <br />
                <span className="text-lg text-gray-400">Trusted by 200+ founders & teams globally</span>
              </motion.p>

              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <button
                  onClick={handleGetStarted}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300"
                >
                  Start Your Project
                  <ArrowRightIcon className="w-5 h-5 ml-2 inline" />
                </button>
                
                <Link
                  to="/contact"
                  className="border-2 border-blue-400/50 text-blue-400 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-400/10 hover:border-blue-400 transform hover:scale-105 transition-all duration-300"
                >
                  Get Free Consultation
                </Link>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                className="flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-gray-400"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="w-5 h-5 text-green-400" />
                  <span>100% Verified Smart Contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrophyIcon className="w-5 h-5 text-yellow-400" />
                  <span>ISO 27001 Certified</span>
                </div>
                <div className="flex items-center gap-2">
                  <CurrencyDollarIcon className="w-5 h-5 text-green-400" />
                  <span>$50M+ Market Cap Deployed</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Illustration - Animated Tech Stack */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50">
                {/* Animated Tech Showcase */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTech}
                    initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                  >
                    <div className={`bg-gradient-to-br ${technologies[currentTech].color} w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl shadow-2xl`}>
                      {technologies[currentTech].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{technologies[currentTech].name}</h3>
                    <p className="text-gray-400">{technologies[currentTech].description}</p>
                  </motion.div>
                </AnimatePresence>

                {/* Tech Grid Preview */}
                <div className="grid grid-cols-4 gap-3 mt-8">
                  {technologies.map((tech, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTech(index)}
                      className={`p-3 rounded-lg transition-all duration-300 ${
                        index === currentTech
                          ? 'bg-gradient-to-br from-blue-500/50 to-purple-500/50 border border-blue-400'
                          : 'bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600'
                      }`}
                    >
                      <div className="text-2xl">{tech.icon}</div>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 🔥 As Featured On Section */}
      <section className="py-12 relative border-b border-gray-800">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">As Featured On</h3>
            <p className="text-gray-400">Recognized by leading crypto platforms and exchanges</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {featuredOn.map((platform, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 text-center group"
              >
                <div className="text-4xl mb-3">{platform.logo}</div>
                <h4 className="font-semibold text-white mb-2">{platform.name}</h4>
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {platform.status}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Trust Banner */}
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4 inline-block">
              <span className="text-green-400 font-semibold text-lg">
                ✅ 100% Verified Smart Contracts Audited with OpenZeppelin Standards
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2️⃣ Services Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our Professional <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive digital solutions tailored for your business success
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {services.map((service, index) => {
              // Define unique card styles for each service
              const cardStyles = [
                // Card 1: Lift Animation with Glow
                {
                  baseClass: "bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 relative overflow-hidden group cursor-pointer",
                  hoverClass: "hover:shadow-2xl hover:shadow-blue-500/25 hover:-translate-y-6 hover:border-blue-400/60",
                  iconContainer: "bg-gradient-to-br from-blue-500 to-cyan-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10",
                  iconHover: "group-hover:scale-125 group-hover:rotate-12",
                  glowEffect: "absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  titleClass: "text-xl font-bold text-white mb-4 group-hover:text-blue-300",
                  buttonClass: "bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 hover:shadow-lg hover:shadow-blue-500/30"
                },
                // Card 2: Tilt Animation with Gradient Change
                {
                  baseClass: "bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 relative overflow-hidden group cursor-pointer",
                  hoverClass: "hover:shadow-2xl hover:shadow-purple-500/25 hover:rotate-2 hover:scale-105 hover:border-purple-400/60 hover:bg-gradient-to-br hover:from-purple-900/40 hover:to-pink-900/40",
                  iconContainer: "bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10",
                  iconHover: "group-hover:scale-110 group-hover:-rotate-6",
                  glowEffect: "absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-pink-500/0 opacity-0 group-hover:opacity-100 transition-all duration-500",
                  titleClass: "text-xl font-bold text-white mb-4 group-hover:text-purple-300",
                  buttonClass: "bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 hover:shadow-lg hover:shadow-purple-500/30"
                },
                // Card 3: Icon Pulse with Intense Glow
                {
                  baseClass: "bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 relative overflow-hidden group cursor-pointer",
                  hoverClass: "hover:shadow-2xl hover:shadow-green-500/30 hover:-translate-y-3 hover:border-green-400/60",
                  iconContainer: "bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10",
                  iconHover: "group-hover:animate-pulse group-hover:scale-125",
                  glowEffect: "absolute inset-0 bg-gradient-to-r from-green-500/0 via-green-500/15 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                  titleClass: "text-xl font-bold text-white mb-4 group-hover:text-green-300",
                  buttonClass: "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 hover:shadow-lg hover:shadow-green-500/30"
                },
                // Card 4: Multi-effect (Lift + Glow + Gradient)
                {
                  baseClass: "bg-gradient-to-br from-gray-800/60 to-gray-900/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 relative overflow-hidden group cursor-pointer",
                  hoverClass: "hover:shadow-2xl hover:shadow-orange-500/25 hover:-translate-y-4 hover:scale-105 hover:border-orange-400/60 hover:bg-gradient-to-br hover:from-orange-900/30 hover:to-red-900/30",
                  iconContainer: "bg-gradient-to-br from-orange-500 to-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10",
                  iconHover: "group-hover:scale-125 group-hover:rotate-12 group-hover:animate-pulse",
                  glowEffect: "absolute inset-0 bg-gradient-to-r from-orange-500/0 via-orange-500/10 to-red-500/0 opacity-0 group-hover:opacity-100 transition-all duration-400",
                  titleClass: "text-xl font-bold text-white mb-4 group-hover:text-orange-300",
                  buttonClass: "bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 hover:shadow-lg hover:shadow-orange-500/30"
                }
              ];

              const style = cardStyles[index % 4];

              return (
                <motion.div
                  key={service.id}
                  className={`${style.baseClass} ${style.hoverClass} transition-all duration-500 ease-out`}
                  variants={fadeInUp}
                  whileHover={{ 
                    scale: index % 4 === 1 || index % 4 === 3 ? 1.05 : 1.02,
                    rotateY: index % 4 === 1 ? 5 : 0,
                    rotateX: index % 4 === 2 ? 5 : 0
                  }}
                >
                  {/* Glow Effect */}
                  <div className={style.glowEffect}></div>
                  
                  {/* Animated Background Particles */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-300"></div>
                  <div className="absolute bottom-6 left-6 w-1 h-1 bg-white/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-all duration-500 delay-100"></div>
                  
                  {/* Icon Container */}
                  <div className={`${style.iconContainer} ${style.iconHover} transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                    <service.icon className="w-8 h-8 text-white transition-all duration-300" />
                  </div>
                  
                  {/* Content */}
                  <h3 className={`${style.titleClass} transition-colors duration-300`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 group-hover:text-gray-300 transition-colors duration-300">
                    {service.description}
                  </p>
                  
                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, idx) => (
                      <motion.div 
                        key={idx} 
                        className="flex items-center text-sm text-gray-300 group-hover:text-white transition-colors duration-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <CheckIcon className="w-4 h-4 text-green-400 mr-3 flex-shrink-0 group-hover:text-green-300 transition-colors duration-300" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <Link
                    to="/login"
                    className={`w-full py-4 ${style.buttonClass} text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center group/btn relative overflow-hidden`}
                  >
                    <span className="relative z-10 flex items-center">
                      Learn More
                      <ArrowRightIcon className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform duration-300" />
                    </span>
                    {/* Button Glow Effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>





      {/* 3️⃣ Process Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple 4-step process to launch your project successfully
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl shadow-2xl shadow-blue-500/25">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
                
                {/* Connecting Line */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-purple-500/50 transform translate-x-8"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4️⃣ Why Choose Us Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">DigiLinex</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2 group"
                variants={fadeInUp}
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
                  <benefit.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">{benefit.stat}</div>
                <div className="text-sm text-gray-400 mb-4">{benefit.statLabel}</div>
                <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🎯 Referral Program Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-indigo-900/20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(120,119,198,0.3),transparent_50%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(255,119,198,0.2),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6">
              Earn <span className="bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">20–30%</span> by Referring Services
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Invite friends and businesses to DigiLinex and earn 20–30% commission on every service they buy. It's easy, fast, and fully automated.
            </p>
          </motion.div>

          {/* How It Works Cards */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                step: "1",
                title: "Sign Up",
                description: "Create your referral account and get your unique referral link instantly",
                icon: "👤",
                color: "from-blue-500 to-cyan-500"
              },
              {
                step: "2", 
                title: "Share Referral Link",
                description: "Share your link with friends, family, and business networks through social media or direct contact",
                icon: "🔗",
                color: "from-purple-500 to-pink-500"
              },
              {
                step: "3",
                title: "Earn Commission",
                description: "Get 20-30% commission automatically when someone purchases services through your link",
                icon: "💰",
                color: "from-green-500 to-emerald-500"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-purple-500/25 group"
                variants={fadeInUp}
              >
                <div className={`bg-gradient-to-br ${step.color} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-3xl">{step.icon}</span>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-white mb-2">Step {step.step}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Earnings Calculator */}
          <motion.div
            className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-3xl p-8 border border-gray-700/50 mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-white mb-4">💡 Earnings Calculator</h3>
              <p className="text-gray-300">See your potential earnings based on referrals</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              {[
                { referrals: "5 Friends", earnings: "$250", period: "per month" },
                { referrals: "10 Friends", earnings: "$500", period: "per month" },
                { referrals: "20 Friends", earnings: "$1,000", period: "per month" }
              ].map((calc, index) => (
                <div key={index} className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-6 border border-blue-500/30">
                  <div className="text-2xl font-bold text-white mb-2">{calc.referrals}</div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-1">{calc.earnings}</div>
                  <div className="text-sm text-gray-400">{calc.period}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Success Stories Carousel */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-white mb-4">🌟 Success Stories</h3>
              <p className="text-gray-300">Real people earning real money through our referral program</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  avatar: "👩‍💼",
                  earned: "$2,450",
                  testimonial: "I've earned over $2,450 in just 3 months by referring DigiLinex to my network!",
                  badge: "Gold Partner"
                },
                {
                  name: "Mike Chen",
                  avatar: "👨‍💻",
                  earned: "$1,890",
                  testimonial: "The automated commission system is amazing. I earn while I sleep!",
                  badge: "Silver Partner"
                },
                {
                  name: "Lisa Rodriguez",
                  avatar: "👩‍🚀",
                  earned: "$3,200",
                  testimonial: "Best referral program I've ever joined. The 30% commission rate is unbeatable!",
                  badge: "Platinum Partner"
                }
              ].map((story, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl rounded-3xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300">
                  <div className="text-center mb-4">
                    <div className="text-4xl mb-2">{story.avatar}</div>
                    <h4 className="text-lg font-bold text-white">{story.name}</h4>
                    <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{story.earned}</div>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 italic">"{story.testimonial}"</p>
                  <div className="text-center">
                    <span className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {story.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Partner Tiers */}
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-white mb-4">🏆 Partner Tiers</h3>
              <p className="text-gray-300">Unlock higher commission rates as you grow</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { tier: "Bronze", commission: "20%", referrals: "1-5", color: "from-orange-600 to-yellow-600", icon: "🥉" },
                { tier: "Silver", commission: "25%", referrals: "6-15", color: "from-gray-400 to-gray-600", icon: "🥈" },
                { tier: "Gold", commission: "28%", referrals: "16-30", color: "from-yellow-400 to-yellow-600", icon: "🥇" },
                { tier: "Platinum", commission: "30%", referrals: "31+", color: "from-purple-400 to-pink-600", icon: "💎" }
              ].map((tier, index) => (
                <div key={index} className={`bg-gradient-to-br ${tier.color} rounded-2xl p-6 text-center text-white shadow-2xl hover:scale-105 transition-transform duration-300`}>
                  <div className="text-3xl mb-2">{tier.icon}</div>
                  <h4 className="text-xl font-bold mb-2">{tier.tier}</h4>
                  <div className="text-2xl font-bold mb-1">{tier.commission}</div>
                  <div className="text-sm opacity-90">{tier.referrals} referrals</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Main CTA */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Link
              to="/login"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 hover:from-green-600 hover:via-blue-600 hover:to-purple-700 text-white font-bold py-6 px-12 rounded-2xl text-xl transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 group relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></span>
              <span className="relative z-10">💰 Join Referral Program</span>
              <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
              
              {/* Glowing effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 opacity-75 blur-xl group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </Link>
            
            <p className="text-gray-400 mt-6 text-lg">
              🚀 Start earning today - No fees, no limits, just pure profit!
            </p>
          </motion.div>
        </div>

        {/* Floating Animation Elements */}
        <div className="absolute top-20 left-10 text-4xl animate-bounce">💰</div>
        <div className="absolute top-40 right-20 text-3xl animate-pulse">✨</div>
        <div className="absolute bottom-20 left-20 text-3xl animate-bounce delay-1000">🎯</div>
        <div className="absolute bottom-40 right-10 text-4xl animate-pulse delay-500">🚀</div>
      </section>

      {/* 5️⃣ Expertise & Awards Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Expertise</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Proven capabilities across multiple technology domains with cutting-edge solutions.
              </p>
              
              <div className="space-y-6">
                {expertiseLevels.map((tech, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-white">
                      <span className="font-semibold">{tech.name}</span>
                      <span className="text-blue-400">{tech.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              {awards.slice(0, 8).map((award, index) => (
                <motion.div
                  key={index}
                  className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-4 border border-gray-700/50 hover:border-yellow-500/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="text-3xl mb-2">{award.icon}</div>
                  <h4 className="font-semibold text-white mb-1 text-sm">{award.title}</h4>
                  <p className="text-xs text-gray-400 mb-2">{award.organization}</p>
                  <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {award.status}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>





      {/* 8️⃣ Testimonials Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              What Our <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Real feedback from our satisfied customers worldwide
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 text-center"
              >
                <div className="flex justify-center mb-6">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed italic">
                  "{testimonials[currentTestimonial].content}"
                </p>
                <div className="flex items-center justify-center">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-16 h-16 rounded-full mr-4 border-2 border-blue-500"
                  />
                  <div className="text-left">
                    <div className="font-semibold text-white">{testimonials[currentTestimonial].name}</div>
                    <div className="text-gray-400">{testimonials[currentTestimonial].role}, {testimonials[currentTestimonial].company}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Testimonial Navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 w-8'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9️⃣ Office & Compliance Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Office & <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Compliance</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Trusted, verified, and compliant with industry standards
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-3 lg:grid-cols-5 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { title: "GST Registered", desc: "Government Tax Registration", icon: "📄" },
              { title: "MSME Registered", desc: "Micro, Small & Medium Enterprise", icon: "🏢" },
              { title: "NDA Available", desc: "Non-Disclosure Agreement", icon: "🔒" },
              { title: "Invoice & Contracts", desc: "Proper Documentation", icon: "📋" },
              { title: "Certifications", desc: "Verified & Trusted", icon: "🏆" }
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-green-500/50 transition-all duration-300 text-center group"
                variants={fadeInUp}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🔟 Call-to-Action Section */}
      <section className="py-20 relative">
        {/* Enhanced gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Work with DigiLinex to Scale Your Business
            </h2>
            <p className="text-xl lg:text-2xl mb-10 opacity-90 max-w-3xl mx-auto">
              Ready to transform your ideas into digital reality? Let's build something amazing together.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={handleGetStarted}
                className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/25"
              >
                Start Your Project Today
                <ArrowRightIcon className="w-5 h-5 ml-2 inline" />
              </button>
              
              <Link
                to="/login"
                className="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 hover:shadow-2xl hover:shadow-white/25 transform hover:scale-105 transition-all duration-300"
              >
                Get Free Consultation
              </Link>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-3 gap-8 mt-12 max-w-3xl mx-auto">
              <div className="flex items-center justify-center gap-3">
                <EnvelopeIcon className="w-6 h-6" />
                <span>info@digilinex.com</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <PhoneIcon className="w-6 h-6" />
                <span>+91 (555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center gap-3">
                <MapPinIcon className="w-6 h-6" />
                <span>Noida, UP, India</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>


    </div>
  );
};

export default Home;