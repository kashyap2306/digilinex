#!/usr/bin/env node

// Data Type Accuracy Validator for Firestore Collections
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs, 
  doc, 
  updateDoc,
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

// Comprehensive data type specifications for all collections
const DATA_TYPE_SPECIFICATIONS = {
  users: {
    // String fields
    uid: 'string',
    name: 'string',
    email: 'string',
    phone: 'string',
    level: 'string',
    referralCode: 'string',
    referredBy: 'string',
    status: 'string',
    avatar: 'string',
    bio: 'string',
    location: 'string',
    
    // Number fields
    walletBalance: 'number',
    totalEarnings: 'number',
    totalSpent: 'number',
    referralCount: 'number',
    
    // Boolean fields
    isVerified: 'boolean',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp',
    lastLoginAt: 'timestamp'
  },
  
  transactions: {
    // String fields
    transactionId: 'string',
    userId: 'string',
    type: 'string',
    reason: 'string',
    currency: 'string',
    category: 'string',
    status: 'string',
    paymentMethod: 'string',
    relatedOrderId: 'string',
    relatedServiceId: 'string',
    
    // Number fields
    amount: 'number',
    
    // Object fields
    metadata: 'object',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp'
  },
  
  supportTickets: {
    // String fields
    ticketId: 'string',
    userId: 'string',
    subject: 'string',
    message: 'string',
    status: 'string',
    priority: 'string',
    assignedTo: 'string',
    category: 'string',
    feedback: 'string',
    
    // Array fields
    tags: 'array',
    responses: 'array',
    
    // Number fields
    rating: 'number',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp',
    resolvedAt: 'timestamp',
    closedAt: 'timestamp'
  },
  
  services: {
    // String fields
    serviceId: 'string',
    sellerId: 'string',
    title: 'string',
    description: 'string',
    shortDescription: 'string',
    category: 'string',
    subcategory: 'string',
    status: 'string',
    currency: 'string',
    
    // Number fields
    price: 'number',
    rating: 'number',
    reviewCount: 'number',
    orderCount: 'number',
    deliveryTime: 'number',
    
    // Array fields
    tags: 'array',
    images: 'array',
    keywords: 'array',
    
    // Boolean fields
    featured: 'boolean',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp'
  },
  
  orders: {
    // String fields
    orderId: 'string',
    userId: 'string',
    sellerId: 'string',
    paymentMethod: 'string',
    status: 'string',
    paymentStatus: 'string',
    transactionId: 'string',
    requirements: 'string',
    
    // Number fields
    totalAmount: 'number',
    subtotal: 'number',
    commission: 'number',
    commissionPercentage: 'number',
    fees: 'number',
    taxes: 'number',
    
    // Array fields
    items: 'array',
    deliverables: 'array',
    
    // Object fields
    review: 'object',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp',
    deliveryDate: 'timestamp',
    completedAt: 'timestamp',
    cancelledAt: 'timestamp'
  },
  
  digitalProducts: {
    // String fields
    digitalProductId: 'string',
    sellerId: 'string',
    title: 'string',
    description: 'string',
    shortDescription: 'string',
    fileUrl: 'string',
    fileName: 'string',
    fileType: 'string',
    category: 'string',
    subcategory: 'string',
    status: 'string',
    currency: 'string',
    license: 'string',
    version: 'string',
    
    // Number fields
    price: 'number',
    fileSize: 'number',
    rating: 'number',
    reviewCount: 'number',
    downloadCount: 'number',
    purchaseCount: 'number',
    
    // Array fields
    tags: 'array',
    images: 'array',
    
    // Boolean fields
    featured: 'boolean',
    
    // Timestamp fields
    createdAt: 'timestamp',
    updatedAt: 'timestamp'
  }
};

// Utility functions
function getActualType(value) {
  if (value === null || value === undefined) return 'null';
  if (value instanceof Timestamp) return 'timestamp';
  if (value instanceof Date) return 'date';
  if (Array.isArray(value)) return 'array';
  if (typeof value === 'object') return 'object';
  return typeof value;
}

function convertToCorrectType(value, expectedType) {
  if (value === null || value === undefined) {
    return getDefaultValueForType(expectedType);
  }

  switch (expectedType) {
    case 'string':
      return String(value);
      
    case 'number':
      if (typeof value === 'string') {
        const parsed = parseFloat(value);
        return isNaN(parsed) ? 0 : parsed;
      }
      if (typeof value === 'boolean') {
        return value ? 1 : 0;
      }
      return Number(value) || 0;
      
    case 'boolean':
      if (typeof value === 'string') {
        const lower = value.toLowerCase();
        return lower === 'true' || lower === '1' || lower === 'yes';
      }
      if (typeof value === 'number') {
        return value !== 0;
      }
      return Boolean(value);
      
    case 'array':
      if (Array.isArray(value)) return value;
      if (typeof value === 'string') {
        try {
          const parsed = JSON.parse(value);
          return Array.isArray(parsed) ? parsed : [value];
        } catch {
          return [value];
        }
      }
      return [value];
      
    case 'object':
      if (typeof value === 'object' && !Array.isArray(value) && !(value instanceof Timestamp)) {
        return value;
      }
      if (typeof value === 'string') {
        try {
          const parsed = JSON.parse(value);
          return typeof parsed === 'object' ? parsed : { value };
        } catch {
          return { value };
        }
      }
      return { value };
      
    case 'timestamp':
      if (value instanceof Timestamp) return value;
      if (value instanceof Date) return Timestamp.fromDate(value);
      if (typeof value === 'string') {
        const date = new Date(value);
        return isNaN(date.getTime()) ? serverTimestamp() : Timestamp.fromDate(date);
      }
      if (typeof value === 'number') {
        const date = new Date(value);
        return isNaN(date.getTime()) ? serverTimestamp() : Timestamp.fromDate(date);
      }
      return serverTimestamp();
      
    default:
      return value;
  }
}

function getDefaultValueForType(type) {
  switch (type) {
    case 'string': return '';
    case 'number': return 0;
    case 'boolean': return false;
    case 'array': return [];
    case 'object': return {};
    case 'timestamp': return serverTimestamp();
    default: return null;
  }
}

// Main validation functions
async function validateDataTypeAccuracy() {
  console.log('🔍 Starting Data Type Accuracy Validation...\n');
  
  const validationResults = {
    collections: {},
    totalTypeIssues: 0,
    totalFixed: 0,
    totalDocuments: 0
  };

  // Validate each collection
  for (const [collectionName, typeSpecs] of Object.entries(DATA_TYPE_SPECIFICATIONS)) {
    console.log(`🔍 Validating data types in ${collectionName} collection...`);
    
    const collectionResult = await validateCollectionDataTypes(collectionName, typeSpecs);
    validationResults.collections[collectionName] = collectionResult;
    validationResults.totalTypeIssues += collectionResult.typeIssues;
    validationResults.totalFixed += collectionResult.fixed;
    validationResults.totalDocuments += collectionResult.documents;
  }

  // Generate final report
  generateDataTypeReport(validationResults);
  
  return validationResults;
}

async function validateCollectionDataTypes(collectionName, typeSpecs) {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  const result = {
    documents: snapshot.size,
    typeIssues: 0,
    fixed: 0,
    typeFixDetails: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Validating data types in document: ${docId}`);
    
    const updates = {};
    let needsUpdate = false;

    // Check each field's data type
    for (const [fieldName, expectedType] of Object.entries(typeSpecs)) {
      const currentValue = docData[fieldName];
      
      if (currentValue !== undefined && currentValue !== null) {
        const actualType = getActualType(currentValue);
        
        // Check if current type matches expected type
        if (actualType !== expectedType) {
          const convertedValue = convertToCorrectType(currentValue, expectedType);
          
          updates[fieldName] = convertedValue;
          needsUpdate = true;
          result.typeIssues++;
          
          result.typeFixDetails.push({
            docId,
            field: fieldName,
            originalValue: currentValue,
            originalType: actualType,
            expectedType: expectedType,
            convertedValue: convertedValue
          });
          
          console.log(`   🔧 Fixed type '${fieldName}': ${actualType} → ${expectedType}`);
        } else {
          console.log(`   ✅ Type '${fieldName}' is correct: ${actualType}`);
        }
      } else {
        // Field is missing - check if it's a critical field that needs a default value
        const criticalFields = ['createdAt', 'updatedAt', 'status', 'uid', 'id'];
        const isCritical = criticalFields.some(critical => fieldName.includes(critical));
        
        if (isCritical) {
          const defaultValue = getDefaultValueForType(expectedType);
          updates[fieldName] = defaultValue;
          needsUpdate = true;
          result.typeIssues++;
          
          result.typeFixDetails.push({
            docId,
            field: fieldName,
            originalValue: 'null/undefined',
            originalType: 'null',
            expectedType: expectedType,
            convertedValue: defaultValue
          });
          
          console.log(`   🔧 Added missing critical field '${fieldName}': → ${expectedType}`);
        }
      }
    }

    // Apply updates if needed
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        result.fixed++;
        console.log(`   ✅ Fixed ${Object.keys(updates).length} type issues in document ${docId}`);
      } catch (error) {
        console.log(`   ❌ Error fixing document ${docId}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ All data types in document ${docId} are accurate`);
    }
  }

  console.log(`   📊 ${collectionName} data type validation complete: ${result.typeIssues} issues found, ${result.fixed} documents fixed\n`);
  return result;
}

function generateDataTypeReport(validationResults) {
  console.log('\n📊 DATA TYPE ACCURACY VALIDATION REPORT');
  console.log('==================================================');
  
  for (const [collectionName, result] of Object.entries(validationResults.collections)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents: ${result.documents}`);
    console.log(`  Type Issues Found: ${result.typeIssues}`);
    console.log(`  Documents Fixed: ${result.fixed}`);
    
    if (result.typeFixDetails.length > 0) {
      console.log(`  Detailed Type Fixes:`);
      result.typeFixDetails.forEach(fix => {
        console.log(`    - ${fix.docId}.${fix.field}: ${fix.originalType} → ${fix.expectedType}`);
      });
    }
  }

  console.log('\nOVERALL DATA TYPE STATISTICS:');
  console.log(`  Total Documents Checked: ${validationResults.totalDocuments}`);
  console.log(`  Total Type Issues Found: ${validationResults.totalTypeIssues}`);
  console.log(`  Total Documents Fixed: ${validationResults.totalFixed}`);
  
  if (validationResults.totalTypeIssues === 0) {
    console.log('\n✅ ALL DATA TYPES ARE ACCURATE ACROSS ALL DOCUMENTS!');
  } else {
    console.log(`\n🔧 Fixed ${validationResults.totalFixed} documents with data type issues`);
  }
  
  console.log('\n🎉 Data type accuracy validation completed!');
}

// Export for use in other scripts
module.exports = {
  validateDataTypeAccuracy,
  DATA_TYPE_SPECIFICATIONS
};

// Run if called directly
if (require.main === module) {
  validateDataTypeAccuracy()
    .then(() => {
      console.log('\n✅ Data type validation completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Data type validation failed:', error);
      process.exit(1);
    });
}