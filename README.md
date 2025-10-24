# RentX - IoT Equipment Rental Platform

A modern, beautiful frontend for an IoT-based equipment rental platform built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS and shadcn/ui components
- **IoT Integration**: Real-time equipment monitoring with GPS tracking, fuel levels, temperature sensors
- **Complete User Flow**: From signup to equipment return with seamless booking experience
- **Authentication**: Multi-step signup with ID verification
- **Smart Search**: Advanced filtering and categorization of equipment
- **Real-time Tracking**: Live delivery tracking and equipment status monitoring
- **Dashboard**: Comprehensive dashboard with IoT sensor data visualization

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Package Manager**: npm

## 📱 Pages & Features

### 🏠 Home Page
- Hero section with search functionality
- Equipment categories showcase
- Feature highlights with IoT capabilities
- How it works section

### 🔐 Authentication
- **Sign Up**: Multi-step registration with ID verification
- **Login**: Secure login with social auth options

### 🔍 Search & Browse
- Advanced search with filters
- Category-based browsing
- Real-time availability status
- Equipment details with IoT features

### 📅 Booking Flow
- Date selection with pricing calculation
- Delivery address setup
- Payment processing
- Terms and conditions acceptance
- Booking confirmation

### 📊 Dashboard
- Active rentals overview
- Real-time IoT monitoring
- GPS tracking with interactive maps
- Sensor data visualization (fuel, temperature, battery, vibration)
- Booking history and ratings

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.17.0 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rentx
```

2. Install dependencies:
```bash
npm install firebase
npm install
```

3. Set up environment variables:
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Firebase configuration
# Get these values from your Firebase project console
```

4. Configure Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication and Google sign-in provider
   - Copy your Firebase config values to the `.env` file

5. Start the development server:
```bash
npm run dev
```

6. Open your browser and navigate to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Environment Variables

The application requires Firebase configuration through environment variables. Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

**Security Note**: Never commit the `.env` file to version control. Use `.env.example` as a template.

## 🎨 Design System

The application uses a modern design system with:
- **Colors**: Indigo primary with semantic color tokens
- **Typography**: System fonts with proper hierarchy
- **Components**: Reusable UI components from shadcn/ui
- **Responsive**: Mobile-first responsive design
- **Accessibility**: WCAG compliant components

## 🌟 Key Features Implemented

### IoT Integration
- Real-time GPS tracking
- Fuel level monitoring
- Temperature sensors
- Battery status
- Vibration detection
- Equipment usage analytics

### User Experience
- Intuitive multi-step flows
- Real-time feedback
- Loading states and error handling
- Mobile-responsive design
- Accessibility features

### Business Logic
- Dynamic pricing calculation
- Availability management
- Booking confirmation system
- Rating and review system

## 🔮 Future Enhancements

- Backend API integration
- Real-time WebSocket connections for IoT data
- Push notifications
- Advanced analytics dashboard
- Multi-language support
- Payment gateway integration
- Mobile app development

## 📄 License

This project is licensed under the MIT License.
```
