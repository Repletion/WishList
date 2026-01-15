import React, { useState } from 'react';
import { useWishes } from '../context/WishContext';

interface ActionBarProps {
    onAddClick: () => void;
}

const ActionBar: React.FC<ActionBarProps> = ({ onAddClick }) => {
    const { handleSort } = useWishes();
    const [priceSort, setPriceSort] = useState<'' | '-'>('');
    const [dateSort, setDateSort] = useState<'' | '-'>('-');

    // function for sort handling
    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {

        const id = e.target.id

        // SPLIT

        // const [sortBy, direction] = value.split('-') as [string, 'asc' | 'desc'];
        // // assign order and load wishes
        // if (direction == "asc") {
        //     const order = '';
        //     handleSort(sortBy, order);
        // } else {
        //     const order = '-';
        //     handleSort(sortBy, order);
        // }

        if (id == "sortPrice") {
            e.target.value == '' ? setPriceSort('') : setPriceSort('-');
            console.log("Price Sort Changed")
            console.log("pricesort:", priceSort)
            console.log("datesort:", dateSort)
            handleSort(priceSort, dateSort)
        } else {
            e.target.value == '' ? setDateSort('') : setDateSort('-');
            console.log("Date Sort Changed")
            console.log("pricesort:", priceSort)
            console.log("datesort:", dateSort)
            handleSort(priceSort, dateSort)
        }

    };

    return (
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div>
                <h2 className="text-3xl font-bold text-fuchsia-700 text-shadow-sm text-shadow-fuchsia-200">My Wishes</h2>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">

                <div className="flex items-center gap-2">
                    <label htmlFor="sortPrice" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                        Price:
                    </label>
                    <select
                        id="sortPrice"
                        onChange={handleSortChange}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none"
                    >
                        <option value='-'>Cheapest first</option>
                        <option value=''>Expensive first</option>
                    </select>
                    <label htmlFor="sortDate" className="text-sm font-medium text-gray-700 whitespace-nowrap">
                        Date:
                    </label>
                    <select
                        id="sortDate"
                        onChange={handleSortChange}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5 outline-none"
                    >
                        <option value="-">Newest first</option>
                        <option value="">Oldest first</option>
                    </select>
                </div>

                <button type="button"
                    onClick={onAddClick}
                    className="flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-800 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    ADD
                </button>
            </div>
        </div>
    );
};

export default ActionBar;