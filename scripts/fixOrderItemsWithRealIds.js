#!/usr/bin/env node

// Fix Order Items with Real Service and Digital Product IDs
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

async function fixOrderItemsWithRealIds() {
  console.log('🔧 Fixing Order Items with Real Service and Digital Product IDs...\n');
  
  const fixResults = {
    totalOrders: 0,
    ordersFixed: 0,
    itemsFixed: 0,
    errors: []
  };

  try {
    // Get actual service and digital product data
    const servicesSnapshot = await getDocs(collection(db, 'services'));
    const digitalProductsSnapshot = await getDocs(collection(db, 'digitalProducts'));
    
    let serviceData = null;
    let digitalProductData = null;
    
    // Get the first service and digital product for the order items
    servicesSnapshot.forEach(doc => {
      if (!serviceData) {
        const data = doc.data();
        serviceData = {
          serviceId: data.serviceId || doc.id,
          title: data.title,
          price: data.price,
          sellerId: data.sellerId
        };
      }
    });
    
    digitalProductsSnapshot.forEach(doc => {
      if (!digitalProductData) {
        const data = doc.data();
        digitalProductData = {
          digitalProductId: data.digitalProductId || doc.id,
          title: data.title,
          price: data.price,
          sellerId: data.sellerId
        };
      }
    });
    
    console.log('📋 Found service:', serviceData);
    console.log('📋 Found digital product:', digitalProductData);
    console.log('');

    // Get all orders
    const ordersRef = collection(db, 'orders');
    const ordersSnapshot = await getDocs(ordersRef);
    
    fixResults.totalOrders = ordersSnapshot.size;
    console.log(`📋 Found ${fixResults.totalOrders} orders to fix\n`);

    for (const orderDoc of ordersSnapshot.docs) {
      const orderId = orderDoc.id;
      const orderData = orderDoc.data();
      
      console.log(`🔍 Fixing order: ${orderId}`);
      
      if (orderData.items && Array.isArray(orderData.items)) {
        const fixedItems = [];
        let orderNeedsUpdate = false;
        
        for (let i = 0; i < orderData.items.length; i++) {
          const item = orderData.items[i];
          
          // Check if item has placeholder serviceId
          if (item.serviceId && item.serviceId.includes('placeholder_service_')) {
            // Replace with real service
            if (serviceData) {
              const fixedItem = {
                type: "service",
                serviceId: serviceData.serviceId,
                title: serviceData.title,
                price: serviceData.price,
                quantity: 1
              };
              fixedItems.push(fixedItem);
              orderNeedsUpdate = true;
              fixResults.itemsFixed++;
              console.log(`   🔧 Fixed service item ${i}: ${item.serviceId} → ${serviceData.serviceId}`);
            } else {
              fixedItems.push(item);
              console.log(`   ⚠️  No service data available for item ${i}`);
            }
          }
          // Check if this should be a digital product (second item)
          else if (i === 1 && digitalProductData) {
            const fixedItem = {
              type: "digital_product",
              digitalProductId: digitalProductData.digitalProductId,
              title: digitalProductData.title,
              price: digitalProductData.price,
              quantity: 1
            };
            fixedItems.push(fixedItem);
            orderNeedsUpdate = true;
            fixResults.itemsFixed++;
            console.log(`   🔧 Fixed digital product item ${i}: → ${digitalProductData.digitalProductId}`);
          }
          else {
            fixedItems.push(item);
            console.log(`   ✅ Item ${i} kept as is`);
          }
        }
        
        // Update the order if needed
        if (orderNeedsUpdate) {
          try {
            const orderRef = doc(db, 'orders', orderId);
            
            // Also update sellerId and other fields based on the items
            const updates = {
              items: fixedItems
            };
            
            // Set sellerId based on the first item
            if (fixedItems.length > 0) {
              if (fixedItems[0].type === 'service' && serviceData) {
                updates.sellerId = serviceData.sellerId;
              } else if (fixedItems[0].type === 'digital_product' && digitalProductData) {
                updates.sellerId = digitalProductData.sellerId;
              }
            }
            
            await updateDoc(orderRef, updates);
            fixResults.ordersFixed++;
            console.log(`   ✅ Updated order ${orderId} with real item references`);
          } catch (error) {
            const errorMsg = `Failed to update order ${orderId}: ${error.message}`;
            fixResults.errors.push(errorMsg);
            console.log(`   ❌ ${errorMsg}`);
          }
        } else {
          console.log(`   ✅ Order ${orderId} items already correct`);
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

function generateFixReport(fixResults) {
  console.log('\n📊 ORDER ITEMS REAL IDS FIX REPORT');
  console.log('===================================');
  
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
  
  if (fixResults.ordersFixed === 0 && fixResults.itemsFixed === 0) {
    console.log('\n✅ ALL ORDER ITEMS ALREADY HAVE CORRECT REFERENCES!');
  } else {
    console.log(`\n✅ Successfully fixed ${fixResults.itemsFixed} items in ${fixResults.ordersFixed} orders!`);
  }
  
  console.log('\n🎉 Order items real IDs fix completed!');
}

// Export for use in other scripts
module.exports = {
  fixOrderItemsWithRealIds
};

// Run if called directly
if (require.main === module) {
  fixOrderItemsWithRealIds()
    .then(() => {
      console.log('\n✅ Order items real IDs fix completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n❌ Order items real IDs fix failed:', error);
      process.exit(1);
    });
}