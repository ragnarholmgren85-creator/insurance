# ClaimSwift Chain - Insurance Claims Platform

![ClaimSwift Chain](https://img.shields.io/badge/ClaimSwift-Chain-blue?style=for-the-badge&logo=ethereum)
![React](https://img.shields.io/badge/React-18.3.1-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?style=for-the-badge&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-purple?style=for-the-badge&logo=vite)

## ✨ Features

### 🏠 **Smart Claims Dashboard**
- Real-time claims processing status
- Comprehensive claims analytics
- Progress tracking and notifications

### 📝 **Insurance Claim Form**
- **Multi-Type Support**: Auto, Home, Health, Life, Travel, Business Insurance
- **Smart Validation**: Real-time form validation with Zod schema
- **Document Management**: Secure document upload and storage
- **Mobile Responsive**: Optimized for all device sizes

### 🔗 **Blockchain Features**(Future Plans)
- **Wallet Integration**: Ledger wallet support 
- **Smart Contract Processing**: Automated claims verification
- **Transparent Transactions**: Public blockchain ledger
- **Decentralized Storage**: IPFS integration for documents

### 📊 **Analytics & Reporting**
- Real-time processing metrics
- Claims performance analytics
- Fraud detection algorithms
- Automated reporting system

### 🎨 **Modern UI/UX**
- **Shadcn/ui Components**: Beautiful, accessible UI components
- **Tailwind CSS**: Modern, responsive design system
- **Dark/Light Mode**: Theme switching support
- **Mobile-First Design**: Optimized for all screen sizes

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or bun

## 🏗️ Project Structure

```
claimswift-chain/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # Shadcn/ui components
│   │   ├── Navigation.tsx  # Main navigation
│   │   ├── ClaimsDashboard.tsx # Claims management
│   │   ├── SmartContractsPanel.tsx # Smart contract info
│   │   ├── FraudDetectionPanel.tsx # Fraud detection
│   │   └── AnalyticsSection.tsx # Analytics dashboard
│   ├── pages/              # Route components
│   │   ├── Index.tsx       # Home page
│   │   ├── Claims.tsx      # Claims page
│   │   ├── SmartContracts.tsx # Smart contracts page
│   │   ├── FraudDetection.tsx # Fraud detection page
│   │   └── Analytics.tsx   # Analytics page
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   └── assets/             # Images and static files
├── public/                 # Public assets
├── tailwind.config.ts      # Tailwind CSS configuration
└── package.json            # Dependencies and scripts
```

## 🛠️ Technology Stack

### Frontend
- **React 18.3.1**: Modern React with hooks and concurrent features
- **TypeScript 5.8.3**: Type-safe JavaScript development
- **Vite 5.4.19**: Fast build tool and development server
- **Tailwind CSS 3.4.17**: Utility-first CSS framework

### UI Components
- **Shadcn/ui**: Beautiful, accessible component library
- **Radix UI**: Unstyled, accessible UI primitives
- **Lucide React**: Beautiful, customizable icons
- **React Hook Form**: Performant forms with validation

### State Management
- **React Query**: Server state management
- **React Router**: Client-side routing
- **Zustand**: Lightweight state management

## 🚀 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run build:dev    # Build for development
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Package Management
npm install          # Install dependencies
npm update           # Update dependencies
npm audit            # Security audit
```

