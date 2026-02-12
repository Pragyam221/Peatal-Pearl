import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface OrderProduct {
    id: number;
    name: string;
    price: string;
    quantity: number;
    selectedSize?: string;
}

export interface Order {
    id: string;
    date: string;
    status: 'Tracking' | 'Delivered' | 'Cancelled';
    total: number;
    items: OrderProduct[];
    paymentMethod: string;
}

interface OrderContextType {
    orders: Order[];
    addOrder: (order: Order) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>([
        {
            id: 'ORD-7742',
            date: 'Feb 10, 2026',
            status: 'Tracking',
            total: 34.00,
            paymentMethod: 'Credit Card',
            items: [
                { id: 1, name: 'Santal 33', price: '$17.00', quantity: 2, selectedSize: '50ml' }
            ]
        }
    ]);

    const addOrder = (order: Order) => {
        setOrders(prev => [order, ...prev]);
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder }}>
            {children}
        </OrderContext.Provider>
    );
};

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) throw new Error('useOrders must be used within an OrderProvider');
    return context;
};
