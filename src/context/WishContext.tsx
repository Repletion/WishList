import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Wish, CreateWishDto } from '../types/wish';
import * as wishesApi from '../api/wishesApi';
import { useApi } from '../hooks/useApi';
import Snackbar from '../components/SnackBar';

interface WishContextType {
    wishes: Wish[];
    isLoading: boolean;
    error: string | null;
    // methods
    loadWishes: (sortBy?: string, order?: '' | '-') => Promise<void>;
    addWish: (data: CreateWishDto) => Promise<void>;
    updateWish: (id: string, data: Partial<CreateWishDto>) => Promise<void>;
    removeWish: (id: string) => Promise<void>;
}

const WishContext = createContext<WishContextType | undefined>(undefined);

export const WishProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [wishes, setWishes] = useState<Wish[]>([]);

    // use our universal API hook
    const { request, isLoading, error, status } = useApi<any>();

    const loadWishes = useCallback(async (sortBy = 'createdAt', order: '' | '-' = '-') => {
        const data = await request(() => wishesApi.getWishes(sortBy, order));
        if (data) setWishes(data);
    }, [request]);

    const addWish = async (data: CreateWishDto) => {
        const newWish = await request(() => wishesApi.createWish(data), "Wish added!");
        if (newWish) setWishes(prev => [newWish, ...prev]);
    };

    const updateWish = async (id: string, data: Partial<CreateWishDto>) => {
        // using our universal request
        const updated = await (request(() => wishesApi.updateWish(id, data), "Changes saved!") as Promise<Wish>);

        if (updated) {
            // refresh state
            setWishes((prev) => prev.map((w) => (w.id === id ? updated : w)));
        }
    }

    const removeWish = async (id: string) => {
        await request(() => wishesApi.deleteWish(id), "Wish Deleted");
        setWishes(prev => prev.filter(w => w.id !== id));
    };

    useEffect(() => {
        loadWishes();
    }, [loadWishes]);

    return (
        <WishContext.Provider value={{ wishes, isLoading, error, loadWishes, addWish, updateWish, removeWish }}>
            {children}
            {status && <Snackbar status={status} />}
        </WishContext.Provider>
    );
};

export const useWishes = () => {
    const context = useContext(WishContext);
    if (!context) throw new Error('useWishes must be used within WishProvider');
    return context;
};