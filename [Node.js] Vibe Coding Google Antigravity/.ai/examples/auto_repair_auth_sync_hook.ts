import { useEffect } from 'react';
import { initializeApp, getApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { create } from 'zustand';

// Zustand Local State for reactive, decoupled access
interface AuthState {
  user: FirebaseUser | null;
  profile: Record<string, any> | null;
  loading: boolean;
  setSession: (user: FirebaseUser | null, profile: Record<string, any> | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  profile: null,
  loading: true,
  setSession: (user, profile) => set({ user, profile, loading: false }),
}));

export function useAuthSync() {
  const setSession = useAuthStore((state) => state.setSession);

  useEffect(() => {
    const auth = getAuth(initializeApp(JSON.parse(process.env.EXPO_PUBLIC_FIREBASE_CONFIG || '{}')));
    const db = getFirestore(getApp());

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        setSession(null, null);
        return;
      }

      const userDocRef = doc(db, 'users', firebaseUser.uid);

      try {
        const userSnapshot = await getDoc(userDocRef);

        if (userSnapshot.exists()) {
          setSession(firebaseUser, userSnapshot.data());
        } else {
          // AUTO-REPAIR MECHANISM: If Firebase Auth exists but Firestore profile is missing, heal it immediately
          const defaultProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || 'Anonymous Explorer',
            photoURL: firebaseUser.photoURL || '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
            isPremium: false,
          };

          await setDoc(userDocRef, defaultProfile);
          setSession(firebaseUser, defaultProfile);
        }
      } catch (error) {
        console.error('Critical Auth-Firestore Sync Failure. Session initialized locally:', error);
        // Fallback to local session details until Firestore resumes connection
        setSession(firebaseUser, { email: firebaseUser.email, isPremium: false, connectionIssue: true });
      }
    });

    return () => unsubscribe();
  }, [setSession]);
}