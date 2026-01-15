import type { Wish, CreateWishDto } from '../types/wish';

interface Pagination {
    first: number,
    prev: number,
    next: number,
    last: number,
    pages: number,
    items: number,
    data: Wish[]
}

const API_URL = 'http://localhost:3000/wishes';

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`API ERROR: ${response.statusText}`);
    }
    return response.json();
}

// get request that returns paginated wishes, sorted by creation date in a particular order 
export const getWishes = async (
    page: number = 1,
    limit: number = 12,
    // sortBy: string = 'createdAt',
    priceOrder: '' | '-' = '-',
    createdAtOrder: '' | '-' = '-',
): Promise<Pagination> => {
    const response = await fetch(`${API_URL}?_page=${page}&_per_page=${limit}&_sort=${priceOrder}price,${createdAtOrder}createdAt`)
    return handleResponse<Pagination>(response);
};

// create a new wish
export const createWish = async (wishData: CreateWishDto): Promise<Wish> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...wishData,
            createdAt: new Date().toISOString(),
        }),
    });
    return handleResponse<Wish>(response);
};

// edit a wish
export const updateWish = async (id: string, wishData: Partial<CreateWishDto>): Promise<Wish> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wishData),
    });
    return handleResponse<Wish>(response);
};

// delete a wish
export const deleteWish = async (id: string): Promise<void> => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) {
        throw new Error("Deletion failed");
    }
    return handleResponse<void>(response);
};