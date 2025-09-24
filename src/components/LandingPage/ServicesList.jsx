import React from 'react';

const ServicesList = () => {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Professional website development services",
      price: "$299",
      image: "🌐"
    },
    {
      id: 2,
      title: "Digital Marketing",
      description: "Boost your online presence with our marketing services",
      price: "$199",
      image: "📱"
    },
    {
      id: 3,
      title: "Graphic Design",
      description: "Creative designs for your brand and business",
      price: "$149",
      image: "🎨"
    },
    {
      id: 4,
      title: "SEO Optimization",
      description: "Improve your search engine rankings",
      price: "$249",
      image: "🔍"
    }
  ];

  return (
    <section className="py-16 bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our wide range of digital services designed to help your business grow
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition duration-300">
              <div className="text-4xl mb-4 text-center">{service.image}</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesList;