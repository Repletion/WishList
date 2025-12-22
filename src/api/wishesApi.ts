import type { Wish, CreateWishDto } from '../types/wish';

const API_URL = 'http://localhost:3000/wishes';

async function handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
        throw new Error(`API ERROR: ${response.statusText}`);
    }
    return response.json();
}

// get request that returns all wishes, sorted by creation date in a particular order 
export const getWishes = async (sortBy: string = 'createdAt', order: '' | '-' = '-'): Promise<Wish[]> => {
    const response = await fetch(`${API_URL}?_sort=${order}${sortBy}`);
    // `http://localhost:3000/wishes?_sort=createdAt&_order=desc`
    return handleResponse<Wish[]>(response);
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
    //   if (!response.ok) {
    //     throw new Error('Не вдалося видалити елемент');
    //   }
    return handleResponse<void>(response);
};