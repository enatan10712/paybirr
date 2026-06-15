# PayBirr - Modern Fintech Ecosystem for Ethiopia

PayBirr is a production-grade fintech platform designed to revolutionize digital payments, wallets, and super-app services in Ethiopia. Inspired by industry leaders like Telebirr, Chapa, and Stripe.

## 🚀 Project Overview

The PayBirr ecosystem consists of:

- **Backend API Infrastructure**: Built with NestJS, Prisma, and PostgreSQL.
- **Landing Website**: A premium marketing site built with Next.js 15 and Framer Motion.
- **Admin Dashboard**: Comprehensive management tool for system administrators.
- **Merchant Dashboard**: Growth and analytics tool for businesses.
- **Customer Mobile App**: Flutter-based digital wallet for consumers.
- **Merchant Mobile App**: Flutter-based payment acceptance tool for businesses.
- **Agent Mobile App**: Flutter-based cash-in/out tool for agents.

## 🛠 Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **Mobile**: Flutter, Dart, Provider, Google Fonts.
- **Backend**: Node.js, NestJS, Prisma, PostgreSQL, JWT, Passport.
- **Security**: AES-256 encryption, TLS 1.3, JWT, RBAC.

## 📁 Directory Structure

```
paybirr/
├── backend/             # NestJS API
├── apps/
│   ├── landing/         # Marketing Website
│   ├── admin/           # Admin Dashboard
│   ├── merchant/        # Merchant Dashboard
│   └── mobile/
│       ├── customer/    # Customer Flutter App
│       ├── merchant/    # Merchant Flutter App
│       └── agent/       # Agent Flutter App
```

## 🔑 Core Features

### 👤 Customer App
- Phone/OTP Authentication
- Multi-currency Wallet
- P2P Transfers via Phone/QR
- Bill Payments (Electric, Water, Internet)
- Top-ups & Data Packages
- Spending Analytics

### 💼 Merchant Platform
- QR Acceptance
- Payment Gateway API (Stripe-like)
- Sales Analytics & Reports
- Settlement Tracking
- API Key Management

### 🏦 Agent Platform
- Cash Deposits & Withdrawals
- Customer Onboarding (KYC)
- Commission Dashboard

### 🛡 Admin Dashboard
- User & Merchant Management
- Transaction Monitoring
- KYC Verification Workflow
- Fraud Detection & Risk Management

## ⚙️ Installation & Setup

### Backend
1. `cd paybirr/backend`
2. `npm install`
3. Set up `.env` with `DATABASE_URL`
4. `npx prisma generate`
5. `npm run start:dev`

### Web Apps (Landing, Admin, Merchant)
1. `cd paybirr/apps/[app-name]`
2. `npm install`
3. `npm run dev`

### Mobile Apps
1. `cd paybirr/apps/mobile/[app-name]`
2. `flutter pub get`
3. `flutter run`

## 🛡 Security Standards
- **JWT Authentication**: Secure stateless sessions.
- **KYC System**: Multi-stage verification (Pending, Approved, Rejected).
- **Payment Gateway**: Secure API keys and webhook signatures.
- **Data Privacy**: Encryption at rest and in transit.

## 📄 License
© 2026 PayBirr Technologies. Built for Ethiopia.
