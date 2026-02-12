import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface User {
    name: string;
    email: string;
    membership: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string) => void;
    logout: () => void;
    signup: (userData: User) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>({
        name: "Tiffany Anderson",
        email: "tiffany@example.com",
        membership: "Gold Member"
    });
    const [isAuthenticated, setIsAuthenticated] = useState(true);

    const login = (email: string) => {
        setUser({ name: "Tiffany Anderson", email, membership: "Gold Member" });
        setIsAuthenticated(true);
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    const signup = (userData: User) => {
        setUser(userData);
        setIsAuthenticated(true);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, logout, signup }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
