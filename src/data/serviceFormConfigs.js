// JSON-based per-service multi-step configuration
// Each service defines 6 steps with fields to render dynamically

export const serviceFormConfigs = {
  // 1️⃣ Crypto Token Creation
  'crypto-token': {
    name: 'Crypto Token Creation',
    steps: [
      { id: 1, title: 'Basic Details', fields: [
        { key: 'Full Name', label: 'Full Name', type: 'text', required: true },
        { key: 'Email Address', label: 'Email Address', type: 'email', required: true },
        { key: 'Token Name', label: 'Token Name', type: 'text', required: true },
        { key: 'Token Symbol', label: 'Token Symbol', type: 'text', required: true }
      ] },
      { id: 2, title: 'Token Configuration', fields: [
        { key: 'Total Supply', label: 'Total Supply', type: 'text', required: true },
        { key: 'Decimals', label: 'Decimals', type: 'text', required: true },
        { key: 'Blockchain Network', label: 'Blockchain Network', type: 'select', required: true, options: [
          { value: 'Ethereum', label: 'Ethereum' },
          { value: 'BNB Smart Chain', label: 'BNB Smart Chain' },
          { value: 'Polygon', label: 'Polygon' },
          { value: 'Solana', label: 'Solana' },
          { value: 'Base', label: 'Base' }
        ] }
      ] },
      { id: 3, title: 'Advanced Options', fields: [
        { key: 'Burn Feature', label: 'Burn Feature', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] },
        { key: 'Mint Feature', label: 'Mint Feature', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] },
        { key: 'Staking Enabled', label: 'Staking Enabled', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] }
      ] },
      { id: 4, title: 'Budget', fields: [
        { key: 'Your Budget (USD)', label: 'Your Budget (USD)', type: 'text', required: true }
      ] },
      { id: 5, title: 'Confirmation', fields: [] }
    ]
  },

  // 2️⃣ Website Development
  'website-dev': {
    name: 'Website Development',
    steps: [
      { id: 1, title: 'Basic Info', fields: [
        { key: 'Full Name', label: 'Full Name', type: 'text', required: true },
        { key: 'Email', label: 'Email', type: 'email', required: true },
        { key: 'Phone', label: 'Phone', type: 'text', required: true }
      ] },
      { id: 2, title: 'Project Type', fields: [
        { key: 'Website Type', label: 'Website Type', type: 'select', required: true, options: [
          { value: 'Business', label: 'Business' },
          { value: 'E-commerce', label: 'E-commerce' },
          { value: 'Portfolio', label: 'Portfolio' },
          { value: 'Blog', label: 'Blog' },
          { value: 'Landing Page', label: 'Landing Page' }
        ] }
      ] },
      { id: 3, title: 'Design Preferences', fields: [
        { key: 'Preferred Style', label: 'Preferred Style', type: 'select', required: true, options: [
          { value: 'Modern', label: 'Modern' },
          { value: 'Minimal', label: 'Minimal' },
          { value: 'Dark Mode', label: 'Dark Mode' },
          { value: 'Professional', label: 'Professional' }
        ] },
        { key: 'Do you have a reference site?', label: 'Do you have a reference site?', type: 'text', required: false }
      ] },
      { id: 4, title: 'Tech Details', fields: [
        { key: 'Platform', label: 'Platform', type: 'select', required: true, options: [
          { value: 'WordPress', label: 'WordPress' },
          { value: 'React', label: 'React' },
          { value: 'Next.js', label: 'Next.js' },
          { value: 'HTML/CSS', label: 'HTML/CSS' }
        ] },
        { key: 'Budget (USD)', label: 'Budget (USD)', type: 'text', required: true }
      ] },
      { id: 5, title: 'Confirmation', fields: [] }
    ]
  },

  // 3️⃣ Chatbot Development
  'chatbot-dev': {
    name: 'Chatbot Development',
    steps: [
      { id: 1, title: 'Basic Information', fields: [
        { key: 'Full Name', label: 'Full Name', type: 'text', required: true },
        { key: 'Email Address', label: 'Email Address', type: 'email', required: true },
        { key: 'Phone Number', label: 'Phone Number', type: 'text', required: true }
      ] },
      { id: 2, title: 'Chatbot Type', fields: [
        { key: 'Select Type', label: 'Select Type', type: 'select', required: true, options: [
          { value: 'Website Chatbot', label: 'Website Chatbot' },
          { value: 'WhatsApp Chatbot', label: 'WhatsApp Chatbot' },
          { value: 'Telegram Bot', label: 'Telegram Bot' },
          { value: 'Facebook Messenger', label: 'Facebook Messenger' }
        ] }
      ] },
      { id: 3, title: 'Purpose', fields: [
        { key: 'Purpose of Bot', label: 'Purpose of Bot', type: 'select', required: true, options: [
          { value: 'Customer Support', label: 'Customer Support' },
          { value: 'FAQ Bot', label: 'FAQ Bot' },
          { value: 'Lead Generation', label: 'Lead Generation' },
          { value: 'Order Management', label: 'Order Management' }
        ] }
      ] },
      { id: 4, title: 'Integration', fields: [
        { key: 'Need API Integration?', label: 'Need API Integration?', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] },
        { key: 'Platform to Integrate', label: 'Platform to Integrate', type: 'select', required: true, options: [
          { value: 'Google Sheets', label: 'Google Sheets' },
          { value: 'CRM', label: 'CRM' },
          { value: 'Telegram', label: 'Telegram' },
          { value: 'Other', label: 'Other' }
        ] }
      ] },
      { id: 5, title: 'Complexity & Budget', fields: [
        { key: 'Bot Complexity', label: 'Bot Complexity', type: 'select', required: true, options: [
          { value: 'Simple', label: 'Simple' },
          { value: 'Intermediate', label: 'Intermediate' },
          { value: 'Advanced', label: 'Advanced' }
        ] },
        { key: 'Estimated Budget (USD)', label: 'Estimated Budget (USD)', type: 'text', required: true }
      ] },
      { id: 6, title: 'Confirmation', fields: [] }
    ]
  },

  // 4️⃣ MLM Plan Development
  'mlm-plan': {
    name: 'MLM Plan Development',
    steps: [
      { id: 1, title: 'MLM Details', fields: [
        { key: 'Plan Type', label: 'Plan Type', type: 'select', required: true, options: [
          { value: 'Binary', label: 'Binary' },
          { value: 'Matrix', label: 'Matrix' },
          { value: 'Board', label: 'Board' },
          { value: 'Generation', label: 'Generation' },
          { value: 'Unilevel', label: 'Unilevel' }
        ] },
        { key: 'Levels of Commission', label: 'Levels of Commission', type: 'text', required: true }
      ] },
      { id: 2, title: 'System Requirements', fields: [
        { key: 'Do you need wallet integration?', label: 'Do you need wallet integration?', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] },
        { key: 'Admin Dashboard Required?', label: 'Admin Dashboard Required?', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] }
      ] },
      { id: 3, title: 'Budget', fields: [
        { key: 'Estimated Budget (USD)', label: 'Estimated Budget (USD)', type: 'text', required: true }
      ] },
      { id: 4, title: 'Confirmation', fields: [] }
    ]
  },

  // 5️⃣ Mobile App Development
  'mobile-app': {
    name: 'Mobile App Development',
    steps: [
      { id: 1, title: 'App Overview', fields: [
        { key: 'App Name', label: 'App Name', type: 'text', required: true },
        { key: 'Platform', label: 'Platform', type: 'select', required: true, options: [
          { value: 'Android', label: 'Android' },
          { value: 'iOS', label: 'iOS' },
          { value: 'Both', label: 'Both' }
        ] }
      ] },
      { id: 2, title: 'Feature Requirements', fields: [
        { key: 'Core Features', label: 'Core Features', type: 'text', required: true },
        { key: 'Need Backend?', label: 'Need Backend?', type: 'select', required: true, options: [
          { value: 'Yes', label: 'Yes' },
          { value: 'No', label: 'No' }
        ] }
      ] },
      { id: 3, title: 'Tech Stack & Budget', fields: [
        { key: 'Preferred Framework', label: 'Preferred Framework', type: 'select', required: true, options: [
          { value: 'Flutter', label: 'Flutter' },
          { value: 'React Native', label: 'React Native' },
          { value: 'Kotlin', label: 'Kotlin' },
          { value: 'Swift', label: 'Swift' }
        ] },
        { key: 'Budget (USD)', label: 'Budget (USD)', type: 'text', required: true }
      ] },
      { id: 4, title: 'Confirmation', fields: [] }
    ]
  },

  // Fallback for remaining services
  general: {
    name: 'General Service Inquiry',
    steps: [
      { id: 1, title: 'Contact Information', fields: [
        { key: 'Your Name', label: 'Your Name', type: 'text', required: true },
        { key: 'Your Email', label: 'Your Email', type: 'email', required: true },
        { key: 'Your Phone Number', label: 'Your Phone Number', type: 'tel', required: false }
      ] },
      { id: 2, title: 'Project Details', fields: [
        { key: 'Type of Project', label: 'Type of Project', type: 'text', required: true },
        { key: 'Project Description', label: 'Project Description', type: 'textarea', required: true }
      ] },
      { id: 3, title: 'Requirements', fields: [
        { key: 'Specific Requirements', label: 'Specific Requirements', type: 'textarea', required: false }
      ] },
      { id: 4, title: 'Budget & Timeline', fields: [
        { key: 'Estimated Budget', label: 'Estimated Budget', type: 'text', required: false },
        { key: 'Desired Timeline', label: 'Desired Timeline', type: 'text', required: false }
      ] },
      { id: 5, title: 'Additional Information', fields: [
        { key: 'Any other information?', label: 'Any other information?', type: 'textarea', required: false }
      ] },
      { id: 6, title: 'Confirmation', fields: [] }
    ]
  }
};

export default serviceFormConfigs;