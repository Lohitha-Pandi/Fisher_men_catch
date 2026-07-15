import React, { useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Plus, Trash2, ShieldAlert, CheckCircle, Info, DollarSign } from 'lucide-react';

export default function CashHandover() {
  const {
    sales,
    cashHandover,
    metadata,
    updateCashHandoverField,
    updateExpenseRow,
    addExpenseRow,
    deleteExpenseRow
  } = useDashboard();

  // 1. Calculate Cash Sales from the Sales tab (Factoring in Discount)
  const totalCashSales = useMemo(() => {
    return sales
      .filter(s => s.paymentMode === 'Cash')
      .reduce((sum, s) => {
        const qty = parseFloat(s.quantity) || 0;
        const rate = parseFloat(s.rate) || 0;
        const disc = parseFloat(s.discount) || 0;
        return sum + Math.max(0, (qty * rate) - disc);
      }, 0);
  }, [sales]);

  // 2. Calculate Total Expenses / Outflows
  const totalExpenses = useMemo(() => {
    return cashHandover.expenses.reduce((sum, e) => {
      return sum + (parseFloat(e.amount) || 0);
    }, 0);
  }, [cashHandover.expenses]);

  // 3. Compute Expected Cash
  const openingCashVal = parseFloat(cashHandover.openingCash) || 0;
  const expectedCashInDrawer = openingCashVal + totalCashSales - totalExpenses;

  // 4. Compute Variance
  const physicalCashVal = parseFloat(cashHandover.physicalCash) || 0;
  const variance = physicalCashVal - expectedCashInDrawer;

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200 print:shadow-none print:border-none print:p-0">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Cash Reconciliation & Handover</h2>
        <p className="text-[15px] text-gray-500 mt-1">Reconcile opening cash drawer balances, register sales, pay-outs, and handovers to avoid discrepancies.</p>
        <div className="flex items-center space-x-4 mt-2 text-xs text-gray-600 font-semibold bg-blue-50 p-2 rounded-lg border border-blue-100 max-w-fit">
          <span>Date: {metadata.date}</span>
          <span>•</span>
          <span>Store: {metadata.storeName}</span>
        </div>
      </div>

      {/* Grid: Inputs (Left) and Balance Calculator (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-[15px] font-semibold text-gray-700">
        
        {/* Left Columns: Inputs & Expenses */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Drawer Inputs */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-4">
            <h3 className="font-bold text-[18px] text-primary flex items-center gap-1.5 pb-2 border-b border-gray-200">
              <DollarSign size={16} /> Cash Drawer Operations
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Opening Cash Balance (₹)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={cashHandover.openingCash}
                  onChange={(e) => updateCashHandoverField('openingCash', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-bold focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-400 mb-1">Total Cash Sales (₹) - Auto Pull</label>
                <input
                  type="text"
                  disabled
                  value={`₹ ${totalCashSales.toFixed(2)}`}
                  className="w-full border border-gray-200 rounded-lg p-2.5 font-bold bg-gray-100 text-gray-500 cursor-not-allowed text-[15px]"
                />
              </div>
            </div>
          </div>

          {/* Expenses section */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between pb-2 border-b border-gray-200 mb-4">
              <h3 className="font-bold text-[18px] text-primary">Store Cash Expenses / Outflows</h3>
              <button
                onClick={addExpenseRow}
                className="flex items-center space-x-1 bg-secondary hover:bg-secondary-dark text-white text-[11px] py-1.5 px-4 rounded shadow font-bold"
              >
                <Plus size={12} />
                <span>Add Expense</span>
              </button>
            </div>

            <div className="space-y-3 max-h-[220px] overflow-y-auto">
              {cashHandover.expenses.map((exp, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex-grow">
                    <input
                      type="text"
                      placeholder="Expense details (e.g., Tea/Snacks, Ice delivery, Cleaning...)"
                      value={exp.reason}
                      onChange={(e) => updateExpenseRow(idx, 'reason', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2 text-[15px] font-semibold focus:outline-none focus:border-primary bg-white"
                    />
                  </div>
                  <div className="w-36">
                    <input
                      type="number"
                      placeholder="Amount"
                      value={exp.amount}
                      onChange={(e) => updateExpenseRow(idx, 'amount', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2 text-[15px] font-bold text-center focus:outline-none focus:border-primary bg-white"
                    />
                  </div>
                  <button
                    onClick={() => deleteExpenseRow(idx)}
                    className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-200 flex justify-between items-center font-bold text-gray-700 text-[15px]">
              <span>TOTAL CASH OUTFLOW</span>
              <span className="text-red-600">₹ {totalExpenses.toFixed(2)}</span>
            </div>
          </div>

          {/* Physical count and handover details */}
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-4">
            <h3 className="font-bold text-[18px] text-primary pb-2 border-b border-gray-200">
              Physical Count & Handover
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Physical Cash Counted (₹)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={cashHandover.physicalCash}
                  onChange={(e) => updateCashHandoverField('physicalCash', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-bold focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Actual Handed Over (₹)</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={cashHandover.handedOver}
                  onChange={(e) => updateCashHandoverField('handedOver', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 font-bold focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Handed Over To (Name/Role)</label>
                <input
                  type="text"
                  placeholder="E.g. Owner, Store Manager"
                  value={cashHandover.handedOverTo}
                  onChange={(e) => updateCashHandoverField('handedOverTo', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Balancing Panel */}
        <div className="flex flex-col">
          <div className="bg-gradient-to-br from-primary to-primary-dark text-white rounded-2xl p-6 shadow-lg flex-grow flex flex-col justify-between border-b-8 border-accent">
            
            <div className="space-y-6">
              <h3 className="font-bold text-[18px] tracking-wide border-b border-blue-400 pb-2">
                Cash Flow Summary
              </h3>

              <div className="space-y-4 text-[15px]">
                <div className="flex justify-between text-blue-100">
                  <span>(+) Opening Drawer Cash:</span>
                  <span>₹ {openingCashVal.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-blue-100">
                  <span>(+) Cash Sales Total:</span>
                  <span>₹ {totalCashSales.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-red-300 border-b border-blue-400 pb-2">
                  <span>(-) Cash Outflows:</span>
                  <span>₹ {totalExpenses.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-[16px] font-bold pt-1">
                  <span>Expected Drawer Cash:</span>
                  <span>₹ {expectedCashInDrawer.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-blue-100">
                  <span>Actual Counted Cash:</span>
                  <span>₹ {physicalCashVal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Variance warnings */}
            <div className="my-6">
              {variance === 0 ? (
                <div className="bg-emerald-500/20 border border-emerald-400 text-emerald-300 rounded-xl p-4 flex items-center space-x-3">
                  <CheckCircle className="shrink-0" size={24} />
                  <div className="text-[15px]">
                    <p className="font-bold">Perfect Balance!</p>
                    <p className="opacity-80">Actual cash matches expected cash.</p>
                  </div>
                </div>
              ) : variance < 0 ? (
                <div className="bg-red-500/20 border border-red-400 text-red-300 rounded-xl p-4 flex flex-col space-y-2">
                  <div className="flex items-center space-x-3">
                    <ShieldAlert className="shrink-0 text-red-400" size={24} />
                    <div className="text-[15px]">
                      <p className="font-bold">Shortage Detected!</p>
                      <p className="opacity-80">Drawer is short by ₹ {Math.abs(variance).toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-red-400/20">
                    <label className="block text-xs text-red-300 font-bold mb-1">Explain Shortage:</label>
                    <input
                      type="text"
                      placeholder="Reason for cash shortage..."
                      value={cashHandover.varianceReason}
                      onChange={(e) => updateCashHandoverField('varianceReason', e.target.value)}
                      className="w-full bg-red-950/40 border border-red-400/30 rounded p-2 text-[15px] text-white focus:outline-none focus:border-red-400"
                    />
                  </div>
                </div>
              ) : (
                <div className="bg-yellow-500/20 border border-yellow-400 text-yellow-300 rounded-xl p-4 flex flex-col space-y-2">
                  <div className="flex items-center space-x-3">
                    <ShieldAlert className="shrink-0 text-yellow-400" size={24} />
                    <div className="text-[15px]">
                      <p className="font-bold">Surplus Detected!</p>
                      <p className="opacity-80">Drawer has excess of ₹ {variance.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-yellow-400/20">
                    <label className="block text-xs text-yellow-300 font-bold mb-1">Explain Surplus:</label>
                    <input
                      type="text"
                      placeholder="Reason for cash surplus..."
                      value={cashHandover.varianceReason}
                      onChange={(e) => updateCashHandoverField('varianceReason', e.target.value)}
                      className="w-full bg-yellow-950/40 border border-yellow-400/30 rounded p-2 text-[15px] text-white focus:outline-none focus:border-yellow-400"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Handover remarks */}
            <div className="space-y-1 mt-auto">
              <label className="block text-xs text-blue-200 font-bold">REMARKS / HANDOVER COMMENTS</label>
              <textarea
                rows="2"
                placeholder="E.g., handed over envelope, details..."
                value={cashHandover.remarks}
                onChange={(e) => updateCashHandoverField('remarks', e.target.value)}
                className="w-full bg-blue-900/40 border border-blue-400/30 rounded p-2 text-[15px] text-white focus:outline-none focus:border-blue-400 resize-none font-semibold"
              />
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
