// Services/Products data structure for DigiLinex
export const services = [
  {
    id: 'blockchain-token',
    name: 'Crypto Token Creation',
    category: 'Blockchain Solutions',
    description: 'Create your own cryptocurrency token with custom features and smart contracts',
    price: 50000,
    commissionPercentage: 15,
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=300&fit=crop',
    features: [
      'Custom token design',
      'Smart contract development',
      'Multi-blockchain support',
      'Security audit included',
      'Launch support'
    ],
    options: [
      {
        id: 'blockchain',
        label: 'Select Blockchain',
        type: 'select',
        required: true,
        options: [
          { value: 'bsc', label: 'Binance Smart Chain (BSC)', price: 0 },
          { value: 'eth', label: 'Ethereum', price: 20000 },
          { value: 'sol', label: 'Solana', price: 15000 },
          { value: 'custom', label: 'Custom Blockchain', price: 50000 }
        ]
      },
      {
        id: 'tokenType',
        label: 'Token Type',
        type: 'select',
        required: true,
        options: [
          { value: 'utility', label: 'Utility Token', price: 0 },
          { value: 'security', label: 'Security Token', price: 25000 },
          { value: 'nft', label: 'NFT Collection', price: 30000 }
        ]
      },
      {
        id: 'supply',
        label: 'Total Supply',
        type: 'number',
        required: true,
        placeholder: 'Enter total token supply'
      },
      {
        id: 'features',
        label: 'Additional Features',
        type: 'checkbox',
        options: [
          { value: 'staking', label: 'Staking Mechanism', price: 15000 },
          { value: 'governance', label: 'Governance Features', price: 20000 },
          { value: 'burning', label: 'Token Burning', price: 10000 },
          { value: 'vesting', label: 'Vesting Schedule', price: 12000 }
        ]
      }
    ]
  },
  {
    id: 'web-development',
    name: 'Professional Website Development',
    category: 'Web Development',
    description: 'Custom website development with modern technologies and responsive design',
    price: 25000,
    commissionPercentage: 20,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    features: [
      'Responsive design',
      'SEO optimization',
      'Content management system',
      'Performance optimization',
      '6 months support'
    ],
    options: [
      {
        id: 'websiteType',
        label: 'Website Type',
        type: 'select',
        required: true,
        options: [
          { value: 'business', label: 'Business Website', price: 0 },
          { value: 'ecommerce', label: 'E-commerce Store', price: 15000 },
          { value: 'portfolio', label: 'Portfolio Website', price: -5000 },
          { value: 'blog', label: 'Blog/News Site', price: 5000 }
        ]
      },
      {
        id: 'pages',
        label: 'Number of Pages',
        type: 'select',
        required: true,
        options: [
          { value: '5', label: 'Up to 5 pages', price: 0 },
          { value: '10', label: 'Up to 10 pages', price: 8000 },
          { value: '20', label: 'Up to 20 pages', price: 15000 },
          { value: 'unlimited', label: 'Unlimited pages', price: 25000 }
        ]
      },
      {
        id: 'features',
        label: 'Additional Features',
        type: 'checkbox',
        options: [
          { value: 'cms', label: 'Content Management System', price: 10000 },
          { value: 'analytics', label: 'Analytics Integration', price: 3000 },
          { value: 'social', label: 'Social Media Integration', price: 2000 },
          { value: 'payment', label: 'Payment Gateway', price: 8000 }
        ]
      }
    ]
  },
  {
    id: 'mobile-app',
    name: 'Mobile App Development',
    category: 'Mobile Development',
    description: 'Native and cross-platform mobile application development',
    price: 75000,
    commissionPercentage: 18,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    features: [
      'Cross-platform compatibility',
      'Native performance',
      'App store submission',
      'Push notifications',
      '1 year maintenance'
    ],
    options: [
      {
        id: 'platform',
        label: 'Platform',
        type: 'select',
        required: true,
        options: [
          { value: 'android', label: 'Android Only', price: -15000 },
          { value: 'ios', label: 'iOS Only', price: -10000 },
          { value: 'both', label: 'Android + iOS', price: 0 },
          { value: 'cross', label: 'Cross-platform (React Native)', price: -5000 }
        ]
      },
      {
        id: 'appType',
        label: 'App Type',
        type: 'select',
        required: true,
        options: [
          { value: 'simple', label: 'Simple App (5-10 screens)', price: 0 },
          { value: 'medium', label: 'Medium App (10-20 screens)', price: 25000 },
          { value: 'complex', label: 'Complex App (20+ screens)', price: 50000 }
        ]
      },
      {
        id: 'features',
        label: 'Features',
        type: 'checkbox',
        options: [
          { value: 'auth', label: 'User Authentication', price: 8000 },
          { value: 'payment', label: 'Payment Integration', price: 12000 },
          { value: 'chat', label: 'In-app Chat', price: 15000 },
          { value: 'location', label: 'Location Services', price: 10000 },
          { value: 'offline', label: 'Offline Functionality', price: 18000 }
        ]
      }
    ]
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing Package',
    category: 'Marketing',
    description: 'Comprehensive digital marketing strategy and execution',
    price: 20000,
    commissionPercentage: 25,
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=400&h=300&fit=crop',
    features: [
      'SEO optimization',
      'Social media management',
      'Content creation',
      'Analytics reporting',
      'Monthly consultations'
    ],
    options: [
      {
        id: 'duration',
        label: 'Package Duration',
        type: 'select',
        required: true,
        options: [
          { value: '1', label: '1 Month', price: 0 },
          { value: '3', label: '3 Months', price: 15000 },
          { value: '6', label: '6 Months', price: 35000 },
          { value: '12', label: '12 Months', price: 80000 }
        ]
      },
      {
        id: 'services',
        label: 'Marketing Services',
        type: 'checkbox',
        required: true,
        options: [
          { value: 'seo', label: 'SEO Optimization', price: 5000 },
          { value: 'social', label: 'Social Media Management', price: 8000 },
          { value: 'content', label: 'Content Marketing', price: 6000 },
          { value: 'ppc', label: 'Pay-Per-Click Advertising', price: 10000 },
          { value: 'email', label: 'Email Marketing', price: 4000 }
        ]
      }
    ]
  },
  {
    id: 'ai-chatbot',
    name: 'AI Chatbot Development',
    category: 'AI Solutions',
    description: 'Intelligent chatbot with natural language processing capabilities',
    price: 35000,
    commissionPercentage: 22,
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
    features: [
      'Natural language processing',
      'Multi-platform integration',
      'Custom training data',
      'Analytics dashboard',
      'Continuous learning'
    ],
    options: [
      {
        id: 'complexity',
        label: 'Chatbot Complexity',
        type: 'select',
        required: true,
        options: [
          { value: 'basic', label: 'Basic FAQ Bot', price: -10000 },
          { value: 'intermediate', label: 'Intermediate Bot', price: 0 },
          { value: 'advanced', label: 'Advanced AI Bot', price: 20000 },
          { value: 'enterprise', label: 'Enterprise Solution', price: 50000 }
        ]
      },
      {
        id: 'platforms',
        label: 'Integration Platforms',
        type: 'checkbox',
        options: [
          { value: 'website', label: 'Website Integration', price: 0 },
          { value: 'whatsapp', label: 'WhatsApp Business', price: 5000 },
          { value: 'telegram', label: 'Telegram Bot', price: 3000 },
          { value: 'facebook', label: 'Facebook Messenger', price: 4000 },
          { value: 'slack', label: 'Slack Integration', price: 6000 }
        ]
      }
    ]
  },
  {
    id: 'ecommerce-store',
    name: 'E-commerce Store Development',
    category: 'E-commerce Solutions',
    description: 'Complete e-commerce store with payment integration, inventory management, and admin panel',
    price: 45000,
    commissionPercentage: 20,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
    features: [
      'Multi-vendor support',
      'Payment gateway integration',
      'Inventory management',
      'Order tracking system',
      'Admin dashboard'
    ],
    options: [
      {
        id: 'platform',
        label: 'E-commerce Platform',
        type: 'select',
        required: true,
        options: [
          { value: 'custom', label: 'Custom Development', price: 0 },
          { value: 'shopify', label: 'Shopify Store', price: -15000 },
          { value: 'woocommerce', label: 'WooCommerce', price: -10000 },
          { value: 'magento', label: 'Magento', price: 10000 }
        ]
      },
      {
        id: 'products',
        label: 'Product Capacity',
        type: 'select',
        required: true,
        options: [
          { value: '100', label: 'Up to 100 products', price: 0 },
          { value: '500', label: 'Up to 500 products', price: 8000 },
          { value: '1000', label: 'Up to 1000 products', price: 15000 },
          { value: 'unlimited', label: 'Unlimited products', price: 25000 }
        ]
      },
      {
        id: 'features',
        label: 'Additional Features',
        type: 'checkbox',
        options: [
          { value: 'multivendor', label: 'Multi-vendor Support', price: 20000 },
          { value: 'mobile-app', label: 'Mobile App', price: 30000 },
          { value: 'analytics', label: 'Advanced Analytics', price: 8000 },
          { value: 'seo', label: 'SEO Optimization', price: 5000 },
          { value: 'social', label: 'Social Media Integration', price: 3000 }
        ]
      }
    ]
  },
  {
    id: 'crypto-exchange',
    name: 'Crypto Exchange Development',
    category: 'Crypto Solutions',
    description: 'Professional cryptocurrency exchange platform with advanced trading features',
    price: 150000,
    commissionPercentage: 25,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop',
    features: [
      'Multi-currency support',
      'Advanced trading engine',
      'KYC/AML compliance',
      'Cold wallet integration',
      'Admin panel & analytics'
    ],
    options: [
      {
        id: 'exchangeType',
        label: 'Exchange Type',
        type: 'select',
        required: true,
        options: [
          { value: 'centralized', label: 'Centralized Exchange (CEX)', price: 0 },
          { value: 'decentralized', label: 'Decentralized Exchange (DEX)', price: 50000 },
          { value: 'hybrid', label: 'Hybrid Exchange', price: 75000 }
        ]
      },
      {
        id: 'tradingPairs',
        label: 'Trading Pairs',
        type: 'select',
        required: true,
        options: [
          { value: '10', label: 'Up to 10 pairs', price: 0 },
          { value: '50', label: 'Up to 50 pairs', price: 25000 },
          { value: '100', label: 'Up to 100 pairs', price: 50000 },
          { value: 'unlimited', label: 'Unlimited pairs', price: 100000 }
        ]
      },
      {
        id: 'features',
        label: 'Advanced Features',
        type: 'checkbox',
        options: [
          { value: 'margin', label: 'Margin Trading', price: 40000 },
          { value: 'futures', label: 'Futures Trading', price: 60000 },
          { value: 'staking', label: 'Staking Platform', price: 30000 },
          { value: 'launchpad', label: 'Token Launchpad', price: 50000 },
          { value: 'mobile', label: 'Mobile Trading App', price: 45000 }
        ]
      }
    ]
  },
  {
    id: 'nft-marketplace',
    name: 'NFT Marketplace Development',
    category: 'Crypto Solutions',
    description: 'Complete NFT marketplace with minting, trading, and auction features',
    price: 80000,
    commissionPercentage: 22,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop',
    features: [
      'NFT minting & trading',
      'Auction system',
      'Royalty management',
      'Multi-blockchain support',
      'Creator dashboard'
    ],
    options: [
      {
        id: 'blockchain',
        label: 'Blockchain Network',
        type: 'select',
        required: true,
        options: [
          { value: 'ethereum', label: 'Ethereum', price: 0 },
          { value: 'polygon', label: 'Polygon', price: -10000 },
          { value: 'bsc', label: 'Binance Smart Chain', price: -15000 },
          { value: 'solana', label: 'Solana', price: 10000 },
          { value: 'multi', label: 'Multi-chain Support', price: 30000 }
        ]
      },
      {
        id: 'marketplaceType',
        label: 'Marketplace Type',
        type: 'select',
        required: true,
        options: [
          { value: 'general', label: 'General NFT Marketplace', price: 0 },
          { value: 'art', label: 'Art-focused Marketplace', price: 5000 },
          { value: 'gaming', label: 'Gaming NFT Marketplace', price: 15000 },
          { value: 'music', label: 'Music NFT Marketplace', price: 10000 }
        ]
      },
      {
        id: 'features',
        label: 'Premium Features',
        type: 'checkbox',
        options: [
          { value: 'lazy-minting', label: 'Lazy Minting', price: 12000 },
          { value: 'fractional', label: 'Fractional Ownership', price: 20000 },
          { value: 'governance', label: 'DAO Governance', price: 25000 },
          { value: 'analytics', label: 'Advanced Analytics', price: 8000 },
          { value: 'mobile', label: 'Mobile App', price: 35000 }
        ]
      }
    ]
  }
];

export const serviceCategories = [
  'All Services',
  'Blockchain Solutions',
  'Web Development',
  'Mobile Development',
  'Marketing',
  'AI Solutions',
  'E-commerce Solutions',
  'Crypto Solutions'
];