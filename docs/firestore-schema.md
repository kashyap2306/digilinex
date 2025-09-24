# DigiLinex Firestore Schema - Modern & Future-Ready

## Overview
This document defines the modernized Firestore database structure for DigiLinex, ensuring proper field types, relationships, and scalability for future growth.

## Collections Structure

### 1. Users Collection
**Collection Name:** `users`
**Document ID:** Auto-generated or custom UID

```typescript
interface User {
  // Core Identity
  uid: string;                    // Primary key, matches Firebase Auth UID
  email: string;                  // User email (indexed)
  name: string;                   // Full display name
  phone?: string;                 // Optional phone number
  
  // Profile & Status
  level: "beginner" | "silver" | "gold" | "platinum";
  status: "active" | "inactive" | "suspended";
  isVerified: boolean;            // Email/phone verification status
  
  // Referral System
  referralCode: string;           // Unique referral code (indexed)
  referredBy?: string;            // UID of referring user (optional)
  referralCount: number;          // Number of successful referrals
  
  // Financial
  walletBalance: number;          // Current wallet balance (in cents for precision)
  totalEarnings: number;          // Lifetime earnings
  totalSpent: number;             // Lifetime spending
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastLoginAt?: Timestamp;        // Optional last login tracking
  
  // Profile Enhancement
  avatar?: string;                // Profile image URL
  bio?: string;                   // User bio/description
  location?: string;              // User location
  socialLinks?: {                 // Social media links
    website?: string;
    linkedin?: string;
    twitter?: string;
  };
  
  // Preferences
  preferences: {
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    privacy: {
      showProfile: boolean;
      showEarnings: boolean;
    };
    language: string;             // Default: "en"
    timezone: string;             // Default: "UTC"
  };
}
```

### 2. Transactions Collection
**Collection Name:** `transactions`
**Document ID:** Auto-generated

```typescript
interface Transaction {
  // Core Transaction Data
  transactionId: string;          // Unique transaction identifier
  userId: string;                 // Reference to Users.uid (indexed)
  
  // Financial Details
  amount: number;                 // Amount in cents for precision
  type: "credit" | "debit";
  currency: string;               // Default: "USD"
  
  // Transaction Context
  reason: string;                 // Human-readable reason
  category: "referral" | "purchase" | "withdrawal" | "refund" | "bonus" | "penalty";
  
  // References
  relatedOrderId?: string;        // Optional reference to order
  relatedServiceId?: string;      // Optional reference to service
  relatedProductId?: string;      // Optional reference to product
  
  // Status & Processing
  status: "pending" | "completed" | "failed" | "cancelled";
  paymentMethod?: string;         // "wallet" | "card" | "bank" | "paypal"
  
  // Metadata
  createdAt: Timestamp;
  updatedAt: Timestamp;
  processedAt?: Timestamp;        // When transaction was processed
  
  // Additional Context
  metadata?: {                    // Flexible metadata object
    [key: string]: any;
  };
  
  // Audit Trail
  createdBy: string;              // System or admin UID
  notes?: string;                 // Internal notes
}
```

### 3. Support Tickets Collection
**Collection Name:** `supportTickets`
**Document ID:** Auto-generated

```typescript
interface SupportTicket {
  // Core Ticket Data
  ticketId: string;               // Unique ticket identifier
  userId: string;                 // Reference to Users.uid (indexed)
  
  // Ticket Content
  subject: string;
  message: string;
  
  // Status & Priority
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  category: "technical" | "billing" | "account" | "general" | "bug_report" | "feature_request";
  
  // Assignment & Handling
  assignedTo?: string;            // Admin/support agent UID
  assignedAt?: Timestamp;
  
  // Organization
  tags: string[];                 // Searchable tags
  
  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  resolvedAt?: Timestamp;
  closedAt?: Timestamp;
  
  // Communication
  responses?: {                   // Ticket responses/comments
    id: string;
    authorId: string;             // User or admin UID
    message: string;
    createdAt: Timestamp;
    isInternal: boolean;          // Internal admin notes
  }[];
  
  // Attachments
  attachments?: {
    name: string;
    url: string;
    type: string;                 // MIME type
    size: number;                 // File size in bytes
    uploadedAt: Timestamp;
  }[];
  
  // Satisfaction
  rating?: number;                // 1-5 rating after resolution
  feedback?: string;              // User feedback
}
```

### 4. Services Collection
**Collection Name:** `services`
**Document ID:** Auto-generated

```typescript
interface Service {
  // Core Service Data
  serviceId: string;              // Unique service identifier
  sellerId: string;               // Reference to Users.uid (indexed)
  
  // Service Details
  title: string;
  description: string;
  shortDescription?: string;      // Brief summary for listings
  
  // Categorization
  category: string;               // Main category (indexed)
  subcategory?: string;           // Optional subcategory
  tags: string[];                 // Searchable tags (indexed)
  
  // Pricing
  price: number;                  // Price in cents
  currency: string;               // Default: "USD"
  pricingType: "fixed" | "hourly" | "package";
  
  // Packages (for tiered pricing)
  packages?: {
    id: string;
    name: string;                 // "Basic", "Standard", "Premium"
    price: number;
    description: string;
    features: string[];
    deliveryTime: number;         // Days
  }[];
  
  // Service Management
  status: "active" | "inactive" | "draft" | "suspended";
  availability: "available" | "busy" | "unavailable";
  
  // Performance Metrics
  rating: number;                 // Average rating (0-5)
  reviewCount: number;            // Total reviews
  orderCount: number;             // Total orders
  completionRate: number;         // Percentage of completed orders
  
  // Media
  images: string[];               // Array of image URLs
  videos?: string[];              // Optional video URLs
  
  // Delivery & Requirements
  deliveryTime: number;           // Estimated delivery in days
  requirements?: string[];        // What buyer needs to provide
  
  // SEO & Discovery
  keywords: string[];             // SEO keywords
  featured: boolean;              // Featured service flag
  
  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastOrderAt?: Timestamp;        // Last order received
  
  // Additional Options
  extras?: {                      // Add-on services
    id: string;
    title: string;
    price: number;
    description: string;
  }[];
  
  // FAQ
  faq?: {
    question: string;
    answer: string;
  }[];
}
```

### 5. Orders Collection
**Collection Name:** `orders`
**Document ID:** Auto-generated

```typescript
interface Order {
  // Core Order Data
  orderId: string;                // Unique order identifier
  userId: string;                 // Buyer UID (indexed)
  sellerId: string;               // Seller UID (indexed)
  
  // Order Items
  items: {
    type: "service" | "digital_product";
    id: string;                   // Service or product ID
    title: string;                // Item title at time of purchase
    price: number;                // Price at time of purchase
    quantity: number;             // Usually 1 for services
    packageId?: string;           // If service package selected
    extras?: string[];            // Selected extras
  }[];
  
  // Financial Details
  subtotal: number;               // Sum of item prices
  fees: number;                   // Platform fees
  taxes: number;                  // Applicable taxes
  totalAmount: number;            // Final amount paid
  
  // Commission Structure
  commission: number;             // Platform commission amount
  commissionPercentage: number;   // Commission rate (as decimal, e.g., 0.10 for 10%)
  sellerEarnings: number;         // Amount seller receives
  
  // Payment Information
  paymentMethod: "wallet" | "card" | "bank" | "paypal" | "crypto";
  paymentStatus: "pending" | "completed" | "failed" | "refunded" | "partially_refunded";
  transactionId?: string;         // Reference to transaction
  
  // Order Status & Workflow
  status: "pending" | "confirmed" | "in_progress" | "delivered" | "completed" | "cancelled" | "disputed";
  
  // Timeline
  createdAt: Timestamp;
  updatedAt: Timestamp;
  confirmedAt?: Timestamp;
  startedAt?: Timestamp;
  deliveredAt?: Timestamp;
  completedAt?: Timestamp;
  cancelledAt?: Timestamp;
  
  // Delivery & Communication
  deliveryDate?: Timestamp;       // Expected delivery
  requirements?: string;          // Buyer requirements
  deliverables?: {                // Delivered files/work
    name: string;
    url: string;
    type: string;
    uploadedAt: Timestamp;
  }[];
  
  // Communication
  messages?: {
    id: string;
    senderId: string;
    message: string;
    createdAt: Timestamp;
    attachments?: string[];
  }[];
  
  // Review & Feedback
  review?: {
    rating: number;               // 1-5 stars
    comment: string;
    createdAt: Timestamp;
    helpful: number;              // Helpful votes
  };
  
  // Dispute Management
  dispute?: {
    reason: string;
    description: string;
    status: "open" | "resolved" | "closed";
    createdAt: Timestamp;
    resolvedAt?: Timestamp;
  };
  
  // Metadata
  metadata?: {
    [key: string]: any;
  };
}
```

### 6. Digital Products Collection
**Collection Name:** `digitalProducts`
**Document ID:** Auto-generated

```typescript
interface DigitalProduct {
  // Core Product Data
  digitalProductId: string;       // Unique product identifier
  sellerId: string;               // Reference to Users.uid (indexed)
  
  // Product Details
  title: string;
  description: string;
  shortDescription?: string;      // Brief summary for listings
  
  // Categorization
  category: string;               // Main category (indexed)
  subcategory?: string;           // Optional subcategory
  tags: string[];                 // Searchable tags (indexed)
  
  // File Information
  fileUrl: string;                // Secure download URL
  fileName: string;               // Original file name
  fileSize: number;               // File size in bytes
  fileType: string;               // MIME type
  downloadLimit?: number;         // Max downloads per purchase (optional)
  
  // Pricing
  price: number;                  // Price in cents
  currency: string;               // Default: "USD"
  discountPrice?: number;         // Optional discounted price
  
  // Product Management
  status: "active" | "inactive" | "draft" | "suspended";
  
  // Performance Metrics
  rating: number;                 // Average rating (0-5)
  reviewCount: number;            // Total reviews
  downloadCount: number;          // Total downloads
  purchaseCount: number;          // Total purchases
  
  // Media & Preview
  images: string[];               // Product preview images
  previewUrl?: string;            // Preview/demo file URL
  thumbnailUrl?: string;          // Thumbnail image
  
  // Content Details
  format: string;                 // "PDF", "DOCX", "ZIP", etc.
  pages?: number;                 // For documents
  duration?: number;              // For videos/audio (seconds)
  version: string;                // Product version
  
  // SEO & Discovery
  keywords: string[];             // SEO keywords
  featured: boolean;              // Featured product flag
  
  // Licensing & Usage
  license: "personal" | "commercial" | "extended";
  licenseDetails?: string;        // License description
  
  // Timestamps
  createdAt: Timestamp;
  updatedAt: Timestamp;
  lastPurchaseAt?: Timestamp;     // Last purchase date
  
  // Additional Content
  bonusFiles?: {                  // Additional files included
    name: string;
    url: string;
    type: string;
    size: number;
  }[];
  
  // Requirements & Compatibility
  requirements?: string[];        // System requirements
  compatibility?: string[];       // Compatible software/platforms
  
  // Updates & Changelog
  changelog?: {
    version: string;
    changes: string[];
    date: Timestamp;
  }[];
}
```

## Indexes Required

### Composite Indexes
```javascript
// Users
{ collection: "users", fields: ["level", "createdAt"] }
{ collection: "users", fields: ["referralCode"] } // Single field, unique

// Transactions
{ collection: "transactions", fields: ["userId", "createdAt"] }
{ collection: "transactions", fields: ["userId", "type", "createdAt"] }
{ collection: "transactions", fields: ["status", "createdAt"] }

// Support Tickets
{ collection: "supportTickets", fields: ["userId", "status", "createdAt"] }
{ collection: "supportTickets", fields: ["assignedTo", "status", "updatedAt"] }
{ collection: "supportTickets", fields: ["priority", "status", "createdAt"] }

// Services
{ collection: "services", fields: ["sellerId", "status", "createdAt"] }
{ collection: "services", fields: ["category", "status", "rating"] }
{ collection: "services", fields: ["status", "featured", "rating"] }

// Orders
{ collection: "orders", fields: ["userId", "status", "createdAt"] }
{ collection: "orders", fields: ["sellerId", "status", "createdAt"] }
{ collection: "orders", fields: ["status", "createdAt"] }

// Digital Products
{ collection: "digitalProducts", fields: ["sellerId", "status", "createdAt"] }
{ collection: "digitalProducts", fields: ["category", "status", "rating"] }
{ collection: "digitalProducts", fields: ["status", "featured", "rating"] }
```

## Migration Notes

1. **Field Type Conversions:**
   - All numeric fields converted to proper number type
   - All timestamps converted to Firestore Timestamp type
   - Status fields standardized to enum values
   - Arrays properly typed as string arrays

2. **New Required Fields:**
   - `updatedAt` timestamp for all collections
   - `status` fields with proper enum values
   - `tags` arrays for searchable content
   - Enhanced metadata and tracking fields

3. **Relationship Integrity:**
   - All `userId`, `sellerId` references validated against Users collection
   - Foreign key constraints through security rules
   - Proper indexing for relationship queries

4. **Future-Ready Features:**
   - Flexible metadata objects for extensibility
   - Comprehensive audit trails
   - Multi-currency support
   - Advanced search and filtering capabilities
   - Performance metrics and analytics