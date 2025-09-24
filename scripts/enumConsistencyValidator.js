#!/usr/bin/env node

// Enum Consistency Validator for Firestore Collections
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs, 
  doc, 
  updateDoc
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

// Comprehensive enum definitions for all collections
const ENUM_DEFINITIONS = {
  users: {
    level: {
      validValues: ['beginner', 'silver', 'gold', 'platinum'],
      defaultValue: 'beginner',
      caseSensitive: false
    },
    status: {
      validValues: ['active', 'inactive', 'suspended'],
      defaultValue: 'active',
      caseSensitive: false
    }
  },
  
  transactions: {
    type: {
      validValues: ['credit', 'debit'],
      defaultValue: 'credit',
      caseSensitive: false
    },
    status: {
      validValues: ['pending', 'completed', 'failed', 'cancelled'],
      defaultValue: 'pending',
      caseSensitive: false
    }
  },
  
  supportTickets: {
    status: {
      validValues: ['open', 'in_progress', 'resolved', 'closed'],
      defaultValue: 'open',
      caseSensitive: false
    },
    priority: {
      validValues: ['low', 'medium', 'high', 'urgent'],
      defaultValue: 'medium',
      caseSensitive: false
    }
  },
  
  services: {
    status: {
      validValues: ['active', 'inactive', 'draft', 'suspended'],
      defaultValue: 'active',
      caseSensitive: false
    }
  },
  
  orders: {
    status: {
      validValues: ['pending', 'confirmed', 'in_progress', 'delivered', 'completed', 'cancelled', 'disputed'],
      defaultValue: 'pending',
      caseSensitive: false
    },
    paymentStatus: {
      validValues: ['pending', 'completed', 'failed', 'refunded'],
      defaultValue: 'pending',
      caseSensitive: false
    }
  },
  
  digitalProducts: {
    status: {
      validValues: ['active', 'inactive', 'draft', 'suspended'],
      defaultValue: 'active',
      caseSensitive: false
    }
  }
};

// Utility functions
function normalizeEnumValue(value, caseSensitive = false) {
  if (value === null || value === undefined) return null;
  const stringValue = value.toString();
  return caseSensitive ? stringValue : stringValue.toLowerCase();
}

function findClosestMatch(value, validValues) {
  const normalizedValue = normalizeEnumValue(value);
  
  // Direct match
  if (validValues.includes(normalizedValue)) {
    return normalizedValue;
  }
  
  // Fuzzy matching for common variations
  const fuzzyMatches = {
    'active': ['act', 'activ', 'enabled', 'enable', 'on', 'true'],
    'inactive': ['inact', 'inactiv', 'disabled', 'disable', 'off', 'false'],
    'pending': ['pend', 'wait', 'waiting', 'queue', 'queued'],
    'completed': ['complete', 'comp', 'done', 'finished', 'finish'],
    'cancelled': ['cancel', 'canceled', 'abort', 'aborted'],
    'failed': ['fail', 'error', 'err', 'failure'],
    'open': ['opened', 'new', 'created'],
    'closed': ['close', 'end', 'ended'],
    'in_progress': ['progress', 'processing', 'working', 'inprogress', 'in-progress'],
    'resolved': ['resolve', 'fixed', 'solved'],
    'high': ['urgent', 'critical', 'important'],
    'medium': ['med', 'normal', 'standard'],
    'low': ['minor', 'trivial'],
    'credit': ['add', 'plus', 'deposit', 'income'],
    'debit': ['subtract', 'minus', 'withdraw', 'expense'],
    'beginner': ['begin', 'starter', 'new', 'basic'],
    'silver': ['silv', 'intermediate'],
    'gold': ['premium', 'advanced'],
    'platinum': ['plat', 'elite', 'pro']
  };
  
  for (const [validValue, variations] of Object.entries(fuzzyMatches)) {
    if (validValues.includes(validValue) && variations.includes(normalizedValue)) {
      return validValue;
    }
  }
  
  return null;
}

// Main validation functions
async function validateEnumConsistency() {
  console.log('🔍 Starting Enum Consistency Validation...\n');
  
  const validationResults = {
    collections: {},
    totalEnumIssues: 0,
    totalFixed: 0,
    totalDocuments: 0
  };

  // Validate each collection
  for (const [collectionName, enumSpecs] of Object.entries(ENUM_DEFINITIONS)) {
    console.log(`🔍 Validating enums in ${collectionName} collection...`);
    
    const collectionResult = await validateCollectionEnums(collectionName, enumSpecs);
    validationResults.collections[collectionName] = collectionResult;
    validationResults.totalEnumIssues += collectionResult.enumIssues;
    validationResults.totalFixed += collectionResult.fixed;
    validationResults.totalDocuments += collectionResult.documents;
  }

  // Generate final report
  generateEnumReport(validationResults);
  
  return validationResults;
}

async function validateCollectionEnums(collectionName, enumSpecs) {
  const collectionRef = collection(db, collectionName);
  const snapshot = await getDocs(collectionRef);
  
  const result = {
    documents: snapshot.size,
    enumIssues: 0,
    fixed: 0,
    enumFixDetails: []
  };

  for (const docSnapshot of snapshot.docs) {
    const docId = docSnapshot.id;
    const docData = docSnapshot.data();
    
    console.log(`   📄 Validating enums in document: ${docId}`);
    
    const updates = {};
    let needsUpdate = false;

    // Check each enum field in the document
    for (const [fieldName, enumConfig] of Object.entries(enumSpecs)) {
      const currentValue = docData[fieldName];
      
      if (currentValue !== undefined && currentValue !== null) {
        const normalizedValue = normalizeEnumValue(currentValue, enumConfig.caseSensitive);
        
        // Check if current value is valid
        if (!enumConfig.validValues.includes(normalizedValue)) {
          // Try to find a close match
          const closestMatch = findClosestMatch(currentValue, enumConfig.validValues);
          const correctedValue = closestMatch || enumConfig.defaultValue;
          
          updates[fieldName] = correctedValue;
          needsUpdate = true;
          result.enumIssues++;
          
          result.enumFixDetails.push({
            docId,
            field: fieldName,
            originalValue: currentValue,
            correctedValue: correctedValue,
            reason: closestMatch ? 'fuzzy_match' : 'default_fallback'
          });
          
          console.log(`   🔧 Fixed enum '${fieldName}': '${currentValue}' → '${correctedValue}'`);
        } else {
          console.log(`   ✅ Enum '${fieldName}' is valid: '${currentValue}'`);
        }
      } else {
        // Field is missing or null - add default value if it's a required enum
        if (fieldName === 'status' || fieldName === 'level' || fieldName === 'type') {
          updates[fieldName] = enumConfig.defaultValue;
          needsUpdate = true;
          result.enumIssues++;
          
          result.enumFixDetails.push({
            docId,
            field: fieldName,
            originalValue: 'null/undefined',
            correctedValue: enumConfig.defaultValue,
            reason: 'missing_field'
          });
          
          console.log(`   🔧 Added missing enum '${fieldName}': → '${enumConfig.defaultValue}'`);
        }
      }
    }

    // Apply updates if needed
    if (needsUpdate) {
      try {
        const docRef = doc(db, collectionName, docId);
        await updateDoc(docRef, updates);
        result.fixed++;
        console.log(`   ✅ Fixed ${Object.keys(updates).length} enum issues in document ${docId}`);
      } catch (error) {
        console.log(`   ❌ Error fixing document ${docId}: ${error.message}`);
      }
    } else {
      console.log(`   ✅ All enums in document ${docId} are consistent`);
    }
  }

  console.log(`   📊 ${collectionName} enum validation complete: ${result.enumIssues} issues found, ${result.fixed} documents fixed\n`);
  return result;
}

function generateEnumReport(validationResults) {
  console.log('\n📊 ENUM CONSISTENCY VALIDATION REPORT');
  console.log('==================================================');
  
  for (const [collectionName, result] of Object.entries(validationResults.collections)) {
    console.log(`\n${collectionName.toUpperCase()}:`);
    console.log(`  Documents: ${result.documents}`);
    console.log(`  Enum Issues Found: ${result.enumIssues}`);
    console.log(`  Documents Fixed: ${result.fixed}`);
    
    if (result.enumFixDetails.length > 0) {
      console.log(`  Detailed Fixes:`);
      result.enumFixDetails.forEach(fix => {
        console.log(`    - ${fix.docId}.${fix.field}: '${fix.originalValue}' → '${fix.correctedValue}' (${fix.reason})`);
      });
    }
  }

  console.log('\nOVERALL ENUM STATISTICS:');
  console.log(`  Total Documents Checked: ${validationResults.totalDocuments}`);
  console.log(`  Total Enum Issues Found: ${validationResults.totalEnumIssues}`);
  console.log(`  Total Documents Fixed: ${validationResults.totalFixed}`);
  
  if (validationResults.totalEnumIssues === 0) {
    console.log('\n✅ ALL ENUM FIELDS ARE CONSISTENT ACROSS ALL DOCUMENTS!');
  } else {
    console.log(`\n🔧 Fixed ${validationResults.totalFixed} documents with enum inconsistencies`);
  }
  
  console.log('\n🎉 Enum consistency validation completed!');
}

// Export for use in other scripts
module.exports = {
  validateEnumConsistency,
  ENUM_DEFINITIONS
};

// Run if called directly
if (require.main === module) {
  validateEnumConsistency()
    .then(() => {
      console.log('\n✅ Enum validation completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Enum validation failed:', error);
      process.exit(1);
    });
}