import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Settings as SettingsIcon, AlertTriangle, ShieldCheck, RefreshCw } from 'lucide-react';

export default function Settings() {
  const { metadata, updateMetadataField } = useDashboard();

  const handleWipeDatabase = () => {
    if (window.confirm("WARNING: Wiping the database will clear all saved daily reports, employee directories, and inventory logs from your browser. This cannot be undone! Are you sure?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200">
      
      {/* Page Title */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">System Settings</h2>
        <p className="text-[15px] text-gray-500 mt-1">Configure global store ERP settings, default values, and perform local backup maintenance.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] font-semibold text-gray-700">
        
        {/* Left Side: Store Settings */}
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 space-y-4">
          <h3 className="font-bold text-[18px] text-primary pb-3 border-b flex items-center gap-2">
            <SettingsIcon size={18} /> Default Reporting Details
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-gray-600 mb-1">Company / Store Name</label>
              <input
                type="text"
                value={metadata.storeName}
                onChange={(e) => updateMetadataField('storeName', e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-primary bg-white text-[15px] font-bold"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Default Preparer (e.g. Store Manager)</label>
              <input
                type="text"
                value={metadata.preparedBy}
                onChange={(e) => updateMetadataField('preparedBy', e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-primary bg-white text-[15px]"
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Default Inspector (e.g. Area Supervisor)</label>
              <input
                type="text"
                value={metadata.checkedBy}
                onChange={(e) => updateMetadataField('checkedBy', e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-primary bg-white text-[15px]"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Operations Safety / Wipe */}
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-[18px] text-red-600 pb-3 border-b flex items-center gap-2">
              <AlertTriangle size={18} /> ERP Database Maintenance
            </h3>

            <div className="my-6 bg-red-50 border border-red-200 text-red-800 text-xs p-4 rounded-xl flex items-start gap-3">
              <AlertTriangle size={24} className="shrink-0 text-red-600" />
              <div>
                <p className="font-bold text-sm">Dangerous Area!</p>
                <p className="mt-1 leading-relaxed">Wiping the database will clear all structured data in LocalStorage. Make sure to back up reports using the <strong>"Export Excel"</strong> option before cleaning.</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleWipeDatabase}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold p-3 rounded-lg shadow flex items-center justify-center space-x-2 transition-colors text-[15px]"
          >
            <RefreshCw size={16} />
            <span>Wipe Local Storage Data</span>
          </button>
        </div>

      </div>

    </div>
  );
}
