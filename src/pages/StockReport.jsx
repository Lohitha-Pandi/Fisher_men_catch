import React, { useState, useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  ClipboardList, 
  Trash2, 
  XCircle, 
  Users, 
  Layers, 
  ShieldCheck, 
  Wrench, 
  Info,
  Calendar,
  Anchor,
  Search,
  ArrowUpDown
} from 'lucide-react';

export default function StockReport() {
  const {
    products,
    metadata,
    stock,
    dump,
    customerRequests,
    packing,
    hygiene,
    tools,
    ice,
    updateMetadataField,
    updateStockQty,
    updateDumpRow,
    updateCustomerRequestRow,
    updatePackingRow,
    updateHygieneField,
    updateToolField,
    updateIceField
  } = useDashboard();

  // Search and Sort State
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Filter and Sort active products dynamically from Product Master
  const activeProducts = useMemo(() => {
    return products.filter(p => p.status === 'Active');
  }, [products]);

  const processedStock = useMemo(() => {
    let list = activeProducts.map(p => ({
      name: p.name,
      quantity: stock[p.name]?.quantity !== undefined ? stock[p.name].quantity : '',
      notes: stock[p.name]?.notes || ''
    }));

    // Filter by search
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      list = list.filter(item => item.name.toLowerCase().includes(term));
    }

    // Sort by selection
    if (sortBy === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'qty-high') {
      list.sort((a, b) => {
        const qA = parseFloat(a.quantity) || 0;
        const qB = parseFloat(b.quantity) || 0;
        return qB - qA;
      });
    } else if (sortBy === 'qty-low') {
      list.sort((a, b) => {
        const qA = parseFloat(a.quantity) || 0;
        const qB = parseFloat(b.quantity) || 0;
        return qA - qB;
      });
    }

    return list;
  }, [activeProducts, stock, searchTerm, sortBy]);

  // Split into left and right columns
  const halfLength = Math.ceil(processedStock.length / 2);
  const leftColumnStock = processedStock.slice(0, halfLength);
  const rightColumnStock = processedStock.slice(halfLength);

  // Out of Stock (0 kg) list
  const outOfStockList = useMemo(() => {
    return activeProducts.filter(p => {
      const qtyStr = stock[p.name]?.quantity;
      return qtyStr === '0' || qtyStr === 0 || qtyStr === '';
    }).map(p => p.name);
  }, [activeProducts, stock]);

  // Aggregate stats
  const totalAvailableStock = useMemo(() => {
    return activeProducts.reduce((sum, p) => {
      return sum + (parseFloat(stock[p.name]?.quantity) || 0);
    }, 0);
  }, [activeProducts, stock]);

  const totalDumpQty = useMemo(() => {
    return dump.reduce((sum, item) => {
      return sum + (parseFloat(item.quantity) || 0);
    }, 0);
  }, [dump]);

  const totalCustomerCount = useMemo(() => {
    return customerRequests.reduce((sum, item) => {
      return sum + (parseInt(item.count) || 0);
    }, 0);
  }, [customerRequests]);

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200 print:shadow-none print:border-none print:p-0">
      
      {/* Visual A4 Report Header Block */}
      <div className="border-4 border-primary p-4 rounded-xl mb-6 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 rounded-full border-4 border-primary flex flex-col items-center justify-center bg-blue-50 relative overflow-hidden shadow-md shrink-0">
              <span className="text-4xl">🐟</span>
              <div className="text-[8px] font-bold text-primary tracking-tighter text-center uppercase leading-none mt-1">
                FISHERMEN CATCH<br/>
                <span className="text-[6px] text-gray-500">ESTD 2026</span>
              </div>
            </div>
            <div>
              {/* Enforced Title Font Size to 42px */}
              <h1 className="text-[42px] font-black text-primary tracking-widest font-poppins leading-none print:text-[32px]">
                FISHERMEN CATCH
              </h1>
              <p className="text-[15px] font-bold text-gray-600 tracking-widest uppercase border-t border-b border-gray-300 py-1 mt-2">
                FRESH SEAFOOD <span className="text-accent">•</span> QUALITY YOU CAN TRUST
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-teal-50 p-2 rounded-lg border border-blue-100">
            <span className="text-3xl">🦞</span>
            <span className="text-3xl">🦀</span>
            <span className="text-3xl">🦐</span>
            <span className="text-3xl">🐟</span>
          </div>

        </div>

        {/* Title Ribbon */}
        <div className="bg-primary text-white text-center py-2.5 px-4 rounded-md mt-6 shadow-md">
          <h2 className="text-[22px] font-extrabold tracking-widest font-poppins print:text-[18px]">
            DAILY STOCK REPORT
          </h2>
        </div>

        {/* Metadata Fields Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-[15px] font-semibold text-gray-700">
          <div className="flex items-center space-x-2 bg-blue-50 p-2 rounded-lg border border-blue-100">
            <Calendar size={16} className="text-primary" />
            <span className="text-primary">DATE:</span>
            <input 
              type="date" 
              value={metadata.date}
              onChange={(e) => updateMetadataField('date', e.target.value)}
              className="bg-transparent border-none text-gray-800 font-bold focus:ring-0 w-full text-[15px]"
            />
          </div>
          <div className="flex items-center space-x-2 bg-blue-50 p-2 rounded-lg border border-blue-100">
            <span className="text-primary">DAY:</span>
            <input 
              type="text" 
              value={metadata.day}
              disabled
              className="bg-transparent border-none text-gray-800 font-bold focus:ring-0 w-full text-[15px]"
            />
          </div>
          <div className="flex items-center space-x-2 bg-blue-50 p-2 rounded-lg border border-blue-100">
            <span className="text-primary">STORE:</span>
            <input 
              type="text" 
              value={metadata.storeName}
              onChange={(e) => updateMetadataField('storeName', e.target.value)}
              className="bg-transparent border-none text-gray-800 font-bold focus:ring-0 w-full text-[15px]"
            />
          </div>
          <div className="flex items-center space-x-2 bg-blue-50 p-2 rounded-lg border border-blue-100">
            <span className="text-primary">PREPARED BY:</span>
            <input 
              type="text" 
              value={metadata.preparedBy}
              onChange={(e) => updateMetadataField('preparedBy', e.target.value)}
              className="bg-transparent border-none text-gray-800 font-bold focus:ring-0 w-full text-[15px]"
            />
          </div>
        </div>
      </div>

      {/* SEARCH AND SORT (Web only) */}
      <div className="no-print bg-gray-50 border border-gray-200 rounded-xl p-3 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Search seafood item..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-[15px] focus:outline-none focus:border-primary bg-white font-medium"
          />
        </div>
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <ArrowUpDown className="text-gray-400" size={16} />
          <span className="text-[15px] font-bold text-gray-600">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg text-[15px] py-1.5 px-3 focus:outline-none focus:border-primary bg-white cursor-pointer"
          >
            <option value="default">Default Order</option>
            <option value="name-asc">Name (A-Z)</option>
            <option value="name-desc">Name (Z-A)</option>
            <option value="qty-high">Quantity (High to Low)</option>
            <option value="qty-low">Quantity (Low to High)</option>
          </select>
        </div>
      </div>

      {/* UPPER SECTIONS GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 print:print-grid-cols-4 print:gap-2 mb-6">
        
        {/* Section 1: Stock Availability (Dynamic, 2 column list) */}
        <div className="xl:col-span-2 border-2 border-emerald-700 rounded-xl overflow-hidden shadow-md flex flex-col h-full">
          {/* Section Headers: 22px */}
          <div className="bg-emerald-700 text-white p-2.5 flex items-center space-x-2">
            <ClipboardList size={18} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">1. STOCK AVAILABILITY</h3>
          </div>
          
          <div className="flex-grow overflow-x-auto min-h-[500px] print:min-h-0">
            {/* Table Headers: 16px */}
            <div className="grid grid-cols-2 border-b border-gray-200 text-[16px] font-bold bg-gray-100 text-gray-700 py-1">
              <div className="grid grid-cols-12 border-r border-gray-200 px-2">
                <span className="col-span-8">PRODUCT</span>
                <span className="col-span-4 text-center">QTY (KG)</span>
              </div>
              <div className="grid grid-cols-12 px-2">
                <span className="col-span-8">PRODUCT</span>
                <span className="col-span-4 text-center">QTY (KG)</span>
              </div>
            </div>

            {/* Table Content: 15px */}
            <div className="grid grid-cols-2 text-[15px] font-semibold text-gray-800">
              <div className="border-r border-gray-200">
                {leftColumnStock.map((item) => {
                  const qty = parseFloat(item.quantity);
                  const isAvailable = qty > 0;
                  const rowBg = qty === 0 || item.quantity === '0' 
                    ? 'bg-rose-50' 
                    : isAvailable 
                      ? 'bg-emerald-50' 
                      : 'bg-white';
                  
                  return (
                    <div 
                      key={`left-${item.name}`} 
                      className={`grid grid-cols-12 items-center border-b border-gray-100 p-1 hover:bg-blue-50/50 transition-colors ${rowBg}`}
                    >
                      <label className="col-span-8 px-2 truncate" title={item.name}>
                        • {item.name}
                      </label>
                      <input
                        type="number"
                        step="any"
                        placeholder="--"
                        value={item.quantity}
                        onChange={(e) => updateStockQty(item.name, e.target.value)}
                        className="col-span-4 text-center bg-transparent border border-gray-300 rounded p-1 w-full text-[15px] font-bold focus:bg-white focus:outline-none focus:border-primary"
                      />
                    </div>
                  );
                })}
              </div>

              <div>
                {rightColumnStock.map((item) => {
                  const qty = parseFloat(item.quantity);
                  const isAvailable = qty > 0;
                  const rowBg = qty === 0 || item.quantity === '0' 
                    ? 'bg-rose-50' 
                    : isAvailable 
                      ? 'bg-emerald-50' 
                      : 'bg-white';
                  
                  return (
                    <div 
                      key={`right-${item.name}`} 
                      className={`grid grid-cols-12 items-center border-b border-gray-100 p-1 hover:bg-blue-50/50 transition-colors ${rowBg}`}
                    >
                      <label className="col-span-8 px-2 truncate" title={item.name}>
                        • {item.name}
                      </label>
                      <input
                        type="number"
                        step="any"
                        placeholder="--"
                        value={item.quantity}
                        onChange={(e) => updateStockQty(item.name, e.target.value)}
                        className="col-span-4 text-center bg-transparent border border-gray-300 rounded p-1 w-full text-[15px] font-bold focus:bg-white focus:outline-none focus:border-primary"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Card: 15px */}
          <div className="bg-emerald-800 text-white p-2.5 flex items-center justify-between text-[15px] font-extrabold mt-auto">
            <span>TOTAL AVAILABLE STOCK</span>
            <span className="bg-white text-emerald-800 px-4 py-0.5 rounded shadow">
              {totalAvailableStock.toFixed(2)} KG
            </span>
          </div>
        </div>

        {/* Section 2: Stock Dump */}
        <div className="border-2 border-red-700 rounded-xl overflow-hidden shadow-md flex flex-col h-full">
          <div className="bg-red-700 text-white p-2.5 flex items-center space-x-2">
            <Trash2 size={18} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">2. STOCK DUMP / WASTE</h3>
          </div>

          <div className="flex-grow overflow-x-auto min-h-[400px] print:min-h-0">
            <table className="w-full text-left text-[15px] border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 text-[16px] font-bold">
                  <th className="p-2 border-r border-gray-200 w-8 text-center">#</th>
                  <th className="p-2 border-r border-gray-200">PRODUCT</th>
                  <th className="p-2 w-24 text-center">QTY (KG)</th>
                </tr>
              </thead>
              <tbody>
                {dump.map((item, idx) => (
                  <tr key={`dump-${idx}`} className="border-b border-gray-100 hover:bg-gray-50 font-semibold">
                    <td className="p-1 text-center text-gray-400 text-xs font-extrabold border-r border-gray-200">{idx + 1}.</td>
                    <td className="p-1 border-r border-gray-200">
                      <select
                        value={item.product}
                        onChange={(e) => updateDumpRow(idx, 'product', e.target.value)}
                        className="bg-transparent border-none p-1 w-full text-[15px] focus:bg-white focus:outline-none"
                      >
                        <option value="">-- Choose Fish --</option>
                        {activeProducts.map(p => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-1">
                      <input
                        type="number"
                        step="any"
                        placeholder="0"
                        value={item.quantity}
                        onChange={(e) => updateDumpRow(idx, 'quantity', e.target.value)}
                        className="text-center bg-transparent border-none p-1 w-full text-[15px] focus:bg-white focus:outline-none font-bold"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-red-800 text-white p-2.5 flex items-center justify-between text-[15px] font-extrabold mt-auto">
            <span>TOTAL DUMP / WASTE</span>
            <span className="bg-white text-red-800 px-4 py-0.5 rounded shadow">
              {totalDumpQty.toFixed(2)} KG
            </span>
          </div>
        </div>

        {/* Section 3 & 4 Container */}
        <div className="flex flex-col gap-6 print:gap-2 justify-between">
          
          {/* Section 3: Out Of Stock */}
          <div className="border-2 border-purple-800 rounded-xl overflow-hidden shadow-md flex-1 flex flex-col">
            <div className="bg-purple-800 text-white p-2.5 flex items-center space-x-2">
              <XCircle size={18} />
              <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">3. OUT OF STOCK ({outOfStockList.length})</h3>
            </div>
            
            <div className="flex-grow p-3 bg-gray-50 overflow-y-auto max-h-[220px] print:max-h-none text-[15px] space-y-1.5 font-bold">
              {outOfStockList.length === 0 ? (
                <div className="text-gray-400 italic text-center py-4">No items out of stock</div>
              ) : (
                <div className="grid grid-cols-2 gap-1.5 font-semibold text-gray-700">
                  {outOfStockList.map(item => (
                    <div key={`out-${item}`} className="flex items-center space-x-1 py-0.5 px-2 bg-white border border-purple-100 rounded">
                      <span className="text-purple-600 font-extrabold">•</span>
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="border-t border-purple-200 p-3 bg-white text-[15px]">
              <label className="block font-bold text-purple-800 mb-1">DUMP REASON (OPTIONAL)</label>
              <textarea
                rows="2"
                placeholder="Specify general dump details..."
                value={metadata.dumpReason || ''}
                onChange={(e) => updateMetadataField('dumpReason', e.target.value)}
                className="w-full text-[15px] border border-gray-300 rounded p-1.5 focus:outline-none focus:border-purple-800 font-semibold"
              />
            </div>
          </div>

          {/* Section 4: Customer Required Stock */}
          <div className="border-2 border-blue-800 rounded-xl overflow-hidden shadow-md flex-1 flex flex-col">
            <div className="bg-blue-800 text-white p-2.5 flex items-center space-x-2">
              <Users size={18} />
              <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">4. CUSTOMER REQUIRED</h3>
            </div>

            <div className="flex-grow overflow-x-auto max-h-[240px] print:max-h-none">
              <table className="w-full text-left text-[15px] border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 text-[16px] font-bold">
                    <th className="p-2 border-r border-gray-200">PRODUCT</th>
                    <th className="p-2 w-24 text-center">CUSTOMERS</th>
                  </tr>
                </thead>
                <tbody>
                  {customerRequests.slice(0, 8).map((item, idx) => (
                    <tr key={`req-${idx}`} className="border-b border-gray-100 hover:bg-gray-50 font-semibold">
                      <td className="p-1 border-r border-gray-200">
                        <select
                          value={item.product}
                          onChange={(e) => updateCustomerRequestRow(idx, 'product', e.target.value)}
                          className="bg-transparent border-none p-1 w-full text-[15px] focus:bg-white focus:outline-none"
                        >
                          <option value="">-- Choose Fish --</option>
                          {activeProducts.map(p => (
                            <option key={p.id} value={p.name}>{p.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="p-1">
                        <input
                          type="number"
                          placeholder="0"
                          value={item.count}
                          onChange={(e) => updateCustomerRequestRow(idx, 'count', e.target.value)}
                          className="text-center bg-transparent border-none p-1 w-full text-[15px] focus:bg-white focus:outline-none font-bold"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-blue-900 text-white p-2.5 flex items-center justify-between text-[15px] font-extrabold mt-auto">
              <span>TOTAL CUSTOMERS</span>
              <span className="bg-white text-blue-900 px-4 py-0.5 rounded shadow">
                {totalCustomerCount}
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* MIDDLE SECTIONS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 print:print-grid-cols-4 print:gap-2 mb-6">
        
        {/* Section 5: Packing Materials */}
        <div className="border-2 border-slate-700 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="bg-slate-700 text-white p-2 flex items-center space-x-2">
            <Layers size={16} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[14px]">5. PACKING</h3>
          </div>
          <div className="flex-grow">
            <table className="w-full text-[15px] border-collapse">
              <thead>
                <tr className="bg-gray-100 border-b border-gray-200 font-bold text-[16px]">
                  <th className="p-2 border-r border-gray-200">SIZE</th>
                  <th className="p-2 border-r border-gray-200 text-center">PLATES (QTY)</th>
                  <th className="p-2 text-center">COVERS (QTY)</th>
                </tr>
              </thead>
              <tbody>
                {packing.map((row, idx) => (
                  <tr key={row.size} className="border-b border-gray-100 hover:bg-gray-50 font-semibold">
                    <td className="p-2 border-r border-gray-200 text-gray-600 font-extrabold">{row.size}</td>
                    <td className="p-1 border-r border-gray-200">
                      <input
                        type="number"
                        placeholder="--"
                        value={row.plates}
                        onChange={(e) => updatePackingRow(idx, 'plates', e.target.value)}
                        className="text-center bg-transparent border border-gray-200 rounded p-1 w-full focus:bg-white focus:outline-none"
                      />
                    </td>
                    <td className="p-1">
                      <input
                        type="number"
                        placeholder="--"
                        value={row.covers}
                        onChange={(e) => updatePackingRow(idx, 'covers', e.target.value)}
                        className="text-center bg-transparent border border-gray-200 rounded p-1 w-full focus:bg-white focus:outline-none"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 6: PPE & Hygiene Items */}
        <div className="border-2 border-rose-600 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="bg-rose-600 text-white p-2 flex items-center space-x-2">
            <ShieldCheck size={16} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[14px]">6. HYGIENE</h3>
          </div>
          <div className="p-4 space-y-3 text-[15px] font-bold text-gray-700">
            {[
              { field: 'mask', label: '😷 Mask' },
              { field: 'gloves', label: '🧤 Gloves' },
              { field: 'hairCap', label: '🧢 Hair Cap' },
              { field: 'apron', label: '🎽 Apron' },
              { field: 'sanitizer', label: '🧴 Sanitizer' },
              { field: 'soap', label: '🧼 Soap' }
            ].map(item => (
              <div key={item.field} className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                <span>{item.label}</span>
                <input
                  type="number"
                  placeholder="0"
                  value={hygiene[item.field]}
                  onChange={(e) => updateHygieneField(item.field, e.target.value)}
                  className="w-20 text-center border border-gray-300 rounded p-1 focus:outline-none focus:border-rose-600 font-bold"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Section 7: Knives & Accessories */}
        <div className="border-2 border-orange-600 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="bg-orange-600 text-white p-2 flex items-center space-x-2">
            <Wrench size={16} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[14px]">7. TOOLS</h3>
          </div>
          <div className="p-4 space-y-3 text-[15px] font-bold text-gray-700">
            {[
              { field: 'knives', label: '🔪 Knives' },
              { field: 'sharpeningBoard', label: '🪵 Board' },
              { field: 'scissors', label: '✂️ Scissors' },
              { field: 'buckets', label: '🪣 Buckets' },
              { field: 'cleaningBrush', label: '🧹 Brush' }
            ].map(item => (
              <div key={item.field} className="flex items-center justify-between border-b border-gray-100 pb-1.5">
                <span>{item.label}</span>
                <input
                  type="number"
                  placeholder="0"
                  value={tools[item.field]}
                  onChange={(e) => updateToolField(item.field, e.target.value)}
                  className="w-20 text-center border border-gray-300 rounded p-1 focus:outline-none focus:border-orange-600 font-bold"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Section 8: Ice */}
        <div className="border-2 border-cyan-600 rounded-xl overflow-hidden shadow-md flex flex-col justify-between">
          <div>
            <div className="bg-cyan-600 text-white p-2 flex items-center space-x-2">
              <span className="text-sm">🧊</span>
              <h3 className="font-bold text-[22px] tracking-wide print:text-[14px]">8. ICE</h3>
            </div>
            
            <div className="p-5 space-y-4 text-[15px] font-bold text-gray-700">
              <div className="flex items-center justify-between">
                <span>Opening Ice (kg)</span>
                <input
                  type="number"
                  placeholder="0"
                  value={ice.opening}
                  onChange={(e) => updateIceField('opening', e.target.value)}
                  className="w-24 text-center border border-gray-300 rounded p-1 focus:outline-none focus:border-cyan-600"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <span>Used Ice (kg)</span>
                <input
                  type="number"
                  placeholder="0"
                  value={ice.used}
                  onChange={(e) => updateIceField('used', e.target.value)}
                  className="w-24 text-center border border-gray-300 rounded p-1 focus:outline-none focus:border-cyan-600"
                />
              </div>
            </div>
          </div>

          <div className="bg-cyan-700 text-white p-3 flex items-center justify-between text-[15px] font-extrabold">
            <span>REMAINING ICE</span>
            <span className="bg-white text-cyan-800 px-4 py-0.5 rounded shadow">
              {ice.remaining || 0} KG
            </span>
          </div>
        </div>

      </div>

      {/* BOTTOM ROW: DAILY SUMMARY & NOTES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        
        {/* Section 9: Daily Summary */}
        <div className="border-2 border-indigo-900 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="bg-indigo-900 text-white p-2.5 flex items-center space-x-2">
            <Info size={16} />
            <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">9. DAILY SUMMARY</h3>
          </div>
          
          <div className="p-5 flex-grow grid grid-cols-1 gap-3 text-[15px] font-bold">
            <div className="flex justify-between border-b pb-1.5 text-gray-600">
              <span>Total Available Stock</span>
              <span className="text-gray-800">{totalAvailableStock.toFixed(2)} KG</span>
            </div>
            
            <div className="flex justify-between border-b pb-1.5 text-gray-600">
              <span>Total Dump / Waste</span>
              <span className="text-red-600">{totalDumpQty.toFixed(2)} KG</span>
            </div>
            
            <div className="flex justify-between border-b pb-1.5 text-gray-600">
              <span>Total Out of Stock</span>
              <span className="text-purple-600">{outOfStockList.length} Items</span>
            </div>
            
            <div className="flex justify-between border-b pb-1.5 text-gray-600">
              <span>Total Customer Requests</span>
              <span className="text-blue-600">{totalCustomerCount} Customers</span>
            </div>
          </div>
        </div>

        {/* Additional Notes ruled panel */}
        <div className="lg:col-span-2 border-2 border-amber-600 rounded-xl overflow-hidden shadow-md flex flex-col">
          <div className="bg-amber-600 text-white p-2.5">
            <h3 className="font-bold text-[22px] tracking-wide print:text-[16px]">ADDITIONAL NOTES / DUMP REASON</h3>
          </div>
          <div className="p-4 flex-grow bg-amber-50">
            <textarea
              rows="4"
              value={metadata.additionalNotes || ''}
              onChange={(e) => updateMetadataField('additionalNotes', e.target.value)}
              className="w-full bg-transparent border-none resize-none focus:ring-0 text-[15px] font-semibold text-amber-900 placeholder-amber-700/50 ruled-lines"
              placeholder="Write any special store notes or dump details here..."
            />
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="border-t-2 border-primary pt-6 mt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-semibold gap-6 pb-2">
        
        <div className="space-y-1 text-gray-400 text-[10px]">
          <p>• Stock quantity is updated as per available stock.</p>
          <p>• Please contact staff for live stock availability.</p>
          <p>• This report is for internal store use only.</p>
        </div>

        <div className="flex flex-col items-center text-center">
          <Anchor className="text-primary mb-1 animate-pulse" size={24} />
          <h4 className="font-bold text-primary text-[10px] tracking-widest uppercase">
            THANK YOU!
          </h4>
          <p className="text-[9px] text-gray-400">We value your trust and support.</p>
        </div>

        <div className="flex space-x-6">
          <div className="border-t border-gray-400 pt-1 text-center w-28">
            <input 
              type="text" 
              placeholder="Store Manager" 
              value={metadata.preparedBy}
              onChange={(e) => updateMetadataField('preparedBy', e.target.value)}
              className="text-center bg-transparent border-none text-[10px] w-full font-bold"
            />
            <p className="text-[8px] text-gray-400 uppercase mt-1">PREPARED BY</p>
          </div>
          <div className="border-t border-gray-400 pt-1 text-center w-28">
            <input 
              type="text" 
              placeholder="Supervisor" 
              value={metadata.checkedBy}
              onChange={(e) => updateMetadataField('checkedBy', e.target.value)}
              className="text-center bg-transparent border-none text-[10px] w-full font-bold"
            />
            <p className="text-[8px] text-gray-400 uppercase mt-1">CHECKED BY</p>
          </div>
        </div>

      </div>

    </div>
  );
}
