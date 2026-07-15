import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Plus, Trash2, HelpCircle, DollarSign, Wallet, CreditCard } from 'lucide-react';

export default function SalesReport() {
  const { 
    sales, 
    products,
    updateSalesRow, 
    addSalesRow, 
    deleteSalesRow,
    metadata
  } = useDashboard();

  // Filter active products
  const activeProducts = useMemo(() => {
    return products.filter(p => p.status === 'Active');
  }, [products]);

  // Aggregate Sales totals and details
  const computedSales = useMemo(() => {
    let total = 0;
    let upi = 0;
    let cash = 0;
    let card = 0;
    let totalQty = 0;

    const items = sales.map((item) => {
      const qty = parseFloat(item.quantity) || 0;
      const rate = parseFloat(item.rate) || 0;
      const disc = parseFloat(item.discount) || 0;
      
      const rowTotal = Math.max(0, (qty * rate) - disc);
      total += rowTotal;
      totalQty += qty;

      if (item.paymentMode === 'UPI') upi += rowTotal;
      if (item.paymentMode === 'Cash') cash += rowTotal;
      if (item.paymentMode === 'Card') card += rowTotal;

      return {
        ...item,
        total: rowTotal
      };
    });

    return { items, total, upi, cash, card, totalQty };
  }, [sales]);

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200 print:shadow-none print:border-none print:p-0">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Daily Sales Log</h2>
        <p className="text-[15px] text-gray-500 mt-1">Record today's customer sales. Cash sales are automatically linked to the Cash Handover balance sheet.</p>
        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-600 font-semibold bg-blue-50 p-2 rounded-lg border border-blue-100 max-w-fit">
          <span>Date: {metadata.date}</span>
          <span>•</span>
          <span>Store: {metadata.storeName}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6 print:grid-cols-5 text-[15px]">
        <div className="bg-gradient-to-br from-blue-900 to-primary text-white p-4 rounded-xl shadow-md flex items-center justify-between border-b-4 border-accent">
          <div>
            <p className="text-[9px] uppercase font-bold tracking-widest text-blue-200">Grand Total</p>
            <h4 className="text-lg font-extrabold mt-1">₹ {computedSales.total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
          </div>
          <span className="text-xl">💰</span>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase font-bold tracking-widest text-gray-500">Total Qty Sold</p>
            <h4 className="text-lg font-extrabold text-gray-800 mt-1">{computedSales.totalQty.toFixed(2)} KG</h4>
          </div>
          <span className="text-lg">📦</span>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase font-bold tracking-widest text-gray-500 flex items-center gap-1">
              <Wallet size={12} className="text-teal-600" /> UPI Total
            </p>
            <h4 className="text-lg font-extrabold text-gray-800 mt-1">₹ {computedSales.upi.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
          </div>
          <span className="text-lg">📲</span>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase font-bold tracking-widest text-gray-500 flex items-center gap-1">
              <DollarSign size={12} className="text-emerald-600" /> Cash Total
            </p>
            <h4 className="text-lg font-extrabold text-gray-800 mt-1">₹ {computedSales.cash.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
          </div>
          <span className="text-lg">💵</span>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase font-bold tracking-widest text-gray-500 flex items-center gap-1">
              <CreditCard size={12} className="text-indigo-600" /> Card Total
            </p>
            <h4 className="text-lg font-extrabold text-gray-800 mt-1">₹ {computedSales.card.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</h4>
          </div>
          <span className="text-lg">💳</span>
        </div>
      </div>

      {/* Sales Entries Table */}
      <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
        <table className="w-full text-left border-collapse text-[15px]">
          <thead>
            <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 font-bold text-[16px]">
              <th className="p-3 w-12 text-center">#</th>
              <th className="p-3">PRODUCT</th>
              <th className="p-3 w-28 text-center">SOLD QTY (KG)</th>
              <th className="p-3 w-28 text-center">RATE (₹)</th>
              <th className="p-3 w-28 text-center">DISCOUNT (₹)</th>
              <th className="p-3 w-28 text-center">TOTAL (₹)</th>
              <th className="p-3 w-36 text-center">PAYMENT</th>
              <th className="p-3">REMARKS</th>
              <th className="p-3 w-12 text-center no-print">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {computedSales.items.map((item, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-blue-50/20 transition-colors font-semibold text-gray-800">
                <td className="p-2 text-center font-bold text-gray-400 text-xs">{idx + 1}</td>
                
                {/* Product Dropdown / Custom Text Input option */}
                <td className="p-2">
                  <div className="flex flex-col gap-1">
                    <select
                      value={activeProducts.some(p => p.name === item.product) ? item.product : 'Custom'}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateSalesRow(idx, 'product', val === 'Custom' ? '' : val);
                      }}
                      className="border border-gray-300 rounded-lg p-1.5 w-full bg-white focus:outline-none focus:border-primary text-xs"
                    >
                      <option value="">-- Choose Fish --</option>
                      {activeProducts.map(p => (
                        <option key={p.id} value={p.name}>{p.name}</option>
                      ))}
                      <option value="Custom">Custom Product / Text...</option>
                    </select>
                    
                    {/* Render text input if Custom or not in list */}
                    {(!activeProducts.some(p => p.name === item.product) || item.product === '') && (
                      <input
                        type="text"
                        placeholder="Type custom product name..."
                        value={item.product}
                        onChange={(e) => updateSalesRow(idx, 'product', e.target.value)}
                        className="border border-gray-300 rounded-lg p-1 w-full text-xs focus:outline-none focus:border-primary"
                      />
                    )}
                  </div>
                </td>

                {/* Sold Qty */}
                <td className="p-2">
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    value={item.quantity}
                    onChange={(e) => updateSalesRow(idx, 'quantity', e.target.value)}
                    className="border border-gray-300 rounded-lg p-1.5 w-full text-center focus:outline-none focus:border-primary font-bold text-[15px]"
                  />
                </td>

                {/* Rate */}
                <td className="p-2">
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    value={item.rate}
                    onChange={(e) => updateSalesRow(idx, 'rate', e.target.value)}
                    className="border border-gray-300 rounded-lg p-1.5 w-full text-center focus:outline-none focus:border-primary font-bold text-[15px]"
                  />
                </td>

                {/* Discount */}
                <td className="p-2">
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    value={item.discount}
                    onChange={(e) => updateSalesRow(idx, 'discount', e.target.value)}
                    className="border border-gray-300 rounded-lg p-1.5 w-full text-center focus:outline-none focus:border-primary font-bold text-[15px]"
                  />
                </td>

                {/* Total */}
                <td className="p-2 text-center font-extrabold text-gray-700">
                  ₹ {item.total.toFixed(2)}
                </td>

                {/* Payment Method */}
                <td className="p-2">
                  <select
                    value={item.paymentMode}
                    onChange={(e) => updateSalesRow(idx, 'paymentMode', e.target.value)}
                    className="border border-gray-300 rounded-lg p-1.5 w-full bg-white focus:outline-none focus:border-primary text-xs font-bold"
                  >
                    <option value="UPI">UPI</option>
                    <option value="Cash">Cash</option>
                    <option value="Card">Credit Card</option>
                  </select>
                </td>

                {/* Remarks */}
                <td className="p-2">
                  <input
                    type="text"
                    placeholder="Comments..."
                    value={item.remarks}
                    onChange={(e) => updateSalesRow(idx, 'remarks', e.target.value)}
                    className="border border-gray-300 rounded-lg p-1.5 w-full focus:outline-none focus:border-primary font-medium text-xs"
                  />
                </td>

                {/* Remove */}
                <td className="p-2 text-center no-print">
                  <button
                    onClick={() => deleteSalesRow(idx)}
                    className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Add Row Action */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 flex justify-start no-print">
          <button
            onClick={addSalesRow}
            className="flex items-center space-x-1.5 bg-primary hover:bg-primary-light text-white text-xs font-bold py-2 px-5 rounded-lg shadow transition-colors"
          >
            <Plus size={14} />
            <span>Add Sales Row</span>
          </button>
        </div>
      </div>

      {/* Hint */}
      <div className="no-print mt-6 bg-blue-50 border border-blue-200 text-blue-800 text-xs p-3 rounded-lg flex items-start gap-2.5">
        <HelpCircle size={16} className="shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold">Reconciliation Hint</p>
          <p className="mt-0.5">UPI and Card sales bypass the physical cash drawer. Any transaction logged as "Cash" will count as a cash receipt and dynamically populate inside the Cash Handover dashboard.</p>
        </div>
      </div>

    </div>
  );
}
