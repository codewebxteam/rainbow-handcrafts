"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { SEED_VENDORS } from "@/lib/multiVendor";

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const isEmailAdmin = (email = "") => {
  const clean = (email || "").toLowerCase().trim();
  return (
    clean === "admin@rainbowart.in" ||
    clean === "contact@rainbowart.in" ||
    clean === "info@rainbowart.in" ||
    clean === "info@mahasell.in" ||
    clean === "admin@mahasell.in" ||
    clean === "mahasell@gmail.com" ||
    clean === "mahasell360@gmail.com" ||
    clean.startsWith("admin@")
  );
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [vendorProfile, setVendorProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        setUser(firebaseUser);
        
        let determinedRole = "customer";
        let fetchedVendor = null;

        try {
          // 1. Fetch user role from Firestore
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            const data = userDoc.data();
            determinedRole = (data.role || "customer").toLowerCase();
          }

          // 2. Check if user has an associated Vendor Profile in Firestore
          const vq = query(collection(db, "vendors"), where("userId", "==", firebaseUser.uid));
          const vSnap = await getDocs(vq);
          if (!vSnap.empty) {
            fetchedVendor = { id: vSnap.docs[0].id, ...vSnap.docs[0].data() };
            determinedRole = "vendor";
          }
        } catch (error) {
          console.warn("Notice: reading user/vendor role from Firestore:", error);
        }

        // Automatic Admin detection via designated admin emails, specific UID or Firestore role
        const isUserAdmin = 
          determinedRole === "admin" || 
          isEmailAdmin(firebaseUser.email) ||
          firebaseUser.uid === "DQDS3xO8UeZj0SymUiYkgnfrf4s2" ||
          firebaseUser.uid === "iwFl7PRB7RXwnnoz0tMbYKZAzC";

        if (isUserAdmin) {
          determinedRole = "admin";
          try {
            await setDoc(doc(db, "users", firebaseUser.uid), {
              email: firebaseUser.email,
              role: "admin",
              updatedAt: new Date().toISOString()
            }, { merge: true });
          } catch (_) {}
        }

        // Fallback demo vendor profile for instant testing if user logged in as vendor or seller
        if (determinedRole === "vendor" && !fetchedVendor) {
          fetchedVendor = SEED_VENDORS[0]; // Mitti Kala Terracotta Works
        }

        setRole(determinedRole);
        setVendorProfile(fetchedVendor);
      } else {
        setUser(null);
        setRole(null);
        setVendorProfile(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Quick switch or set demo vendor for development testing
  const selectDemoVendor = (vendor) => {
    setVendorProfile(vendor);
    setRole("vendor");
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      role, 
      vendorProfile, 
      setVendorProfile, 
      selectDemoVendor,
      isVendor: role === "vendor" || role === "seller", 
      isAdmin: role === "admin", 
      loading 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
