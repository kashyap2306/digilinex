#!/usr/bin/env node

// Reference Integrity Validator for Firestore Collections
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs, 
  doc, 
  updateDoc,
  getDoc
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

// Reference integrity specifications
const REFERENCE_SPECIFICATIONS = {
  // Collections that reference users
  transactions: {
    userId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: true,
      description: 'Transaction must belong to a valid user'
    }
  },
  
  supportTickets: {
    userId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: true,
      description: 'Support ticket must belong to a valid user'
    }
  },
  
  services: {
    sellerId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: true,
      description: 'Service must have a valid seller (user)'
    }
  },
  
  orders: {
    userId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: true,
      description: 'Order must belong to a valid user'
    },
    sellerId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: false,
      description: 'Order seller must be a valid user (if specified)'
    }
  },
  
  digitalProducts: {
    sellerId: { 
      targetCollection: 'users', 
      targetField: 'uid',
      required: true,
      description: 'Digital product must have a valid seller (user)'
    }
  }
};

// Special validation for order items
const ORDER_ITEMS_VALIDATION = {
  serviceId: {
    targetCollection: 'services',
    targetField: 'serviceId',
    description: 'Order item service must exist in services collection'
  },
  digitalProductId: {
    targetCollection: 'digitalProducts',
    targetField: 'digitalProductId',
    description: 'Order item digital product must exist in digitalProducts collection'
  }
};

// Cache for valid references to improve performance
const referenceCache = {
  users: new Set(),
  services: new Set(),
  digitalProducts: new Set()
};

// Main validation functions
async function validateReferenceIntegrity() {
  console.log('🔍 Starting Reference Integrity Validation...\n');
  
  const validationResults = {
    collections: {},
    totalReferenceIssues: 0,
    totalFixed: 0,
    totalDocuments: 0,
    cacheStats: {}
  };

  // Build reference caches first
  await buildReferenceCaches();
  
  // Validate each collection
  for (const [collectionName, referenceSpecs] of Object.entries(REFERENCE_SPECIFICATIONS)) {
    console.log(`🔍 Validating references in ${collectionName} collection...`);
    
    const collectionResult = await validateCollectionReferences(collectionName, referenceSpecs);
    validationResults.collections[collectionName] = collectionResult;
    validationResults.totalReferenceIssues += collectionResult.referenceIssues;
    validationResults.totalFixed += collectionResult.fixed;
    validationResults.totalDocuments += collectionResult.documents;
  }

  // Special validation for order items
  console.log('🔍 Validating order items references...');
  const orderItemsResult = await validateOrderItemsReferences();
  validationResults.collections['orders_items'] = orderItemsResult;
  validationResults.totalReferenceIssues += orderItemsResult.referenceIssues;
  validationResults.totalFixed += orderItemsResult.fixed;

  // Add cache statistics
  validationResults.cacheStats = {
    users: referenceCache.users.size,
    services: referenceCache.services.size,
    digitalProducts: referenceCache.digitalProducts.size
  };

  // Generate final report
  generateReferenceIntegrityReport(validationResults);
  
  return validationResults;
}

async function buildReferenceCaches() {
  console.log('📋 Building reference caches for validation...');
  
  // Cache valid user IDs
  const usersSnapshot = await getDocs(collection(db, 'users'));
  usersSnapshot.forEach(doc => {
    const data = doc.data();
    if (data.uid) referenceCache.users.add(data.uid);
    referenceCache.users.add(doc.id); // Also add document ID
  });
  
  // Cache valid service IDs
  const servicesSnapshot = await getDocs(collection(db, 'services'));
  servicesSnapshot.forEach(doc => {
    const data = doc.data();
    if (data.serviceId) referenceCache.services.add(data.serviceId);
    referenceCache.services.add(doc.id); // Also add document ID
  });
  
  // Cache valid digital product IDs
  const digitalProductsSnapshot = await getDocs(collection(db, 'digitalProducts'));
  digitalProductsSnapshot.forEach(doc => {
    const data = doc.data();
    if (data.digitalProductId) referenceCache.digitalProducts.add(data.digitalProductId);
    referenceCache.digitalProducts.add(doc.id); // Also add document ID
  });
  
  console.log(`   ✅ Cached ${referenceCache.users.size} users, ${referenceCache.services.size} services, ${referenceCache.digitalProducts.size} digital products\n`);
}

async function validateCollectionReferences(collectionName, referenceSpecs) {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  const result = {
    documents: snapshot.size,
    referenceIssues: 0,
    fixed: 0,
    referenceIssueDetails: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Validating references in document: ${docId}`);
    
    const updates = {};
    let needsUpdate = false;

    // Check each reference field
    for (const [fieldName, referenceConfig] of Object.entries(referenceSpecs)) {
      const referenceValue = docData[fieldName];
      
      if (referenceValue) {
        // Check if reference exists
        const isValidReference = await validateReference(
          referenceValue, 
          referenceConfig.targetCollection, 
          referenceConfig.targetField
        );
        
        if (!isValidReference) {
          result.referenceIssues++;
          
          result.referenceIssueDetails.push({
            docId,
            field: fieldName,
            invalidReference: referenceValue,
            targetCollection: referenceConfig.targetCollection,
            description: referenceConfig.description
          });
          
          console.log(`   ❌ Invalid reference '${fieldName}': ${referenceValue} → ${referenceConfig.targetCollection}`);
          
          // For now, we'll log the issue but not automatically fix it
          // as fixing references requires business logic decisions
        } else {
          console.log(`   ✅ Valid reference '${fieldName}': ${referenceValue}`);
        }
      } else if (referenceConfig.required) {
        result.referenceIssues++;
        
        result.referenceIssueDetails.push({
          docId,
          field: fieldName,
          invalidReference: 'null/undefined',
          targetCollection: referenceConfig.targetCollection,
          description: `Required reference ${fieldName} is missing`
        });
        
        console.log(`   ❌ Missing required reference '${fieldName}'`);
      }
    }

    // Apply updates if needed (currently we're not auto-fixing references)
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        result.fixed++;
        console.log(`   ✅ Fixed ${Object.keys(updates).length} reference issues in document ${docId}`);
      } catch (error) {
        console.log(`   ❌ Error fixing document ${docId}: ${error.message}`);
      }
    }
  }

  console.log(`   📊 ${collectionName} reference validation complete: ${result.referenceIssues} issues found, ${result.fixed} documents fixed\n`);
  return result;
}

async function validateOrderItemsReferences() {
  const ordersRef = collection(db, 'orders');
  const snapshot = await getDocs(ordersRef);
  
  const result = {
    documents: snapshot.size,
    referenceIssues: 0,
    fixed: 0,
    referenceIssueDetails: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    const items = docData.items || [];
    
    console.log(`   📄 Validating order items in document: ${docId}`);
    
    if (Array.isArray(items) && items.length > 0) {
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        
        // Check service reference
        if (item.serviceId) {
          const isValidService = referenceCache.services.has(item.serviceId);
          if (!isValidService) {
            result.referenceIssues++;
            result.referenceIssueDetails.push({
              docId,
              field: `items[${i}].serviceId`,
              invalidReference: item.serviceId,
              targetCollection: 'services',
              description: 'Order item references non-existent service'
            });
            console.log(`   ❌ Invalid service reference in item ${i}: ${item.serviceId}`);
          } else {
            console.log(`   ✅ Valid service reference in item ${i}: ${item.serviceId}`);
          }
        }
        
        // Check digital product reference
        if (item.digitalProductId) {
          const isValidProduct = referenceCache.digitalProducts.has(item.digitalProductId);
          if (!isValidProduct) {
            result.referenceIssues++;
            result.referenceIssueDetails.push({
              docId,
              field: `items[${i}].digitalProductId`,
              invalidReference: item.digitalProductId,
              targetCollection: 'digitalProducts',
              description: 'Order item references non-existent digital product'
            });
            console.log(`   ❌ Invalid digital product reference in item ${i}: ${item.digitalProductId}`);
          } else {
            console.log(`   ✅ Valid digital product reference in item ${i}: ${item.digitalProductId}`);
          }
        }
        
        // Check if item has at least one valid reference
        if (!item.serviceId && !item.digitalProductId) {
          result.referenceIssues++;
          result.referenceIssueDetails.push({
            docId,
            field: `items[${i}]`,
            invalidReference: 'no_reference',
            targetCollection: 'services_or_digitalProducts',
            description: 'Order item must reference either a service or digital product'
          });
          console.log(`   ❌ Order item ${i} has no service or digital product reference`);
        }
      }
    } else {
      console.log(`   ⚠️  Order ${docId} has no items`);
    }
  }

  console.log(`   📊 Order items reference validation complete: ${result.referenceIssues} issues found\n`);
  return result;
}

async function validateReference(referenceValue, targetCollection, targetField) {
  // Use cache for performance
  switch (targetCollection) {
    case 'users':
      return referenceCache.users.has(referenceValue);
    case 'services':
      return referenceCache.services.has(referenceValue);
    case 'digitalProducts':
      return referenceCache.digitalProducts.has(referenceValue);
    default:
      // Fallback to direct database check
      try {
        const targetCollectionRef = collection(db, targetCollection);
        const snapshot = await getDocs(targetCollectionRef);
        
        for (const doc of snapshot.docs) {
          const data = doc.data();
          if (data[targetField] === referenceValue || doc.id === referenceValue) {
            return true;
          }
        }
        return false;
      } catch (error) {
        console.log(`   ❌ Error validating reference: ${error.message}`);
        return false;
      }
  }
}

function generateReferenceIntegrityReport(validationResults) {
  console.log('\n📊 REFERENCE INTEGRITY VALIDATION REPORT');
  console.log('==================================================');
  
  console.log('\nCACHE STATISTICS:');
  console.log(`  Valid Users: ${validationResults.cacheStats.users}`);
  console.log(`  Valid Services: ${validationResults.cacheStats.services}`);
  console.log(`  Valid Digital Products: ${validationResults.cacheStats.digitalProducts}`);
  
  for (const [collectionName, result] of Object.entries(validationResults.collections)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents: ${result.documents}`);
    console.log(`  Reference Issues Found: ${result.referenceIssues}`);
    console.log(`  Documents Fixed: ${result.fixed}`);
    
    if (result.referenceIssueDetails.length > 0) {
      console.log(`  Detailed Reference Issues:`);
      result.referenceIssueDetails.forEach(issue => {
        console.log(`    - ${issue.docId}.${issue.field}: '${issue.invalidReference}' → ${issue.targetCollection}`);
        console.log(`      ${issue.description}`);
      });
    }
  }

  console.log('\nOVERALL REFERENCE INTEGRITY STATISTICS:');
  console.log(`  Total Documents Checked: ${validationResults.totalDocuments}`);
  console.log(`  Total Reference Issues Found: ${validationResults.totalReferenceIssues}`);
  console.log(`  Total Documents Fixed: ${validationResults.totalFixed}`);
  
  if (validationResults.totalReferenceIssues === 0) {
    console.log('\n✅ ALL REFERENCES ARE VALID AND MAINTAIN INTEGRITY!');
  } else {
    console.log(`\n⚠️  Found ${validationResults.totalReferenceIssues} reference integrity issues`);
    console.log('   Note: Reference issues require manual review and business logic decisions');
  }
  
  console.log('\n🎉 Reference integrity validation completed!');
}

// Export for use in other scripts
module.exports = {
  validateReferenceIntegrity,
  REFERENCE_SPECIFICATIONS
};

// Run if called directly
if (require.main === module) {
  validateReferenceIntegrity()
    .then(() => {
      console.log('\n✅ Reference integrity validation completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Reference integrity validation failed:', error);
      process.exit(1);
    });
}