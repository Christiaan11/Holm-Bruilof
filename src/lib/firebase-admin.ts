import { initializeApp, getApps, cert, type ServiceAccount } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

let _db: Firestore | null = null;

export function getDb(): Firestore {
  if (_db) return _db;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey || privateKey.includes("YOUR_KEY_HERE")) {
    throw new Error(
      "Firebase is nie gekonfigureer nie. Stel asseblief FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, en FIREBASE_PRIVATE_KEY in .env.local."
    );
  }

  if (!getApps().length) {
    const serviceAccount: ServiceAccount = {
      projectId,
      clientEmail,
      privateKey,
    };

    initializeApp({
      credential: cert(serviceAccount),
    });
  }

  _db = getFirestore();
  return _db;
}
