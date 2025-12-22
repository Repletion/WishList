import React from 'react';
import type { Wish } from '../types/wish';

interface WishCardProps {
    wish: Wish;
    onEdit: () => void;
    onDelete: () => void;
    onDetails: () => void;
}

const WishCard: React.FC<WishCardProps> = ({ wish, onEdit, onDelete, onDetails }) => {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('uk-UA');
    };

    return (
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col border-fuchsia-300 border-4">

            <div className="relative h-48 overflow-hidden">
                <img
                    src={wish.image || 'https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80'}
                    alt={wish.title}
                    className="w-full h-full object-contain"
                />

                <div className="absolute top-2 right-2 bg-emerald-50 px-3 py-1 rounded-full shadow text-sm font-bold text-green-600">
                    ${wish.price}
                </div>
            </div>

            {/* components */}
            <div className="p-5 grow">
                <h3 className="text-xl font-semibold text-gray-800 mb-2 truncate">
                    {wish.title}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                    {wish.description}
                </p>
                <div className="text-xs text-gray-400 mt-auto">
                    Created at: {formatDate(wish.createdAt)}
                </div>
            </div>

            {/* buttons */}
            <div className="p-4 border-t border-gray-50 bg-gray-50 flex justify-between gap-2">
                {/* details */}
                <button
                    className="flex-1 p-2 text-sm font-medium text-cyan-700 bg-white border border-blue-100 rounded-lg hover:bg-blue-50 transition-colors"
                    onClick={onDetails}
                >
                    <span className="flex items-center justify-evenly">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg> DETAILS
                    </span>
                </button>
                {/* edit */}
                <button
                    onClick={onEdit}
                    className="p-2 text-amber-500 hover:bg-amber-50 rounded-lg transition-colors border border-transparent hover:border-amber-100"
                    title="Редагувати"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                </button>
                {/* delete */}
                <button
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    onClick={onDelete}
                    title="Delete"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default WishCard;