#!/usr/bin/env node

// Fix Order Items Structure - Convert string arrays to proper object references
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

// Cache for services and digital products
const itemsCache = {
  services: new Map(),
  digitalProducts: new Map()
};

async function fixOrderItemsStructure() {
  console.log('🔧 Starting Order Items Structure Fix...\n');
  
  const fixResults = {
    totalOrders: 0,
    ordersFixed: 0,
    itemsFixed: 0,
    errors: []
  };

  try {
    // Build cache of services and digital products
    await buildItemsCache();
    
    // Get all orders
    const ordersRef = collection(db, 'orders');
    const ordersSnapshot = await getDocs(ordersRef);
    
    fixResults.totalOrders = ordersSnapshot.size;
    console.log(`📋 Found ${fixResults.totalOrders} orders to check\n`);

    for (const orderDoc of ordersSnapshot.docs) {
      const orderId = orderDoc.id;
      const orderData = orderDoc.data();
      
      console.log(`🔍 Checking order: ${orderId}`);
      
      if (orderData.items && Array.isArray(orderData.items)) {
        const fixedItems = [];
        let orderNeedsUpdate = false;
        
        for (let i = 0; i < orderData.items.length; i++) {
          const item = orderData.items[i];
          
          // Check if item is already in correct format
          if (typeof item === 'object' && (item.serviceId || item.digitalProductId)) {
            console.log(`   ✅ Item ${i} already in correct format`);
            fixedItems.push(item);
            continue;
          }
          
          // If item is a string, try to convert it
          if (typeof item === 'string') {
            const fixedItem = await convertStringToItemObject(item, i);
            if (fixedItem) {
              fixedItems.push(fixedItem);
              orderNeedsUpdate = true;
              fixResults.itemsFixed++;
              console.log(`   🔧 Fixed item ${i}: ${item} → ${JSON.stringify(fixedItem)}`);
            } else {
              // Create a placeholder item if we can't identify it
              const placeholderItem = createPlaceholderItem(item, i);
              fixedItems.push(placeholderItem);
              orderNeedsUpdate = true;
              fixResults.itemsFixed++;
              console.log(`   ⚠️  Created placeholder for item ${i}: ${item}`);
            }
          } else {
            // Item is in unknown format, create placeholder
            const placeholderItem = createPlaceholderItem(JSON.stringify(item), i);
            fixedItems.push(placeholderItem);
            orderNeedsUpdate = true;
            fixResults.itemsFixed++;
            console.log(`   ⚠️  Created placeholder for unknown item ${i}`);
          }
        }
        
        // Update the order if needed
        if (orderNeedsUpdate) {
          try {
            const orderRef = doc(db, 'orders', orderId);
            await updateDoc(orderRef, { items: fixedItems });
            fixResults.ordersFixed++;
            console.log(`   ✅ Updated order ${orderId} with fixed items structure`);
          } catch (error) {
            const errorMsg = `Failed to update order ${orderId}: ${error.message}`;
            fixResults.errors.push(errorMsg);
            console.log(`   ❌ ${errorMsg}`);
          }
        } else {
          console.log(`   ✅ Order ${orderId} items already in correct format`);
        }
      } else {
        console.log(`   ⚠️  Order ${orderId} has no items array`);
      }
      
      console.log(''); // Empty line for readability
    }

  } catch (error) {
    console.error('❌ Error during order items fix:', error);
    fixResults.errors.push(`General error: ${error.message}`);
  }

  // Generate report
  generateFixReport(fixResults);
  
  return fixResults;
}

async function buildItemsCache() {
  console.log('📋 Building items cache...');
  
  // Cache services
  const servicesSnapshot = await getDocs(collection(db, 'services'));
  servicesSnapshot.forEach(doc => {
    const data = doc.data();
    const serviceId = data.serviceId || doc.id;
    itemsCache.services.set(serviceId, {
      id: serviceId,
      title: data.title || 'Unknown Service',
      price: data.price || 0,
      sellerId: data.sellerId
    });
    
    // Also cache by document ID
    if (doc.id !== serviceId) {
      itemsCache.services.set(doc.id, {
        id: serviceId,
        title: data.title || 'Unknown Service',
        price: data.price || 0,
        sellerId: data.sellerId
      });
    }
  });
  
  // Cache digital products
  const digitalProductsSnapshot = await getDocs(collection(db, 'digitalProducts'));
  digitalProductsSnapshot.forEach(doc => {
    const data = doc.data();
    const productId = data.digitalProductId || doc.id;
    itemsCache.digitalProducts.set(productId, {
      id: productId,
      title: data.title || 'Unknown Product',
      price: data.price || 0,
      sellerId: data.sellerId
    });
    
    // Also cache by document ID
    if (doc.id !== productId) {
      itemsCache.digitalProducts.set(doc.id, {
        id: productId,
        title: data.title || 'Unknown Product',
        price: data.price || 0,
        sellerId: data.sellerId
      });
    }
  });
  
  console.log(`   ✅ Cached ${itemsCache.services.size} services and ${itemsCache.digitalProducts.size} digital products\n`);
}

async function convertStringToItemObject(itemString, index) {
  // Try to match common patterns
  const servicePatterns = [
    /^service[_-]?(\d+)$/i,
    /^srv[_-]?(\d+)$/i,
    /^(\d+)$/
  ];
  
  const productPatterns = [
    /^product[_-]?(\d+)$/i,
    /^digital[_-]?product[_-]?(\d+)$/i,
    /^dp[_-]?(\d+)$/i
  ];
  
  // Check if it's a service
  for (const pattern of servicePatterns) {
    if (pattern.test(itemString)) {
      // Try to find in services cache
      if (itemsCache.services.has(itemString)) {
        const service = itemsCache.services.get(itemString);
        return {
          type: "service",
          serviceId: service.id,
          title: service.title,
          price: service.price,
          quantity: 1
        };
      }
    }
  }
  
  // Check if it's a digital product
  for (const pattern of productPatterns) {
    if (pattern.test(itemString)) {
      // Try to find in digital products cache
      if (itemsCache.digitalProducts.has(itemString)) {
        const product = itemsCache.digitalProducts.get(itemString);
        return {
          type: "digital_product",
          digitalProductId: product.id,
          title: product.title,
          price: product.price,
          quantity: 1
        };
      }
    }
  }
  
  // Try direct lookup in both caches
  if (itemsCache.services.has(itemString)) {
    const service = itemsCache.services.get(itemString);
    return {
      type: "service",
      serviceId: service.id,
      title: service.title,
      price: service.price,
      quantity: 1
    };
  }
  
  if (itemsCache.digitalProducts.has(itemString)) {
    const product = itemsCache.digitalProducts.get(itemString);
    return {
      type: "digital_product",
      digitalProductId: product.id,
      title: product.title,
      price: product.price,
      quantity: 1
    };
  }
  
  return null; // Could not convert
}

function createPlaceholderItem(originalValue, index) {
  // Create a placeholder service item
  return {
    type: "service",
    serviceId: `placeholder_service_${Date.now()}_${index}`,
    title: `Placeholder Service (Original: ${originalValue})`,
    price: 0,
    quantity: 1,
    _placeholder: true,
    _originalValue: originalValue
  };
}

function generateFixReport(fixResults) {
  console.log('\n📊 ORDER ITEMS STRUCTURE FIX REPORT');
  console.log('=====================================');
  
  console.log(`\nORDERS PROCESSED:`);
  console.log(`  Total Orders Checked: ${fixResults.totalOrders}`);
  console.log(`  Orders Fixed: ${fixResults.ordersFixed}`);
  console.log(`  Items Fixed: ${fixResults.itemsFixed}`);
  
  if (fixResults.errors.length > 0) {
    console.log(`\nERRORS ENCOUNTERED:`);
    fixResults.errors.forEach((error, index) => {
      console.log(`  ${index + 1}. ${error}`);
    });
  }
  
  console.log(`\nCACHE STATISTICS:`);
  console.log(`  Services Available: ${itemsCache.services.size}`);
  console.log(`  Digital Products Available: ${itemsCache.digitalProducts.size}`);
  
  if (fixResults.ordersFixed === 0 && fixResults.itemsFixed === 0) {
    console.log('\n✅ ALL ORDER ITEMS ARE ALREADY IN CORRECT FORMAT!');
  } else {
    console.log(`\n✅ Successfully fixed ${fixResults.itemsFixed} items in ${fixResults.ordersFixed} orders!`);
  }
  
  console.log('\n🎉 Order items structure fix completed!');
}

// Export for use in other scripts
module.exports = {
  fixOrderItemsStructure
};

// Run if called directly
if (require.main === module) {
  fixOrderItemsStructure()
    .then(() => {
      console.log('\n✅ Order items structure fix completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Order items structure fix failed:', error);
      process.exit(1);
    });
}