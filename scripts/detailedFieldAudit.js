#!/usr/bin/env node

// Enhanced Detailed Field Audit Script for Firestore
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

// Exact field specifications with precise naming and types
const EXACT_FIELD_SPECIFICATIONS = {
  users: {
    required: {
      uid: { type: 'string', exactName: 'uid' },
      name: { type: 'string', exactName: 'name' },
      email: { type: 'string', exactName: 'email' },
      phone: { type: 'string', exactName: 'phone' },
      level: { type: 'string', exactName: 'level', enum: ['beginner', 'silver', 'gold', 'platinum'] },
      referralCode: { type: 'string', exactName: 'referralCode' },
      walletBalance: { type: 'number', exactName: 'walletBalance' },
      createdAt: { type: 'timestamp', exactName: 'createdAt' }
    },
    optional: {
      referredBy: { type: 'string', exactName: 'referredBy' },
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' },
      lastLoginAt: { type: 'timestamp', exactName: 'lastLoginAt' },
      isVerified: { type: 'boolean', exactName: 'isVerified' },
      status: { type: 'string', exactName: 'status', enum: ['active', 'inactive', 'suspended'] },
      avatar: { type: 'string', exactName: 'avatar' },
      bio: { type: 'string', exactName: 'bio' },
      location: { type: 'string', exactName: 'location' },
      totalEarnings: { type: 'number', exactName: 'totalEarnings' },
      totalSpent: { type: 'number', exactName: 'totalSpent' },
      referralCount: { type: 'number', exactName: 'referralCount' }
    }
  },
  
  transactions: {
    required: {
      transactionId: { type: 'string', exactName: 'transactionId' },
      userId: { type: 'string', exactName: 'userId', reference: 'users.uid' },
      amount: { type: 'number', exactName: 'amount' },
      type: { type: 'string', exactName: 'type', enum: ['credit', 'debit'] },
      reason: { type: 'string', exactName: 'reason' },
      createdAt: { type: 'timestamp', exactName: 'createdAt' }
    },
    optional: {
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' },
      currency: { type: 'string', exactName: 'currency' },
      category: { type: 'string', exactName: 'category' },
      status: { type: 'string', exactName: 'status', enum: ['pending', 'completed', 'failed', 'cancelled'] },
      paymentMethod: { type: 'string', exactName: 'paymentMethod' },
      relatedOrderId: { type: 'string', exactName: 'relatedOrderId' },
      relatedServiceId: { type: 'string', exactName: 'relatedServiceId' },
      metadata: { type: 'object', exactName: 'metadata' }
    }
  },
  
  supportTickets: {
    required: {
      ticketId: { type: 'string', exactName: 'ticketId' },
      userId: { type: 'string', exactName: 'userId', reference: 'users.uid' },
      subject: { type: 'string', exactName: 'subject' },
      message: { type: 'string', exactName: 'message' },
      status: { type: 'string', exactName: 'status', enum: ['open', 'in_progress', 'resolved', 'closed'] },
      createdAt: { type: 'timestamp', exactName: 'createdAt' },
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' }
    },
    optional: {
      priority: { type: 'string', exactName: 'priority', enum: ['low', 'medium', 'high', 'urgent'] },
      assignedTo: { type: 'string', exactName: 'assignedTo' },
      tags: { type: 'array', exactName: 'tags' },
      category: { type: 'string', exactName: 'category' },
      resolvedAt: { type: 'timestamp', exactName: 'resolvedAt' },
      closedAt: { type: 'timestamp', exactName: 'closedAt' },
      responses: { type: 'array', exactName: 'responses' },
      rating: { type: 'number', exactName: 'rating' },
      feedback: { type: 'string', exactName: 'feedback' }
    }
  },
  
  services: {
    required: {
      serviceId: { type: 'string', exactName: 'serviceId' },
      sellerId: { type: 'string', exactName: 'sellerId', reference: 'users.uid' },
      title: { type: 'string', exactName: 'title' },
      description: { type: 'string', exactName: 'description' },
      category: { type: 'string', exactName: 'category' },
      price: { type: 'number', exactName: 'price' },
      status: { type: 'string', exactName: 'status', enum: ['active', 'inactive', 'draft', 'suspended'] },
      tags: { type: 'array', exactName: 'tags' },
      createdAt: { type: 'timestamp', exactName: 'createdAt' },
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' }
    },
    optional: {
      shortDescription: { type: 'string', exactName: 'shortDescription' },
      subcategory: { type: 'string', exactName: 'subcategory' },
      currency: { type: 'string', exactName: 'currency' },
      rating: { type: 'number', exactName: 'rating' },
      reviewCount: { type: 'number', exactName: 'reviewCount' },
      orderCount: { type: 'number', exactName: 'orderCount' },
      images: { type: 'array', exactName: 'images' },
      deliveryTime: { type: 'number', exactName: 'deliveryTime' },
      featured: { type: 'boolean', exactName: 'featured' },
      keywords: { type: 'array', exactName: 'keywords' }
    }
  },
  
  orders: {
    required: {
      orderId: { type: 'string', exactName: 'orderId' },
      userId: { type: 'string', exactName: 'userId', reference: 'users.uid' },
      items: { type: 'array', exactName: 'items' },
      totalAmount: { type: 'number', exactName: 'totalAmount' },
      commission: { type: 'number', exactName: 'commission' },
      commissionPercentage: { type: 'number', exactName: 'commissionPercentage' },
      paymentMethod: { type: 'string', exactName: 'paymentMethod' },
      status: { type: 'string', exactName: 'status', enum: ['pending', 'confirmed', 'in_progress', 'delivered', 'completed', 'cancelled', 'disputed'] },
      createdAt: { type: 'timestamp', exactName: 'createdAt' },
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' }
    },
    optional: {
      sellerId: { type: 'string', exactName: 'sellerId', reference: 'users.uid' },
      subtotal: { type: 'number', exactName: 'subtotal' },
      fees: { type: 'number', exactName: 'fees' },
      taxes: { type: 'number', exactName: 'taxes' },
      paymentStatus: { type: 'string', exactName: 'paymentStatus', enum: ['pending', 'completed', 'failed', 'refunded'] },
      transactionId: { type: 'string', exactName: 'transactionId' },
      deliveryDate: { type: 'timestamp', exactName: 'deliveryDate' },
      completedAt: { type: 'timestamp', exactName: 'completedAt' },
      cancelledAt: { type: 'timestamp', exactName: 'cancelledAt' },
      requirements: { type: 'string', exactName: 'requirements' },
      deliverables: { type: 'array', exactName: 'deliverables' },
      review: { type: 'object', exactName: 'review' }
    }
  },
  
  digitalProducts: {
    required: {
      digitalProductId: { type: 'string', exactName: 'digitalProductId' },
      sellerId: { type: 'string', exactName: 'sellerId', reference: 'users.uid' },
      title: { type: 'string', exactName: 'title' },
      description: { type: 'string', exactName: 'description' },
      fileUrl: { type: 'string', exactName: 'fileUrl' },
      price: { type: 'number', exactName: 'price' },
      status: { type: 'string', exactName: 'status', enum: ['active', 'inactive', 'draft', 'suspended'] },
      tags: { type: 'array', exactName: 'tags' },
      createdAt: { type: 'timestamp', exactName: 'createdAt' },
      updatedAt: { type: 'timestamp', exactName: 'updatedAt' }
    },
    optional: {
      shortDescription: { type: 'string', exactName: 'shortDescription' },
      category: { type: 'string', exactName: 'category' },
      subcategory: { type: 'string', exactName: 'subcategory' },
      fileName: { type: 'string', exactName: 'fileName' },
      fileSize: { type: 'number', exactName: 'fileSize' },
      fileType: { type: 'string', exactName: 'fileType' },
      currency: { type: 'string', exactName: 'currency' },
      rating: { type: 'number', exactName: 'rating' },
      reviewCount: { type: 'number', exactName: 'reviewCount' },
      downloadCount: { type: 'number', exactName: 'downloadCount' },
      purchaseCount: { type: 'number', exactName: 'purchaseCount' },
      images: { type: 'array', exactName: 'images' },
      featured: { type: 'boolean', exactName: 'featured' },
      license: { type: 'string', exactName: 'license' },
      version: { type: 'string', exactName: 'version' }
    }
  }
};

// Default values for each type
const DEFAULT_VALUES = {
  string: '',
  number: 0,
  array: [],
  timestamp: () => serverTimestamp(),
  boolean: false,
  object: {}
};

// Utility functions
function getFieldType(value) {
  if (value === null || value === undefined) return 'null';
  if (value instanceof Timestamp) return 'timestamp';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object') return 'object';
  return typeof value;
}

function generateUniqueId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Main audit functions
async function performDetailedFieldAudit() {
  console.log('🔍 Starting Detailed Field Name and Type Audit...\n');
  
  const auditResults = {
    collections: {},
    totalIssues: 0,
    totalFixed: 0,
    referenceIssues: [],
    validUserIds: new Set()
  };

  // First, collect all valid user IDs for reference validation
  console.log('📋 Collecting valid user IDs for reference validation...');
  const usersSnapshot = await getDocs(collection(db, 'users'));
  usersSnapshot.forEach(doc => {
    const data = doc.data();
    if (data.uid) auditResults.validUserIds.add(data.uid);
    auditResults.validUserIds.add(doc.id); // Also add document ID as valid reference
  });
  console.log(`   Found ${auditResults.validUserIds.size} valid user references\n`);

  // Audit each collection
  for (const [collectionName, specs] of Object.entries(EXACT_FIELD_SPECIFICATIONS)) {
    console.log(`🔍 Auditing ${collectionName} collection...`);
    
    const collectionResult = await auditCollection(collectionName, specs, auditResults.validUserIds);
    auditResults.collections[collectionName] = collectionResult;
    auditResults.totalIssues += collectionResult.issues;
    auditResults.totalFixed += collectionResult.fixed;
    
    if (collectionResult.referenceIssues.length > 0) {
      auditResults.referenceIssues.push(...collectionResult.referenceIssues);
    }
  }

  // Generate final report
  generateDetailedReport(auditResults);
  
  return auditResults;
}

async function auditCollection(collectionName, specs, validUserIds) {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  const result = {
    documents: snapshot.size,
    issues: 0,
    fixed: 0,
    fieldIssues: [],
    typeIssues: [],
    enumIssues: [],
    referenceIssues: [],
    missingFields: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Auditing document: ${docId}`);
    
    const updates = {};
    let needsUpdate = false;

    // Check required fields
    for (const [fieldKey, fieldSpec] of Object.entries(specs.required)) {
      const exactFieldName = fieldSpec.exactName;
      const currentValue = docData[exactFieldName];
      
      // Check if field exists
      if (currentValue === undefined || currentValue === null) {
        // Missing required field
        if (exactFieldName === 'uid' && docId) {
          updates[exactFieldName] = docId;
        } else if (exactFieldName.includes('Id')) {
          updates[exactFieldName] = generateUniqueId(exactFieldName.replace('Id', ''));
        } else {
          updates[exactFieldName] = getDefaultValue(fieldSpec.type);
        }
        needsUpdate = true;
        result.missingFields.push(`${docId}: Missing required field '${exactFieldName}'`);
        result.issues++;
      } else {
        // Check field type
        const currentType = getFieldType(currentValue);
        if (currentType !== fieldSpec.type) {
          const convertedValue = convertFieldType(currentValue, fieldSpec.type);
          if (convertedValue !== null) {
            updates[exactFieldName] = convertedValue;
            needsUpdate = true;
            result.typeIssues.push(`${docId}: Fixed type for '${exactFieldName}': ${currentType} → ${fieldSpec.type}`);
            result.issues++;
          }
        }
        
        // Check enum values
        if (fieldSpec.enum && currentValue) {
          const normalizedValue = currentValue.toString().toLowerCase();
          if (!fieldSpec.enum.includes(normalizedValue)) {
            updates[exactFieldName] = fieldSpec.enum[0];
            needsUpdate = true;
            result.enumIssues.push(`${docId}: Fixed enum for '${exactFieldName}': ${currentValue} → ${fieldSpec.enum[0]}`);
            result.issues++;
          }
        }
        
        // Check references
        if (fieldSpec.reference && currentValue) {
          if (fieldSpec.reference === 'users.uid' && !validUserIds.has(currentValue)) {
            result.referenceIssues.push(`${docId}: Invalid reference in '${exactFieldName}': ${currentValue}`);
            result.issues++;
          }
        }
      }
    }

    // Check optional fields
    for (const [fieldKey, fieldSpec] of Object.entries(specs.optional)) {
      const exactFieldName = fieldSpec.exactName;
      const currentValue = docData[exactFieldName];
      
      if (currentValue !== undefined && currentValue !== null) {
        // Check field type for existing optional fields
        const currentType = getFieldType(currentValue);
        if (currentType !== fieldSpec.type) {
          const convertedValue = convertFieldType(currentValue, fieldSpec.type);
          if (convertedValue !== null) {
            updates[exactFieldName] = convertedValue;
            needsUpdate = true;
            result.typeIssues.push(`${docId}: Fixed type for optional '${exactFieldName}': ${currentType} → ${fieldSpec.type}`);
            result.issues++;
          }
        }
        
        // Check enum values for optional fields
        if (fieldSpec.enum && currentValue) {
          const normalizedValue = currentValue.toString().toLowerCase();
          if (!fieldSpec.enum.includes(normalizedValue)) {
            updates[exactFieldName] = fieldSpec.enum[0];
            needsUpdate = true;
            result.enumIssues.push(`${docId}: Fixed enum for optional '${exactFieldName}': ${currentValue} → ${fieldSpec.enum[0]}`);
            result.issues++;
          }
        }
        
        // Check references for optional fields
        if (fieldSpec.reference && currentValue) {
          if (fieldSpec.reference === 'users.uid' && !validUserIds.has(currentValue)) {
            result.referenceIssues.push(`${docId}: Invalid reference in optional '${exactFieldName}': ${currentValue}`);
            result.issues++;
          }
        }
      }
    }

    // Apply updates if needed
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        result.fixed++;
        console.log(`   ✅ Fixed ${Object.keys(updates).length} issues in document ${docId}`);
      } catch (error) {
        console.log(`   ❌ Error fixing document ${docId}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ Document ${docId} passed all checks`);
    }
  }

  console.log(`   📊 ${collectionName} audit complete: ${result.issues} issues found, ${result.fixed} documents fixed\n`);
  return result;
}

function convertFieldType(value, targetType) {
  switch (targetType) {
    case 'string':
      return value.toString();
    case 'number':
      const num = parseFloat(value);
      return isNaN(num) ? null : num;
    case 'boolean':
      if (typeof value === 'string') {
        return value.toLowerCase() === 'true';
      }
      return Boolean(value);
    case 'array':
      return Array.isArray(value) ? value : [];
    case 'timestamp':
      if (value instanceof Date) {
        return Timestamp.fromDate(value);
      }
      return serverTimestamp();
    default:
      return null;
  }
}

function getDefaultValue(type) {
  if (type === 'timestamp') {
    return serverTimestamp();
  }
  return DEFAULT_VALUES[type] || null;
}

function generateDetailedReport(auditResults) {
  console.log('\n📊 DETAILED FIELD AUDIT REPORT');
  console.log('==================================================');
  
  for (const [collectionName, result] of Object.entries(auditResults.collections)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents: ${result.documents}`);
    console.log(`  Issues Found: ${result.issues}`);
    console.log(`  Documents Fixed: ${result.fixed}`);
    
    if (result.missingFields.length > 0) {
      console.log(`  Missing Fields: ${result.missingFields.length}`);
    }
    if (result.typeIssues.length > 0) {
      console.log(`  Type Issues: ${result.typeIssues.length}`);
    }
    if (result.enumIssues.length > 0) {
      console.log(`  Enum Issues: ${result.enumIssues.length}`);
    }
    if (result.referenceIssues.length > 0) {
      console.log(`  Reference Issues: ${result.referenceIssues.length}`);
    }
  }

  console.log('\nOVERALL STATISTICS:');
  console.log(`  Total Issues Found: ${auditResults.totalIssues}`);
  console.log(`  Total Documents Fixed: ${auditResults.totalFixed}`);
  console.log(`  Reference Issues: ${auditResults.referenceIssues.length}`);
  
  if (auditResults.totalIssues === 0) {
    console.log('\n✅ ALL FIELDS ARE EXACTLY CORRECT AND PROPERLY TYPED!');
  } else {
    console.log(`\n🔧 Fixed ${auditResults.totalFixed} documents with field/type issues`);
  }
  
  console.log('\n🎉 Detailed field audit completed!');
}

// Export for use in other scripts
module.exports = {
  performDetailedFieldAudit,
  EXACT_FIELD_SPECIFICATIONS
};

// Run if called directly
if (require.main === module) {
  performDetailedFieldAudit()
    .then(() => {
      console.log('\n✅ Detailed audit completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Audit failed:', error);
      process.exit(1);
    });
}