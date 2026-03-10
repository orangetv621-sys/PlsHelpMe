# PlsHelpMe - Disaster Management & Safety Platform

**VisionX Hackathon 2026**  
**Team Name:** PlsHelpMe  
**Domain:** Disaster Response  

## 🚀 Overview
PlsHelpMe is a centralized disaster response platform built to connect people in distress with nearby volunteers and relief organizations. Our goal is to minimize response times and optimize resource distribution during crises like floods, earthquakes, and cyclones.

## ✨ Key Features
- **🚨 Real-time Distress Signals:** Send SOS requests with precise GPS location.
- **🗺️ Interactive Dashboard:** View active emergencies and resource needs on a centralized map/feed.
- **🤝 Volunteer Coordination:** Verified volunteers can respond to requests and earn impact points.
- **📦 Resource Management:** Share and request life-critical supplies like food, water, and shelter.
- **🏆 Gamification:** Profiles showcasing volunteer contributions and points earned.

## 🛠️ Tech Stack
- **Frontend:** Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Backend:** Firebase (Authentication, Firestore, Storage)
- **UI Components:** Lucide Icons, Framer Motion
- **Hosting:** Vercel

## ⚙️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/orangetv621-sys/PlsHelpMe.git
   cd PlsHelpMe
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env.local` file with your Firebase credentials:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

## 🌐 Deployment on Vercel

1. **Push your code to GitHub.**
2. **Connect to Vercel:** Go to [vercel.com](https://vercel.com) and import your repository.
3. **Environment Variables:** Add all the variables from your `.env.local` to the Vercel project settings.
4. **Deploy:** Vercel will automatically detect the Next.js framework and deploy your site.

## 👥 Team Members
- **Shaik Moulali** (shaikmoulali1804@gmail.com)
- **Sanchita Nampally**
- **Harsha Vardhan Chindam**

**College:** Vasavi College of Engineering
