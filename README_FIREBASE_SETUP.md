# Firebase Setup Guide for Digital Services Platform

This guide will help you set up Firebase for your digital services platform with all the necessary configurations and data structures.

## 🚀 Quick Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: `digilinex-platform` (or your preferred name)
4. Enable Google Analytics (optional)
5. Create project

### 2. Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable the following providers:
   - **Email/Password** ✅
   - **Google** ✅ (Configure OAuth consent screen)
   - **Facebook** ✅ (Add Facebook App ID and secret)

### 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create database"
3. Start in **test mode** (for development)
4. Choose location closest to your users

### 4. Enable Storage

1. Go to **Storage**
2. Click "Get started"
3. Start in **test mode**
4. Choose same location as Firestore

### 5. Get Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click "Web" icon to add web app
4. Register app with nickname
5. Copy the configuration object

### 6. Update Configuration

Replace the configuration in `src/services/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## 📊 Firestore Data Structure

### Users Collection (`users`)
```javascript
{
  uid: "user-auth-uid",
  name: "John Doe",
  email: "john@example.com",
  phone: "+1234567890",
  referralCode: "REF123",
  createdAt: timestamp,
  updatedAt: timestamp,
  wallet: {
    balance: 1500.00,
    currency: "USD"
  },
  profile: {
    avatar: "https://storage.url/avatar.jpg",
    bio: "Digital services enthusiast",
    location: "New York, USA",
    website: "https://johndoe.com"
  }
}
```

### Services Collection (`services`)
```javascript
{
  title: "Website Development",
  description: "Professional website development services",
  category: "web-development",
  price: 999.99,
  currency: "USD",
  tags: ["website", "development", "responsive"],
  rating: 4.8,
  reviewCount: 156,
  image: "https://storage.url/service-image.jpg",
  providerId: "provider-uid",
  providerName: "Tech Solutions Inc",
  features: [
    "Responsive Design",
    "SEO Optimized",
    "Mobile Friendly"
  ],
  deliveryTime: "7-14 days",
  revisions: 3,
  status: "active",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Digital Products Collection (`digitalProducts`)
```javascript
{
  title: "Premium UI Kit",
  description: "Modern UI components for web applications",
  category: "design",
  price: 49.99,
  currency: "USD",
  tags: ["ui", "design", "components"],
  rating: 4.9,
  reviewCount: 89,
  image: "https://storage.url/product-image.jpg",
  downloadUrl: "https://storage.url/product-files.zip",
  fileSize: "25.6 MB",
  fileType: "ZIP",
  previewImages: [
    "https://storage.url/preview1.jpg",
    "https://storage.url/preview2.jpg"
  ],
  sellerId: "seller-uid",
  sellerName: "Design Studio",
  license: "Commercial Use",
  status: "active",
  downloadCount: 234,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Orders Collection (`orders`)
```javascript
{
  uid: "user-uid",
  orderNumber: "ORD-2024-001",
  type: "service", // or "product"
  serviceId: "service-id", // if type is service
  productId: "product-id", // if type is product
  title: "Website Development",
  price: 999.99,
  currency: "USD",
  status: "pending", // pending, in-progress, completed, cancelled
  paymentStatus: "paid", // pending, paid, failed, refunded
  paymentMethod: "card",
  deliveryDate: timestamp,
  notes: "Please include mobile optimization",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Support Tickets Collection (`supportTickets`)
```javascript
{
  uid: "user-uid",
  ticketNumber: "TKT-2024-001",
  subject: "Payment Issue",
  category: "billing",
  priority: "medium", // low, medium, high, urgent
  status: "open", // open, in-progress, resolved, closed
  description: "Having trouble with payment processing",
  attachments: [
    "https://storage.url/screenshot.jpg"
  ],
  assignedTo: "support-agent-uid",
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Support Ticket Replies Subcollection (`supportTickets/{ticketId}/replies`)
```javascript
{
  message: "Thank you for contacting support...",
  authorId: "user-uid-or-agent-uid",
  authorName: "John Doe",
  authorType: "user", // user, agent, system
  attachments: [
    "https://storage.url/response-file.pdf"
  ],
  createdAt: timestamp
}
```

### Transactions Collection (`transactions`)
```javascript
{
  uid: "user-uid",
  amount: 100.00,
  type: "credit", // credit, debit
  description: "Wallet top-up",
  category: "wallet", // wallet, purchase, refund, commission
  orderId: "order-id", // if related to an order
  paymentMethod: "card",
  balance: 1500.00, // balance after transaction
  status: "completed", // pending, completed, failed
  createdAt: timestamp
}
```

### Purchases Collection (`purchases`)
```javascript
{
  uid: "user-uid",
  productId: "product-id",
  orderId: "order-id",
  purchaseDate: timestamp,
  downloadCount: 3,
  lastDownload: timestamp,
  status: "completed" // completed, refunded
}
```

## 🔒 Security Rules

### Firestore Rules (`firestore.rules`)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Services are readable by all, writable by owners/admins
    match /services/{serviceId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Digital products are readable by all
    match /digitalProducts/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Orders are readable/writable by owner
    match /orders/{orderId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.uid;
    }
    
    // Support tickets are readable/writable by owner
    match /supportTickets/{ticketId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.uid;
      
      match /replies/{replyId} {
        allow read, write: if request.auth != null;
      }
    }
    
    // Transactions are readable by owner
    match /transactions/{transactionId} {
      allow read: if request.auth != null && 
        request.auth.uid == resource.data.uid;
      allow write: if false; // Only server can write
    }
    
    // Purchases are readable by owner
    match /purchases/{purchaseId} {
      allow read: if request.auth != null && 
        request.auth.uid == resource.data.uid;
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules (`storage.rules`)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    // User avatars
    match /avatars/{userId}/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Service images
    match /services/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Product files and images
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Support ticket attachments
    match /support/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## 🛠 Development Setup

### Install Dependencies
```bash
npm install firebase framer-motion @heroicons/react
```

### Environment Variables
Create `.env.local`:
```
REACT_APP_FIREBASE_API_KEY=your-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=your-app-id
```

### Update Firebase Config
```javascript
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};
```

## 📱 Usage Examples

### Authentication
```javascript
import { useAuth } from './hooks/useFirebase';

function LoginComponent() {
  const { signIn, loading, error } = useAuth();
  
  const handleLogin = async (email, password) => {
    const result = await signIn(email, password);
    if (result.success) {
      // Redirect to dashboard
    }
  };
}
```

### Fetching Services
```javascript
import { useServices } from './hooks/useFirebase';

function ServicesPage() {
  const { services, loading, error } = useServices({
    category: 'web-development',
    sortBy: 'rating',
    limit: 20
  });
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  
  return (
    <div>
      {services.map(service => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}
```

### User Profile
```javascript
import { useUserProfile } from './hooks/useFirebase';

function ProfilePage() {
  const { user } = useAuth();
  const { profile, updateProfile, loading } = useUserProfile(user?.uid);
  
  const handleUpdateProfile = async (data) => {
    const result = await updateProfile(data);
    if (result.success) {
      // Show success message
    }
  };
}
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

## 📞 Support

For Firebase-specific issues:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Support](https://firebase.google.com/support)

For platform-specific issues:
- Check the console for error messages
- Verify Firebase configuration
- Ensure security rules are properly set
- Check network connectivity

## 🔄 Data Migration

If you have existing data, create migration scripts in `src/utils/migration.js` to populate Firestore with your current data structure.

---

**Note**: Remember to update security rules before going to production and never expose sensitive configuration in client-side code.