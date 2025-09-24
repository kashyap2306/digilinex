# Firestore Collections Reference

This document provides a complete reference for all collections in the DigiLineX Firebase/Firestore database, including field definitions, types, validation rules, and default values.

## Database Overview

- **Project ID**: digilinex-a80a9
- **Total Collections**: 6
- **Last Updated**: January 2025
- **Status**: ✅ All collections validated and compliant

---

## Collection Schemas

### 1. Users Collection (`users`)

**Purpose**: Stores user account information, referral data, and wallet balances.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `uid` | string | `null` | Unique user identifier (Firebase Auth UID) |
| `name` | string | `"Unknown User"` | User's display name |
| `email` | string | `""` | User's email address |
| `phone` | string | `""` | User's phone number |
| `level` | string | `"beginner"` | User's membership level |
| `referralCode` | string | `null` | User's unique referral code |
| `walletBalance` | number | `0` | Current wallet balance in USD |
| `createdAt` | timestamp | `serverTimestamp()` | Account creation timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `referredBy` | string | `null` | UID of the user who referred this user |
| `updatedAt` | timestamp | `serverTimestamp()` | Last profile update timestamp |
| `lastLoginAt` | timestamp | `null` | Last login timestamp |
| `isVerified` | boolean | `false` | Account verification status |
| `status` | string | `"active"` | Account status |
| `avatar` | string | `""` | Profile picture URL |
| `bio` | string | `""` | User biography |
| `location` | string | `""` | User's location |
| `totalEarnings` | number | `0` | Total earnings from referrals/sales |
| `totalSpent` | number | `0` | Total amount spent on platform |
| `referralCount` | number | `0` | Number of successful referrals |

#### Enum Values
- **level**: `["beginner", "silver", "gold", "platinum"]`
- **status**: `["active", "inactive", "suspended"]`

---

### 2. Transactions Collection (`transactions`)

**Purpose**: Records all financial transactions including credits, debits, and payment history.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `transactionId` | string | `null` | Unique transaction identifier |
| `userId` | string | `null` | Reference to user who made the transaction |
| `amount` | number | `0` | Transaction amount in USD |
| `type` | string | `"credit"` | Transaction type (credit/debit) |
| `reason` | string | `"Unknown transaction"` | Reason for the transaction |
| `createdAt` | timestamp | `serverTimestamp()` | Transaction creation timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `updatedAt` | timestamp | `serverTimestamp()` | Last update timestamp |
| `currency` | string | `"USD"` | Transaction currency |
| `category` | string | `"general"` | Transaction category |
| `status` | string | `"completed"` | Transaction status |
| `paymentMethod` | string | `"wallet"` | Payment method used |
| `relatedOrderId` | string | `null` | Related order ID if applicable |
| `relatedServiceId` | string | `null` | Related service ID if applicable |
| `metadata` | object | `{}` | Additional transaction metadata |

#### Enum Values
- **type**: `["credit", "debit"]`
- **status**: `["pending", "completed", "failed", "cancelled"]`

---

### 3. Support Tickets Collection (`supportTickets`)

**Purpose**: Manages customer support requests and their resolution process.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `ticketId` | string | `null` | Unique ticket identifier |
| `userId` | string | `null` | Reference to user who created the ticket |
| `subject` | string | `"Support Request"` | Ticket subject line |
| `message` | string | `""` | Initial support message |
| `status` | string | `"open"` | Current ticket status |
| `createdAt` | timestamp | `serverTimestamp()` | Ticket creation timestamp |
| `updatedAt` | timestamp | `serverTimestamp()` | Last update timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `priority` | string | `"medium"` | Ticket priority level |
| `assignedTo` | string | `null` | Support agent assigned to ticket |
| `tags` | array | `[]` | Ticket categorization tags |
| `category` | string | `"general"` | Support category |
| `resolvedAt` | timestamp | `null` | Resolution timestamp |
| `closedAt` | timestamp | `null` | Closure timestamp |
| `responses` | array | `[]` | Support conversation history |
| `rating` | number | `null` | Customer satisfaction rating (1-5) |
| `feedback` | string | `""` | Customer feedback on resolution |

#### Enum Values
- **status**: `["open", "in_progress", "resolved", "closed"]`
- **priority**: `["low", "medium", "high", "urgent"]`

---

### 4. Services Collection (`services`)

**Purpose**: Stores service listings offered by sellers on the platform.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `serviceId` | string | `null` | Unique service identifier |
| `sellerId` | string | `null` | Reference to seller's user ID |
| `title` | string | `"Untitled Service"` | Service title |
| `description` | string | `""` | Detailed service description |
| `category` | string | `"general"` | Service category |
| `price` | number | `0` | Service price in USD |
| `status` | string | `"draft"` | Service listing status |
| `tags` | array | `[]` | Service tags for searchability |
| `createdAt` | timestamp | `serverTimestamp()` | Service creation timestamp |
| `updatedAt` | timestamp | `serverTimestamp()` | Last update timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `shortDescription` | string | `""` | Brief service summary |
| `subcategory` | string | `""` | Service subcategory |
| `currency` | string | `"USD"` | Price currency |
| `rating` | number | `0` | Average service rating |
| `reviewCount` | number | `0` | Number of reviews |
| `orderCount` | number | `0` | Number of completed orders |
| `images` | array | `[]` | Service gallery images |
| `deliveryTime` | number | `7` | Delivery time in days |
| `featured` | boolean | `false` | Featured service flag |
| `keywords` | array | `[]` | SEO keywords |

#### Enum Values
- **status**: `["active", "inactive", "draft", "suspended"]`

---

### 5. Orders Collection (`orders`)

**Purpose**: Tracks service orders, payments, and fulfillment status.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `orderId` | string | `null` | Unique order identifier |
| `userId` | string | `null` | Reference to buyer's user ID |
| `items` | array | `[]` | Array of ordered items/services |
| `totalAmount` | number | `0` | Total order amount in USD |
| `commission` | number | `0` | Platform commission amount |
| `commissionPercentage` | number | `10` | Commission percentage |
| `paymentMethod` | string | `"wallet"` | Payment method used |
| `status` | string | `"pending"` | Order status |
| `createdAt` | timestamp | `serverTimestamp()` | Order creation timestamp |
| `updatedAt` | timestamp | `serverTimestamp()` | Last update timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `sellerId` | string | `null` | Reference to seller's user ID |
| `subtotal` | number | `0` | Subtotal before fees |
| `fees` | number | `0` | Additional fees |
| `taxes` | number | `0` | Tax amount |
| `paymentStatus` | string | `"pending"` | Payment processing status |
| `transactionId` | string | `null` | Related transaction ID |
| `deliveryDate` | timestamp | `null` | Expected delivery date |
| `completedAt` | timestamp | `null` | Order completion timestamp |
| `cancelledAt` | timestamp | `null` | Cancellation timestamp |
| `requirements` | string | `""` | Special requirements from buyer |
| `deliverables` | array | `[]` | Delivered files/content |
| `review` | object | `null` | Order review and rating |

#### Enum Values
- **status**: `["pending", "confirmed", "in_progress", "delivered", "completed", "cancelled", "disputed"]`
- **paymentStatus**: `["pending", "completed", "failed", "refunded"]`

---

### 6. Digital Products Collection (`digitalProducts`)

**Purpose**: Manages downloadable digital products and their metadata.

#### Required Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `digitalProductId` | string | `null` | Unique product identifier |
| `sellerId` | string | `null` | Reference to seller's user ID |
| `title` | string | `"Untitled Product"` | Product title |
| `description` | string | `""` | Product description |
| `fileUrl` | string | `""` | Download URL for the product file |
| `price` | number | `0` | Product price in USD |
| `status` | string | `"draft"` | Product listing status |
| `tags` | array | `[]` | Product tags for searchability |
| `createdAt` | timestamp | `serverTimestamp()` | Product creation timestamp |
| `updatedAt` | timestamp | `serverTimestamp()` | Last update timestamp |

#### Optional Fields
| Field Name | Type | Default Value | Description |
|------------|------|---------------|-------------|
| `shortDescription` | string | `""` | Brief product summary |
| `category` | string | `"general"` | Product category |
| `subcategory` | string | `""` | Product subcategory |
| `fileName` | string | `""` | Original file name |
| `fileSize` | number | `0` | File size in bytes |
| `fileType` | string | `""` | File MIME type |
| `currency` | string | `"USD"` | Price currency |
| `rating` | number | `0` | Average product rating |
| `reviewCount` | number | `0` | Number of reviews |
| `downloadCount` | number | `0` | Number of downloads |
| `purchaseCount` | number | `0` | Number of purchases |
| `images` | array | `[]` | Product preview images |
| `featured` | boolean | `false` | Featured product flag |
| `license` | string | `"standard"` | Usage license type |
| `version` | string | `"1.0"` | Product version |

#### Enum Values
- **status**: `["active", "inactive", "draft", "suspended"]`

---

## Database Validation Rules

### Field Type Validation
- **string**: Text fields with UTF-8 encoding
- **number**: Numeric values (integers and floats)
- **boolean**: True/false values
- **timestamp**: Firebase Timestamp objects
- **array**: Ordered lists of values
- **object**: Key-value pair structures

### Automatic Corrections
The audit system automatically:
1. Adds missing required fields with default values
2. Converts compatible data types (e.g., string numbers to actual numbers)
3. Validates enum values and corrects invalid entries
4. Generates unique IDs for identifier fields
5. Sets proper timestamps for date fields

### Reference Integrity
- All `userId` fields reference valid documents in the `users` collection
- All `sellerId` fields reference valid seller accounts
- Cross-collection references are validated during audit

---

## Maintenance Scripts

### Available Scripts
1. **`validateFirestore.js`** - Validates existing data without modifications
2. **`auditAndFixFirestore.js`** - Comprehensive audit with automatic fixes
3. **`seedFirestore.js`** - Populates database with sample data

### Running Validation
```bash
# Validate only (no changes)
node scripts/validateFirestore.js

# Audit and fix issues
node scripts/auditAndFixFirestore.js

# Seed with sample data
node scripts/seedFirestore.js
```

---

## Current Database Status

✅ **All collections are valid and compliant**
- Total Documents: 6
- Invalid Documents: 0
- Success Rate: 100%
- Last Audit: January 2025

All field names, types, and structures are correct according to the defined schemas. No fixes were required during the last audit.