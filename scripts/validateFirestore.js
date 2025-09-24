const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, getDoc } = require('firebase/firestore');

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

// Define expected schema for each collection
const COLLECTION_SCHEMAS = {
  users: {
    required: {
      uid: 'string',
      name: 'string', 
      email: 'string',
      phone: 'string',
      level: 'string',
      referralCode: 'string',
      walletBalance: 'number',
      createdAt: 'timestamp'
    },
    optional: {
      referredBy: 'string',
      updatedAt: 'timestamp',
      lastLoginAt: 'timestamp',
      isVerified: 'boolean',
      status: 'string',
      avatar: 'string',
      bio: 'string',
      location: 'string',
      totalEarnings: 'number',
      totalSpent: 'number',
      referralCount: 'number'
    },
    enums: {
      level: ['beginner', 'silver', 'gold', 'platinum'],
      status: ['active', 'inactive', 'suspended']
    }
  },
  
  transactions: {
    required: {
      transactionId: 'string',
      userId: 'string',
      amount: 'number',
      type: 'string',
      reason: 'string',
      createdAt: 'timestamp'
    },
    optional: {
      updatedAt: 'timestamp',
      currency: 'string',
      category: 'string',
      status: 'string',
      paymentMethod: 'string',
      relatedOrderId: 'string',
      relatedServiceId: 'string',
      metadata: 'object'
    },
    enums: {
      type: ['credit', 'debit'],
      status: ['pending', 'completed', 'failed', 'cancelled']
    }
  },
  
  supportTickets: {
    required: {
      ticketId: 'string',
      userId: 'string',
      subject: 'string',
      message: 'string',
      status: 'string',
      createdAt: 'timestamp',
      updatedAt: 'timestamp'
    },
    optional: {
      priority: 'string',
      assignedTo: 'string',
      tags: 'array',
      category: 'string',
      resolvedAt: 'timestamp',
      closedAt: 'timestamp',
      responses: 'array',
      rating: 'number',
      feedback: 'string'
    },
    enums: {
      status: ['open', 'in_progress', 'resolved', 'closed'],
      priority: ['low', 'medium', 'high', 'urgent']
    }
  },
  
  services: {
    required: {
      serviceId: 'string',
      sellerId: 'string',
      title: 'string',
      description: 'string',
      category: 'string',
      price: 'number',
      status: 'string',
      tags: 'array',
      createdAt: 'timestamp',
      updatedAt: 'timestamp'
    },
    optional: {
      shortDescription: 'string',
      subcategory: 'string',
      currency: 'string',
      rating: 'number',
      reviewCount: 'number',
      orderCount: 'number',
      images: 'array',
      deliveryTime: 'number',
      featured: 'boolean',
      keywords: 'array'
    },
    enums: {
      status: ['active', 'inactive', 'draft', 'suspended']
    }
  },
  
  orders: {
    required: {
      orderId: 'string',
      userId: 'string',
      items: 'array',
      totalAmount: 'number',
      commission: 'number',
      commissionPercentage: 'number',
      paymentMethod: 'string',
      status: 'string',
      createdAt: 'timestamp',
      updatedAt: 'timestamp'
    },
    optional: {
      sellerId: 'string',
      subtotal: 'number',
      fees: 'number',
      taxes: 'number',
      paymentStatus: 'string',
      transactionId: 'string',
      deliveryDate: 'timestamp',
      completedAt: 'timestamp',
      cancelledAt: 'timestamp',
      requirements: 'string',
      deliverables: 'array',
      review: 'object'
    },
    enums: {
      status: ['pending', 'confirmed', 'in_progress', 'delivered', 'completed', 'cancelled', 'disputed'],
      paymentStatus: ['pending', 'completed', 'failed', 'refunded']
    }
  },
  
  digitalProducts: {
    required: {
      digitalProductId: 'string',
      sellerId: 'string',
      title: 'string',
      description: 'string',
      fileUrl: 'string',
      price: 'number',
      status: 'string',
      tags: 'array',
      createdAt: 'timestamp',
      updatedAt: 'timestamp'
    },
    optional: {
      shortDescription: 'string',
      category: 'string',
      subcategory: 'string',
      fileName: 'string',
      fileSize: 'number',
      fileType: 'string',
      currency: 'string',
      rating: 'number',
      reviewCount: 'number',
      downloadCount: 'number',
      purchaseCount: 'number',
      images: 'array',
      featured: 'boolean',
      license: 'string',
      version: 'string'
    },
    enums: {
      status: ['active', 'inactive', 'draft', 'suspended']
    }
  }
};

// Validation utilities
function getFieldType(value) {
  if (value === null || value === undefined) return 'null';
  if (Array.isArray(value)) return 'array';
  if (value && typeof value === 'object' && value.toDate) return 'timestamp';
  if (typeof value === 'object') return 'object';
  return typeof value;
}

function validateField(fieldName, value, expectedType, enumValues = null) {
  const actualType = getFieldType(value);
  const issues = [];
  
  // Check type
  if (actualType !== expectedType && value !== null && value !== undefined) {
    issues.push(`Type mismatch: expected ${expectedType}, got ${actualType}`);
  }
  
  // Check enum values
  if (enumValues && value && !enumValues.includes(value)) {
    issues.push(`Invalid enum value: "${value}", expected one of: ${enumValues.join(', ')}`);
  }
  
  return issues;
}

async function validateCollection(collectionName) {
  console.log(`\n🔍 Validating ${collectionName} collection...`);
  
  const schema = COLLECTION_SCHEMAS[collectionName];
  if (!schema) {
    console.log(`❌ No schema defined for ${collectionName}`);
    return { valid: false, issues: ['No schema defined'] };
  }
  
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    const docs = snapshot.docs;
    
    console.log(`   Found ${docs.length} documents`);
    
    if (docs.length === 0) {
      return { valid: true, issues: [], documentCount: 0 };
    }
    
    const validationResults = {
      documentCount: docs.length,
      validDocuments: 0,
      invalidDocuments: 0,
      fieldIssues: {},
      missingFields: {},
      typeIssues: {},
      enumIssues: {},
      documentIssues: []
    };
    
    // Validate each document
    for (const docSnapshot of docs) {
      const docId = docSnapshot.id;
      const data = docSnapshot.data();
      const docIssues = [];
      
      // Check required fields
      for (const [fieldName, expectedType] of Object.entries(schema.required)) {
        if (!(fieldName in data)) {
          docIssues.push(`Missing required field: ${fieldName}`);
          validationResults.missingFields[fieldName] = (validationResults.missingFields[fieldName] || 0) + 1;
        } else {
          const enumValues = schema.enums?.[fieldName];
          const fieldIssues = validateField(fieldName, data[fieldName], expectedType, enumValues);
          if (fieldIssues.length > 0) {
            docIssues.push(...fieldIssues.map(issue => `${fieldName}: ${issue}`));
            validationResults.fieldIssues[fieldName] = (validationResults.fieldIssues[fieldName] || 0) + 1;
            
            if (fieldIssues.some(issue => issue.includes('Type mismatch'))) {
              validationResults.typeIssues[fieldName] = (validationResults.typeIssues[fieldName] || 0) + 1;
            }
            if (fieldIssues.some(issue => issue.includes('Invalid enum'))) {
              validationResults.enumIssues[fieldName] = (validationResults.enumIssues[fieldName] || 0) + 1;
            }
          }
        }
      }
      
      // Check optional fields (if present)
      for (const [fieldName, expectedType] of Object.entries(schema.optional || {})) {
        if (fieldName in data && data[fieldName] !== null) {
          const enumValues = schema.enums?.[fieldName];
          const fieldIssues = validateField(fieldName, data[fieldName], expectedType, enumValues);
          if (fieldIssues.length > 0) {
            docIssues.push(...fieldIssues.map(issue => `${fieldName}: ${issue}`));
            validationResults.fieldIssues[fieldName] = (validationResults.fieldIssues[fieldName] || 0) + 1;
          }
        }
      }
      
      if (docIssues.length === 0) {
        validationResults.validDocuments++;
      } else {
        validationResults.invalidDocuments++;
        validationResults.documentIssues.push({
          docId,
          issues: docIssues
        });
      }
    }
    
    // Print summary
    console.log(`   ✅ Valid documents: ${validationResults.validDocuments}`);
    console.log(`   ❌ Invalid documents: ${validationResults.invalidDocuments}`);
    
    if (Object.keys(validationResults.missingFields).length > 0) {
      console.log(`   📋 Missing required fields:`);
      for (const [field, count] of Object.entries(validationResults.missingFields)) {
        console.log(`      - ${field}: missing in ${count} documents`);
      }
    }
    
    if (Object.keys(validationResults.typeIssues).length > 0) {
      console.log(`   🔧 Type issues:`);
      for (const [field, count] of Object.entries(validationResults.typeIssues)) {
        console.log(`      - ${field}: type issues in ${count} documents`);
      }
    }
    
    if (Object.keys(validationResults.enumIssues).length > 0) {
      console.log(`   📝 Enum issues:`);
      for (const [field, count] of Object.entries(validationResults.enumIssues)) {
        console.log(`      - ${field}: enum issues in ${count} documents`);
      }
    }
    
    return validationResults;
    
  } catch (error) {
    console.log(`   ❌ Error validating ${collectionName}: ${error.message}`);
    return { valid: false, issues: [error.message] };
  }
}

// Validate user references
async function validateUserReferences() {
  console.log(`\n🔗 Validating user references...`);
  
  // Get all user UIDs
  const usersSnapshot = await getDocs(collection(db, 'users'));
  const validUserIds = new Set();
  
  usersSnapshot.docs.forEach(doc => {
    const data = doc.data();
    if (data.uid) {
      validUserIds.add(data.uid);
    }
    // Also add document ID as valid reference
    validUserIds.add(doc.id);
  });
  
  console.log(`   Found ${validUserIds.size} valid user IDs`);
  
  const referenceIssues = {};
  
  // Check references in other collections
  const collectionsToCheck = ['transactions', 'supportTickets', 'services', 'orders', 'digitalProducts'];
  
  for (const collectionName of collectionsToCheck) {
    const snapshot = await getDocs(collection(db, collectionName));
    let invalidReferences = 0;
    
    snapshot.docs.forEach(doc => {
      const data = doc.data();
      
      // Check userId references
      if (data.userId && !validUserIds.has(data.userId)) {
        invalidReferences++;
      }
      
      // Check sellerId references
      if (data.sellerId && !validUserIds.has(data.sellerId)) {
        invalidReferences++;
      }
    });
    
    if (invalidReferences > 0) {
      referenceIssues[collectionName] = invalidReferences;
      console.log(`   ❌ ${collectionName}: ${invalidReferences} invalid user references`);
    } else {
      console.log(`   ✅ ${collectionName}: all user references valid`);
    }
  }
  
  return referenceIssues;
}

// Main validation function
async function runValidation() {
  console.log('🧪 Starting Firestore Validation Process...\n');
  
  const collections = ['users', 'transactions', 'supportTickets', 'services', 'orders', 'digitalProducts'];
  const validationResults = {};
  
  // Validate each collection
  for (const collectionName of collections) {
    validationResults[collectionName] = await validateCollection(collectionName);
  }
  
  // Validate user references
  const referenceIssues = await validateUserReferences();
  
  // Generate summary report
  console.log('\n📊 VALIDATION SUMMARY REPORT');
  console.log('=' .repeat(50));
  
  let totalDocuments = 0;
  let totalValid = 0;
  let totalInvalid = 0;
  
  for (const [collectionName, result] of Object.entries(validationResults)) {
    if (result.documentCount !== undefined) {
      totalDocuments += result.documentCount;
      totalValid += result.validDocuments || 0;
      totalInvalid += result.invalidDocuments || 0;
      
      console.log(`\n${collectionName.toUpperCase()}:`);
      console.log(`  Documents: ${result.documentCount}`);
      console.log(`  Valid: ${result.validDocuments || 0}`);
      console.log(`  Invalid: ${result.invalidDocuments || 0}`);
      
      if (result.documentIssues && result.documentIssues.length > 0) {
        console.log(`  Issues found in ${result.documentIssues.length} documents`);
      }
    }
  }
  
  console.log(`\nOVERALL STATISTICS:`);
  console.log(`  Total Documents: ${totalDocuments}`);
  console.log(`  Valid Documents: ${totalValid} (${((totalValid/totalDocuments)*100).toFixed(1)}%)`);
  console.log(`  Invalid Documents: ${totalInvalid} (${((totalInvalid/totalDocuments)*100).toFixed(1)}%)`);
  
  if (Object.keys(referenceIssues).length > 0) {
    console.log(`\nUSER REFERENCE ISSUES:`);
    for (const [collection, count] of Object.entries(referenceIssues)) {
      console.log(`  ${collection}: ${count} invalid references`);
    }
  }
  
  const needsStandardization = totalInvalid > 0 || Object.keys(referenceIssues).length > 0;
  
  if (needsStandardization) {
    console.log(`\n⚠️  RECOMMENDATION: Run standardization script to fix identified issues.`);
  } else {
    console.log(`\n✅ ALL COLLECTIONS ARE VALID! No standardization needed.`);
  }
  
  return {
    success: !needsStandardization,
    totalDocuments,
    totalValid,
    totalInvalid,
    validationResults,
    referenceIssues
  };
}

// Run validation if called directly
if (require.main === module) {
  runValidation()
    .then((result) => {
      console.log('\n🎉 Validation completed!');
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error('❌ Validation failed:', error);
      process.exit(1);
    });
}

module.exports = {
  runValidation,
  validateCollection,
  validateUserReferences,
  COLLECTION_SCHEMAS
};