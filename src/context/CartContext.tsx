import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface CartItem {
    id: number;
    name: string;
    price: string;
    image: string;
    quantity: number;
    selectedSize?: string;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: any) => void;
    removeFromCart: (id: number, size?: string) => void;
    updateQuantity: (id: number, delta: number, size?: string) => void;
    clearCart: () => void;
    total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: any) => {
        setCart((prev) => {
            const existing = prev.find(
                (item) => item.id === product.id && item.selectedSize === product.selectedSize
            );
            if (existing) {
                return prev.map((item) =>
                    (item.id === product.id && item.selectedSize === product.selectedSize)
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (id: number, size?: string) => {
        setCart((prev) => prev.filter((item) => !(item.id === id && item.selectedSize === size)));
    };

    const updateQuantity = (id: number, delta: number, size?: string) => {
        setCart((prev) =>
            prev.map((item) =>
                (item.id === id && item.selectedSize === size)
                    ? { ...item, quantity: Math.max(1, item.quantity + delta) }
                    : item
            )
        );
    };

    const total = cart.reduce((acc, item) => {
        const priceNum = parseFloat(item.price.replace('$', ''));
        return acc + priceNum * item.quantity;
    }, 0);

    const clearCart = () => setCart([]);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, total }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within a CartProvider');
    return context;
};
