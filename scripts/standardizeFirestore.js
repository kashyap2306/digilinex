const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, updateDoc, serverTimestamp } = require('firebase/firestore');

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

// Utility functions
const generateId = () => Math.random().toString(36).substr(2, 9);
const generateReferralCode = () => Math.random().toString(36).substr(2, 8).toUpperCase();

// Default values for different field types
const DEFAULT_VALUES = {
  string: "",
  number: 0,
  array: [],
  timestamp: () => serverTimestamp(),
  boolean: false,
  object: {}
};

// Field standardization rules
const FIELD_STANDARDIZATION = {
  users: {
    required: {
      uid: (data, docId) => data.uid || docId,
      name: (data) => data.name || data.displayName || "Unknown User",
      email: (data) => data.email || `user${generateId()}@example.com`,
      phone: (data) => data.phone || data.phoneNumber || "",
      level: (data) => ['beginner', 'silver', 'gold', 'platinum'].includes(data.level) ? data.level : 'beginner',
      referralCode: (data) => data.referralCode || generateReferralCode(),
      walletBalance: (data) => {
        const balance = data.walletBalance || data.balance || 0;
        return typeof balance === 'string' ? parseFloat(balance) || 0 : Number(balance) || 0;
      },
      createdAt: (data) => data.createdAt || serverTimestamp()
    },
    optional: {
      referredBy: (data) => data.referredBy || null,
      updatedAt: () => serverTimestamp(),
      lastLoginAt: (data) => data.lastLoginAt || null,
      isVerified: (data) => Boolean(data.isVerified || data.verified || false),
      status: (data) => ['active', 'inactive', 'suspended'].includes(data.status) ? data.status : 'active',
      avatar: (data) => data.avatar || data.photoURL || null,
      bio: (data) => data.bio || data.description || null,
      location: (data) => data.location || null,
      totalEarnings: (data) => {
        const earnings = data.totalEarnings || 0;
        return typeof earnings === 'string' ? parseFloat(earnings) || 0 : Number(earnings) || 0;
      },
      totalSpent: (data) => {
        const spent = data.totalSpent || 0;
        return typeof spent === 'string' ? parseFloat(spent) || 0 : Number(spent) || 0;
      },
      referralCount: (data) => Number(data.referralCount) || 0
    }
  },
  
  transactions: {
    required: {
      transactionId: (data, docId) => data.transactionId || data.id || `txn_${docId}`,
      userId: (data) => data.userId || data.uid || "unknown_user",
      amount: (data) => {
        const amount = data.amount || data.value || 0;
        return typeof amount === 'string' ? parseFloat(amount) || 0 : Number(amount) || 0;
      },
      type: (data) => ['credit', 'debit'].includes(data.type) ? data.type : 'credit',
      reason: (data) => data.reason || data.description || data.note || "Transaction",
      createdAt: (data) => data.createdAt || data.timestamp || serverTimestamp()
    },
    optional: {
      updatedAt: () => serverTimestamp(),
      currency: (data) => data.currency || 'USD',
      category: (data) => data.category || 'general',
      status: (data) => ['pending', 'completed', 'failed', 'cancelled'].includes(data.status) ? data.status : 'completed',
      paymentMethod: (data) => data.paymentMethod || data.method || 'wallet',
      relatedOrderId: (data) => data.relatedOrderId || data.orderId || null,
      relatedServiceId: (data) => data.relatedServiceId || data.serviceId || null,
      metadata: (data) => data.metadata || data.meta || {}
    }
  },
  
  supportTickets: {
    required: {
      ticketId: (data, docId) => data.ticketId || data.id || `ticket_${docId}`,
      userId: (data) => data.userId || data.uid || "unknown_user",
      subject: (data) => data.subject || data.title || "Support Request",
      message: (data) => data.message || data.description || data.content || "No message provided",
      status: (data) => ['open', 'in_progress', 'resolved', 'closed'].includes(data.status) ? data.status : 'open',
      createdAt: (data) => data.createdAt || data.timestamp || serverTimestamp(),
      updatedAt: () => serverTimestamp()
    },
    optional: {
      priority: (data) => ['low', 'medium', 'high', 'urgent'].includes(data.priority) ? data.priority : 'medium',
      assignedTo: (data) => data.assignedTo || data.agent || null,
      tags: (data) => Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
      category: (data) => data.category || data.type || 'general',
      resolvedAt: (data) => data.resolvedAt || null,
      closedAt: (data) => data.closedAt || null,
      responses: (data) => Array.isArray(data.responses) ? data.responses : [],
      rating: (data) => data.rating ? Number(data.rating) : null,
      feedback: (data) => data.feedback || null
    }
  },
  
  services: {
    required: {
      serviceId: (data, docId) => data.serviceId || data.id || `service_${docId}`,
      sellerId: (data) => data.sellerId || data.userId || data.ownerId || "unknown_seller",
      title: (data) => data.title || data.name || "Untitled Service",
      description: (data) => data.description || data.details || "No description provided",
      category: (data) => data.category || data.type || "general",
      price: (data) => {
        const price = data.price || data.cost || 0;
        return typeof price === 'string' ? parseFloat(price) || 0 : Number(price) || 0;
      },
      status: (data) => ['active', 'inactive', 'draft', 'suspended'].includes(data.status) ? data.status : 'active',
      tags: (data) => Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
      createdAt: (data) => data.createdAt || data.timestamp || serverTimestamp(),
      updatedAt: () => serverTimestamp()
    },
    optional: {
      shortDescription: (data) => data.shortDescription || data.summary || null,
      subcategory: (data) => data.subcategory || null,
      currency: (data) => data.currency || 'USD',
      rating: (data) => data.rating ? Number(data.rating) : 0,
      reviewCount: (data) => Number(data.reviewCount) || 0,
      orderCount: (data) => Number(data.orderCount) || 0,
      images: (data) => Array.isArray(data.images) ? data.images : (data.image ? [data.image] : []),
      deliveryTime: (data) => Number(data.deliveryTime) || 7,
      featured: (data) => Boolean(data.featured),
      keywords: (data) => Array.isArray(data.keywords) ? data.keywords : []
    }
  },
  
  orders: {
    required: {
      orderId: (data, docId) => data.orderId || data.id || `order_${docId}`,
      userId: (data) => data.userId || data.buyerId || data.customerId || "unknown_user",
      items: (data) => Array.isArray(data.items) ? data.items : (data.serviceId ? [{id: data.serviceId, type: 'service'}] : []),
      totalAmount: (data) => {
        const amount = data.totalAmount || data.total || data.amount || 0;
        return typeof amount === 'string' ? parseFloat(amount) || 0 : Number(amount) || 0;
      },
      commission: (data) => {
        const commission = data.commission || 0;
        return typeof commission === 'string' ? parseFloat(commission) || 0 : Number(commission) || 0;
      },
      commissionPercentage: (data) => {
        let percentage = data.commissionPercentage || data.commissionRate || 0.10;
        if (typeof percentage === 'string') {
          // Handle percentage strings like "10%" or "0.10"
          percentage = percentage.replace('%', '');
          percentage = parseFloat(percentage);
          if (percentage > 1) percentage = percentage / 100; // Convert 10 to 0.10
        }
        return Number(percentage) || 0.10;
      },
      paymentMethod: (data) => data.paymentMethod || data.method || 'wallet',
      status: (data) => ['pending', 'confirmed', 'in_progress', 'delivered', 'completed', 'cancelled', 'disputed'].includes(data.status) ? data.status : 'pending',
      createdAt: (data) => data.createdAt || data.timestamp || serverTimestamp(),
      updatedAt: () => serverTimestamp()
    },
    optional: {
      sellerId: (data) => data.sellerId || data.providerId || null,
      subtotal: (data) => {
        const subtotal = data.subtotal || data.totalAmount || 0;
        return typeof subtotal === 'string' ? parseFloat(subtotal) || 0 : Number(subtotal) || 0;
      },
      fees: (data) => Number(data.fees) || 0,
      taxes: (data) => Number(data.taxes) || 0,
      paymentStatus: (data) => ['pending', 'completed', 'failed', 'refunded'].includes(data.paymentStatus) ? data.paymentStatus : 'completed',
      transactionId: (data) => data.transactionId || null,
      deliveryDate: (data) => data.deliveryDate || null,
      completedAt: (data) => data.completedAt || null,
      cancelledAt: (data) => data.cancelledAt || null,
      requirements: (data) => data.requirements || data.notes || null,
      deliverables: (data) => Array.isArray(data.deliverables) ? data.deliverables : [],
      review: (data) => data.review || null
    }
  },
  
  digitalProducts: {
    required: {
      digitalProductId: (data, docId) => data.digitalProductId || data.productId || data.id || `product_${docId}`,
      sellerId: (data) => data.sellerId || data.userId || data.ownerId || "unknown_seller",
      title: (data) => data.title || data.name || "Untitled Product",
      description: (data) => data.description || data.details || "No description provided",
      fileUrl: (data) => data.fileUrl || data.downloadUrl || data.url || "",
      price: (data) => {
        const price = data.price || data.cost || 0;
        return typeof price === 'string' ? parseFloat(price) || 0 : Number(price) || 0;
      },
      status: (data) => ['active', 'inactive', 'draft', 'suspended'].includes(data.status) ? data.status : 'active',
      tags: (data) => Array.isArray(data.tags) ? data.tags : (data.tags ? [data.tags] : []),
      createdAt: (data) => data.createdAt || data.timestamp || serverTimestamp(),
      updatedAt: () => serverTimestamp()
    },
    optional: {
      shortDescription: (data) => data.shortDescription || data.summary || null,
      category: (data) => data.category || data.type || 'general',
      subcategory: (data) => data.subcategory || null,
      fileName: (data) => data.fileName || data.filename || 'download.zip',
      fileSize: (data) => Number(data.fileSize) || 0,
      fileType: (data) => data.fileType || data.mimeType || 'application/zip',
      currency: (data) => data.currency || 'USD',
      rating: (data) => data.rating ? Number(data.rating) : 0,
      reviewCount: (data) => Number(data.reviewCount) || 0,
      downloadCount: (data) => Number(data.downloadCount) || 0,
      purchaseCount: (data) => Number(data.purchaseCount) || 0,
      images: (data) => Array.isArray(data.images) ? data.images : (data.image ? [data.image] : []),
      featured: (data) => Boolean(data.featured),
      license: (data) => data.license || 'personal',
      version: (data) => data.version || '1.0'
    }
  }
};

// Standardize a single document
async function standardizeDocument(collectionName, docId, data) {
  const rules = FIELD_STANDARDIZATION[collectionName];
  if (!rules) {
    throw new Error(`No standardization rules for collection: ${collectionName}`);
  }
  
  const standardizedData = {};
  let hasChanges = false;
  
  // Process required fields
  for (const [fieldName, processor] of Object.entries(rules.required)) {
    const newValue = processor(data, docId);
    if (JSON.stringify(data[fieldName]) !== JSON.stringify(newValue)) {
      standardizedData[fieldName] = newValue;
      hasChanges = true;
    }
  }
  
  // Process optional fields
  for (const [fieldName, processor] of Object.entries(rules.optional)) {
    const newValue = processor(data, docId);
    if (JSON.stringify(data[fieldName]) !== JSON.stringify(newValue)) {
      standardizedData[fieldName] = newValue;
      hasChanges = true;
    }
  }
  
  return { standardizedData, hasChanges };
}

// Standardize a collection
async function standardizeCollection(collectionName) {
  console.log(`\n🔧 Standardizing ${collectionName} collection...`);
  
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    const docs = snapshot.docs;
    
    console.log(`   Found ${docs.length} documents to process`);
    
    if (docs.length === 0) {
      console.log(`   ✅ No documents to standardize`);
      return { processed: 0, updated: 0, errors: 0 };
    }
    
    let processed = 0;
    let updated = 0;
    let errors = 0;
    
    for (const docSnapshot of docs) {
      const docId = docSnapshot.id;
      const data = docSnapshot.data();
      
      try {
        const { standardizedData, hasChanges } = await standardizeDocument(collectionName, docId, data);
        
        if (hasChanges) {
          const docRef = doc(db, collectionName, docId);
          await updateDoc(docRef, standardizedData);
          updated++;
          console.log(`   ✅ Updated document: ${docId}`);
        }
        
        processed++;
        
      } catch (error) {
        console.log(`   ❌ Error processing document ${docId}: ${error.message}`);
        errors++;
      }
    }
    
    console.log(`   📊 Results: ${processed} processed, ${updated} updated, ${errors} errors`);
    
    return { processed, updated, errors };
    
  } catch (error) {
    console.log(`   ❌ Error standardizing ${collectionName}: ${error.message}`);
    return { processed: 0, updated: 0, errors: 1 };
  }
}

// Main standardization function
async function runStandardization() {
  console.log('🚀 Starting Firestore Standardization Process...\n');
  
  const collections = ['users', 'transactions', 'supportTickets', 'services', 'orders', 'digitalProducts'];
  const results = {};
  
  let totalProcessed = 0;
  let totalUpdated = 0;
  let totalErrors = 0;
  
  // Standardize each collection
  for (const collectionName of collections) {
    const result = await standardizeCollection(collectionName);
    results[collectionName] = result;
    
    totalProcessed += result.processed;
    totalUpdated += result.updated;
    totalErrors += result.errors;
  }
  
  // Generate summary report
  console.log('\n📊 STANDARDIZATION SUMMARY REPORT');
  console.log('=' .repeat(50));
  
  for (const [collectionName, result] of Object.entries(results)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Processed: ${result.processed}`);
    console.log(`  Updated: ${result.updated}`);
    console.log(`  Errors: ${result.errors}`);
  }
  
  console.log(`\nOVERALL STATISTICS:`);
  console.log(`  Total Processed: ${totalProcessed}`);
  console.log(`  Total Updated: ${totalUpdated}`);
  console.log(`  Total Errors: ${totalErrors}`);
  console.log(`  Success Rate: ${totalProcessed > 0 ? ((totalProcessed - totalErrors) / totalProcessed * 100).toFixed(1) : 0}%`);
  
  if (totalErrors === 0) {
    console.log(`\n✅ STANDARDIZATION COMPLETED SUCCESSFULLY!`);
    console.log(`   All collections now follow modern schema standards.`);
  } else {
    console.log(`\n⚠️  STANDARDIZATION COMPLETED WITH ERRORS`);
    console.log(`   ${totalErrors} documents had issues. Please review the logs above.`);
  }
  
  return {
    success: totalErrors === 0,
    totalProcessed,
    totalUpdated,
    totalErrors,
    results
  };
}

// Run standardization if called directly
if (require.main === module) {
  runStandardization()
    .then((result) => {
      console.log('\n🎉 Standardization process completed!');
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error('❌ Standardization failed:', error);
      process.exit(1);
    });
}

module.exports = {
  runStandardization,
  standardizeCollection,
  standardizeDocument,
  FIELD_STANDARDIZATION
};