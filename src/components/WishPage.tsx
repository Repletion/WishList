import React, { useState } from 'react';
import { useWishes } from '../context/WishContext';
import Modal from './Modal';
import WishForm from './WishForm';

interface WishPageProps {
    wishId: string;
    onBack: () => void;
}

const WishPage: React.FC<WishPageProps> = ({ wishId, onBack }) => {
    const { wishes, removeWish } = useWishes();

    // modal windows states
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    // match wish by ID
    const wish = wishes.find((w) => w.id === wishId);

    // if no wish found (after delete or failure)
    if (!wish) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <h2 className="text-2xl font-bold mb-4">Wish is not found</h2>
                <button
                    onClick={onBack}
                    className="bg-white/20 hover:bg-white/30 px-6 py-2 rounded-lg backdrop-blur-md transition-all"
                >
                    Back to Dash
                </button>
            </div>
        );
    }

    const handleDelete = async () => {
        await removeWish(wish.id);
        setIsDeleteModalOpen(false);
        onBack(); // go to dashboard
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 animate-fadeIn">
            {/* "Back" button */}
            <button
                onClick={onBack}
                className="inline-flex items-center text-fuchsia-900 bg-fuchsia-300
                 hover:text-white mb-8 transition-colors group text-lg font-medium rounded-xl px-3"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
            </button>

            {/* Main info block */}
            <main className="bg-white rounded-4xl shadow-2xl overflow-hidden border border-white/20">
                <div className="flex flex-col lg:flex-row">

                    {/* Image block */}
                    <div className="lg:w-1/2 relative h-87.5 lg:h-125">
                        <img
                            src={wish.image || "https://img.freepik.com/free-vector/illustration-gallery-icon_53876-27002.jpg?semt=ais_hybrid&w=740&q=80"}
                            alt={wish.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md px-5 py-2 rounded-2xl shadow-xl border border-gray-100">
                            <span className="text-3xl font-black text-green-600">
                                <span className="text-lg font-bold">${wish.price}</span>
                            </span>
                        </div>
                    </div>

                    {/* Text content */}
                    <div className="lg:w-1/2 p-8 lg:p-14 flex flex-col">
                        <div className="mb-auto">
                            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                                {wish.title}
                            </h1>
                            <div className="w-auto h-2 bg-purple-400 rounded-full mb-8"></div>
                            <p className="text-gray-600 text-xl leading-relaxed whitespace-pre-wrap italic">
                                {wish.description || "Description is missing..."}
                            </p>
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between text-gray-400">
                            <div className="flex items-center">
                                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                {new Date(wish.createdAt).toLocaleDateString('uk-UA')}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Footer */}
                <footer className="bg-gray-50/80 px-8 py-6 border-t border-gray-100 flex flex-wrap justify-end gap-4">
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="flex items-center px-8 py-3 bg-white border border-amber-200 text-amber-600 font-bold rounded-xl hover:bg-amber-50 hover:shadow-md transition-all active:scale-95"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit
                    </button>

                    <button
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="flex items-center px-8 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 hover:shadow-lg shadow-red-200 transition-all active:scale-95"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete
                    </button>
                </footer>
            </main>

            {/* Modal Windows */}

            {/* Edit Modal */}
            <Modal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                title="Edit Your Wish"
            >
                <WishForm
                    initialData={wish}
                    onSuccess={() => setIsEditModalOpen(false)}
                />
            </Modal>

            {/* Delete Modal */}
            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Your Wish?"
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
                            onClick={handleDelete}
                            className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors shadow-sm"
                        >
                            Yes, delete
                        </button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default WishPage;