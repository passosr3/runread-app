'use client';

import Loading from '@/app/loading';
import { pb } from '@/lib/pocketbase';
import { getUser, type User } from '@/lib/data-service';
import type { AuthModel } from '@/lib/types';
import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface AuthContextType {
    user: User | null;
    token: string;
    login: (email: string, pass: string) => Promise<any>;
    logout: () => void;
    loading: boolean;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string>('');
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async () => {
        if (pb.authStore.isValid && pb.authStore.model) {
            const fullUser = await getUser(pb.authStore.model.id);
            setUser(fullUser);
        }
    }, []);

    useEffect(() => {
        // This function runs when the provider mounts
        async function checkUser() {
            if (pb.authStore.isValid && pb.authStore.model) {
                setToken(pb.authStore.token);
                await refreshUser();
            }
            setLoading(false);
        }

        checkUser();

        // Subscribe to auth changes
        const unsubscribe = pb.authStore.onChange((newToken, newModel) => {
            setToken(newToken);
            if (newModel) {
                 getUser(newModel.id).then(setUser);
            } else {
                setUser(null);
            }
        }, true);

        return () => {
            unsubscribe();
        };
    }, [refreshUser]);

    const login = async (email: string, pass: string) => {
        setLoading(true);
        try {
            const authData = await pb.collection('users').authWithPassword(email, pass);
            setToken(authData.token);
            const fullUser = await getUser(authData.record.id);
            setUser(fullUser);
            return authData;
        } catch (error) {
            console.error("Login failed:", error);
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        pb.authStore.clear();
        setUser(null);
        setToken('');
    };

    const value = {
        user,
        token,
        login,
        logout,
        loading,
        refreshUser
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
