import React, { createContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
    onAuthStateChanged,
    signInWithRedirect,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    updateProfile
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

interface AuthContextType {
    currentUser: User | null;
    loading: boolean;
    loginWithGoogle: () => Promise<void>;
    loginWithEmail: (email: string, pass: string) => Promise<void>;
    signUpWithEmail: (email: string, pass: string, name: string) => Promise<void>;
    logout: () => Promise<void>;
    isMock: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const isFirebaseConfigured = () => {
    try {
        const config = (auth as any).app.options;
        return config && config.apiKey && config.apiKey !== "YOUR_API_KEY";
    } catch {
        return false;
    }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [isMock, setIsMock] = useState(false);

    useEffect(() => {
        const configured = isFirebaseConfigured();

        if (configured) {
            setIsMock(false);
            const unsubscribe = onAuthStateChanged(auth, (user: User | null) => {
                setCurrentUser(user);
                setLoading(false);
            });
            return unsubscribe;
        } else {
            const savedUser = localStorage.getItem('mock_user');
            if (savedUser) {
                setCurrentUser(JSON.parse(savedUser));
            }
            setIsMock(true);
            setLoading(false);
        }
    }, []);

    const loginWithGoogle = async () => {
        if (isMock) {
            const mockUser = {
                uid: 'mock-user-123',
                displayName: 'Maniratna',
                email: 'maniratna@example.com',
                photoURL: null,
                emailVerified: true,
            } as any;
            setCurrentUser(mockUser);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return;
        }
        await signInWithRedirect(auth, googleProvider);
    };

    const loginWithEmail = async (email: string, pass: string) => {
        if (isMock) {
            const mockUser = {
                uid: 'mock-user-123',
                displayName: email.split('@')[0],
                email: email,
                photoURL: null,
            } as any;
            setCurrentUser(mockUser);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return;
        }
        await signInWithEmailAndPassword(auth, email, pass);
    };

    const signUpWithEmail = async (email: string, pass: string, name: string) => {
        if (isMock) {
            const mockUser = {
                uid: 'mock-user-' + Date.now(),
                displayName: name,
                email: email,
                photoURL: null,
            } as any;
            setCurrentUser(mockUser);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return;
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
        await updateProfile(userCredential.user, { displayName: name });
        setCurrentUser({ ...userCredential.user, displayName: name });
    };

    const logout = async () => {
        setCurrentUser(null);
        localStorage.removeItem('mock_user');
        if (!isMock) {
            await signOut(auth);
        }
    };

    return (
        <AuthContext.Provider value={{ currentUser, loading, loginWithGoogle, loginWithEmail, signUpWithEmail, logout, isMock }}>
            {children}
        </AuthContext.Provider>
    );
};
