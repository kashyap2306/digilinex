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
  FireIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { getServices, getDigitalProducts, getFeaturedTestimonials } from '../firebase/firestore';
import AnimatedButton from '../components/AnimatedButton';
import AnimatedCard from '../components/AnimatedCard';

const Home = () => {
  const { user } = useAuth();
  const { addNotification } = useApp();
  
  const [featuredServices, setFeaturedServices] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(true);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Stats data
  const stats = {
    totalUsers: 5000,
    totalServices: 150,
    satisfactionRate: 98,
    yearsExperience: 8,
    projectsCompleted: 2500,
    countriesServed: 25
  };

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        // Load services
        const servicesData = await getServices();
        setFeaturedServices(servicesData.slice(0, 6));
        setServicesLoading(false);

        // Load products
        const productsData = await getDigitalProducts();
        setFeaturedProducts(productsData.slice(0, 3));
        setProductsLoading(false);

        // Load testimonials
        const testimonialsData = await getFeaturedTestimonials();
        setTestimonials(testimonialsData.length > 0 ? testimonialsData : mockTestimonials);
        setTestimonialsLoading(false);
      } catch (error) {
        console.error('Error loading data:', error);
        // Use mock data on error
        setFeaturedServices(mockServices);
        setFeaturedProducts(mockProducts);
        setTestimonials(mockTestimonials);
        setServicesLoading(false);
        setProductsLoading(false);
        setTestimonialsLoading(false);
      }
    };

    loadData();
  }, []);

  // Mock data
  const mockServices = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies",
      price: 999,
      category: "Development",
      rating: 4.9,
      reviewCount: 150,
      images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"],
      icon: GlobeAltIcon
    },
    {
      id: 2,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      price: 1499,
      category: "Development",
      rating: 4.8,
      reviewCount: 120,
      images: ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop"],
      icon: DevicePhoneMobileIcon
    },
    {
      id: 3,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies to grow your business",
      price: 799,
      category: "Marketing",
      rating: 4.9,
      reviewCount: 200,
      images: ["https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=300&fit=crop"],
      icon: ChartBarIcon
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Beautiful and intuitive user interfaces that convert visitors",
      price: 699,
      category: "Design",
      rating: 4.8,
      reviewCount: 180,
      images: ["https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop"],
      icon: SparklesIcon
    },
    {
      id: 5,
      title: "SEO Optimization",
      description: "Boost your search engine rankings and organic traffic",
      price: 599,
      category: "Marketing",
      rating: 4.7,
      reviewCount: 160,
      images: ["https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=400&h=300&fit=crop"],
      icon: RocketLaunchIcon
    },
    {
      id: 6,
      title: "E-commerce Solutions",
      description: "Complete online store setup with payment integration",
      price: 1299,
      category: "Development",
      rating: 4.9,
      reviewCount: 140,
      images: ["https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop"],
      icon: CogIcon
    }
  ];

  const mockProducts = [
    {
      id: 1,
      title: "Website Templates Pack",
      description: "Professional website templates for various industries",
      price: 49,
      rating: 4.8,
      reviewCount: 89,
      images: ["https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop"]
    },
    {
      id: 2,
      title: "Digital Marketing Course",
      description: "Complete guide to digital marketing strategies and tools",
      price: 99,
      rating: 4.9,
      reviewCount: 156,
      images: ["https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=400&h=300&fit=crop"]
    },
    {
      id: 3,
      title: "SEO Toolkit",
      description: "Essential tools and resources for SEO optimization",
      price: 79,
      rating: 4.7,
      reviewCount: 92,
      images: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop"]
    }
  ];

  const mockTestimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content: "DigiLinex transformed our online presence completely. Their team delivered exceptional results that exceeded our expectations.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
      company: "TechStart Inc."
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Marketing Director",
      content: "The digital marketing strategies implemented by DigiLinex increased our leads by 300% in just 3 months.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      company: "Growth Solutions"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Founder, Creative Studio",
      content: "Professional, reliable, and innovative. DigiLinex is our go-to partner for all digital solutions.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      company: "Creative Studio"
    }
  ];

  // Auto-advance testimonials
  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  const handleGetStarted = () => {
    if (user) {
      addNotification('Welcome back! Explore our services below.', 'info');
    } else {
      addNotification('Sign up to get started with our services!', 'info');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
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
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-purple-900/90 to-indigo-900/90"></div>
          
          {/* Floating Elements */}
          <motion.div
            className="absolute top-20 left-20 w-32 h-32 bg-blue-400/20 rounded-full blur-xl"
            animate={{
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-40 h-40 bg-purple-400/20 rounded-full blur-xl"
            animate={{
              y: [0, 20, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-400/20 rounded-full blur-xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -30, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-8 leading-tight"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Transform Your
              <motion.span 
                className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                Digital Future
              </motion.span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Unlock your business potential with our comprehensive digital services. 
              From cutting-edge web development to powerful digital marketing strategies, 
              we're your trusted partner in digital transformation.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <AnimatedButton
                  variant="primary"
                  size="large"
                  onClick={handleGetStarted}
                  className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:from-yellow-300 hover:to-orange-400 px-12 py-6 text-xl font-bold rounded-full shadow-2xl transition-all duration-300 flex items-center gap-3"
                >
                  Get Started Today
                  <RocketLaunchIcon className="w-6 h-6" />
                </AnimatedButton>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <button
                  onClick={() => setIsVideoModalOpen(true)}
                  className="flex items-center gap-4 text-white hover:text-yellow-400 transition-colors duration-300 group"
                >
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all duration-300">
                    <PlayIcon className="w-8 h-8 ml-1" />
                  </div>
                  <span className="text-lg font-semibold">Watch Demo</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              className="flex flex-wrap justify-center items-center gap-8 opacity-80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <ShieldCheckIcon className="w-6 h-6 text-green-400" />
                <span className="text-sm">SSL Secured</span>
              </div>
              <div className="flex items-center gap-2">
                <TrophyIcon className="w-6 h-6 text-yellow-400" />
                <span className="text-sm">Award Winning</span>
              </div>
              <div className="flex items-center gap-2">
                <HeartIcon className="w-6 h-6 text-red-400" />
                <span className="text-sm">5000+ Happy Clients</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900"></div>
        <div className="relative container mx-auto px-4">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { value: stats.totalUsers, label: "Happy Clients", icon: UserGroupIcon, color: "text-blue-600" },
              { value: stats.projectsCompleted, label: "Projects Done", icon: CheckCircleIcon, color: "text-green-600" },
              { value: stats.satisfactionRate, label: "Satisfaction", suffix: "%", icon: HeartIcon, color: "text-red-600" },
              { value: stats.yearsExperience, label: "Years Experience", icon: TrophyIcon, color: "text-yellow-600" },
              { value: stats.totalServices, label: "Services", icon: CogIcon, color: "text-purple-600" },
              { value: stats.countriesServed, label: "Countries", icon: GlobeAltIcon, color: "text-indigo-600" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center group"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color} bg-gray-100 dark:bg-gray-800 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <motion.div 
                  className={`text-4xl font-bold ${stat.color} mb-2`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                >
                  {stat.value.toLocaleString()}{stat.suffix}
                </motion.div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Our Premium Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Comprehensive digital solutions designed to accelerate your business growth and maximize your online potential
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {featuredServices.map((service, index) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <AnimatedCard className="h-full bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className="relative">
                    <img
                      src={service.images?.[0] || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop'}
                      alt={service.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {service.category}
                    </div>
                    <div className="absolute bottom-4 left-4">
                      {service.icon && (
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                          <service.icon className="w-6 h-6 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {renderStars(Math.floor(service.rating))}
                        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                          ({service.reviewCount} reviews)
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-blue-600">
                        ${service.price}
                      </div>
                    </div>
                    
                    <Link to={`/services/${service.id}`}>
                      <motion.button
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center gap-2 group"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Learn More
                        <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </motion.button>
                    </Link>
                  </div>
                </AnimatedCard>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link to="/services">
              <motion.button
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center gap-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View All Services
                <ChevronRightIcon className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Why Choose DigiLinex?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We're not just another digital agency. We're your strategic partner in digital transformation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: BoltIcon,
                title: "Lightning Fast Delivery",
                description: "We deliver projects 50% faster than industry standards without compromising quality.",
                color: "text-yellow-500"
              },
              {
                icon: ShieldCheckIcon,
                title: "100% Satisfaction Guarantee",
                description: "We're so confident in our work that we offer a complete satisfaction guarantee.",
                color: "text-green-500"
              },
              {
                icon: UserGroupIcon,
                title: "Expert Team",
                description: "Our team consists of certified professionals with years of industry experience.",
                color: "text-blue-500"
              },
              {
                icon: FireIcon,
                title: "Cutting-Edge Technology",
                description: "We use the latest technologies and frameworks to build future-proof solutions.",
                color: "text-red-500"
              },
              {
                icon: HeartIcon,
                title: "24/7 Support",
                description: "Round-the-clock support to ensure your business never stops growing.",
                color: "text-pink-500"
              },
              {
                icon: TrophyIcon,
                title: "Award-Winning Results",
                description: "Our work has been recognized by industry leaders and satisfied clients worldwide.",
                color: "text-purple-500"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className={`inline-flex items-center justify-center w-20 h-20 ${feature.color} bg-gray-100 dark:bg-gray-800 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our services.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12 text-center"
              >
                <div className="flex justify-center mb-6">
                  {renderStars(testimonials[currentTestimonial]?.rating || 5)}
                </div>
                <blockquote className="text-2xl md:text-3xl font-light text-gray-700 dark:text-gray-300 mb-8 italic leading-relaxed">
                  "{testimonials[currentTestimonial]?.content}"
                </blockquote>
                <div className="flex items-center justify-center">
                  <img
                    src={testimonials[currentTestimonial]?.avatar || 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face'}
                    alt={testimonials[currentTestimonial]?.name}
                    className="w-16 h-16 rounded-full mr-4 border-4 border-gray-200 dark:border-gray-600"
                  />
                  <div className="text-left">
                    <div className="font-bold text-xl text-gray-900 dark:text-white">
                      {testimonials[currentTestimonial]?.name}
                    </div>
                    <div className="text-gray-600 dark:text-gray-400">
                      {testimonials[currentTestimonial]?.role}
                    </div>
                    <div className="text-sm text-blue-600 dark:text-blue-400">
                      {testimonials[currentTestimonial]?.company}
                    </div>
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
                      ? 'bg-blue-600 scale-125' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-40 h-40 bg-yellow-400/10 rounded-full blur-xl"
            animate={{
              y: [0, 30, 0],
              scale: [1, 0.8, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto opacity-90 leading-relaxed">
              Join thousands of satisfied clients who have accelerated their growth with our digital services. 
              Let's build something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to={user ? "/services" : "/register"}>
                  <button className="bg-white text-blue-600 hover:bg-gray-100 px-12 py-6 text-xl font-bold rounded-full shadow-2xl transition-all duration-300 flex items-center gap-3">
                    {user ? "Browse Services" : "Get Started Free"}
                    <RocketLaunchIcon className="w-6 h-6" />
                  </button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link to="/contact">
                  <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-12 py-6 text-xl font-bold rounded-full transition-all duration-300 flex items-center gap-3">
                    Contact Us
                    <ArrowRightIcon className="w-6 h-6" />
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoModalOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVideoModalOpen(false)}
          >
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Watch Our Demo
                </h3>
                <button
                  onClick={() => setIsVideoModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PlayIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Demo video would be embedded here</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;