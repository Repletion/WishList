import { useState, useCallback } from 'react';

export type ApiStatus = { msg: string; type: 'success' | 'error' } | null;

// using a generic so that hook knows which data type to return
export const useApi = <T>() => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [status, setStatus] = useState<ApiStatus>(null);

    const request = useCallback(async (
        serviceMethod: () => Promise<T>,
        successMessage?: string
    ): Promise<T | null> => {
        setIsLoading(true);
        setError(null);
        setStatus(null);

        if (successMessage) {
            setStatus(null);
        }

        try {
            const result = await serviceMethod();

            if (successMessage) {
                console.log("Setting status success"); // Додай цей лог
                setStatus({ msg: successMessage, type: 'success' });
                setTimeout(
                    () => {
                        console.log("Timeout triggered - clearing status");
                        setStatus(null);
                    }, 5000);
            }

            return result;
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Something went wrong';
            setError(message);
            setStatus({ msg: message, type: 'error' });
            setTimeout(() => setStatus(null), 3000);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { request, isLoading, error, status };
};