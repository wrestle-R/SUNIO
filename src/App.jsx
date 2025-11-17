import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Trading from './pages/Trading';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'portfolio':
        return <Portfolio />;
      case 'profile':
        return <Profile />;
      case 'chat':
        return <Chat />;
      case 'trading':
        return <Trading />;
      default:
        return <Home />;
    }
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-white">
      <Layout currentPage={currentPage} onNavigate={handleNavigate}>
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </Layout>
    </div>
  );
}

export default App;
