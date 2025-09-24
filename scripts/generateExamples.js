const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDQmsuYlFQExy2q0sZDbM7yPJHRzMZgKak",
  authDomain: "digilinex-a80a9.firebaseapp.com",
  databaseURL: "https://digilinex-a80a9-default-rtdb.firebaseio.com",
  projectId: "digilinex-a80a9",
  storageBucket: "digilinex-a80a9.firebasestorage.app",
  messagingSenderId: "197674020609",
  appId: "1:197674020609:web:e9ef458ab7186edf7bf500",
  measurementId: "G-ZT73D96ZYE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Generate example documents for each collection
const EXAMPLE_DOCUMENTS = {
  users: {
    // Required fields
    uid: "user_abc123def456",
    name: "John Smith",
    email: "john.smith@example.com",
    phone: "+1-555-123-4567",
    level: "silver", // enum: beginner, silver, gold, platinum
    referralCode: "JOHN2024",
    walletBalance: 15750, // in cents (157.50 USD)
    createdAt: "2024-01-15T10:30:00Z", // Firestore Timestamp
    
    // Optional fields
    referredBy: "user_xyz789abc123", // reference to another user's uid
    updatedAt: "2024-01-20T14:45:00Z", // Firestore Timestamp
    lastLoginAt: "2024-01-20T09:15:00Z", // Firestore Timestamp
    isVerified: true,
    status: "active", // enum: active, inactive, suspended
    avatar: "https://example.com/avatars/john-smith.jpg",
    bio: "Experienced digital marketer and content creator",
    location: "New York, NY, USA",
    totalEarnings: 45000, // in cents (450.00 USD)
    totalSpent: 12500, // in cents (125.00 USD)
    referralCount: 8,
    
    // Modern additions for future-ready design
    preferences: {
      notifications: {
        email: true,
        push: true,
        sms: false
      },
      privacy: {
        showProfile: true,
        showEarnings: false
      },
      language: "en",
      timezone: "America/New_York"
    },
    socialLinks: {
      twitter: "@johnsmith",
      linkedin: "linkedin.com/in/johnsmith",
      website: "https://johnsmith.dev"
    }
  },
  
  transactions: {
    // Required fields
    transactionId: "txn_abc123def456ghi789",
    userId: "user_abc123def456", // reference to Users.uid
    amount: 2500, // in cents (25.00 USD)
    type: "credit", // enum: credit, debit
    reason: "Service completion payment",
    createdAt: "2024-01-20T16:30:00Z", // Firestore Timestamp
    
    // Optional fields
    updatedAt: "2024-01-20T16:30:00Z", // Firestore Timestamp
    currency: "USD",
    category: "service_payment", // service_payment, withdrawal, deposit, refund, commission
    status: "completed", // enum: pending, completed, failed, cancelled
    paymentMethod: "wallet",
    relatedOrderId: "order_def456ghi789jkl012",
    relatedServiceId: "service_ghi789jkl012mno345",
    metadata: {
      processingFee: 50, // in cents
      exchangeRate: 1.0,
      gateway: "stripe",
      gatewayTransactionId: "pi_1234567890abcdef"
    },
    
    // Modern additions
    balanceAfter: 18250, // wallet balance after transaction
    description: "Payment for 'Professional Logo Design' service",
    tags: ["service", "design", "payment"],
    auditTrail: {
      createdBy: "system",
      ipAddress: "192.168.1.100",
      userAgent: "Mozilla/5.0..."
    }
  },
  
  supportTickets: {
    // Required fields
    ticketId: "ticket_abc123def456",
    userId: "user_abc123def456", // reference to Users.uid
    subject: "Payment not received for completed order",
    message: "I completed order #order_def456 three days ago but haven't received payment yet. Can you please check the status?",
    status: "open", // enum: open, in_progress, resolved, closed
    createdAt: "2024-01-20T14:20:00Z", // Firestore Timestamp
    updatedAt: "2024-01-20T14:20:00Z", // Firestore Timestamp
    
    // Optional fields
    priority: "medium", // enum: low, medium, high, urgent
    assignedTo: "support_agent_001",
    tags: ["payment", "order", "seller"],
    category: "payment_issue", // payment_issue, technical_support, account_help, general
    resolvedAt: null, // Firestore Timestamp when resolved
    closedAt: null, // Firestore Timestamp when closed
    responses: [
      {
        id: "response_001",
        author: "user_abc123def456",
        authorType: "user", // user, agent, system
        message: "I completed order #order_def456 three days ago but haven't received payment yet.",
        timestamp: "2024-01-20T14:20:00Z",
        attachments: []
      }
    ],
    rating: null, // 1-5 rating after resolution
    feedback: null,
    
    // Modern additions
    escalationLevel: 0, // 0=normal, 1=escalated, 2=urgent
    estimatedResolutionTime: 24, // hours
    relatedOrderId: "order_def456ghi789jkl012",
    internalNotes: [
      {
        id: "note_001",
        author: "support_agent_001",
        note: "Checking payment processing status",
        timestamp: "2024-01-20T15:00:00Z",
        private: true
      }
    ]
  },
  
  services: {
    // Required fields
    serviceId: "service_abc123def456",
    sellerId: "user_xyz789abc123", // reference to Users.uid
    title: "Professional Logo Design & Brand Identity",
    description: "I will create a professional logo design and complete brand identity package for your business. Includes 3 initial concepts, unlimited revisions, and final files in all formats (AI, EPS, PNG, JPG, PDF).",
    category: "design", // design, development, marketing, writing, business
    price: 15000, // in cents (150.00 USD)
    status: "active", // enum: active, inactive, draft, suspended
    tags: ["logo", "design", "branding", "identity", "business"],
    createdAt: "2024-01-10T09:00:00Z", // Firestore Timestamp
    updatedAt: "2024-01-18T11:30:00Z", // Firestore Timestamp
    
    // Optional fields
    shortDescription: "Professional logo design with brand identity package",
    subcategory: "logo_design",
    currency: "USD",
    rating: 4.8,
    reviewCount: 127,
    orderCount: 89,
    images: [
      "https://example.com/services/portfolio1.jpg",
      "https://example.com/services/portfolio2.jpg",
      "https://example.com/services/portfolio3.jpg"
    ],
    deliveryTime: 5, // days
    featured: true,
    keywords: ["logo", "brand", "identity", "design", "professional", "business"],
    
    // Modern additions
    packages: [
      {
        id: "basic",
        name: "Basic Logo",
        description: "Simple logo design with 2 concepts",
        price: 7500, // in cents
        deliveryTime: 3,
        revisions: 2,
        features: ["2 logo concepts", "Basic revisions", "PNG & JPG files"]
      },
      {
        id: "standard",
        name: "Professional Package",
        description: "Complete logo design with brand colors",
        price: 15000, // in cents
        deliveryTime: 5,
        revisions: "unlimited",
        features: ["3 logo concepts", "Unlimited revisions", "All file formats", "Brand colors"]
      },
      {
        id: "premium",
        name: "Complete Brand Identity",
        description: "Full brand identity with style guide",
        price: 30000, // in cents
        deliveryTime: 10,
        revisions: "unlimited",
        features: ["5 logo concepts", "Brand style guide", "Business card design", "All formats"]
      }
    ],
    requirements: [
      "Business name and tagline",
      "Industry and target audience",
      "Preferred colors (if any)",
      "Style preferences and inspiration"
    ],
    faq: [
      {
        question: "How many revisions are included?",
        answer: "The Standard and Premium packages include unlimited revisions until you're 100% satisfied."
      },
      {
        question: "What file formats will I receive?",
        answer: "You'll receive AI, EPS, PDF, PNG, and JPG files in high resolution."
      }
    ],
    portfolio: [
      {
        title: "Tech Startup Logo",
        image: "https://example.com/portfolio/tech-logo.jpg",
        description: "Modern logo for a fintech startup"
      }
    ]
  },
  
  orders: {
    // Required fields
    orderId: "order_abc123def456",
    userId: "user_abc123def456", // reference to Users.uid (buyer)
    items: [
      {
        type: "service",
        id: "service_ghi789jkl012",
        title: "Professional Logo Design & Brand Identity",
        price: 15000, // in cents
        quantity: 1,
        packageId: "standard",
        extras: []
      }
    ],
    totalAmount: 15000, // in cents (150.00 USD)
    commission: 1500, // in cents (15.00 USD)
    commissionPercentage: 0.10, // 10%
    paymentMethod: "wallet",
    status: "in_progress", // enum: pending, confirmed, in_progress, delivered, completed, cancelled, disputed
    createdAt: "2024-01-18T10:15:00Z", // Firestore Timestamp
    updatedAt: "2024-01-20T16:45:00Z", // Firestore Timestamp
    
    // Optional fields
    sellerId: "user_xyz789abc123", // reference to Users.uid (seller)
    subtotal: 15000, // in cents
    fees: 0,
    taxes: 0,
    paymentStatus: "completed", // enum: pending, completed, failed, refunded
    transactionId: "txn_def456ghi789jkl012",
    deliveryDate: "2024-01-23T23:59:59Z", // Firestore Timestamp
    completedAt: null,
    cancelledAt: null,
    requirements: "Business name: TechFlow Solutions\nIndustry: Software Development\nColors: Blue and white preferred\nStyle: Modern, clean, professional",
    deliverables: [],
    review: null,
    
    // Modern additions
    timeline: [
      {
        status: "pending",
        timestamp: "2024-01-18T10:15:00Z",
        note: "Order placed"
      },
      {
        status: "confirmed",
        timestamp: "2024-01-18T11:30:00Z",
        note: "Order confirmed by seller"
      },
      {
        status: "in_progress",
        timestamp: "2024-01-18T14:00:00Z",
        note: "Work started"
      }
    ],
    communication: [
      {
        id: "msg_001",
        from: "user_xyz789abc123",
        to: "user_abc123def456",
        message: "Thanks for your order! I'll start working on your logo concepts today.",
        timestamp: "2024-01-18T11:35:00Z",
        attachments: []
      }
    ],
    milestones: [
      {
        id: "milestone_1",
        title: "Initial Concepts",
        description: "3 initial logo concepts",
        dueDate: "2024-01-20T23:59:59Z",
        status: "in_progress",
        deliverables: []
      }
    ]
  },
  
  digitalProducts: {
    // Required fields
    digitalProductId: "product_abc123def456",
    sellerId: "user_xyz789abc123", // reference to Users.uid
    title: "Complete React.js Course - Beginner to Advanced",
    description: "Master React.js with this comprehensive course covering everything from basics to advanced concepts. Includes 50+ hours of video content, source code, and practical projects.",
    fileUrl: "https://example.com/downloads/react-course-complete.zip",
    price: 9900, // in cents (99.00 USD)
    status: "active", // enum: active, inactive, draft, suspended
    tags: ["react", "javascript", "web-development", "course", "programming"],
    createdAt: "2024-01-05T12:00:00Z", // Firestore Timestamp
    updatedAt: "2024-01-15T16:20:00Z", // Firestore Timestamp
    
    // Optional fields
    shortDescription: "Complete React.js course with 50+ hours of content and practical projects",
    category: "education", // education, software, templates, graphics, audio, video
    subcategory: "programming_courses",
    fileName: "react-course-complete.zip",
    fileSize: 2147483648, // bytes (2GB)
    fileType: "application/zip",
    currency: "USD",
    rating: 4.9,
    reviewCount: 234,
    downloadCount: 1567,
    purchaseCount: 1567,
    images: [
      "https://example.com/products/react-course-thumb.jpg",
      "https://example.com/products/react-course-preview1.jpg",
      "https://example.com/products/react-course-preview2.jpg"
    ],
    featured: true,
    license: "personal", // personal, commercial, extended
    version: "2.1",
    
    // Modern additions
    contentDetails: {
      videoHours: 52,
      totalLessons: 180,
      projects: 8,
      quizzes: 25,
      certificates: true,
      lifetimeAccess: true
    },
    requirements: [
      "Basic HTML and CSS knowledge",
      "JavaScript fundamentals",
      "Computer with internet connection"
    ],
    whatYouLearn: [
      "Build modern React applications from scratch",
      "Master React Hooks and Context API",
      "Implement state management with Redux",
      "Create responsive and interactive UIs",
      "Deploy React apps to production"
    ],
    tableOfContents: [
      {
        section: "Getting Started",
        lessons: 15,
        duration: "3.5 hours"
      },
      {
        section: "React Fundamentals",
        lessons: 25,
        duration: "8.2 hours"
      },
      {
        section: "Advanced Concepts",
        lessons: 30,
        duration: "12.8 hours"
      }
    ],
    bonusContent: [
      {
        title: "React Testing Guide",
        type: "pdf",
        size: "2.5 MB"
      },
      {
        title: "Deployment Checklist",
        type: "pdf",
        size: "1.2 MB"
      }
    ],
    updates: [
      {
        version: "2.1",
        date: "2024-01-15T16:20:00Z",
        changes: ["Added React 18 features", "Updated deployment section", "Fixed minor bugs"]
      },
      {
        version: "2.0",
        date: "2023-12-01T10:00:00Z",
        changes: ["Complete course restructure", "Added 20 new lessons", "New project examples"]
      }
    ]
  }
};

// Function to display example documents
async function generateExamples() {
  console.log('📋 MODERN FIRESTORE COLLECTION EXAMPLES');
  console.log('=' .repeat(60));
  console.log('These examples show the standardized, modern structure for each collection.\n');
  
  const collections = ['users', 'transactions', 'supportTickets', 'services', 'orders', 'digitalProducts'];
  
  for (const collectionName of collections) {
    console.log(`\n🔸 ${collectionName.toUpperCase()} COLLECTION EXAMPLE:`);
    console.log('-' .repeat(40));
    
    const example = EXAMPLE_DOCUMENTS[collectionName];
    console.log(JSON.stringify(example, null, 2));
    
    // Add field type annotations
    console.log(`\n📝 Field Types for ${collectionName}:`);
    for (const [key, value] of Object.entries(example)) {
      const type = Array.isArray(value) ? 'array' : 
                   value && typeof value === 'object' && !value.toDate ? 'object' :
                   typeof value;
      console.log(`   ${key}: ${type}`);
    }
  }
  
  // Display current database status
  console.log('\n\n🔍 CURRENT DATABASE STATUS:');
  console.log('-' .repeat(40));
  
  for (const collectionName of collections) {
    try {
      const snapshot = await getDocs(collection(db, collectionName));
      console.log(`${collectionName}: ${snapshot.docs.length} documents`);
    } catch (error) {
      console.log(`${collectionName}: Error accessing collection`);
    }
  }
  
  // Modern schema recommendations
  console.log('\n\n💡 MODERN SCHEMA RECOMMENDATIONS:');
  console.log('-' .repeat(40));
  console.log(`
1. 🔢 NUMERIC FIELDS: Store monetary values in cents (integers) for precision
   - walletBalance: 15750 (represents $157.50)
   - price: 9900 (represents $99.00)

2. 📅 TIMESTAMPS: Use Firestore Timestamp type for all date/time fields
   - createdAt, updatedAt, lastLoginAt, etc.

3. 🏷️  ENUMS: Use consistent string values for status fields
   - status: "active" | "inactive" | "suspended"
   - type: "credit" | "debit"

4. 🔗 REFERENCES: Use string IDs to reference other documents
   - userId: "user_abc123def456" (references Users collection)
   - sellerId: "user_xyz789abc123" (references Users collection)

5. 📊 ARRAYS: Use arrays for tags, lists, and multi-value fields
   - tags: ["react", "javascript", "course"]
   - images: ["url1.jpg", "url2.jpg"]

6. 🎯 OBJECTS: Use nested objects for complex data structures
   - preferences: { notifications: {...}, privacy: {...} }
   - metadata: { processingFee: 50, gateway: "stripe" }

7. 🔍 INDEXING: Consider compound indexes for common queries
   - (sellerId, status) for active services by seller
   - (userId, createdAt) for user's recent transactions

8. 🚀 FUTURE-READY: Include optional fields for extensibility
   - socialLinks, preferences, metadata objects
   - timeline arrays for audit trails
   - nested objects for complex features
  `);
  
  console.log('\n✅ All collections now follow modern Firestore best practices!');
  console.log('🎯 Ready for scalable frontend integration and future enhancements.');
}

// Run example generation if called directly
if (require.main === module) {
  generateExamples()
    .then(() => {
      console.log('\n🎉 Example generation completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Example generation failed:', error);
      process.exit(1);
    });
}

module.exports = {
  generateExamples,
  EXAMPLE_DOCUMENTS
};