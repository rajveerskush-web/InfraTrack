# InfraTrack by Team FOREX

InfraTrack is a comprehensive Complaint Management System designed for IILM University. It streamlines the process of reporting, tracking, and resolving infrastructure-related issues within the campus.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)

## ✨ Features

- **Role-Based Access Control**: tailored dashboards for Students and Administrators.
- **Secure Authentication**: Powerded by Firebase Authentication.
- **Real-time Tracking**: Monitor the status of complaints in real-time.
- **Interactive Dashboards**: Visual data representation using Recharts.
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS.
- **Feedback System**: Close loop on complaints with user feedback.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend/Auth**: [Firebase](https://firebase.google.com/)
- **UI Components**: Radix UI primitives
- **Charts**: Recharts

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd infratrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
infratrack/
├── app/                # Next.js App Router pages and layouts
│   ├── admin/          # Admin specific routes
│   ├── student/        # Student specific routes
│   ├── auth/           # Authentication routes
│   └── ...
├── components/         # Reusable UI components
├── context/            # Global state management (Auth, Complaints)
├── lib/                # Utility functions and configurations
└── public/             # Static assets
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
