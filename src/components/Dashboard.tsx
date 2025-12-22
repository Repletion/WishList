import React, { useState } from 'react';
import { useWishes } from '../context/WishContext';
import type { Wish } from '../types/wish';
import WishCard from './WishCard';
import ActionBar from './ActionBar';
import Modal from './Modal';
import WishForm from './WishForm';

interface DashboardProps {
    onWishClick: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onWishClick }) => {
    const { wishes, isLoading, error, removeWish, hasMore, loadMore } = useWishes();

    const [isModalOpen, setIsModalOpen] = useState(false);

    // If null - we create new wish
    const [selectedWish, setSelectedWish] = useState<Wish | null>(null);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const [wishToDelete, setWishToDelete] = useState<string | null>(null);

    const handleOpenAdd = () => {
        setSelectedWish(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (wish: Wish) => {
        setSelectedWish(wish);
        setIsModalOpen(true);
    };

    const handleClose = () => {
        setIsModalOpen(false);
        setSelectedWish(null);
    };

    const handleOpenDelete = (id: string) => {
        setWishToDelete(id);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (wishToDelete) {
            await removeWish(wishToDelete);
            setIsDeleteModalOpen(false);
            setWishToDelete(null);
        }
    };
    return (
        <div className="py-4">
            <ActionBar onAddClick={handleOpenAdd} />
            <div className="flex justify-center w-auto">
                {/* List of cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-max">
                    {
                        wishes.map((wish) => (
                            <WishCard
                                key={wish.id}
                                wish={wish}
                                onEdit={() => handleOpenEdit(wish)}
                                onDelete={() => handleOpenDelete(wish.id)}
                                onDetails={() => onWishClick(wish.id)}
                            />
                        ))
                    }
                </div>
            </div>
            {/* Pagination Button */}
            <div className="mt-16 flex flex-col items-center justify-center gap-4">
                {hasMore ? (
                    <button
                        onClick={loadMore}
                        disabled={isLoading}
                        className={`
                            px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-lg
                            ${isLoading
                                ? 'bg-gray-300 cursor-not-allowed scale-95'
                                : 'bg-fuchsia-600 text-white hover:bg-fuchsia-700 hover:shadow-fuchsia-200 active:scale-95'}
                        `}
                    >
                        {isLoading ? (
                            <div className="flex items-center gap-3">
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Loading...
                            </div>
                        ) : (
                            'Show More Wishes'
                        )}
                    </button>
                ) : (
                    /* Повідомлення, коли товарів більше немає */
                    wishes.length > 0 && (
                        <p className="text-gray-400 italic bg-gray-50 px-6 py-2 rounded-full border border-gray-100">
                        </p>
                    )
                )}
            </div>
            {/* Modal component: Add/Edit*/}
            <Modal
                isOpen={isModalOpen}
                onClose={handleClose}
                title={selectedWish ? "Edit Your Wish" : "Add Your Wish"}
            >
                <WishForm
                    initialData={selectedWish || undefined}
                    onSuccess={handleClose}
                />
            </Modal>

            {/* Modal component: Delete */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete your wish?"
            >
                <div className="space-y-6">
                    <div className="flex items-center gap-4 text-amber-600 bg-amber-50 p-4 rounded-lg">
                        <p className="text-sm">
                            Are you sure you want to delete this wish? This cannot be reverted.
                        </p>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            onClick={() => setIsDeleteModalOpen(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={confirmDelete}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm"
                        >
                            Yes, delete
                        </button>
                    </div>
                </div>
            </Modal>

            {isLoading && <div className="text-center py-20 text-blue-600">Loading...</div>}
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center mb-6 border border-red-100">
                    {error}
                </div>
            )}
            {!isLoading && wishes.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    Your Wishlist is empty
                </div>
            )}
        </div>
    );
};

export default Dashboard;