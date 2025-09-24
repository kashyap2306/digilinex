import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
  // eslint-disable-next-line no-unused-vars
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const [stats] = useState({
    totalUsers: 10000,
    totalServices: 500,
    satisfactionRate: 98,
    yearsExperience: 10
  });

  // Load real services and products from Firestore
  useEffect(() => {
    const loadFeaturedContent = async () => {
      try {
        // Load services
        const servicesResult = await getServices();
        if (servicesResult.success) {
          setFeaturedServices(servicesResult.data.slice(0, 6)); // Show first 6 services
        }
        setServicesLoading(false);

        // Load digital products
        const productsResult = await getDigitalProducts();
        if (productsResult.success) {
          setFeaturedProducts(productsResult.data.slice(0, 6)); // Show first 6 products
        }
        setProductsLoading(false);

        // Load testimonials
        const testimonialsResult = await getFeaturedTestimonials(3);
        if (testimonialsResult.success && testimonialsResult.data.length > 0) {
          setTestimonials(testimonialsResult.data);
        } else {
          // Fallback to mock testimonials if no real testimonials exist
          setTestimonials([
            {
              id: 1,
              name: 'Sarah Johnson',
              role: 'CEO, TechStart Inc.',
              content: 'DigiLineX transformed our business with their innovative digital solutions. Highly recommended!',
              rating: 5,
              avatar: '/api/placeholder/60/60',
              featured: true
            },
            {
              id: 2,
              name: 'Michael Chen',
              role: 'Marketing Director, GrowthCorp',
              content: 'Exceptional service quality and professional team. They delivered exactly what we needed.',
              rating: 5,
              avatar: '/api/placeholder/60/60',
              featured: true
            },
            {
              id: 3,
              name: 'Emily Rodriguez',
              role: 'Founder, CreativeStudio',
              content: 'Outstanding web development services. The team understood our vision and delivered beyond expectations.',
              rating: 5,
              avatar: '/api/placeholder/60/60',
              featured: true
            }
          ]);
        }
        setTestimonialsLoading(false);
      } catch (error) {
        console.error('Error loading featured content:', error);
        setServicesLoading(false);
        setProductsLoading(false);
        setTestimonialsLoading(false);
      }
    };

    loadFeaturedContent();
  }, []);

  // Combine services and products for carousel
  const carouselItems = [
    ...featuredServices.map(service => ({
      ...service,
      type: 'service',
      image: service.images?.[0] || '/api/placeholder/400/250',
      link: `/services/${service.id}`
    })),
    ...featuredProducts.map(product => ({
      ...product,
      type: 'product',
      image: product.images?.[0] || '/api/placeholder/400/250',
      link: `/products/${product.id}`
    }))
  ];

  // Auto-advance carousel
  useEffect(() => {
    if (carouselItems.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [carouselItems.length]);



  const handleGetStarted = () => {
    if (user) {
      addNotification('Welcome back! Explore our services below.', 'info');
    } else {
      addNotification('Sign up to get started with our services!', 'info');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <span
        key={index}
        className={`text-sm ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
      >
        ★
      </span>
    ));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselItems.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselItems.length) % carouselItems.length);
  };

  return (
    <div className="min-h-screen">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-32 h-32 bg-yellow-400 opacity-10 rounded-full animate-bounce"></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-400 opacity-10 rounded-full animate-ping"></div>
          <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-blue-300 opacity-10 rounded-full animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Transform Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 animate-pulse">
              Digital Presence
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto leading-relaxed opacity-90">
            Unlock your business potential with our comprehensive digital services. 
            From web development to digital marketing, we've got you covered with cutting-edge solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <AnimatedButton
              variant="primary"
              size="large"
              onClick={handleGetStarted}
              className="bg-white text-blue-600 hover:bg-gray-100 hover:scale-105 px-10 py-5 text-lg font-semibold rounded-full shadow-2xl transition-all duration-300"
            >
              Get Started Today
            </AnimatedButton>
            <Link to="/services">
              <AnimatedButton
                variant="outline"
                size="large"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 hover:scale-105 px-10 py-5 text-lg font-semibold rounded-full transition-all duration-300"
              >
                Explore Services
              </AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="text-5xl font-bold text-blue-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stats.totalUsers.toLocaleString()}+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Happy Clients</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold text-purple-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stats.totalServices}+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Services Delivered</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold text-green-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stats.satisfactionRate}%
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Satisfaction Rate</div>
            </div>
            <div className="text-center group">
              <div className="text-5xl font-bold text-orange-600 mb-3 group-hover:scale-110 transition-transform duration-300">
                {stats.yearsExperience}+
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Featured Services & Products Carousel */}
      <section className="py-24 bg-gray-900 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Featured Services & Products
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Discover our most popular digital services and products designed to accelerate your business growth
            </p>
          </div>

          {/* Carousel */}
          {carouselItems.length > 0 && (
            <div className="relative mb-16">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {carouselItems.map((item, index) => (
                    <div key={`${item.type}-${item.id}`} className="w-full flex-shrink-0">
                      <div className="relative h-96 bg-gradient-to-r from-blue-500 to-purple-600">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                          <div className="max-w-4xl mx-auto">
                            <div className="flex items-center mb-4">
                              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                                item.type === 'service' 
                                  ? 'bg-blue-600 text-white' 
                                  : 'bg-purple-600 text-white'
                              }`}>
                                {item.type === 'service' ? 'Service' : 'Digital Product'}
                              </span>
                              {item.category && (
                                <span className="ml-3 px-3 py-1 bg-white/20 rounded-full text-sm">
                                  {item.category}
                                </span>
                              )}
                            </div>
                            <h3 className="text-3xl font-bold mb-3">{item.title}</h3>
                            <p className="text-lg mb-4 opacity-90 max-w-2xl">
                              {item.description || item.shortDescription}
                            </p>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                {item.rating > 0 && (
                                  <div className="flex items-center space-x-1">
                                    {renderStars(Math.floor(item.rating))}
                                    <span className="text-sm ml-2">
                                      ({item.reviewCount || 0} reviews)
                                    </span>
                                  </div>
                                )}
                              </div>
                              <div className="text-3xl font-bold">
                                ${item.price}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Carousel Controls */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              {/* Carousel Indicators */}
              <div className="flex justify-center mt-6 space-x-2">
                {carouselItems.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentSlide 
                        ? 'bg-blue-600 scale-125' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Featured Services Grid */}
          {!servicesLoading && featuredServices.length > 0 && (
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
                Popular Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredServices.slice(0, 3).map((service) => (
                  <AnimatedCard key={service.id} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={service.images?.[0] || '/api/placeholder/300/200'}
                        alt={service.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {service.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-1">
                          {service.rating > 0 && renderStars(Math.floor(service.rating))}
                          <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                            ({service.reviewCount || 0} reviews)
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-blue-600">
                          ${service.price}
                        </div>
                      </div>
                      <Link to={`/services/${service.id}`}>
                        <AnimatedButton variant="primary" className="w-full hover:scale-105 transition-transform duration-300">
                          Learn More
                        </AnimatedButton>
                      </Link>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          )}

          {/* Featured Digital Products Grid */}
          {!productsLoading && featuredProducts.length > 0 && (
            <div className="mb-16">
              <h3 className="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">
                Popular Digital Products
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredProducts.slice(0, 3).map((product) => (
                  <AnimatedCard key={product.id} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={product.images?.[0] || '/api/placeholder/300/200'}
                        alt={product.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Digital Product
                      </div>
                      <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-xs font-semibold">
                        Instant Download
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                        {product.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-1">
                          {product.rating > 0 && renderStars(Math.floor(product.rating))}
                          <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                            ({product.reviewCount || 0} reviews)
                          </span>
                        </div>
                        <div className="text-2xl font-bold text-purple-600">
                          ${product.price}
                        </div>
                      </div>
                      <Link to={`/products/${product.id}`}>
                        <AnimatedButton variant="primary" className="w-full bg-purple-600 hover:bg-purple-700 hover:scale-105 transition-all duration-300">
                          View Product
                        </AnimatedButton>
                      </Link>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>
          )}

          {/* View All Links */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/services">
              <AnimatedButton variant="outline" size="large" className="hover:scale-105 transition-transform duration-300">
                View All Services
              </AnimatedButton>
            </Link>
            <Link to="/products">
              <AnimatedButton variant="outline" size="large" className="hover:scale-105 transition-transform duration-300">
                View All Products
              </AnimatedButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <AnimatedCard key={testimonial.id} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white dark:bg-gray-800 p-8">
                <div className="flex items-center mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full mr-4 border-2 border-gray-200 dark:border-gray-600"
                  />
                  <div>
                    <div className="font-bold text-gray-900 dark:text-white text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-5 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-400 opacity-5 rounded-full animate-bounce"></div>
        </div>
        
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Join thousands of satisfied clients who have accelerated their growth with our digital services and products.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link to={user ? "/services" : "/register"}>
              <AnimatedButton
                variant="primary"
                size="large"
                className="bg-white text-blue-600 hover:bg-gray-100 hover:scale-105 px-10 py-5 text-lg font-semibold rounded-full shadow-2xl transition-all duration-300"
              >
                {user ? "Browse Services" : "Get Started Free"}
              </AnimatedButton>
            </Link>
            <Link to="/contact">
              <AnimatedButton
                variant="outline"
                size="large"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 hover:scale-105 px-10 py-5 text-lg font-semibold rounded-full transition-all duration-300"
              >
                Contact Us
              </AnimatedButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;