import React from 'react';
import { motion } from 'framer-motion';
import MainSidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children, currentPage, onNavigate }) => {
  return (
    <div className="min-h-screen bg-white flex">
      <MainSidebar currentPage={currentPage} onNavigate={onNavigate} />
      
      <div className="flex-1 flex flex-col">
        <Navbar />
        
        <motion.main
          key={currentPage}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-6 overflow-auto"
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default Layout;
