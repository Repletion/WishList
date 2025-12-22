import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Wish, CreateWishDto } from '../types/wish';
import * as wishesApi from '../api/wishesApi';
import { useApi } from '../hooks/useApi';
import Snackbar from '../components/SnackBar';

interface WishContextType {
    wishes: Wish[];
    isLoading: boolean;
    error: string | null;
    hasMore: boolean;
    loadMore: () => Promise<void>;
    // methods
    addWish: (data: CreateWishDto) => Promise<void>;
    updateWish: (id: string, data: Partial<CreateWishDto>) => Promise<void>;
    removeWish: (id: string) => Promise<void>;
    handleSort: (sortBy: string, order: '' | '-') => Promise<void>;
}

const WishContext = createContext<WishContextType | undefined>(undefined);

export const WishProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [wishes, setWishes] = useState<Wish[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const LIMIT = 10;
    const [sortConfig, setSortConfig] = useState({ sortBy: 'createdAt', order: '-' as '' | '-' });

    // use our universal API hook
    const { request, isLoading, error, status } = useApi<any>();

    const fetchWishes = useCallback(async (pageNum: number, isAppending: boolean, sortBy: string, order: '' | '-') => {
        const response = await request(() => wishesApi.getWishes(pageNum, LIMIT, sortBy, order));
        const data = response.data


        if (data) {

            setWishes(prev => {
                if (!isAppending) return data;

                const existingIds = new Set(prev.map((item: Wish) => item.id));
                const uniqueNewItems = data.filter((item: Wish) => !existingIds.has(item.id));

                return [...prev, ...uniqueNewItems];
            });
            setHasMore(data.length === LIMIT);
            setPage(prev => isAppending ? prev + 1 : 2)
        } else {
            setWishes(prev => {
                if (!isAppending) return response;

                const existingIds = new Set(prev.map((item: Wish) => item.id));
                const uniqueNewItems = response.filter((item: Wish) => !existingIds.has(item.id));

                return [...prev, ...uniqueNewItems];
            });
            setHasMore(response.length === LIMIT);
            setPage(prev => isAppending ? prev + 1 : 2)
        }
    }, [request]);

    const handleSort = async (sortBy: string, order: '' | '-') => {
        setSortConfig({ sortBy, order });
        // reset to page 1 and overwrite the list
        await fetchWishes(1, false, sortBy, order);
    };

    const loadMore = async () => {
        // continue with current sort settings and append
        await fetchWishes(page, true, sortConfig.sortBy, sortConfig.order);
    };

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
        fetchWishes(1, false, sortConfig.sortBy, sortConfig.order);
    }, [fetchWishes, sortConfig]);

    return (
        <WishContext.Provider value={{
            wishes,
            isLoading,
            error,
            addWish,
            updateWish,
            removeWish,
            handleSort,
            loadMore,
            hasMore
        }}>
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