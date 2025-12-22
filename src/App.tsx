import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import WishPage from './components/WishPage';
import backgroundImage from './assets/bg-main2.jpg';

const App: React.FC = () => {
  // storage for current page
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'details'>('dashboard');
  // storage for selected wish ID
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // go to wish page
  const navigateToDetails = (id: string) => {
    setSelectedId(id);
    setCurrentPage('details');
  };

  // go to dashboard
  const navigateToDashboard = () => {
    setSelectedId(null);
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed w-full min-w-80"
      style={{ backgroundImage: `url(${backgroundImage})` }}>
      <main className="container mx-auto px-4 py-8">
        <div className="min-h-screen">
          {currentPage === 'dashboard' ? (
            <Dashboard onWishClick={navigateToDetails} />
          ) : (
            <WishPage wishId={selectedId!} onBack={navigateToDashboard} />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
