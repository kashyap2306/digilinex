import { 
  createUser, 
  createService, 
  createDigitalProduct, 
  createOrder, 
  createSupportTicket 
} from './firestore';

// Sample data for seeding
const sampleUsers = [
  {
    uid: "user_001",
    name: "Yash Kumar",
    email: "yash@example.com",
    referralCode: "YASH123",
    referredBy: "",
    level: "Beginner",
    walletBalance: 0,
    commissionEarned: 0
  },
  {
    uid: "user_002",
    name: "Priya Sharma",
    email: "priya@example.com",
    referralCode: "PRIYA456",
    referredBy: "YASH123",
    level: "Silver",
    walletBalance: 500,
    commissionEarned: 150
  },
  {
    uid: "user_003",
    name: "Rahul Singh",
    email: "rahul@example.com",
    referralCode: "RAHUL789",
    referredBy: "YASH123",
    level: "Gold",
    walletBalance: 1200,
    commissionEarned: 800
  }
];

const sampleServices = [
  {
    serviceId: "svc_001",
    title: "Blockchain & Crypto Solutions",
    description: "Full blockchain development and consulting services including smart contracts, DeFi protocols, and crypto trading bots",
    category: "Blockchain",
    price: 1000,
    commissionPercentage: 30
  },
  {
    serviceId: "svc_002",
    title: "AI & Machine Learning Development",
    description: "Custom AI solutions, machine learning models, and intelligent automation systems",
    category: "AI",
    price: 1500,
    commissionPercentage: 25
  },
  {
    serviceId: "svc_003",
    title: "Full Stack Web Development",
    description: "Complete web application development using modern frameworks like React, Node.js, and cloud deployment",
    category: "Web Development",
    price: 800,
    commissionPercentage: 20
  },
  {
    serviceId: "svc_004",
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android",
    category: "Mobile Apps",
    price: 1200,
    commissionPercentage: 22
  },
  {
    serviceId: "svc_005",
    title: "MLM Software Solutions",
    description: "Complete MLM software with referral tracking, commission management, and admin dashboard",
    category: "MLM Software",
    price: 2000,
    commissionPercentage: 35
  },
  {
    serviceId: "svc_006",
    title: "Telegram Bot Development",
    description: "Custom Telegram bots for business automation, customer support, and engagement",
    category: "Telegram Bots",
    price: 300,
    commissionPercentage: 15
  }
];

const sampleDigitalProducts = [
  {
    productId: "dp_001",
    title: "Crypto Trading Guide eBook",
    description: "Comprehensive beginner's guide to cryptocurrency trading with strategies and risk management",
    category: "eBook",
    price: 20,
    fileUrl: "https://example.com/crypto-guide.pdf",
    commissionPercentage: 10
  },
  {
    productId: "dp_002",
    title: "React.js Project Templates",
    description: "Collection of 10 professional React.js templates for various business needs",
    category: "Template",
    price: 50,
    fileUrl: "https://example.com/react-templates.zip",
    commissionPercentage: 15
  },
  {
    productId: "dp_003",
    title: "MLM Commission Calculator",
    description: "Excel-based MLM commission calculator with multiple compensation plans",
    category: "Software",
    price: 30,
    fileUrl: "https://example.com/mlm-calculator.xlsx",
    commissionPercentage: 12
  },
  {
    productId: "dp_004",
    title: "Digital Marketing Course",
    description: "Complete digital marketing course covering SEO, social media, and paid advertising",
    category: "eBook",
    price: 100,
    fileUrl: "https://example.com/digital-marketing-course.pdf",
    commissionPercentage: 20
  }
];

const sampleOrders = [
  {
    orderId: "ord_001",
    userId: "user_001",
    serviceId: "svc_001",
    productId: "",
    amount: 1000,
    commissionGiven: 300,
    status: "pending"
  },
  {
    orderId: "ord_002",
    userId: "user_002",
    serviceId: "",
    productId: "dp_001",
    amount: 20,
    commissionGiven: 2,
    status: "completed"
  },
  {
    orderId: "ord_003",
    userId: "user_003",
    serviceId: "svc_003",
    productId: "",
    amount: 800,
    commissionGiven: 160,
    status: "completed"
  },
  {
    orderId: "ord_004",
    userId: "user_001",
    serviceId: "",
    productId: "dp_002",
    amount: 50,
    commissionGiven: 7.5,
    status: "pending"
  }
];

const sampleSupportTickets = [
  {
    ticketId: "ticket_001",
    userId: "user_001",
    subject: "Issue with service purchase",
    message: "I cannot complete payment for Blockchain service. The payment gateway is showing an error.",
    status: "open"
  },
  {
    ticketId: "ticket_002",
    userId: "user_002",
    subject: "Referral commission not credited",
    message: "My referral commission for last month has not been credited to my wallet. Please check.",
    status: "resolved"
  },
  {
    ticketId: "ticket_003",
    userId: "user_003",
    subject: "Digital product download issue",
    message: "I purchased the React templates but the download link is not working. Please help.",
    status: "open"
  },
  {
    ticketId: "ticket_004",
    userId: "user_001",
    subject: "Account level upgrade query",
    message: "What are the requirements to upgrade from Beginner to Silver level?",
    status: "resolved"
  }
];

// Function to seed all data
export const seedAllData = async () => {
  console.log('Starting data seeding...');
  
  try {
    // Seed Users
    console.log('Seeding users...');
    for (const user of sampleUsers) {
      const result = await createUser(user);
      if (result.success) {
        console.log(`✅ User created: ${user.name}`);
      } else {
        console.error(`❌ Failed to create user ${user.name}:`, result.error);
      }
    }

    // Seed Services
    console.log('Seeding services...');
    for (const service of sampleServices) {
      const result = await createService(service);
      if (result.success) {
        console.log(`✅ Service created: ${service.title}`);
      } else {
        console.error(`❌ Failed to create service ${service.title}:`, result.error);
      }
    }

    // Seed Digital Products
    console.log('Seeding digital products...');
    for (const product of sampleDigitalProducts) {
      const result = await createDigitalProduct(product);
      if (result.success) {
        console.log(`✅ Digital product created: ${product.title}`);
      } else {
        console.error(`❌ Failed to create digital product ${product.title}:`, result.error);
      }
    }

    // Seed Orders
    console.log('Seeding orders...');
    for (const order of sampleOrders) {
      const result = await createOrder(order);
      if (result.success) {
        console.log(`✅ Order created: ${order.orderId}`);
      } else {
        console.error(`❌ Failed to create order ${order.orderId}:`, result.error);
      }
    }

    // Seed Support Tickets
    console.log('Seeding support tickets...');
    for (const ticket of sampleSupportTickets) {
      const result = await createSupportTicket(ticket);
      if (result.success) {
        console.log(`✅ Support ticket created: ${ticket.ticketId}`);
      } else {
        console.error(`❌ Failed to create support ticket ${ticket.ticketId}:`, result.error);
      }
    }

    console.log('🎉 Data seeding completed successfully!');
    return { success: true, message: 'All sample data has been seeded successfully' };

  } catch (error) {
    console.error('❌ Error during data seeding:', error);
    return { success: false, error: error.message };
  }
};

// Function to seed individual collections
export const seedUsers = async () => {
  console.log('Seeding users only...');
  for (const user of sampleUsers) {
    const result = await createUser(user);
    if (result.success) {
      console.log(`✅ User created: ${user.name}`);
    } else {
      console.error(`❌ Failed to create user ${user.name}:`, result.error);
    }
  }
};

export const seedServices = async () => {
  console.log('Seeding services only...');
  for (const service of sampleServices) {
    const result = await createService(service);
    if (result.success) {
      console.log(`✅ Service created: ${service.title}`);
    } else {
      console.error(`❌ Failed to create service ${service.title}:`, result.error);
    }
  }
};

export const seedDigitalProducts = async () => {
  console.log('Seeding digital products only...');
  for (const product of sampleDigitalProducts) {
    const result = await createDigitalProduct(product);
    if (result.success) {
      console.log(`✅ Digital product created: ${product.title}`);
    } else {
      console.error(`❌ Failed to create digital product ${product.title}:`, result.error);
    }
  }
};

export const seedOrders = async () => {
  console.log('Seeding orders only...');
  for (const order of sampleOrders) {
    const result = await createOrder(order);
    if (result.success) {
      console.log(`✅ Order created: ${order.orderId}`);
    } else {
      console.error(`❌ Failed to create order ${order.orderId}:`, result.error);
    }
  }
};

export const seedSupportTickets = async () => {
  console.log('Seeding support tickets only...');
  for (const ticket of sampleSupportTickets) {
    const result = await createSupportTicket(ticket);
    if (result.success) {
      console.log(`✅ Support ticket created: ${ticket.ticketId}`);
    } else {
      console.error(`❌ Failed to create support ticket ${ticket.ticketId}:`, result.error);
    }
  }
};