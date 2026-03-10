"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { ShieldAlert, MapPin, AlertCircle, Loader2 } from "lucide-react";
import Link from "next/link";

export default function RequestHelp() {
  const { user, userData } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [description, setDescription] = useState("");
  const [type, setType] = useState<"emergency" | "resource">("emergency");
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState("");

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        () => {
          setError("Unable to retrieve your location. Please enable location services.");
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!location) {
      setError("Please share your location before submitting.");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "requests"), {
        userId: user.uid,
        userName: userData?.displayName || "Anonymous",
        description,
        type,
        status: "pending",
        location,
        createdAt: serverTimestamp(),
      });
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="p-8 text-center">Please login to request help.</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border p-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-red-100 rounded-2xl">
            <ShieldAlert className="h-8 w-8 text-red-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Request Assistance</h1>
            <p className="text-gray-500">Submit a distress signal to nearby volunteers</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-4 p-1 bg-gray-100 rounded-xl">
            <button
              type="button"
              onClick={() => setType("emergency")}
              className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                type === "emergency" ? "bg-red-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Emergency Help
            </button>
            <button
              type="button"
              onClick={() => setType("resource")}
              className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${
                type === "resource" ? "bg-green-600 text-white shadow-md" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Resource Need
            </button>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">
              Describe your situation
            </label>
            <textarea
              required
              rows={4}
              className="w-full rounded-2xl border border-gray-300 px-4 py-3 focus:border-red-500 focus:outline-none focus:ring-red-500 transition-all"
              placeholder={type === 'emergency' ? "e.g. Trapped in building due to flood, need immediate rescue..." : "e.g. Need clean drinking water and food for 4 people..."}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="p-6 bg-gray-50 rounded-2xl border border-dashed flex flex-col items-center gap-4">
            <div className={`p-3 rounded-full ${location ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
              <MapPin className="h-8 w-8" />
            </div>
            {location ? (
              <p className="text-sm font-bold text-green-600">Location captured successfully</p>
            ) : (
              <div className="text-center">
                <p className="text-sm font-medium text-gray-600 mb-2">Location sharing is required for faster response</p>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  className="text-red-600 font-bold hover:underline"
                >
                  Click to share location
                </button>
              </div>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}

          <div className="flex gap-4 pt-4">
            <Link 
              href="/dashboard"
              className="flex-1 py-4 text-center rounded-2xl border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition-all"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] py-4 bg-red-600 text-white rounded-2xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              Send Distress Signal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
