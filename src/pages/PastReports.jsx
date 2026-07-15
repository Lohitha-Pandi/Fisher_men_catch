import React, { useState, useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Calendar, Eye, RefreshCw, Trash2, ChevronRight, FileSpreadsheet, CheckCircle, AlertTriangle, Copy, Printer, FileText } from 'lucide-react';
import * as XLSX from 'xlsx';

export default function PastReports() {
  const { 
    pastReports, 
    loadReport, 
    deleteReport,
    duplicateReport,
    activePastReport,
    setActivePastReport
  } = useDashboard();

  const [selectedReportId, setSelectedReportId] = useState(null);

  const selectedReport = pastReports.find(r => r.id === selectedReportId);

  const formatDateString = (dateStr) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? dateStr : date.toLocaleDateString('en-US', options);
  };

  const handleLoadIntoEditor = (id) => {
    if (window.confirm("Loading this past report will replace all current inputs on your workspace. Proceed?")) {
      loadReport(id);
      alert(`Report for ${id} loaded into active workspace. Switch tabs to edit!`);
    }
  };

  const handleDuplicate = (id) => {
    duplicateReport(id);
  };

  const handlePrintReport = (report) => {
    // Load the report into the editor first, then trigger print
    loadReport(report.id);
    setTimeout(() => window.print(), 500);
  };

  const handleExportPastExcel = (report) => {
    try {
      const wb = XLSX.utils.book_new();

      const stockData = Object.entries(report.stock).map(([prod, info]) => {
        const qty = parseFloat(info.quantity) || 0;
        return {
          "Product Name": prod,
          "Quantity (kg)": qty,
          "Status": qty > 0 ? "Available" : "Out of Stock",
          "Notes": info.notes || ""
        };
      });
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(stockData), "Stock");

      const dumpData = report.dump
        .filter(d => d.product)
        .map((d, i) => ({
          "S.No": i + 1,
          "Product": d.product,
          "Quantity (kg)": parseFloat(d.quantity) || 0,
          "Reason": d.reason || "",
          "Remarks": d.remarks || ""
        }));
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(dumpData), "Dump");

      const salesData = report.sales
        .filter(s => s.product)
        .map((s, i) => ({
          "S.No": i + 1,
          "Product": s.product,
          "Sold Qty (kg)": parseFloat(s.quantity) || 0,
          "Rate": parseFloat(s.rate) || 0,
          "Discount": parseFloat(s.discount) || 0,
          "Total": Math.max(0, ((parseFloat(s.quantity) || 0) * (parseFloat(s.rate) || 0)) - (parseFloat(s.discount) || 0)),
          "Payment": s.paymentMode,
          "Remarks": s.remarks || ""
        }));
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(salesData), "Sales");

      const cashSales = report.sales
        .filter(s => s.paymentMode === 'Cash')
        .reduce((sum, s) => sum + Math.max(0, ((parseFloat(s.quantity) || 0) * (parseFloat(s.rate) || 0)) - (parseFloat(s.discount) || 0)), 0);
      const expenses = report.cashHandover.expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
      const opening = parseFloat(report.cashHandover.openingCash) || 0;
      const expected = opening + cashSales - expenses;
      const physical = parseFloat(report.cashHandover.physicalCash) || 0;

      const cashData = [
        { "Metric": "Opening Cash", "Value": opening },
        { "Metric": "Cash Sales", "Value": cashSales },
        { "Metric": "Total Expenses", "Value": expenses },
        { "Metric": "Expected Cash", "Value": expected },
        { "Metric": "Physical Cash", "Value": physical },
        { "Metric": "Variance", "Value": physical - expected },
        { "Metric": "Handed Over", "Value": parseFloat(report.cashHandover.handedOver) || 0 },
        { "Metric": "Handed Over To", "Value": report.cashHandover.handedOverTo || "" },
        { "Metric": "Remarks", "Value": report.cashHandover.remarks || "" }
      ];
      XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(cashData), "Cash Handover");

      XLSX.writeFile(wb, `FC_Report_${report.metadata.date}.xlsx`);
    } catch (err) {
      console.error(err);
      alert("Failed to export Excel.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200 print:shadow-none print:border-none print:p-0">
      
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Historical Reports Archive</h2>
        <p className="text-[15px] text-gray-500 mt-1">Browse, view, reload, duplicate, or delete previously submitted daily logs from your browser local archive.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Saved Reports List */}
        <div className="lg:col-span-1 border border-gray-200 rounded-xl overflow-hidden shadow-sm flex flex-col h-[600px]">
          <div className="bg-gray-100 p-3 border-b border-gray-200 flex items-center justify-between">
            <span className="font-bold text-[15px] text-gray-700 uppercase tracking-wider">Reports Log ({pastReports.length})</span>
            <Calendar size={16} className="text-gray-400" />
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 bg-white">
            {pastReports.length === 0 ? (
              <div className="text-center py-16 text-gray-400 text-[15px] italic px-4">
                No past reports saved yet. Click <strong>"Save Report"</strong> in the sidebar to save today's data.
              </div>
            ) : (
              pastReports.map(report => {
                const summary = report.summary || {};
                return (
                  <button
                    key={report.id}
                    onClick={() => setSelectedReportId(report.id)}
                    className={`w-full text-left p-4 hover:bg-blue-50/50 flex flex-col transition-colors ${
                      selectedReportId === report.id ? 'bg-blue-50/80 border-l-4 border-primary' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <p className="font-bold text-[15px] text-gray-800">{formatDateString(report.metadata.date)}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">By: {report.metadata.preparedBy}</p>
                      </div>
                      <ChevronRight size={14} className="text-gray-400" />
                    </div>
                    {/* Quick summary line */}
                    <div className="flex gap-3 mt-2 text-[10px] font-semibold text-gray-500">
                      <span className="bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">Stock: {(summary.totalAvailableStock || 0).toFixed(0)} kg</span>
                      <span className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">Sales: ₹{(summary.totalSales || 0).toFixed(0)}</span>
                      <span className="bg-red-50 text-red-700 px-1.5 py-0.5 rounded">Dump: {(summary.totalDumpQty || 0).toFixed(0)} kg</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Report Summary Preview */}
        <div className="lg:col-span-2 border border-gray-200 rounded-xl overflow-hidden shadow-sm min-h-[600px] flex flex-col bg-gray-50">
          {selectedReport ? (
            <div className="flex-1 flex flex-col">
              
              {/* Summary Header with all action buttons */}
              <div className="bg-primary text-white p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="font-bold text-[16px] tracking-wide">Daily Report Summary</h3>
                  <p className="text-[12px] text-blue-200 mt-0.5">{formatDateString(selectedReport.metadata.date)} ({selectedReport.metadata.day})</p>
                  <p className="text-[11px] text-blue-300 mt-0.5">Store: {selectedReport.metadata.storeName}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                  <button
                    onClick={() => handleLoadIntoEditor(selectedReport.id)}
                    className="flex items-center space-x-1.5 bg-secondary hover:bg-secondary-dark px-3 py-1.5 rounded transition-colors"
                    title="Load into editor for editing"
                  >
                    <RefreshCw size={12} />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDuplicate(selectedReport.id)}
                    className="flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-600 px-3 py-1.5 rounded transition-colors"
                    title="Duplicate as today's report"
                  >
                    <Copy size={12} />
                    <span>Duplicate</span>
                  </button>

                  <button
                    onClick={() => handlePrintReport(selectedReport)}
                    className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded transition-colors"
                    title="Print this report"
                  >
                    <Printer size={12} />
                    <span>Print</span>
                  </button>

                  <button
                    onClick={() => handlePrintReport(selectedReport)}
                    className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded transition-colors"
                    title="Export PDF via print dialog"
                  >
                    <FileText size={12} />
                    <span>PDF</span>
                  </button>

                  <button
                    onClick={() => handleExportPastExcel(selectedReport)}
                    className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded transition-colors"
                  >
                    <FileSpreadsheet size={12} />
                    <span>Excel</span>
                  </button>

                  <button
                    onClick={() => {
                      deleteReport(selectedReport.id);
                      setSelectedReportId(null);
                    }}
                    className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded transition-colors"
                  >
                    <Trash2 size={12} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              {/* Summary Details Panel */}
              <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1 max-h-[500px]">
                
                {/* Store details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[15px] font-semibold bg-white p-4 rounded-lg border shadow-sm">
                  <div>
                    <span className="text-gray-400 uppercase text-[10px] block">Date</span>
                    <span className="text-gray-700">{selectedReport.metadata.date}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 uppercase text-[10px] block">Store</span>
                    <span className="text-gray-700">{selectedReport.metadata.storeName}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 uppercase text-[10px] block">Prepared By</span>
                    <span className="text-gray-700">{selectedReport.metadata.preparedBy}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 uppercase text-[10px] block">Day</span>
                    <span className="text-gray-700">{selectedReport.metadata.day}</span>
                  </div>
                </div>

                {/* Stock Summary */}
                <div className="bg-white rounded-lg border shadow-sm p-4 space-y-3">
                  <h4 className="font-bold text-[16px] text-primary border-b pb-2 uppercase tracking-wider">1. Stock & Dump Details</h4>
                  
                  <div className="grid grid-cols-2 gap-3 text-[15px] py-1">
                    <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg flex justify-between font-semibold border border-emerald-100">
                      <span>Total Available Stock:</span>
                      <span className="font-bold">
                        {(selectedReport.summary?.totalAvailableStock || Object.values(selectedReport.stock).reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0)).toFixed(2)} KG
                      </span>
                    </div>
                    <div className="bg-red-50 text-red-800 p-3 rounded-lg flex justify-between font-semibold border border-red-100">
                      <span>Total Dump Qty:</span>
                      <span className="font-bold">
                        {(selectedReport.summary?.totalDumpQty || selectedReport.dump.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0)).toFixed(2)} KG
                      </span>
                    </div>
                  </div>
                </div>

                {/* Sales Summary */}
                <div className="bg-white rounded-lg border shadow-sm p-4 space-y-3">
                  <h4 className="font-bold text-[16px] text-primary border-b pb-2 uppercase tracking-wider">2. Sales Summary</h4>
                  
                  {(() => {
                    let total = 0, cash = 0, card = 0, upi = 0;

                    selectedReport.sales.forEach(s => {
                      const qty = parseFloat(s.quantity) || 0;
                      const rate = parseFloat(s.rate) || 0;
                      const disc = parseFloat(s.discount) || 0;
                      const amount = Math.max(0, (qty * rate) - disc);
                      total += amount;
                      if (s.paymentMode === 'Cash') cash += amount;
                      if (s.paymentMode === 'Card') card += amount;
                      if (s.paymentMode === 'UPI') upi += amount;
                    });

                    return (
                      <div className="space-y-3 text-[15px] font-semibold">
                        <div className="grid grid-cols-3 gap-3">
                          <div className="p-3 border rounded-lg text-center bg-teal-50 border-teal-200">
                            <span className="text-[10px] text-gray-500 uppercase block font-bold">UPI</span>
                            <span className="text-gray-800 font-extrabold text-lg">₹ {upi.toFixed(2)}</span>
                          </div>
                          <div className="p-3 border rounded-lg text-center bg-green-50 border-green-200">
                            <span className="text-[10px] text-gray-500 uppercase block font-bold">Cash</span>
                            <span className="text-gray-800 font-extrabold text-lg">₹ {cash.toFixed(2)}</span>
                          </div>
                          <div className="p-3 border rounded-lg text-center bg-indigo-50 border-indigo-200">
                            <span className="text-[10px] text-gray-500 uppercase block font-bold">Card</span>
                            <span className="text-gray-800 font-extrabold text-lg">₹ {card.toFixed(2)}</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center bg-primary/5 p-3 rounded-lg mt-2 border border-primary/20">
                          <span className="font-bold text-gray-700">GRAND SALES TOTAL:</span>
                          <span className="font-black text-primary text-xl">₹ {total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Cash Handover Reconciliation */}
                <div className="bg-white rounded-lg border shadow-sm p-4 space-y-3">
                  <h4 className="font-bold text-[16px] text-primary border-b pb-2 uppercase tracking-wider">3. Cash Reconciliation</h4>
                  
                  {(() => {
                    const cashSales = selectedReport.sales
                      .filter(s => s.paymentMode === 'Cash')
                      .reduce((sum, s) => {
                        const qty = parseFloat(s.quantity) || 0;
                        const rate = parseFloat(s.rate) || 0;
                        const disc = parseFloat(s.discount) || 0;
                        return sum + Math.max(0, (qty * rate) - disc);
                      }, 0);
                    
                    const expenses = selectedReport.cashHandover.expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
                    const opening = parseFloat(selectedReport.cashHandover.openingCash) || 0;
                    const expected = opening + cashSales - expenses;
                    const counted = parseFloat(selectedReport.cashHandover.physicalCash) || 0;
                    const variance = counted - expected;

                    return (
                      <div className="space-y-3 text-[15px]">
                        <div className="grid grid-cols-2 gap-x-8 gap-y-2 border-b pb-3 text-gray-600 font-semibold">
                          <div className="flex justify-between">
                            <span>Opening Cash:</span>
                            <span className="font-bold">₹ {opening.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Cash Sales:</span>
                            <span className="font-bold">₹ {cashSales.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-red-600">
                            <span>Expenses:</span>
                            <span className="font-bold">₹ {expenses.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Counted Cash:</span>
                            <span className="font-bold">₹ {counted.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-emerald-600">
                            <span>Handed Over:</span>
                            <span className="font-bold">₹ {(parseFloat(selectedReport.cashHandover.handedOver) || 0).toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Handed Over To:</span>
                            <span className="font-bold">{selectedReport.cashHandover.handedOverTo || 'N/A'}</span>
                          </div>
                        </div>

                        <div className="pt-2 font-semibold">
                          {variance === 0 ? (
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-lg flex items-center gap-2">
                              <CheckCircle size={18} className="text-emerald-600" />
                              <span>Cash balanced perfectly (0 variance).</span>
                            </div>
                          ) : (
                            <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-lg flex flex-col gap-1">
                              <div className="flex items-center gap-2">
                                <AlertTriangle size={18} className="text-amber-600" />
                                <span>Variance of ₹ {variance.toFixed(2)} ({variance < 0 ? 'Shortage' : 'Surplus'}).</span>
                              </div>
                              {selectedReport.cashHandover.varianceReason && (
                                <p className="text-[12px] text-gray-500 italic mt-1">Reason: "{selectedReport.cashHandover.varianceReason}"</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>

              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-gray-400 text-[15px] italic">
              <Eye size={40} className="mb-3 text-gray-300" />
              <span>Select a date from the log panel on the left to preview report details here.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
