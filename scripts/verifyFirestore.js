#!/usr/bin/env node

// Firestore Verification Script - Checks that documents actually exist
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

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

async function verifyCollection(collectionName) {
  console.log(`🔍 Verifying ${collectionName} collection...`);
  
  try {
    const querySnapshot = await getDocs(collection(db, collectionName));
    const documents = [];
    
    querySnapshot.forEach((doc) => {
      documents.push({
        id: doc.id,
        data: doc.data()
      });
    });
    
    console.log(`✅ Found ${documents.length} documents in ${collectionName}:`);
    documents.forEach((doc, index) => {
      console.log(`   ${index + 1}. Document ID: ${doc.id}`);
      console.log(`      Data: ${JSON.stringify(doc.data, null, 2)}`);
    });
    console.log('');
    
    return documents;
  } catch (error) {
    console.error(`❌ Error verifying ${collectionName}:`, error);
    return [];
  }
}

async function verifyAllCollections() {
  console.log('🔍 Starting Firestore verification process...\n');
  
  const collections = ['users', 'services', 'digitalProducts', 'orders', 'supportTickets'];
  const results = {};
  
  for (const collectionName of collections) {
    results[collectionName] = await verifyCollection(collectionName);
  }
  
  // Summary
  console.log('📊 VERIFICATION SUMMARY:');
  console.log('========================');
  let totalDocuments = 0;
  
  for (const [collectionName, docs] of Object.entries(results)) {
    console.log(`${collectionName}: ${docs.length} documents`);
    totalDocuments += docs.length;
  }
  
  console.log(`\n🎉 Total documents verified: ${totalDocuments}`);
  console.log('🔗 Firebase Console: https://console.firebase.google.com/project/digilinex-a80a9/firestore');
  
  return results;
}

// Execute verification
if (require.main === module) {
  verifyAllCollections()
    .then(() => {
      console.log('\n✅ Verification completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Verification failed:', error);
      process.exit(1);
    });
}

module.exports = { verifyAllCollections, verifyCollection };