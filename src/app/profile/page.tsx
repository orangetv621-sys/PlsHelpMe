"use client";

import { useAuth } from "@/context/AuthContext";
import { ShieldAlert, Award, Heart, Mail, User as UserIcon, LogOut, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function Profile() {
  const { userData, signOut } = useAuth();

  if (!userData) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 font-medium">
          <ChevronLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-400 h-32"></div>
          <div className="px-8 pb-8">
            <div className="relative -mt-12 mb-6">
              <div className="h-24 w-24 bg-white rounded-2xl shadow-lg border-4 border-white flex items-center justify-center text-3xl font-bold text-red-600">
                {userData.displayName?.charAt(0)}
              </div>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div>
                <h1 className="text-3xl font-bold">{userData.displayName}</h1>
                <p className="text-gray-500 flex items-center gap-2 mt-1">
                  <Mail className="h-4 w-4" />
                  {userData.email}
                </p>
              </div>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold border capitalize ${userData.role === 'volunteer' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                {userData.role === 'volunteer' ? <Heart className="h-4 w-4" /> : <UserIcon className="h-4 w-4" />}
                {userData.role}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex flex-col items-center text-center">
                  <Award className="h-10 w-10 text-amber-500 mb-2" />
                  <p className="text-3xl font-bold text-amber-700">{userData.points}</p>
                  <p className="text-sm text-amber-600 font-medium">Impact Points</p>
               </div>
               <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex flex-col items-center text-center">
                  <ShieldAlert className="h-10 w-10 text-red-500 mb-2" />
                  <p className="text-3xl font-bold text-red-700">Verified</p>
                  <p className="text-sm text-red-600 font-medium">Identity Status</p>
               </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Account Actions</h3>
              <div className="grid gap-2">
                <button 
                  onClick={() => signOut()}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-red-50 hover:text-red-600 rounded-2xl transition-all group font-medium"
                >
                  <div className="flex items-center gap-3">
                    <LogOut className="h-5 w-5" />
                    Sign Out
                  </div>
                  <ChevronLeft className="h-5 w-5 rotate-180 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
