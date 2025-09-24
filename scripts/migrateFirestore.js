const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, updateDoc, serverTimestamp } = require('firebase/firestore');

// Firebase configuration (same as client)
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

// Migration utilities
const generateId = () => Math.random().toString(36).substr(2, 9);
const generateReferralCode = () => Math.random().toString(36).substr(2, 8).toUpperCase();

// Helper function to safely update document
async function safeUpdateDoc(docRef, data) {
  try {
    await updateDoc(docRef, data);
    return { success: true };
  } catch (error) {
    console.error('Error updating document:', error);
    return { success: false, error: error.message };
  }
}

// Test migration - just verify we can read and update documents
async function testMigration() {
  console.log('🧪 Testing Firestore Migration Process...\n');
  
  const collections = ['users', 'services', 'digitalProducts', 'orders', 'supportTickets'];
  let totalDocs = 0;
  let totalUpdated = 0;
  
  for (const collectionName of collections) {
    console.log(`📋 Checking ${collectionName} collection...`);
    
    try {
      const snapshot = await getDocs(collection(db, collectionName));
      const docCount = snapshot.docs.length;
      totalDocs += docCount;
      
      console.log(`   Found ${docCount} documents`);
      
      if (docCount > 0) {
        // Test updating one document with updatedAt timestamp
        const firstDoc = snapshot.docs[0];
        const docRef = doc(db, collectionName, firstDoc.id);
        
        const result = await safeUpdateDoc(docRef, {
          updatedAt: serverTimestamp(),
          migrationTest: true
        });
        
        if (result.success) {
          totalUpdated++;
          console.log(`   ✅ Successfully tested update on document: ${firstDoc.id}`);
        } else {
          console.log(`   ❌ Failed to update document: ${result.error}`);
        }
      }
      
    } catch (error) {
      console.log(`   ❌ Error accessing ${collectionName}: ${error.message}`);
    }
    
    console.log('');
  }
  
  console.log('📊 Migration Test Summary:');
  console.log(`   Total documents found: ${totalDocs}`);
  console.log(`   Documents successfully updated: ${totalUpdated}`);
  console.log(`   Collections tested: ${collections.length}`);
  
  if (totalUpdated > 0) {
    console.log('\n✅ Migration test completed successfully!');
    console.log('   The database is ready for full migration.');
  } else {
    console.log('\n⚠️  Migration test had issues.');
    console.log('   Please check Firebase permissions and connection.');
  }
  
  return {
    success: totalUpdated > 0,
    totalDocs,
    totalUpdated,
    collections: collections.length
  };
}

// Run the test
if (require.main === module) {
  testMigration()
    .then((result) => {
      console.log('\n🎉 Test migration completed!');
      process.exit(result.success ? 0 : 1);
    })
    .catch((error) => {
      console.error('❌ Test migration failed:', error);
      process.exit(1);
    });
}

module.exports = {
  testMigration
};