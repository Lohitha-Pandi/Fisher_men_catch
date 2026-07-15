import React, { useState } from 'react';
import { DashboardProvider } from './context/DashboardContext';
import Sidebar from './components/Sidebar';
import StockReport from './pages/StockReport';
import SalesReport from './pages/SalesReport';
import CashHandover from './pages/CashHandover';
import PastReports from './pages/PastReports';
import ProductMaster from './pages/ProductMaster';
import EmployeeManagement from './pages/EmployeeManagement';
import Attendance from './pages/Attendance';
import Settings from './pages/Settings';

export default function App() {
  // Default landing page is Daily Stock Report
  const [activeTab, setActiveTab] = useState('stock');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'stock':
        return <StockReport />;
      case 'sales':
        return <SalesReport />;
      case 'cash':
        return <CashHandover />;
      case 'history':
        return <PastReports />;
      case 'products':
        return <ProductMaster />;
      case 'employees':
        return <EmployeeManagement />;
      case 'attendance':
        return <Attendance />;
      case 'settings':
        return <Settings />;
      default:
        return <StockReport />;
    }
  };

  return (
    <DashboardProvider>
      <div className="flex min-h-screen bg-customGray print:bg-white text-gray-800 font-poppins">
        
        {/* Left Sidebar Navigation */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
          
          {/* Workspace Body */}
          <main className="flex-grow px-3 sm:px-6 lg:px-8 py-4 md:py-6 overflow-y-auto">
            {renderActiveTab()}
          </main>

          {/* Footer */}
          <footer className="no-print bg-white border-t border-gray-200 mt-4 py-3 text-center text-[11px] text-gray-400 font-semibold uppercase tracking-wider shrink-0">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
              <span>Prepared By: Store Manager | Fishermen Catch</span>
              <span>&copy; {new Date().getFullYear()} Fishermen Catch. All Rights Reserved.</span>
            </div>
          </footer>

        </div>

      </div>
    </DashboardProvider>
  );
}
