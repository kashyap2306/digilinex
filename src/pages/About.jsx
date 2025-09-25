import React, { useState } from 'react';
import Card from '../components/Common/Card';
import Button from '../components/Common/Button';

const About = () => {
  const [activeTab, setActiveTab] = useState('story');

  // Mock team data
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      bio: 'With over 15 years of experience in digital transformation, Sarah leads our vision to empower businesses through innovative technology solutions.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/sarahjohnson',
      twitter: 'https://twitter.com/sarahjohnson',
      email: 'sarah@digilinex.com',
      expertise: ['Strategic Planning', 'Digital Transformation', 'Leadership']
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'CTO',
      bio: 'Michael brings deep technical expertise in cloud architecture and modern web technologies, ensuring our solutions are scalable and future-proof.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/michaelchen',
      github: 'https://github.com/michaelchen',
      email: 'michael@digilinex.com',
      expertise: ['Cloud Architecture', 'Full-Stack Development', 'DevOps']
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Head of Design',
      bio: 'Emily creates beautiful and intuitive user experiences that drive engagement and conversion for our clients.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
      linkedin: 'https://linkedin.com/in/emilyrodriguez',
      dribbble: 'https://dribbble.com/emilyrodriguez',
      email: 'emily@digilinex.com',
      expertise: ['UI/UX Design', 'Brand Identity', 'User Research']
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Head of Marketing',
      bio: 'David develops comprehensive digital marketing strategies that help our clients reach their target audience and achieve measurable results.',
      image: '/api/placeholder/300/300',
      linkedin: 'https://linkedin.com/in/davidkim',
      twitter: 'https://twitter.com/davidkim',
      email: 'david@digilinex.com',
      expertise: ['Digital Marketing', 'SEO/SEM', 'Analytics']
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Project Manager',
      bio: 'Lisa ensures all projects are delivered on time and within budget while maintaining the highest quality standards.',
      image: '/api/placeholder/300/300',
      linkedin: 'https://linkedin.com/in/lisawang',
      email: 'lisa@digilinex.com',
      expertise: ['Project Management', 'Agile Methodology', 'Quality Assurance']
    },
    {
      id: 6,
      name: 'James Thompson',
      role: 'Senior Developer',
      bio: 'James specializes in building robust and scalable applications using the latest technologies and best practices.',
      image: '/api/placeholder/300/300',
      linkedin: 'https://linkedin.com/in/jamesthompson',
      github: 'https://github.com/jamesthompson',
      email: 'james@digilinex.com',
      expertise: ['React', 'Node.js', 'Database Design']
    }
  ];

  const values = [
    {
      icon: '🎯',
      title: 'Excellence',
      description: 'We strive for excellence in every project, delivering solutions that exceed expectations and drive real business results.'
    },
    {
      icon: '🤝',
      title: 'Collaboration',
      description: 'We believe in the power of collaboration, working closely with our clients as partners to achieve their goals.'
    },
    {
      icon: '💡',
      title: 'Innovation',
      description: 'We embrace cutting-edge technologies and creative approaches to solve complex business challenges.'
    },
    {
      icon: '🔒',
      title: 'Integrity',
      description: 'We conduct business with the highest ethical standards, ensuring transparency and trust in all our relationships.'
    },
    {
      icon: '🚀',
      title: 'Growth',
      description: 'We are committed to continuous learning and improvement, both for ourselves and our clients.'
    },
    {
      icon: '🌍',
      title: 'Impact',
      description: 'We aim to make a positive impact on businesses and communities through our digital solutions.'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Company Founded',
      description: 'DigiLinex was founded with a vision to democratize digital transformation for businesses of all sizes.'
    },
    {
      year: '2019',
      title: 'First 100 Clients',
      description: 'Reached our first milestone of serving 100 satisfied clients across various industries.'
    },
    {
      year: '2020',
      title: 'Remote-First Transition',
      description: 'Successfully transitioned to a remote-first company, expanding our talent pool globally.'
    },
    {
      year: '2021',
      title: 'Series A Funding',
      description: 'Secured Series A funding to accelerate growth and expand our service offerings.'
    },
    {
      year: '2022',
      title: 'International Expansion',
      description: 'Expanded operations to serve clients across North America, Europe, and Asia.'
    },
    {
      year: '2023',
      title: '1000+ Projects Delivered',
      description: 'Celebrated the successful delivery of over 1000 projects with a 98% client satisfaction rate.'
    }
  ];

  const stats = [
    { number: '1000+', label: 'Projects Completed' },
    { number: '500+', label: 'Happy Clients' },
    { number: '50+', label: 'Team Members' },
    { number: '98%', label: 'Client Satisfaction' }
  ];

  const renderSocialIcon = (platform, url) => {
    const icons = {
      linkedin: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z" clipRule="evenodd" />
        </svg>
      ),
      twitter: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
      github: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
        </svg>
      ),
      dribbble: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 0C4.477 0 0 4.477 0 10c0 5.523 4.477 10 10 10 5.523 0 10-4.477 10-10C20 4.477 15.523 0 10 0zM7.394 17.77c-.492-.734-.782-1.587-.782-2.513 0-.868.26-1.675.705-2.345a6.142 6.142 0 011.63-1.647c.61-.42 1.316-.65 2.053-.65.737 0 1.442.23 2.053.65a6.142 6.142 0 011.63 1.647c.445.67.705 1.477.705 2.345 0 .926-.29 1.779-.782 2.513A7.955 7.955 0 0110 18c-1.456 0-2.806-.39-3.975-1.07l1.369-1.16z" clipRule="evenodd" />
        </svg>
      ),
      email: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      )
    };

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
      >
        {icons[platform]}
      </a>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About DigiLinex
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            We're a passionate team of digital experts dedicated to transforming businesses 
            through innovative technology solutions and strategic digital marketing.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400 text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center mb-12 border-b border-gray-200 dark:border-gray-700">
            {[
              { id: 'story', label: 'Our Story' },
              { id: 'mission', label: 'Mission & Values' },
              { id: 'team', label: 'Our Team' },
              { id: 'timeline', label: 'Timeline' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-semibold text-lg transition-colors duration-200 border-b-2 ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-blue-600'
                    : 'text-gray-600 dark:text-gray-400 border-transparent hover:text-blue-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-6xl mx-auto">
            {/* Our Story */}
            {activeTab === 'story' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                    Our Story
                  </h2>
                  <div className="space-y-4 text-gray-600 dark:text-gray-400">
                    <p>
                      DigiLinex was born from a simple yet powerful vision: to make cutting-edge 
                      digital solutions accessible to businesses of all sizes. Founded in 2018 by 
                      a team of passionate technologists and marketers, we recognized the growing 
                      gap between rapidly evolving digital technologies and businesses' ability to 
                      leverage them effectively.
                    </p>
                    <p>
                      What started as a small consulting firm has grown into a comprehensive digital 
                      transformation partner, serving clients across the globe. Our journey has been 
                      marked by continuous learning, adaptation, and an unwavering commitment to 
                      delivering exceptional results.
                    </p>
                    <p>
                      Today, we're proud to be a trusted partner for hundreds of businesses, from 
                      startups to Fortune 500 companies, helping them navigate the digital landscape 
                      and achieve sustainable growth through technology.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <img
                    src="/api/placeholder/600/400"
                    alt="DigiLinex Office"
                    className="rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-lg"></div>
                </div>
              </div>
            )}

            {/* Mission & Values */}
            {activeTab === 'mission' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                    Our Mission
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    To empower businesses with innovative digital solutions that drive growth, 
                    enhance efficiency, and create meaningful connections with their customers.
                  </p>
                </div>

                <div className="mb-16">
                  <h3 className="text-2xl font-bold mb-8 text-center text-gray-900 dark:text-white">
                    Our Values
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                      <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                        <div className="text-4xl mb-4">{value.icon}</div>
                        <h4 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                          {value.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                          {value.description}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Our Team */}
            {activeTab === 'team' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                    Meet Our Team
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    Our diverse team of experts brings together decades of experience in 
                    technology, design, and digital marketing.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {teamMembers.map((member) => (
                    <Card key={member.id} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                      />
                      <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                        {member.name}
                      </h3>
                      <p className="text-blue-600 font-semibold mb-3">
                        {member.role}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                        {member.bio}
                      </p>
                      
                      {/* Expertise Tags */}
                      <div className="flex flex-wrap justify-center gap-2 mb-4">
                        {member.expertise.map((skill, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 text-xs rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Social Links */}
                      <div className="flex justify-center space-x-3">
                        {member.linkedin && renderSocialIcon('linkedin', member.linkedin)}
                        {member.twitter && renderSocialIcon('twitter', member.twitter)}
                        {member.github && renderSocialIcon('github', member.github)}
                        {member.dribbble && renderSocialIcon('dribbble', member.dribbble)}
                        {member.email && renderSocialIcon('email', `mailto:${member.email}`)}
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            {activeTab === 'timeline' && (
              <div>
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                    Our Journey
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    From humble beginnings to industry leadership - here are the key milestones 
                    that have shaped our company.
                  </p>
                </div>

                <div className="relative">
                  {/* Timeline Line */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-blue-200 dark:bg-blue-800"></div>

                  <div className="space-y-12">
                    {milestones.map((milestone, index) => (
                      <div
                        key={index}
                        className={`flex items-center ${
                          index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                        }`}
                      >
                        <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                          <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-2xl font-bold text-blue-600 mb-2">
                              {milestone.year}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                              {milestone.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                              {milestone.description}
                            </p>
                          </Card>
                        </div>
                        
                        {/* Timeline Dot */}
                        <div className="relative z-10 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900"></div>
                        
                        <div className="w-1/2"></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with our digital expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              size="large"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            >
              Start a Project
            </Button>
            <Button
              variant="outline"
              size="large"
              className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;