import React from 'react';
import { User, LogOut } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="h-16 bg-white border-b-2 border-[#074C3C] px-6 flex items-center justify-between sticky top-0 z-30">
      <h1 className="text-2xl font-bold text-black">Sunio</h1>
      
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <User className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <LogOut className="w-5 h-5 text-gray-700" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
