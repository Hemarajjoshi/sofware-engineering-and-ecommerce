import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

interface AuthContextType {
    user: any;
    isAuthenticated: boolean;
    login: (credentials: any) => Promise<void>;
    logout: () => void;
    register: (userData: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        const initAuth = async () => {
            const token = localStorage.getItem('accessToken');
            if (token) {
                try {
                    const response = await authService.getCurrentUser();
                    setUser(response.data);
                    setIsAuthenticated(true);
                } catch (error) {
                    console.error('Failed to fetch user', error);
                    localStorage.removeItem('accessToken');
                    localStorage.removeItem('refreshToken');
                }
            }
        };
        initAuth();
    }, []);

    const login = async (credentials: any) => {
        try {
            await authService.login(credentials);
            const userResponse = await authService.getCurrentUser();
            setIsAuthenticated(true);
            setUser(userResponse.data);
        } catch (error) {
            console.error('Login failed', error);
            throw error;
        }
    };

    const register = async (userData: any) => {
        try {
            await authService.register(userData);
            // Auto login after registration
            await login({ username: userData.username, password: userData.password });
        } catch (error) {
            console.error('Registration failed', error);
            throw error;
        }
    };

    const logout = () => {
        authService.logout();
        setIsAuthenticated(false);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
