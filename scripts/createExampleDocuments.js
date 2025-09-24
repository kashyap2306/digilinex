const admin = require('firebase-admin');

// Initialize Firebase Admin SDK using the same config as client
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  projectId: 'digilinex-a80a9'
});

const db = admin.firestore();

// Example document creation functions
async function createExampleUsers() {
  console.log('📝 Creating example Users documents...');
  
  const usersRef = db.collection('users');
  const batch = db.batch();
  
  const exampleUsers = [
    {
      // Core Identity
      uid: 'user_john_doe_123',
      email: 'john.doe@example.com',
      name: 'John Doe',
      phone: '+1-555-0123', // Optional
      
      // Profile & Status
      level: 'gold',
      status: 'active',
      isVerified: true,
      
      // Referral System
      referralCode: 'JOHN2024',
      referredBy: null, // Optional - no referrer
      referralCount: 5,
      
      // Financial (amounts in cents for precision)
      walletBalance: 15000, // $150.00
      totalEarnings: 45000, // $450.00
      totalSpent: 30000, // $300.00
      
      // Metadata
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
      lastLoginAt: admin.firestore.Timestamp.now(), // Optional
      
      // Profile Enhancement
      avatar: 'https://example.com/avatars/john-doe.jpg', // Optional
      bio: 'Digital marketing expert with 5+ years experience', // Optional
      location: 'New York, USA', // Optional
      socialLinks: { // Optional
        website: 'https://johndoe.com',
        linkedin: 'https://linkedin.com/in/johndoe',
        twitter: 'https://twitter.com/johndoe'
      },
      
      // Preferences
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
        language: 'en',
        timezone: 'America/New_York'
      }
    },
    {
      // Core Identity
      uid: 'user_jane_smith_456',
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      phone: null, // Optional - not provided
      
      // Profile & Status
      level: 'platinum',
      status: 'active',
      isVerified: true,
      
      // Referral System
      referralCode: 'JANE2024',
      referredBy: 'user_john_doe_123', // Optional - referred by John
      referralCount: 12,
      
      // Financial
      walletBalance: 25000, // $250.00
      totalEarnings: 85000, // $850.00
      totalSpent: 60000, // $600.00
      
      // Metadata
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-15')),
      updatedAt: admin.firestore.Timestamp.now(),
      lastLoginAt: admin.firestore.Timestamp.now(), // Optional
      
      // Profile Enhancement
      avatar: null, // Optional - not set
      bio: 'Freelance graphic designer and UI/UX specialist', // Optional
      location: 'Los Angeles, USA', // Optional
      socialLinks: {}, // Optional - empty object
      
      // Preferences
      preferences: {
        notifications: {
          email: true,
          push: false,
          sms: true
        },
        privacy: {
          showProfile: true,
          showEarnings: true
        },
        language: 'en',
        timezone: 'America/Los_Angeles'
      }
    }
  ];
  
  exampleUsers.forEach((user, index) => {
    const docRef = usersRef.doc(`example_user_${index + 1}`);
    batch.set(docRef, user);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleUsers.length} example users`);
}

async function createExampleTransactions() {
  console.log('📝 Creating example Transactions documents...');
  
  const transactionsRef = db.collection('transactions');
  const batch = db.batch();
  
  const exampleTransactions = [
    {
      // Core Transaction Data
      transactionId: 'txn_abc123def456',
      userId: 'user_john_doe_123',
      
      // Financial Details (amounts in cents)
      amount: 5000, // $50.00
      type: 'credit',
      currency: 'USD',
      
      // Transaction Context
      reason: 'Service completion payment',
      category: 'referral',
      
      // References
      relatedOrderId: 'order_xyz789', // Optional
      relatedServiceId: 'service_web_design_001', // Optional
      relatedProductId: null, // Optional - not applicable
      
      // Status & Processing
      status: 'completed',
      paymentMethod: 'wallet',
      
      // Metadata
      createdAt: admin.firestore.Timestamp.now(),
      updatedAt: admin.firestore.Timestamp.now(),
      processedAt: admin.firestore.Timestamp.now(), // Optional
      
      // Additional Context
      metadata: { // Optional
        processingFee: 150, // $1.50
        exchangeRate: 1.0,
        originalCurrency: 'USD'
      },
      
      // Audit Trail
      createdBy: 'system',
      notes: null // Optional - no notes
    },
    {
      // Core Transaction Data
      transactionId: 'txn_ghi789jkl012',
      userId: 'user_jane_smith_456',
      
      // Financial Details
      amount: 2500, // $25.00
      type: 'debit',
      currency: 'USD',
      
      // Transaction Context
      reason: 'Digital product purchase',
      category: 'purchase',
      
      // References
      relatedOrderId: 'order_abc456', // Optional
      relatedServiceId: null, // Optional - not applicable
      relatedProductId: 'product_ebook_001', // Optional
      
      // Status & Processing
      status: 'completed',
      paymentMethod: 'card',
      
      // Metadata
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-20')),
      updatedAt: admin.firestore.Timestamp.now(),
      processedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-20')), // Optional
      
      // Additional Context
      metadata: { // Optional
        cardLast4: '1234',
        cardBrand: 'visa',
        paymentGateway: 'stripe'
      },
      
      // Audit Trail
      createdBy: 'user_jane_smith_456',
      notes: 'Automatic payment for digital product' // Optional
    }
  ];
  
  exampleTransactions.forEach((transaction, index) => {
    const docRef = transactionsRef.doc(`example_transaction_${index + 1}`);
    batch.set(docRef, transaction);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleTransactions.length} example transactions`);
}

async function createExampleSupportTickets() {
  console.log('📝 Creating example Support Tickets documents...');
  
  const ticketsRef = db.collection('supportTickets');
  const batch = db.batch();
  
  const exampleTickets = [
    {
      // Core Ticket Data
      ticketId: 'ticket_support_001',
      userId: 'user_john_doe_123',
      
      // Ticket Content
      subject: 'Payment not reflecting in wallet',
      message: 'I completed a service order 2 hours ago but the payment is not showing in my wallet balance. Order ID: order_xyz789',
      
      // Status & Priority
      status: 'in_progress',
      priority: 'high',
      category: 'billing',
      
      // Assignment & Handling
      assignedTo: 'admin_support_001', // Optional
      assignedAt: admin.firestore.Timestamp.now(), // Optional
      
      // Organization
      tags: ['payment', 'wallet', 'urgent'],
      
      // Timestamps
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-22')),
      updatedAt: admin.firestore.Timestamp.now(),
      resolvedAt: null, // Optional - not resolved yet
      closedAt: null, // Optional - not closed yet
      
      // Communication
      responses: [ // Optional
        {
          id: 'response_001',
          authorId: 'admin_support_001',
          message: 'Thank you for contacting us. I can see your order and am investigating the payment delay. Will update you within 1 hour.',
          createdAt: admin.firestore.Timestamp.now(),
          isInternal: false
        }
      ],
      
      // Attachments
      attachments: [ // Optional
        {
          name: 'order_screenshot.png',
          url: 'https://example.com/attachments/order_screenshot.png',
          type: 'image/png',
          size: 245760, // bytes
          uploadedAt: admin.firestore.Timestamp.now()
        }
      ],
      
      // Satisfaction
      rating: null, // Optional - not rated yet
      feedback: null // Optional - no feedback yet
    },
    {
      // Core Ticket Data
      ticketId: 'ticket_feature_002',
      userId: 'user_jane_smith_456',
      
      // Ticket Content
      subject: 'Feature Request: Dark Mode',
      message: 'Would love to see a dark mode option in the dashboard. It would be great for late-night work sessions.',
      
      // Status & Priority
      status: 'resolved',
      priority: 'low',
      category: 'feature_request',
      
      // Assignment & Handling
      assignedTo: 'admin_product_001', // Optional
      assignedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-18')), // Optional
      
      // Organization
      tags: ['feature', 'ui', 'enhancement'],
      
      // Timestamps
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-17')),
      updatedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')),
      resolvedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')), // Optional
      closedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')), // Optional
      
      // Communication
      responses: [ // Optional
        {
          id: 'response_002',
          authorId: 'admin_product_001',
          message: 'Great suggestion! We have added this to our product roadmap for Q2 2024.',
          createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')),
          isInternal: false
        }
      ],
      
      // Attachments
      attachments: [], // Optional - no attachments
      
      // Satisfaction
      rating: 5, // Optional - 5 stars
      feedback: 'Quick response and added to roadmap. Very satisfied!' // Optional
    }
  ];
  
  exampleTickets.forEach((ticket, index) => {
    const docRef = ticketsRef.doc(`example_ticket_${index + 1}`);
    batch.set(docRef, ticket);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleTickets.length} example support tickets`);
}

async function createExampleServices() {
  console.log('📝 Creating example Services documents...');
  
  const servicesRef = db.collection('services');
  const batch = db.batch();
  
  const exampleServices = [
    {
      // Core Service Data
      serviceId: 'service_web_design_001',
      sellerId: 'user_jane_smith_456',
      
      // Service Details
      title: 'Professional Website Design & Development',
      description: 'I will create a modern, responsive website tailored to your business needs. Includes custom design, mobile optimization, and basic SEO setup.',
      shortDescription: 'Custom website design with mobile optimization', // Optional
      
      // Categorization
      category: 'web_development',
      subcategory: 'website_design', // Optional
      tags: ['website', 'design', 'responsive', 'modern', 'seo'],
      
      // Pricing (amounts in cents)
      price: 50000, // $500.00
      currency: 'USD',
      pricingType: 'package',
      
      // Packages
      packages: [ // Optional
        {
          id: 'basic',
          name: 'Basic',
          price: 30000, // $300.00
          description: '5-page website with basic design',
          features: ['5 pages', 'Mobile responsive', 'Basic SEO', '1 revision'],
          deliveryTime: 7
        },
        {
          id: 'standard',
          name: 'Standard',
          price: 50000, // $500.00
          description: '10-page website with custom design',
          features: ['10 pages', 'Custom design', 'Mobile responsive', 'SEO optimization', '3 revisions', 'Contact form'],
          deliveryTime: 10
        },
        {
          id: 'premium',
          name: 'Premium',
          price: 80000, // $800.00
          description: 'Unlimited pages with advanced features',
          features: ['Unlimited pages', 'Premium design', 'E-commerce ready', 'Advanced SEO', 'Unlimited revisions', 'Analytics setup'],
          deliveryTime: 14
        }
      ],
      
      // Service Management
      status: 'active',
      availability: 'available',
      
      // Performance Metrics
      rating: 4.8,
      reviewCount: 24,
      orderCount: 32,
      completionRate: 96.8,
      
      // Media
      images: [
        'https://example.com/services/web-design-portfolio-1.jpg',
        'https://example.com/services/web-design-portfolio-2.jpg',
        'https://example.com/services/web-design-portfolio-3.jpg'
      ],
      videos: [ // Optional
        'https://example.com/services/web-design-demo.mp4'
      ],
      
      // Delivery & Requirements
      deliveryTime: 10,
      requirements: [ // Optional
        'Business logo and branding materials',
        'Content for all pages (text and images)',
        'Preferred color scheme',
        'Examples of websites you like'
      ],
      
      // SEO & Discovery
      keywords: ['website design', 'web development', 'responsive design', 'custom website'],
      featured: true,
      
      // Timestamps
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-10')),
      updatedAt: admin.firestore.Timestamp.now(),
      lastOrderAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-20')), // Optional
      
      // Additional Options
      extras: [ // Optional
        {
          id: 'extra_seo',
          title: 'Advanced SEO Package',
          price: 10000, // $100.00
          description: 'Comprehensive SEO optimization with keyword research'
        },
        {
          id: 'extra_maintenance',
          title: '3-Month Maintenance',
          price: 15000, // $150.00
          description: 'Website updates and maintenance for 3 months'
        }
      ],
      
      // FAQ
      faq: [ // Optional
        {
          question: 'Do you provide hosting?',
          answer: 'I can help you set up hosting, but hosting costs are separate. I recommend reliable providers and can assist with setup.'
        },
        {
          question: 'How many revisions are included?',
          answer: 'The number of revisions depends on the package selected. Basic includes 1 revision, Standard includes 3, and Premium includes unlimited revisions.'
        }
      ]
    }
  ];
  
  exampleServices.forEach((service, index) => {
    const docRef = servicesRef.doc(`example_service_${index + 1}`);
    batch.set(docRef, service);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleServices.length} example services`);
}

async function createExampleOrders() {
  console.log('📝 Creating example Orders documents...');
  
  const ordersRef = db.collection('orders');
  const batch = db.batch();
  
  const exampleOrders = [
    {
      // Core Order Data
      orderId: 'order_xyz789',
      userId: 'user_john_doe_123',
      sellerId: 'user_jane_smith_456',
      
      // Order Items
      items: [
        {
          type: 'service',
          id: 'service_web_design_001',
          title: 'Professional Website Design & Development',
          price: 50000, // $500.00
          quantity: 1,
          packageId: 'standard', // Optional
          extras: ['extra_seo'] // Optional
        }
      ],
      
      // Financial Details (amounts in cents)
      subtotal: 50000, // $500.00
      fees: 2500, // $25.00 platform fee
      taxes: 4000, // $40.00 tax
      totalAmount: 56500, // $565.00
      
      // Commission Structure
      commission: 5000, // $50.00 (10% of subtotal)
      commissionPercentage: 0.10, // 10%
      sellerEarnings: 45000, // $450.00
      
      // Payment Information
      paymentMethod: 'card',
      paymentStatus: 'completed',
      transactionId: 'txn_abc123def456', // Optional
      
      // Order Status & Workflow
      status: 'in_progress',
      
      // Timeline
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-20')),
      updatedAt: admin.firestore.Timestamp.now(),
      confirmedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-20')), // Optional
      startedAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')), // Optional
      deliveredAt: null, // Optional - not delivered yet
      completedAt: null, // Optional - not completed yet
      cancelledAt: null, // Optional - not cancelled
      
      // Delivery & Communication
      deliveryDate: admin.firestore.Timestamp.fromDate(new Date('2024-01-31')), // Optional
      requirements: 'Need a modern e-commerce website for selling digital products. Prefer blue and white color scheme.', // Optional
      deliverables: [], // Optional - no deliverables yet
      
      // Communication
      messages: [ // Optional
        {
          id: 'msg_001',
          senderId: 'user_jane_smith_456',
          message: 'Hi! I have started working on your website. Could you please share your logo and any specific design preferences?',
          createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')),
          attachments: [] // Optional
        },
        {
          id: 'msg_002',
          senderId: 'user_john_doe_123',
          message: 'Great! I will send the logo and brand guidelines shortly. Looking forward to seeing the design.',
          createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-21')),
          attachments: [] // Optional
        }
      ],
      
      // Review & Feedback
      review: null, // Optional - not reviewed yet
      
      // Dispute Management
      dispute: null, // Optional - no dispute
      
      // Metadata
      metadata: { // Optional
        source: 'web',
        userAgent: 'Mozilla/5.0...',
        ipAddress: '192.168.1.1'
      }
    }
  ];
  
  exampleOrders.forEach((order, index) => {
    const docRef = ordersRef.doc(`example_order_${index + 1}`);
    batch.set(docRef, order);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleOrders.length} example orders`);
}

async function createExampleDigitalProducts() {
  console.log('📝 Creating example Digital Products documents...');
  
  const productsRef = db.collection('digitalProducts');
  const batch = db.batch();
  
  const exampleProducts = [
    {
      // Core Product Data
      digitalProductId: 'product_ebook_001',
      sellerId: 'user_john_doe_123',
      
      // Product Details
      title: 'Complete Digital Marketing Guide 2024',
      description: 'Comprehensive 200-page guide covering all aspects of digital marketing including SEO, social media, email marketing, and paid advertising. Includes templates, checklists, and case studies.',
      shortDescription: '200-page digital marketing guide with templates and case studies', // Optional
      
      // Categorization
      category: 'education',
      subcategory: 'marketing', // Optional
      tags: ['digital marketing', 'seo', 'social media', 'guide', 'ebook'],
      
      // File Information
      fileUrl: 'https://secure-downloads.example.com/products/digital-marketing-guide-2024.pdf',
      fileName: 'digital-marketing-guide-2024.pdf',
      fileSize: 15728640, // 15 MB in bytes
      fileType: 'application/pdf',
      downloadLimit: 5, // Optional - max 5 downloads per purchase
      
      // Pricing (amounts in cents)
      price: 4900, // $49.00
      currency: 'USD',
      discountPrice: 2900, // Optional - $29.00 (limited time offer)
      
      // Product Management
      status: 'active',
      
      // Performance Metrics
      rating: 4.7,
      reviewCount: 18,
      downloadCount: 156,
      purchaseCount: 89,
      
      // Media & Preview
      images: [
        'https://example.com/products/ebook-cover.jpg',
        'https://example.com/products/ebook-preview-1.jpg',
        'https://example.com/products/ebook-preview-2.jpg'
      ],
      previewUrl: 'https://example.com/products/ebook-preview.pdf', // Optional
      thumbnailUrl: 'https://example.com/products/ebook-thumbnail.jpg', // Optional
      
      // Content Details
      format: 'PDF',
      pages: 200, // Optional
      duration: null, // Optional - not applicable for PDF
      version: '2.0',
      
      // SEO & Discovery
      keywords: ['digital marketing', 'marketing guide', 'seo guide', 'social media marketing'],
      featured: true,
      
      // Licensing & Usage
      license: 'personal',
      licenseDetails: 'For personal use only. Commercial use requires separate license.', // Optional
      
      // Timestamps
      createdAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-15')),
      updatedAt: admin.firestore.Timestamp.now(),
      lastPurchaseAt: admin.firestore.Timestamp.fromDate(new Date('2024-01-22')), // Optional
      
      // Additional Content
      bonusFiles: [ // Optional
        {
          name: 'marketing-templates.zip',
          url: 'https://secure-downloads.example.com/bonus/marketing-templates.zip',
          type: 'application/zip',
          size: 5242880 // 5 MB
        },
        {
          name: 'seo-checklist.pdf',
          url: 'https://secure-downloads.example.com/bonus/seo-checklist.pdf',
          type: 'application/pdf',
          size: 1048576 // 1 MB
        }
      ],
      
      // Requirements & Compatibility
      requirements: [ // Optional
        'PDF reader (Adobe Acrobat, browser, etc.)',
        'Basic understanding of business concepts'
      ],
      compatibility: [ // Optional
        'Windows',
        'macOS',
        'iOS',
        'Android',
        'Web browsers'
      ],
      
      // Updates & Changelog
      changelog: [ // Optional
        {
          version: '2.0',
          changes: [
            'Added 2024 social media trends chapter',
            'Updated SEO best practices',
            'Included new case studies',
            'Added bonus template pack'
          ],
          date: admin.firestore.Timestamp.fromDate(new Date('2024-01-15'))
        },
        {
          version: '1.0',
          changes: [
            'Initial release',
            'Complete digital marketing guide',
            'Templates and checklists included'
          ],
          date: admin.firestore.Timestamp.fromDate(new Date('2023-12-01'))
        }
      ]
    }
  ];
  
  exampleProducts.forEach((product, index) => {
    const docRef = productsRef.doc(`example_product_${index + 1}`);
    batch.set(docRef, product);
  });
  
  await batch.commit();
  console.log(`✅ Created ${exampleProducts.length} example digital products`);
}

// Main function to create all example documents
async function createAllExampleDocuments() {
  console.log('🚀 Creating example documents for modern Firestore schema...\n');
  
  try {
    await createExampleUsers();
    await createExampleTransactions();
    await createExampleSupportTickets();
    await createExampleServices();
    await createExampleOrders();
    await createExampleDigitalProducts();
    
    console.log('\n✅ All example documents created successfully!');
    console.log('📋 Summary:');
    console.log('   - 2 Users with complete profiles and preferences');
    console.log('   - 2 Transactions showing credit and debit examples');
    console.log('   - 2 Support Tickets (in-progress and resolved)');
    console.log('   - 1 Service with packages, extras, and FAQ');
    console.log('   - 1 Order with communication and timeline');
    console.log('   - 1 Digital Product with bonus files and changelog');
    console.log('\n💡 These examples demonstrate:');
    console.log('   ✓ Proper field types and relationships');
    console.log('   ✓ Optional vs required fields');
    console.log('   ✓ Modern naming conventions');
    console.log('   ✓ Frontend-ready structure');
    console.log('   ✓ Comprehensive metadata and tracking');
    
  } catch (error) {
    console.error('❌ Failed to create example documents:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  createAllExampleDocuments()
    .then(() => {
      console.log('\n🎉 Example documents ready! Check your Firestore console.');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Error creating examples:', error);
      process.exit(1);
    });
}

module.exports = {
  createAllExampleDocuments,
  createExampleUsers,
  createExampleTransactions,
  createExampleSupportTickets,
  createExampleServices,
  createExampleOrders,
  createExampleDigitalProducts
};