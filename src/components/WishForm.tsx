import React, { useState } from 'react';
import { useWishes } from '../context/WishContext';
import type { Wish, CreateWishDto } from '../types/wish';

interface WishFormProps {
    initialData?: Wish; // if wish exists - edit
    onSuccess: () => void; // close on success
}

const WishForm: React.FC<WishFormProps> = ({ initialData, onSuccess }) => {
    const { addWish, updateWish } = useWishes();

    const [formData, setFormData] = useState<CreateWishDto>({
        title: initialData?.title || '',
        description: initialData?.description || '',
        price: initialData?.price || 0,
        image: initialData?.image || '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        console.log("STOP RIGHT THERE!");
        // debugger; // Це зупинить виконання коду в браузері, щоб ти міг подивитись, що в консолі
        setIsSubmitting(true);

        try {
            if (initialData) {
                await updateWish(initialData.id, formData);
            } else {
                await addWish(formData);
            }
            onSuccess(); // close modal
        } catch (error) {
            console.error('Error while saving:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    placeholder="Example: Laptop"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700">Опис</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    rows={3}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Price($)</label>
                    <input
                        required
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Image URL</label>
                    <input
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                        placeholder="https://..."
                    />
                </div>
            </div>

            <div className="pt-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full  bg-cyan-600 hover:bg-cyan-800 text-white py-2 px-4 rounded-md transition-colors disabled:bg-cyan-300"
                >
                    {isSubmitting ? 'Saving...' : initialData ? 'Update' : 'Add'}
                </button>
            </div>
        </form>
    );
};

export default WishForm;