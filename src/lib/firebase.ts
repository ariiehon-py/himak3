import type { FirebaseApp } from 'firebase/app';
import type { Firestore } from 'firebase/firestore';
import type { Auth } from 'firebase/auth';
import type { Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

export interface FirebaseBundle {
  app: FirebaseApp;
  db: Firestore;
  auth: Auth;
  authMod: typeof import('firebase/auth');
  analytics: Analytics | null;
  firestore: typeof import('firebase/firestore');
}

let cachedPromise: Promise<FirebaseBundle | null> | null = null;

export function getFirebase(): Promise<FirebaseBundle | null> {
  if (!isFirebaseConfigured) return Promise.resolve(null);
  if (!cachedPromise) {
    cachedPromise = Promise.all([
      import('firebase/app'),
      import('firebase/firestore'),
      import('firebase/auth'),
      import('firebase/analytics'),
    ]).then(async ([appMod, firestoreMod, authMod, analyticsMod]) => {
      const app =
        appMod.getApps().length > 0
          ? appMod.getApp()
          : appMod.initializeApp(firebaseConfig);
      const db = firestoreMod.getFirestore(app);
      const auth = authMod.getAuth(app);
      let analytics: Analytics | null = null;
      try {
        if (firebaseConfig.measurementId && (await analyticsMod.isSupported())) {
          analytics = analyticsMod.getAnalytics(app);
        }
      } catch {
        // Ignore Analytics initialization errors when blocked by privacy extensions
      }
      return { app, db, auth, authMod, analytics, firestore: firestoreMod };
    });
  }
  return cachedPromise;
}

export function stripUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined)
  );
}
