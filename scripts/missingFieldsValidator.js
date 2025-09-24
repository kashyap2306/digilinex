#!/usr/bin/env node

// Missing Fields Validator and Default Value Setter for Firestore Collections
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

// Complete field specifications with required and optional fields
const COMPLETE_FIELD_SPECIFICATIONS = {
  users: {
    required: {
      uid: { type: 'string', defaultValue: (docId) => docId },
      name: { type: 'string', defaultValue: () => '' },
      email: { type: 'string', defaultValue: () => '' },
      phone: { type: 'string', defaultValue: () => '' },
      level: { type: 'string', defaultValue: () => 'beginner' },
      referralCode: { type: 'string', defaultValue: () => generateReferralCode() },
      walletBalance: { type: 'number', defaultValue: () => 0 },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      referredBy: { type: 'string', defaultValue: () => null },
      updatedAt: { type: 'timestamp', defaultValue: () => null },
      lastLoginAt: { type: 'timestamp', defaultValue: () => null },
      isVerified: { type: 'boolean', defaultValue: () => false },
      status: { type: 'string', defaultValue: () => 'active' },
      avatar: { type: 'string', defaultValue: () => null },
      bio: { type: 'string', defaultValue: () => null },
      location: { type: 'string', defaultValue: () => null },
      totalEarnings: { type: 'number', defaultValue: () => 0 },
      totalSpent: { type: 'number', defaultValue: () => 0 },
      referralCount: { type: 'number', defaultValue: () => 0 }
    }
  },
  
  transactions: {
    required: {
      transactionId: { type: 'string', defaultValue: () => generateTransactionId() },
      userId: { type: 'string', defaultValue: () => '' },
      amount: { type: 'number', defaultValue: () => 0 },
      type: { type: 'string', defaultValue: () => 'credit' },
      reason: { type: 'string', defaultValue: () => '' },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      updatedAt: { type: 'timestamp', defaultValue: () => null },
      currency: { type: 'string', defaultValue: () => 'USD' },
      category: { type: 'string', defaultValue: () => null },
      status: { type: 'string', defaultValue: () => 'pending' },
      paymentMethod: { type: 'string', defaultValue: () => null },
      relatedOrderId: { type: 'string', defaultValue: () => null },
      relatedServiceId: { type: 'string', defaultValue: () => null },
      metadata: { type: 'object', defaultValue: () => ({}) }
    }
  },
  
  supportTickets: {
    required: {
      ticketId: { type: 'string', defaultValue: () => generateTicketId() },
      userId: { type: 'string', defaultValue: () => '' },
      subject: { type: 'string', defaultValue: () => '' },
      message: { type: 'string', defaultValue: () => '' },
      status: { type: 'string', defaultValue: () => 'open' },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      priority: { type: 'string', defaultValue: () => 'medium' },
      assignedTo: { type: 'string', defaultValue: () => null },
      tags: { type: 'array', defaultValue: () => [] },
      category: { type: 'string', defaultValue: () => null },
      resolvedAt: { type: 'timestamp', defaultValue: () => null },
      closedAt: { type: 'timestamp', defaultValue: () => null },
      responses: { type: 'array', defaultValue: () => [] },
      rating: { type: 'number', defaultValue: () => null },
      feedback: { type: 'string', defaultValue: () => null }
    }
  },
  
  services: {
    required: {
      serviceId: { type: 'string', defaultValue: () => generateServiceId() },
      sellerId: { type: 'string', defaultValue: () => '' },
      title: { type: 'string', defaultValue: () => '' },
      description: { type: 'string', defaultValue: () => '' },
      category: { type: 'string', defaultValue: () => '' },
      price: { type: 'number', defaultValue: () => 0 },
      status: { type: 'string', defaultValue: () => 'active' },
      tags: { type: 'array', defaultValue: () => [] },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      shortDescription: { type: 'string', defaultValue: () => null },
      subcategory: { type: 'string', defaultValue: () => null },
      currency: { type: 'string', defaultValue: () => 'USD' },
      rating: { type: 'number', defaultValue: () => 0 },
      reviewCount: { type: 'number', defaultValue: () => 0 },
      orderCount: { type: 'number', defaultValue: () => 0 },
      images: { type: 'array', defaultValue: () => [] },
      deliveryTime: { type: 'number', defaultValue: () => 7 },
      featured: { type: 'boolean', defaultValue: () => false },
      keywords: { type: 'array', defaultValue: () => [] }
    }
  },
  
  orders: {
    required: {
      orderId: { type: 'string', defaultValue: () => generateOrderId() },
      userId: { type: 'string', defaultValue: () => '' },
      items: { type: 'array', defaultValue: () => [] },
      totalAmount: { type: 'number', defaultValue: () => 0 },
      commission: { type: 'number', defaultValue: () => 0 },
      commissionPercentage: { type: 'number', defaultValue: () => 10 },
      paymentMethod: { type: 'string', defaultValue: () => '' },
      status: { type: 'string', defaultValue: () => 'pending' },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      sellerId: { type: 'string', defaultValue: () => null },
      subtotal: { type: 'number', defaultValue: () => 0 },
      fees: { type: 'number', defaultValue: () => 0 },
      taxes: { type: 'number', defaultValue: () => 0 },
      paymentStatus: { type: 'string', defaultValue: () => 'pending' },
      transactionId: { type: 'string', defaultValue: () => null },
      deliveryDate: { type: 'timestamp', defaultValue: () => null },
      completedAt: { type: 'timestamp', defaultValue: () => null },
      cancelledAt: { type: 'timestamp', defaultValue: () => null },
      requirements: { type: 'string', defaultValue: () => null },
      deliverables: { type: 'array', defaultValue: () => [] },
      review: { type: 'object', defaultValue: () => null }
    }
  },
  
  digitalProducts: {
    required: {
      digitalProductId: { type: 'string', defaultValue: () => generateDigitalProductId() },
      sellerId: { type: 'string', defaultValue: () => '' },
      title: { type: 'string', defaultValue: () => '' },
      description: { type: 'string', defaultValue: () => '' },
      fileUrl: { type: 'string', defaultValue: () => '' },
      price: { type: 'number', defaultValue: () => 0 },
      status: { type: 'string', defaultValue: () => 'active' },
      tags: { type: 'array', defaultValue: () => [] },
      createdAt: { type: 'timestamp', defaultValue: () => serverTimestamp() },
      updatedAt: { type: 'timestamp', defaultValue: () => serverTimestamp() }
    },
    optional: {
      shortDescription: { type: 'string', defaultValue: () => null },
      category: { type: 'string', defaultValue: () => null },
      subcategory: { type: 'string', defaultValue: () => null },
      fileName: { type: 'string', defaultValue: () => null },
      fileSize: { type: 'number', defaultValue: () => 0 },
      fileType: { type: 'string', defaultValue: () => null },
      currency: { type: 'string', defaultValue: () => 'USD' },
      rating: { type: 'number', defaultValue: () => 0 },
      reviewCount: { type: 'number', defaultValue: () => 0 },
      downloadCount: { type: 'number', defaultValue: () => 0 },
      purchaseCount: { type: 'number', defaultValue: () => 0 },
      images: { type: 'array', defaultValue: () => [] },
      featured: { type: 'boolean', defaultValue: () => false },
      license: { type: 'string', defaultValue: () => 'Standard' },
      version: { type: 'string', defaultValue: () => '1.0.0' }
    }
  }
};

// Utility functions for generating IDs
function generateReferralCode() {
  return 'REF_' + Math.random().toString(36).substr(2, 8).toUpperCase();
}

function generateTransactionId() {
  return 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

function generateTicketId() {
  return 'TKT_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

function generateServiceId() {
  return 'SRV_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

function generateOrderId() {
  return 'ORD_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

function generateDigitalProductId() {
  return 'DPR_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
}

// Main validation functions
async function validateMissingFields() {
  console.log('🔍 Starting Missing Fields Validation and Default Value Assignment...\n');
  
  const validationResults = {
    collections: {},
    totalMissingFields: 0,
    totalFieldsAdded: 0,
    totalDocuments: 0
  };

  // Validate each collection
  for (const [collectionName, fieldSpecs] of Object.entries(COMPLETE_FIELD_SPECIFICATIONS)) {
    console.log(`🔍 Checking missing fields in ${collectionName} collection...`);
    
    const collectionResult = await validateCollectionMissingFields(collectionName, fieldSpecs);
    validationResults.collections[collectionName] = collectionResult;
    validationResults.totalMissingFields += collectionResult.missingFields;
    validationResults.totalFieldsAdded += collectionResult.fieldsAdded;
    validationResults.totalDocuments += collectionResult.documents;
  }

  // Generate final report
  generateMissingFieldsReport(validationResults);
  
  return validationResults;
}

async function validateCollectionMissingFields(collectionName, fieldSpecs) {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  const result = {
    documents: snapshot.size,
    missingFields: 0,
    fieldsAdded: 0,
    missingFieldDetails: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Checking missing fields in document: ${docId}`);
    
    const updates = {};
    let needsUpdate = false;

    // Check required fields
    for (const [fieldName, fieldConfig] of Object.entries(fieldSpecs.required)) {
      if (docData[fieldName] === undefined || docData[fieldName] === null) {
        const defaultValue = typeof fieldConfig.defaultValue === 'function' 
          ? fieldConfig.defaultValue(docId) 
          : fieldConfig.defaultValue;
        
        updates[fieldName] = defaultValue;
        needsUpdate = true;
        result.missingFields++;
        
        result.missingFieldDetails.push({
          docId,
          field: fieldName,
          type: fieldConfig.type,
          category: 'required',
          defaultValue: defaultValue
        });
        
        console.log(`   🔧 Adding required field '${fieldName}': ${fieldConfig.type} = ${JSON.stringify(defaultValue)}`);
      } else {
        console.log(`   ✅ Required field '${fieldName}' exists`);
      }
    }

    // Check optional fields (only add if they would be useful)
    for (const [fieldName, fieldConfig] of Object.entries(fieldSpecs.optional)) {
      if (docData[fieldName] === undefined) {
        // Only add certain optional fields that are commonly used
        const importantOptionalFields = [
          'updatedAt', 'status', 'currency', 'rating', 'reviewCount', 
          'orderCount', 'downloadCount', 'purchaseCount', 'featured',
          'totalEarnings', 'totalSpent', 'referralCount', 'isVerified'
        ];
        
        if (importantOptionalFields.includes(fieldName)) {
          const defaultValue = typeof fieldConfig.defaultValue === 'function' 
            ? fieldConfig.defaultValue(docId) 
            : fieldConfig.defaultValue;
          
          // Only add non-null default values for optional fields
          if (defaultValue !== null) {
            updates[fieldName] = defaultValue;
            needsUpdate = true;
            result.missingFields++;
            
            result.missingFieldDetails.push({
              docId,
              field: fieldName,
              type: fieldConfig.type,
              category: 'optional_important',
              defaultValue: defaultValue
            });
            
            console.log(`   🔧 Adding important optional field '${fieldName}': ${fieldConfig.type} = ${JSON.stringify(defaultValue)}`);
          }
        }
      }
    }

    // Apply updates if needed
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        result.fieldsAdded += Object.keys(updates).length;
        console.log(`   ✅ Added ${Object.keys(updates).length} missing fields to document ${docId}`);
      } catch (error) {
        console.log(`   ❌ Error updating document ${docId}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ All required fields exist in document ${docId}`);
    }
  }

  console.log(`   📊 ${collectionName} missing fields check complete: ${result.missingFields} fields missing, ${result.fieldsAdded} fields added\n`);
  return result;
}

function generateMissingFieldsReport(validationResults) {
  console.log('\n📊 MISSING FIELDS VALIDATION REPORT');
  console.log('==================================================');
  
  for (const [collectionName, result] of Object.entries(validationResults.collections)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents: ${result.documents}`);
    console.log(`  Missing Fields Found: ${result.missingFields}`);
    console.log(`  Fields Added: ${result.fieldsAdded}`);
    
    if (result.missingFieldDetails.length > 0) {
      console.log(`  Detailed Field Additions:`);
      const groupedByDoc = result.missingFieldDetails.reduce((acc, detail) => {
        if (!acc[detail.docId]) acc[detail.docId] = [];
        acc[detail.docId].push(detail);
        return acc;
      }, {});
      
      Object.entries(groupedByDoc).forEach(([docId, fields]) => {
        console.log(`    ${docId}:`);
        fields.forEach(field => {
          console.log(`      + ${field.field} (${field.type}) [${field.category}]`);
        });
      });
    }
  }

  console.log('\nOVERALL MISSING FIELDS STATISTICS:');
  console.log(`  Total Documents Checked: ${validationResults.totalDocuments}`);
  console.log(`  Total Missing Fields Found: ${validationResults.totalMissingFields}`);
  console.log(`  Total Fields Added: ${validationResults.totalFieldsAdded}`);
  
  if (validationResults.totalMissingFields === 0) {
    console.log('\n✅ ALL REQUIRED FIELDS ARE PRESENT ACROSS ALL DOCUMENTS!');
  } else {
    console.log(`\n🔧 Added ${validationResults.totalFieldsAdded} missing fields with proper default values`);
  }
  
  console.log('\n🎉 Missing fields validation completed!');
}

// Export for use in other scripts
module.exports = {
  validateMissingFields,
  COMPLETE_FIELD_SPECIFICATIONS
};

// Run if called directly
if (require.main === module) {
  validateMissingFields()
    .then(() => {
      console.log('\n✅ Missing fields validation completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Missing fields validation failed:', error);
      process.exit(1);
    });
}