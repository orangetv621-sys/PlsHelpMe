"use client";

import Link from "next/link";
import { ShieldAlert, Users, HeartHandshake, MapPin, Activity, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <ShieldAlert className="h-6 w-6 text-red-600" />
          <span className="text-xl font-bold tracking-tighter">PlsHelpMe</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/dashboard">
            Dashboard
          </Link>
          <Link className="text-sm font-medium bg-red-600 text-white px-4 py-1.5 rounded-full hover:bg-red-700 transition-colors" href="/auth/login">
            Login
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-white to-red-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-2"
              >
                <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none">
                  Disaster Response, <span className="text-red-600">Simplified.</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  A centralized platform connecting those in distress with nearby volunteers and relief organizations. Real-time coordination when it matters most.
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-x-4"
              >
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-lg bg-red-600 px-8 text-sm font-medium text-white shadow transition-colors hover:bg-red-700 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-red-700 disabled:pointer-events-none disabled:opacity-50"
                  href="/request"
                >
                  I Need Help
                </Link>
                <Link
                  className="inline-flex h-12 items-center justify-center rounded-lg border border-gray-200 bg-white px-8 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50"
                  href="/auth/signup?role=volunteer"
                >
                  Volunteer Now
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-red-100 px-3 py-1 text-sm text-red-600">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything you need in one place.</h2>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center p-6 border rounded-2xl hover:shadow-lg transition-shadow">
                <div className="p-3 bg-red-100 rounded-full">
                  <MapPin className="h-10 w-10 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">Real-time Location</h3>
                <p className="text-gray-500">Instantly share your precise location with rescuers for faster response times.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 border rounded-2xl hover:shadow-lg transition-shadow">
                <div className="p-3 bg-blue-100 rounded-full">
                  <Activity className="h-10 w-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold">AI Priority Tasking</h3>
                <p className="text-gray-500">Smart algorithms prioritize tasks based on urgency and available resources.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-6 border rounded-2xl hover:shadow-lg transition-shadow">
                <div className="p-3 bg-green-100 rounded-full">
                  <Users className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">Volunteer Network</h3>
                <p className="text-gray-500">A community of verified volunteers ready to provide food, water, and shelter.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gamification/Impact */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 px-10 md:grid-cols-2">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Motivating Participation through Recognition</h2>
                <p className="text-gray-500 md:text-lg">
                  Every act of kindness matters. Volunteers earn points for their contributions, displayed on their profiles as a testament to their impact.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Award className="h-6 w-6" />
                    <span className="font-bold">1,200+ Volunteers</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-500">
                    <HeartHandshake className="h-6 w-6" />
                    <span className="font-bold">5,000+ Lives Impacted</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-sm">
                   <div className="absolute top-0 -left-4 w-72 h-72 bg-red-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                   <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                   <div className="relative bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                      <div className="space-y-4">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                        <div className="flex justify-between items-center pt-4">
                           <div className="h-10 w-10 bg-red-100 rounded-full"></div>
                           <div className="h-8 w-24 bg-red-600 rounded-lg"></div>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-gray-500">© 2026 PlsHelpMe (VisionX Hackathon). All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
