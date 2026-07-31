import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Navbar } from '../common/Navbar';
import { Footer } from '../common/Footer';

export const DashboardLayout = ({ children, sidebar }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? 'w-64' : 'w-0'
          } bg-white border-r border-gray-200 overflow-y-auto transition-all duration-300 hidden lg:block`}
        >
          {sidebar}
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};
