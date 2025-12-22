import React from 'react';
import type { ApiStatus } from '../hooks/useApi';

interface SnackbarProps {
    status: NonNullable<ApiStatus>;
}

const Snackbar: React.FC<SnackbarProps> = ({ status }) => {
    const isSuccess = status.type === 'success';

    return (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold animate-slideIn border border-white/10 backdrop-blur-md transition-all
            ${isSuccess ? 'bg-green-600/90' : 'bg-red-600/90'}`}>
            <p>{status.msg}</p>
        </div>
    );
};

export default Snackbar;