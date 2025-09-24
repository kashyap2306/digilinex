#!/usr/bin/env node

// Firestore Seeding Script - Creates actual documents in Firebase
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, addDoc, serverTimestamp } = require('firebase/firestore');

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

// Sample data for seeding
const sampleUsers = [
  {
    uid: "user_001",
    name: "John Doe",
    email: "john.doe@example.com",
    referralCode: "JOHN2024",
    referredBy: null,
    level: "Silver",
    walletBalance: 150.50,
    createdAt: serverTimestamp()
  },
  {
    uid: "user_002", 
    name: "Jane Smith",
    email: "jane.smith@example.com",
    referralCode: "JANE2024",
    referredBy: "user_001",
    level: "Gold",
    walletBalance: 320.75,
    createdAt: serverTimestamp()
  },
  {
    uid: "user_003",
    name: "Mike Johnson",
    email: "mike.johnson@example.com", 
    referralCode: "MIKE2024",
    referredBy: "user_001",
    level: "Beginner",
    walletBalance: 0,
    createdAt: serverTimestamp()
  }
];

const sampleServices = [
  {
    title: "Website Development",
    description: "Professional website development using modern technologies",
    price: 599.99,
    category: "Web Development",
    sellerId: "user_001",
    createdAt: serverTimestamp()
  },
  {
    title: "Logo Design",
    description: "Custom logo design for your business brand",
    price: 149.99,
    category: "Design",
    sellerId: "user_002",
    createdAt: serverTimestamp()
  },
  {
    title: "SEO Optimization",
    description: "Complete SEO audit and optimization for your website",
    price: 299.99,
    category: "Marketing",
    sellerId: "user_001",
    createdAt: serverTimestamp()
  }
];

const sampleDigitalProducts = [
  {
    title: "React.js Complete Guide eBook",
    description: "Comprehensive guide to mastering React.js development",
    fileUrl: "https://example.com/files/react-guide.pdf",
    price: 29.99,
    sellerId: "user_002",
    createdAt: serverTimestamp()
  },
  {
    title: "Business Plan Template",
    description: "Professional business plan template for startups",
    fileUrl: "https://example.com/files/business-plan-template.docx",
    price: 19.99,
    sellerId: "user_001",
    createdAt: serverTimestamp()
  },
  {
    title: "UI/UX Design Kit",
    description: "Complete design system with components and templates",
    fileUrl: "https://example.com/files/design-kit.zip",
    price: 49.99,
    sellerId: "user_002",
    createdAt: serverTimestamp()
  }
];

const sampleOrders = [
  {
    userId: "user_003",
    items: ["service_001", "product_001"],
    totalAmount: 629.98,
    status: "completed",
    commission: 62.99,
    createdAt: serverTimestamp()
  },
  {
    userId: "user_002",
    items: ["service_002"],
    totalAmount: 149.99,
    status: "pending",
    commission: 15.00,
    createdAt: serverTimestamp()
  },
  {
    userId: "user_001",
    items: ["product_002", "product_003"],
    totalAmount: 69.98,
    status: "completed",
    commission: 7.00,
    createdAt: serverTimestamp()
  }
];

const sampleSupportTickets = [
  {
    userId: "user_003",
    subject: "Payment Issue",
    message: "I'm having trouble with my payment processing. Can you help?",
    status: "open",
    createdAt: serverTimestamp()
  },
  {
    userId: "user_002",
    subject: "Account Verification",
    message: "Need help verifying my seller account for digital products",
    status: "closed",
    createdAt: serverTimestamp()
  },
  {
    userId: "user_001",
    subject: "Referral Commission",
    message: "Question about referral commission calculation",
    status: "open",
    createdAt: serverTimestamp()
  }
];

// Seeding functions
async function seedCollection(collectionName, data) {
  console.log(`🌱 Seeding ${collectionName} collection...`);
  const results = [];
  
  for (const item of data) {
    try {
      const docRef = await addDoc(collection(db, collectionName), item);
      results.push(docRef.id);
      console.log(`✅ Added document with ID: ${docRef.id}`);
    } catch (error) {
      console.error(`❌ Error adding document to ${collectionName}:`, error);
    }
  }
  
  console.log(`✨ Successfully seeded ${results.length} documents in ${collectionName}\n`);
  return results;
}

async function seedAllCollections() {
  console.log('🚀 Starting Firestore seeding process...\n');
  
  try {
    // Seed all collections
    await seedCollection('users', sampleUsers);
    await seedCollection('services', sampleServices);
    await seedCollection('digitalProducts', sampleDigitalProducts);
    await seedCollection('orders', sampleOrders);
    await seedCollection('supportTickets', sampleSupportTickets);
    
    console.log('🎉 All collections have been successfully seeded!');
    console.log('📊 Check your Firebase Console to see the created documents.');
    console.log('🔗 Firebase Console: https://console.firebase.google.com/project/digilinex-a80a9/firestore');
    
  } catch (error) {
    console.error('💥 Error during seeding process:', error);
  }
}

// Execute seeding
if (require.main === module) {
  seedAllCollections()
    .then(() => {
      console.log('\n✅ Seeding completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { seedAllCollections, seedCollection };