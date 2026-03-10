"use client";

import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";
import { 
  ShieldAlert, 
  LayoutDashboard, 
  MapPin, 
  Package, 
  LogOut, 
  User as UserIcon,
  AlertTriangle,
  Clock,
  CheckCircle2,
  ChevronRight
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface HelpRequest {
  id: string;
  userId: string;
  userName: string;
  description: string;
  type: "emergency" | "resource";
  status: "pending" | "active" | "resolved";
  createdAt: any;
  location?: { lat: number; lng: number; address?: string };
}

export default function Dashboard() {
  const { user, userData, signOut, loading } = useAuth();
  const [requests, setRequests] = useState<HelpRequest[]>([]);
  const [activeTab, setActiveTab] = useState<"all" | "emergency" | "resource">("all");

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "requests"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const reqs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as HelpRequest[];
      setRequests(reqs);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!user) return <div className="flex min-h-screen items-center justify-center flex-col gap-4">
    <p>Please login to access the dashboard</p>
    <Link href="/auth/login" className="bg-red-600 text-white px-4 py-2 rounded-lg">Login</Link>
  </div>;

  const filteredRequests = activeTab === "all" 
    ? requests 
    : requests.filter(r => r.type === activeTab);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-red-600" />
          <span className="text-xl font-bold">PlsHelpMe</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-medium">
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </Link>
          <Link href="/request" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <AlertTriangle className="h-5 w-5" />
            Request Help
          </Link>
          <Link href="/resources" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <Package className="h-5 w-5" />
            Resources
          </Link>
          <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors">
            <UserIcon className="h-5 w-5" />
            Profile
          </Link>
        </nav>

        <div className="p-4 border-t">
          <button 
            onClick={() => signOut()}
            className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl font-medium transition-all"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-xl font-bold">Active Crisis Hub</h1>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold">{userData?.displayName}</p>
              <p className="text-xs text-gray-500 capitalize">{userData?.role}</p>
            </div>
            <div className="h-10 w-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
              {userData?.displayName?.charAt(0)}
            </div>
          </div>
        </header>

        <div className="p-8 max-w-6xl mx-auto">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Emergencies</p>
                <p className="text-2xl font-bold">{requests.filter(r => r.type === "emergency" && r.status !== "resolved").length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Resources Available</p>
                <p className="text-2xl font-bold">{requests.filter(r => r.type === "resource").length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border shadow-sm flex items-center gap-4">
              <div className="p-3 bg-amber-100 rounded-xl">
                <ShieldAlert className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Your Points</p>
                <p className="text-2xl font-bold">{userData?.points || 0}</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            <button 
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === "all" ? "bg-gray-900 text-white shadow-md" : "bg-white text-gray-600 border hover:bg-gray-50"}`}
            >
              All Feeds
            </button>
            <button 
              onClick={() => setActiveTab("emergency")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === "emergency" ? "bg-red-600 text-white shadow-md" : "bg-white text-gray-600 border hover:bg-gray-50"}`}
            >
              Distress Signals
            </button>
            <button 
              onClick={() => setActiveTab("resource")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === "resource" ? "bg-green-600 text-white shadow-md" : "bg-white text-gray-600 border hover:bg-gray-50"}`}
            >
              Resources
            </button>
          </div>

          {/* Request List */}
          <div className="space-y-4">
            {filteredRequests.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed">
                <p className="text-gray-500">No active signals in this category.</p>
              </div>
            ) : (
              filteredRequests.map((req) => (
                <div key={req.id} className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className={`h-2 md:h-auto md:w-2 rounded-full ${req.type === 'emergency' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${req.type === 'emergency' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                            {req.type}
                          </span>
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {req.createdAt?.seconds ? formatDistanceToNow(new Date(req.createdAt.seconds * 1000)) + " ago" : "Just now"}
                          </span>
                        </div>
                        <div className={`flex items-center gap-1 text-xs font-bold ${req.status === 'pending' ? 'text-amber-500' : 'text-blue-500'}`}>
                          {req.status === 'pending' ? <Clock className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                          {req.status.toUpperCase()}
                        </div>
                      </div>
                      <h3 className="text-lg font-bold mb-1 group-hover:text-red-600 transition-colors">{req.userName} needs help</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{req.description}</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <MapPin className="h-3 w-3" />
                          {req.location?.address || "Location shared"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Link 
                        href={`/request/${req.id}`}
                        className="flex items-center gap-2 text-sm font-bold bg-gray-50 px-4 py-2 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-all"
                      >
                        Respond
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
