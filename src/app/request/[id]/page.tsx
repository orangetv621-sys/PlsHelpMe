"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { useRouter, useParams } from "next/navigation";
import { ShieldAlert, MapPin, Clock, CheckCircle2, User, ChevronLeft, Heart } from "lucide-react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";

export default function RequestDetails() {
  const { id } = useParams();
  const { user, userData } = useAuth();
  const router = useRouter();
  const [request, setRequest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequest = async () => {
      const docRef = doc(db, "requests", id as string);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setRequest({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    };
    fetchRequest();
  }, [id]);

  const handleResolve = async () => {
    if (!user || !request) return;

    try {
      // Update request status
      await updateDoc(doc(db, "requests", request.id), {
        status: "resolved",
      });

      // Award points to the volunteer
      if (userData?.role === 'volunteer') {
        await updateDoc(doc(db, "users", user.uid), {
          points: increment(100),
        });
        alert("Thank you for your help! You've earned 100 points.");
      }

      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center">Loading...</div>;
  if (!request) return <div className="p-8 text-center">Request not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 font-medium">
          <ChevronLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl border overflow-hidden">
          <div className={`h-4 ${request.type === 'emergency' ? 'bg-red-600' : 'bg-green-600'}`}></div>
          
          <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between gap-6 mb-8 pb-8 border-b">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl font-bold text-gray-400">
                  {request.userName.charAt(0)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{request.userName}</h1>
                  <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                       <Clock className="h-3 w-3" />
                       {request.createdAt?.seconds ? formatDistanceToNow(new Date(request.createdAt.seconds * 1000)) + " ago" : "Just now"}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${request.type === 'emergency' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                      {request.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold border ${request.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                   {request.status === 'pending' ? <Clock className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
                   {request.status.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Situation Description</h3>
                <p className="text-lg text-gray-700 leading-relaxed bg-gray-50 p-6 rounded-2xl border border-dashed italic">
                  "{request.description}"
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                   <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Location</h3>
                   <div className="flex items-center gap-3 p-4 bg-white border rounded-2xl">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div className="text-sm">
                        <p className="font-bold">Coordinates</p>
                        <p className="text-gray-500">{request.location?.lat.toFixed(4)}, {request.location?.lng.toFixed(4)}</p>
                      </div>
                   </div>
                   <Link 
                    href={`https://www.google.com/maps?q=${request.location?.lat},${request.location?.lng}`}
                    target="_blank"
                    className="text-blue-600 text-sm font-bold mt-2 inline-block hover:underline"
                   >
                     View on Google Maps
                   </Link>
                </div>

                <div>
                   <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Impact Points</h3>
                   <div className="flex items-center gap-3 p-4 bg-white border rounded-2xl">
                      <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                        <Heart className="h-5 w-5" />
                      </div>
                      <div className="text-sm">
                        <p className="font-bold">+100 Points</p>
                        <p className="text-gray-500">For resolving this request</p>
                      </div>
                   </div>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                 {request.status !== 'resolved' ? (
                   <>
                    <button className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-black transition-all">
                      I'm on my way
                    </button>
                    <button 
                      onClick={handleResolve}
                      className="flex-1 py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg shadow-green-100 hover:bg-green-700 transition-all"
                    >
                      Mark as Resolved
                    </button>
                   </>
                 ) : (
                   <div className="w-full py-4 bg-blue-50 text-blue-600 text-center rounded-2xl font-bold border border-blue-100 flex items-center justify-center gap-2">
                     <CheckCircle2 className="h-5 w-5" />
                     This request has been successfully resolved
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
