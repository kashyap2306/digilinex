#!/usr/bin/env node

// Comprehensive Firestore Audit and Fix Script
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  setDoc,
  serverTimestamp,
  Timestamp 
} = require('firebase/firestore');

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

// Enhanced collection schemas with default values
const COLLECTION_SCHEMAS = {
  users: {
    required: {
      uid: { type: 'string', default: null },
      name: { type: 'string', default: 'Unknown User' },
      email: { type: 'string', default: '' },
      phone: { type: 'string', default: '' },
      level: { type: 'string', default: 'beginner' },
      referralCode: { type: 'string', default: null },
      walletBalance: { type: 'number', default: 0 },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      referredBy: { type: 'string', default: null },
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() },
      lastLoginAt: { type: 'timestamp', default: null },
      isVerified: { type: 'boolean', default: false },
      status: { type: 'string', default: 'active' },
      avatar: { type: 'string', default: '' },
      bio: { type: 'string', default: '' },
      location: { type: 'string', default: '' },
      totalEarnings: { type: 'number', default: 0 },
      totalSpent: { type: 'number', default: 0 },
      referralCount: { type: 'number', default: 0 }
    },
    enums: {
      level: ['beginner', 'silver', 'gold', 'platinum'],
      status: ['active', 'inactive', 'suspended']
    }
  },
  
  transactions: {
    required: {
      transactionId: { type: 'string', default: null },
      userId: { type: 'string', default: null },
      amount: { type: 'number', default: 0 },
      type: { type: 'string', default: 'credit' },
      reason: { type: 'string', default: 'Unknown transaction' },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() },
      currency: { type: 'string', default: 'USD' },
      category: { type: 'string', default: 'general' },
      status: { type: 'string', default: 'completed' },
      paymentMethod: { type: 'string', default: 'wallet' },
      relatedOrderId: { type: 'string', default: null },
      relatedServiceId: { type: 'string', default: null },
      metadata: { type: 'object', default: {} }
    },
    enums: {
      type: ['credit', 'debit'],
      status: ['pending', 'completed', 'failed', 'cancelled']
    }
  },
  
  supportTickets: {
    required: {
      ticketId: { type: 'string', default: null },
      userId: { type: 'string', default: null },
      subject: { type: 'string', default: 'Support Request' },
      message: { type: 'string', default: '' },
      status: { type: 'string', default: 'open' },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      priority: { type: 'string', default: 'medium' },
      assignedTo: { type: 'string', default: null },
      tags: { type: 'array', default: [] },
      category: { type: 'string', default: 'general' },
      resolvedAt: { type: 'timestamp', default: null },
      closedAt: { type: 'timestamp', default: null },
      responses: { type: 'array', default: [] },
      rating: { type: 'number', default: null },
      feedback: { type: 'string', default: '' }
    },
    enums: {
      status: ['open', 'in_progress', 'resolved', 'closed'],
      priority: ['low', 'medium', 'high', 'urgent']
    }
  },
  
  services: {
    required: {
      serviceId: { type: 'string', default: null },
      sellerId: { type: 'string', default: null },
      title: { type: 'string', default: 'Untitled Service' },
      description: { type: 'string', default: '' },
      category: { type: 'string', default: 'general' },
      price: { type: 'number', default: 0 },
      status: { type: 'string', default: 'draft' },
      tags: { type: 'array', default: [] },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      shortDescription: { type: 'string', default: '' },
      subcategory: { type: 'string', default: '' },
      currency: { type: 'string', default: 'USD' },
      rating: { type: 'number', default: 0 },
      reviewCount: { type: 'number', default: 0 },
      orderCount: { type: 'number', default: 0 },
      images: { type: 'array', default: [] },
      deliveryTime: { type: 'number', default: 7 },
      featured: { type: 'boolean', default: false },
      keywords: { type: 'array', default: [] }
    },
    enums: {
      status: ['active', 'inactive', 'draft', 'suspended']
    }
  },
  
  orders: {
    required: {
      orderId: { type: 'string', default: null },
      userId: { type: 'string', default: null },
      items: { type: 'array', default: [] },
      totalAmount: { type: 'number', default: 0 },
      commission: { type: 'number', default: 0 },
      commissionPercentage: { type: 'number', default: 10 },
      paymentMethod: { type: 'string', default: 'wallet' },
      status: { type: 'string', default: 'pending' },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      sellerId: { type: 'string', default: null },
      subtotal: { type: 'number', default: 0 },
      fees: { type: 'number', default: 0 },
      taxes: { type: 'number', default: 0 },
      paymentStatus: { type: 'string', default: 'pending' },
      transactionId: { type: 'string', default: null },
      deliveryDate: { type: 'timestamp', default: null },
      completedAt: { type: 'timestamp', default: null },
      cancelledAt: { type: 'timestamp', default: null },
      requirements: { type: 'string', default: '' },
      deliverables: { type: 'array', default: [] },
      review: { type: 'object', default: null }
    },
    enums: {
      status: ['pending', 'confirmed', 'in_progress', 'delivered', 'completed', 'cancelled', 'disputed'],
      paymentStatus: ['pending', 'completed', 'failed', 'refunded']
    }
  },
  
  digitalProducts: {
    required: {
      digitalProductId: { type: 'string', default: null },
      sellerId: { type: 'string', default: null },
      title: { type: 'string', default: 'Untitled Product' },
      description: { type: 'string', default: '' },
      fileUrl: { type: 'string', default: '' },
      price: { type: 'number', default: 0 },
      status: { type: 'string', default: 'draft' },
      tags: { type: 'array', default: [] },
      createdAt: { type: 'timestamp', default: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', default: () => serverTimestamp() }
    },
    optional: {
      shortDescription: { type: 'string', default: '' },
      category: { type: 'string', default: 'general' },
      subcategory: { type: 'string', default: '' },
      fileName: { type: 'string', default: '' },
      fileSize: { type: 'number', default: 0 },
      fileType: { type: 'string', default: '' },
      currency: { type: 'string', default: 'USD' },
      rating: { type: 'number', default: 0 },
      reviewCount: { type: 'number', default: 0 },
      downloadCount: { type: 'number', default: 0 },
      purchaseCount: { type: 'number', default: 0 },
      images: { type: 'array', default: [] },
      featured: { type: 'boolean', default: false },
      license: { type: 'string', default: 'standard' },
      version: { type: 'string', default: '1.0' }
    },
    enums: {
      status: ['active', 'inactive', 'draft', 'suspended']
    }
  }
};

// Utility functions
function getFieldType(value) {
  if (value === null || value === undefined) return 'null';
  if (value instanceof Timestamp) return 'timestamp';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object') return 'object';
  return typeof value;
}

function generateDefaultValue(fieldConfig) {
  if (typeof fieldConfig.default === 'function') {
    return fieldConfig.default();
  }
  return fieldConfig.default;
}

function generateUniqueId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Main audit and fix functions
async function auditAndFixCollection(collectionName) {
  console.log(`\n🔍 Auditing and fixing ${collectionName} collection...`);
  
  const schema = COLLECTION_SCHEMAS[collectionName];
  if (!schema) {
    console.log(`   ⚠️  No schema defined for ${collectionName}`);
    return { processed: 0, fixed: 0, errors: 0 };
  }

  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  let processed = 0;
  let fixed = 0;
  let errors = 0;

  for (const docSnapshot of snapshot.docs) {
    processed++;
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Processing document: ${docId}`);
    
    let needsUpdate = false;
    const updates = {};
    const issues = [];

    // Check required fields
    for (const [fieldName, fieldConfig] of Object.entries(schema.required)) {
      const currentValue = docData[fieldName];
      const currentType = getFieldType(currentValue);
      
      if (currentValue === undefined || currentValue === null) {
        // Missing required field
        if (fieldName === 'uid' && docId) {
          updates[fieldName] = docId;
        } else if (fieldName.includes('Id') && !updates[fieldName]) {
          updates[fieldName] = generateUniqueId(fieldName.replace('Id', ''));
        } else {
          updates[fieldName] = generateDefaultValue(fieldConfig);
        }
        needsUpdate = true;
        issues.push(`Missing required field: ${fieldName}`);
      } else if (currentType !== fieldConfig.type) {
        // Wrong type for required field
        if (fieldConfig.type === 'number' && typeof currentValue === 'string') {
          const numValue = parseFloat(currentValue);
          if (!isNaN(numValue)) {
            updates[fieldName] = numValue;
            needsUpdate = true;
            issues.push(`Fixed type for ${fieldName}: string -> number`);
          }
        } else if (fieldConfig.type === 'string' && typeof currentValue === 'number') {
          updates[fieldName] = currentValue.toString();
          needsUpdate = true;
          issues.push(`Fixed type for ${fieldName}: number -> string`);
        } else if (fieldConfig.type === 'array' && !Array.isArray(currentValue)) {
          updates[fieldName] = Array.isArray(fieldConfig.default) ? fieldConfig.default : [];
          needsUpdate = true;
          issues.push(`Fixed type for ${fieldName}: ${currentType} -> array`);
        }
      }
      
      // Check enum values
      if (schema.enums && schema.enums[fieldName] && currentValue) {
        if (!schema.enums[fieldName].includes(currentValue.toLowerCase())) {
          updates[fieldName] = schema.enums[fieldName][0];
          needsUpdate = true;
          issues.push(`Fixed enum value for ${fieldName}: ${currentValue} -> ${schema.enums[fieldName][0]}`);
        }
      }
    }

    // Check optional fields (add missing ones with defaults)
    for (const [fieldName, fieldConfig] of Object.entries(schema.optional)) {
      const currentValue = docData[fieldName];
      
      if (currentValue === undefined) {
        updates[fieldName] = generateDefaultValue(fieldConfig);
        needsUpdate = true;
        issues.push(`Added missing optional field: ${fieldName}`);
      } else {
        const currentType = getFieldType(currentValue);
        if (currentType !== fieldConfig.type) {
          // Fix type for optional field
          if (fieldConfig.type === 'number' && typeof currentValue === 'string') {
            const numValue = parseFloat(currentValue);
            if (!isNaN(numValue)) {
              updates[fieldName] = numValue;
              needsUpdate = true;
              issues.push(`Fixed type for ${fieldName}: string -> number`);
            }
          } else if (fieldConfig.type === 'boolean' && typeof currentValue === 'string') {
            updates[fieldName] = currentValue.toLowerCase() === 'true';
            needsUpdate = true;
            issues.push(`Fixed type for ${fieldName}: string -> boolean`);
          }
        }
      }
    }

    // Apply updates if needed
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        fixed++;
        console.log(`   ✅ Fixed document ${docId}:`);
        issues.forEach(issue => console.log(`      - ${issue}`));
      } catch (error) {
        errors++;
        console.log(`   ❌ Error fixing document ${docId}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ Document ${docId} is already valid`);
    }
  }

  console.log(`   📊 Collection ${collectionName} summary:`);
  console.log(`      - Processed: ${processed} documents`);
  console.log(`      - Fixed: ${fixed} documents`);
  console.log(`      - Errors: ${errors} documents`);

  return { processed, fixed, errors };
}

async function runAuditAndFix() {
  console.log('🚀 Starting Comprehensive Firestore Audit and Fix Process...\n');
  
  const results = {};
  let totalProcessed = 0;
  let totalFixed = 0;
  let totalErrors = 0;

  // Process each collection
  for (const collectionName of Object.keys(COLLECTION_SCHEMAS)) {
    try {
      const result = await auditAndFixCollection(collectionName);
      results[collectionName] = result;
      totalProcessed += result.processed;
      totalFixed += result.fixed;
      totalErrors += result.errors;
    } catch (error) {
      console.log(`❌ Error processing ${collectionName}: ${error.message}`);
      results[collectionName] = { processed: 0, fixed: 0, errors: 1 };
      totalErrors++;
    }
  }

  // Generate final report
  console.log('\n📊 FINAL AUDIT AND FIX REPORT');
  console.log('==================================================');
  
  for (const [collectionName, result] of Object.entries(results)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents Processed: ${result.processed}`);
    console.log(`  Documents Fixed: ${result.fixed}`);
    console.log(`  Errors: ${result.errors}`);
  }

  console.log('\nOVERALL STATISTICS:');
  console.log(`  Total Documents Processed: ${totalProcessed}`);
  console.log(`  Total Documents Fixed: ${totalFixed}`);
  console.log(`  Total Errors: ${totalErrors}`);
  console.log(`  Success Rate: ${totalProcessed > 0 ? ((totalProcessed - totalErrors) / totalProcessed * 100).toFixed(1) : 0}%`);

  if (totalFixed > 0) {
    console.log(`\n✅ Successfully fixed ${totalFixed} documents!`);
  } else {
    console.log('\n✅ All documents were already valid!');
  }

  console.log('\n🎉 Audit and fix process completed!');
  
  return results;
}

// Export functions for use in other scripts
module.exports = {
  runAuditAndFix,
  auditAndFixCollection,
  COLLECTION_SCHEMAS
};

// Run the script if called directly
if (require.main === module) {
  runAuditAndFix()
    .then((results) => {
      console.log('\n✅ Script completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Script failed:', error);
      process.exit(1);
    });
}