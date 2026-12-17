import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { SCHEMA_LIMITS, UserProfile } from '../types/shop';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  authReady: boolean;
  isAdmin: boolean;
  signingIn: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  updatePhone: (phone: string, displayName?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const BOOTSTRAPPED_ADMIN_EMAIL = 'charvicyber2026@gmail.com';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }

      try {
        const userRef = doc(db, 'users', firebaseUser.uid);
        let userSnap;
        try {
          userSnap = await getDoc(userRef);
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
        }

        if (userSnap && userSnap.exists()) {
          setProfile(userSnap.data() as UserProfile);
        } else if (firebaseUser.emailVerified) {
          const safeName = (firebaseUser.displayName || 'Customer')
            .trim()
            .slice(0, SCHEMA_LIMITS.MAX_NAME) || 'Customer';
          const safeEmail = (firebaseUser.email || '').trim().slice(0, SCHEMA_LIMITS.MAX_EMAIL);
          const safePhone = (firebaseUser.phoneNumber || '').trim().slice(0, SCHEMA_LIMITS.MAX_PHONE);

          const newProfile = {
            uid: firebaseUser.uid,
            displayName: safeName,
            email: safeEmail,
            phone: safePhone,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          try {
            await setDoc(userRef, newProfile);
            setProfile({
              ...newProfile,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
          } catch (error) {
            handleFirestoreError(error, OperationType.CREATE, `users/${firebaseUser.uid}`);
          }
        }

        let adminFlag = false;
        if (firebaseUser.emailVerified) {
          if (firebaseUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
            adminFlag = true;
          } else {
            try {
              const adminSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
              adminFlag = adminSnap.exists();
            } catch {
              adminFlag = false;
            }
          }
        }
        setIsAdmin(adminFlag);
      } catch (err) {
        console.error('Failed to sync user profile:', err);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    setSigningIn(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to sign in with Google.';
      setAuthError(msg);
    } finally {
      setSigningIn(false);
    }
  };

  const signOutUser = async () => {
    setAuthError(null);
    await signOut(auth);
  };

  const updatePhone = async (phone: string, displayName?: string) => {
    if (!user) return;
    const safePhone = phone.trim().slice(0, SCHEMA_LIMITS.MAX_PHONE);
    const safeName = (displayName ?? profile?.displayName ?? user.displayName ?? 'Customer')
      .trim()
      .slice(0, SCHEMA_LIMITS.MAX_NAME) || 'Customer';
    const path = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        phone: safePhone,
        displayName: safeName,
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) =>
        prev
          ? { ...prev, phone: safePhone, displayName: safeName }
          : {
              uid: user.uid,
              displayName: safeName,
              email: user.email ?? '',
              phone: safePhone,
              createdAt: new Date(),
              updatedAt: new Date(),
            }
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        isAdmin,
        signingIn,
        authError,
        signInWithGoogle,
        signOutUser,
        updatePhone,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
