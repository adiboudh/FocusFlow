// src/lib/firebase/auth.ts
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import { app } from './config';
import { updateUserProfile } from './firestore'; // Import the user profile update function

// Create and export the auth instance
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    await updateUserProfile(result.user); // Add/update user profile on sign-in
    return result.user;
  } catch (error) {
    console.error("Error during Google sign-in:", error);
    return null;
  }
};

export const signUpWithEmail = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateUserProfile(userCredential.user); // Add/update user profile on sign-up
    return userCredential.user;
  } catch (error) {
    console.error("Error during email sign-up:", error);
    throw error;
  }
};

export const signInWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    await updateUserProfile(userCredential.user); // Add/update user profile on sign-in
    return userCredential.user;
  } catch (error) {
    console.error("Error during email sign-in:", error);
    throw error;
  }
};

export const signOutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

export const authStateObserver = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};
