// Authentication Service
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  User as FirebaseUser,
  sendPasswordResetEmail,
  sendEmailVerification
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, Timestamp, collection, getDocs } from 'firebase/firestore';
import { auth, db } from './firebase';
import { User } from '@/types';

const googleProvider = new GoogleAuthProvider();

// Register new user
export const registerUser = async (
  email: string,
  password: string,
  displayName: string
): Promise<User> => {
  if (!auth || !db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // Update profile with display name
    await updateProfile(firebaseUser, { displayName });

    // Send email verification
    await sendEmailVerification(firebaseUser);

    // Create user document in Firestore
    const userData: User = {
      uid: firebaseUser.uid,
      email: firebaseUser.email!,
      displayName,
      photoURL: firebaseUser.photoURL || undefined,
      level: 'beginner',
      favoriteGenres: [],
      createdAt: Timestamp.now(),
      lastActive: Timestamp.now(),
    };

    await setDoc(doc(db, 'users', firebaseUser.uid), userData);

    return userData;
  } catch (error: any) {
    console.error("Firebase Registration Error Code:", error.code);
    console.error("Firebase Registration Error Message:", error.message);
    
    // Friendly error messages
    if (error.code === 'auth/configuration-not-found') {
      throw new Error('❌ Firebase Authentication chưa được cấu hình! Vui lòng xem FIREBASE_SETUP_URGENT.md để setup.');
    }
    
    if (error.code === 'auth/email-already-in-use') {
      throw new Error('Email này đã được đăng ký. Vui lòng đăng nhập hoặc sử dụng email khác.');
    }
    
    if (error.code === 'auth/weak-password') {
      throw new Error('Mật khẩu quá yếu. Vui lòng sử dụng ít nhất 6 ký tự.');
    }
    
    if (error.code === 'auth/invalid-email') {
      throw new Error('Email không hợp lệ.');
    }
    
    // Firestore error
    if (error.message && error.message.includes('Missing or insufficient permissions')) {
      throw new Error('❌ Firestore Database chưa được tạo! Vui lòng xem FIRESTORE_SETUP.md để setup.');
    }
    
    throw new Error(`${error.code}: ${error.message}`);
  }
};

// Login user
export const loginUser = async (email: string, password: string): Promise<User> => {
  if (!auth || !db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const firebaseUser = userCredential.user;

    // Update last active
    await updateDoc(doc(db, 'users', firebaseUser.uid), {
      lastActive: Timestamp.now(),
    });

    // Get user data from Firestore
    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
    return userDoc.data() as User;
  } catch (error: any) {
    // Friendly error messages for login
    if (error.code === 'auth/user-not-found') {
      throw new Error('Email chưa được đăng ký. Vui lòng đăng ký trước.');
    }
    
    if (error.code === 'auth/wrong-password') {
      throw new Error('Mật khẩu không đúng. Vui lòng thử lại.');
    }
    
    if (error.code === 'auth/invalid-email') {
      throw new Error('Email không hợp lệ.');
    }
    
    if (error.code === 'auth/user-disabled') {
      throw new Error('Tài khoản này đã bị vô hiệu hóa.');
    }
    
    throw new Error(error.message);
  }
};

// Login with Google
export const loginWithGoogle = async (): Promise<User> => {
  if (!auth || !db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const firebaseUser = result.user;

    // Check if user exists
    const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));

    if (!userDoc.exists()) {
      // Create new user document
      const userData: User = {
        uid: firebaseUser.uid,
        email: firebaseUser.email!,
        displayName: firebaseUser.displayName || 'User',
        photoURL: firebaseUser.photoURL || undefined,
        level: 'beginner',
        favoriteGenres: [],
        createdAt: Timestamp.now(),
        lastActive: Timestamp.now(),
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), userData);
      return userData;
    }

    // Update last active
    await updateDoc(doc(db, 'users', firebaseUser.uid), {
      lastActive: Timestamp.now(),
    });

    return userDoc.data() as User;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Logout user
export const logoutUser = async (): Promise<void> => {
  if (!auth) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await signOut(auth);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Get current user data
export const getCurrentUserData = async (uid: string): Promise<User | null> => {
  if (!db) {
    return null;
  }
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data() as User;
    }
    return null;
  } catch (error: any) {
    console.error('Error getting user data:', error);
    return null;
  }
};

// Update user profile
export const updateUserProfile = async (
  uid: string,
  data: Partial<User>
): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      lastActive: Timestamp.now(),
    });
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Reset password
export const resetPassword = async (email: string): Promise<void> => {
  if (!auth) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Update user role (for admin)
export const updateUserRole = async (uid: string, role: 'user' | 'admin'): Promise<void> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const userRef = doc(db, 'users', uid);
    await updateDoc(userRef, { role });
  } catch (error: any) {
    throw new Error(error.message);
  }
};



// Get all users (for admin)
export const getAllUsers = async (): Promise<User[]> => {
  if (!db) {
    throw new Error('Firebase is not initialized.');
  }
  try {
    const usersCollection = collection(db, 'users');
    const userSnapshot = await getDocs(usersCollection);
    const userList = userSnapshot.docs.map(doc => ({ ...doc.data(), uid: doc.id } as User));
    return userList;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
