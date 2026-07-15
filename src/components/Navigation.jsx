import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  Save, 
  Printer, 
  FileText, 
  FileSpreadsheet, 
  Trash2,
  TrendingUp,
  ClipboardList,
  DollarSign,
  History
} from 'lucide-react';
import * as XLSX from 'xlsx';

export default function Navigation({ activeTab, setActiveTab }) {
  const { 
    saveReport, 
    clearToday, 
    metadata, 
    stock, 
    dump, 
    customerRequests, 
    packing, 
    hygiene, 
    tools, 
    ice, 
    sales, 
    cashHandover 
  } = useDashboard();

  // Print Report Handler
  const handlePrint = () => {
    window.print();
  };

  // Export to Excel Handler
  const handleExportExcel = () => {
    try {
      const wb = XLSX.utils.book_new();

      // 1. Stock Sheet
      const stockData = Object.entries(stock).map(([prod, info]) => {
        const qty = parseFloat(info.quantity) || 0;
        return {
          "Product Name": prod,
          "Quantity (kg)": qty,
          "Status": qty > 0 ? "Available" : "Out of Stock",
          "Notes": info.notes || ""
        };
      });
      const stockSheet = XLSX.utils.json_to_sheet(stockData);
      XLSX.utils.book_append_sheet(wb, stockSheet, "Stock Availability");

      // 2. Dump Sheet
      const dumpData = dump
        .filter(d => d.product)
        .map((d, i) => ({
          "S.No": i + 1,
          "Product": d.product,
          "Quantity (kg)": parseFloat(d.quantity) || 0,
          "Reason": d.reason || "",
          "Remarks": d.remarks || ""
        }));
      const dumpSheet = XLSX.utils.json_to_sheet(dumpData);
      XLSX.utils.book_append_sheet(wb, dumpSheet, "Stock Dump");

      // 3. Customer Requests
      const customerReqs = customerRequests
        .filter(c => c.product)
        .map((c, i) => ({
          "S.No": i + 1,
          "Product": c.product,
          "Customer Count": parseInt(c.count) || 0,
          "Remarks": c.remarks || ""
        }));
      const customerSheet = XLSX.utils.json_to_sheet(customerReqs);
      XLSX.utils.book_append_sheet(wb, customerSheet, "Customer Requests");

      // 4. Sales Sheet
      const salesData = sales
        .filter(s => s.product)
        .map((s, i) => ({
          "S.No": i + 1,
          "Product": s.product,
          "Sold Quantity (kg)": parseFloat(s.quantity) || 0,
          "Rate (per kg)": parseFloat(s.rate) || 0,
          "Total Amount": (parseFloat(s.quantity) || 0) * (parseFloat(s.rate) || 0),
          "Payment Mode": s.paymentMode,
          "Remarks": s.remarks || ""
        }));
      const salesSheet = XLSX.utils.json_to_sheet(salesData);
      XLSX.utils.book_append_sheet(wb, salesSheet, "Daily Sales");

      // 5. Cash Handover Sheet
      const expectedCash = (parseFloat(cashHandover.openingCash) || 0) + 
        sales.filter(s => s.paymentMode === 'Cash').reduce((sum, s) => sum + ((parseFloat(s.quantity) || 0) * (parseFloat(s.rate) || 0)), 0) - 
        cashHandover.expenses.reduce((sum, e) => sum + (parseFloat(e.amount) || 0), 0);
      
      const physicalCash = parseFloat(cashHandover.physicalCash) || 0;
      const handedOver = parseFloat(cashHandover.handedOver) || 0;

      const cashData = [
        { "Metric": "Opening Cash Balance", "Value": parseFloat(cashHandover.openingCash) || 0 },
        { "Metric": "Total Expected Cash in Drawer", "Value": expectedCash },
        { "Metric": "Physical Cash Counted", "Value": physicalCash },
        { "Metric": "Cash Handed Over", "Value": handedOver },
        { "Metric": "Handed Over To", "Value": cashHandover.handedOverTo || "" },
        { "Metric": "Variance / Difference", "Value": physicalCash - expectedCash },
        { "Metric": "Variance Explanation", "Value": cashHandover.varianceReason || "" },
        { "Metric": "Remarks", "Value": cashHandover.remarks || "" }
      ];
      const cashSheet = XLSX.utils.json_to_sheet(cashData);
      XLSX.utils.book_append_sheet(wb, cashSheet, "Cash Handover");

      // Write File
      XLSX.writeFile(wb, `Fishermen_Catch_Report_${metadata.date}.xlsx`);
    } catch (err) {
      console.error("Excel Export Error: ", err);
      alert("Error exporting Excel file. Make sure XLSX library is loaded.");
    }
  };

  return (
    <div className="bg-primary text-white shadow-md no-print mb-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 space-y-4 md:space-y-0">
          
          {/* Logo & Navigation Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="flex items-center space-x-2 mr-6">
              <span className="text-2xl">🐟</span>
              <span className="font-bold text-lg tracking-wider font-poppins">FISHERMEN CATCH</span>
            </div>
            
            <nav className="flex space-x-1 bg-primary-dark p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('stock')}
                className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                  activeTab === 'stock' 
                    ? 'bg-secondary text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-primary-light'
                }`}
              >
                <ClipboardList size={14} />
                <span>Daily Stock</span>
              </button>
              
              <button
                onClick={() => setActiveTab('sales')}
                className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                  activeTab === 'sales' 
                    ? 'bg-secondary text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-primary-light'
                }`}
              >
                <TrendingUp size={14} />
                <span>Daily Sales</span>
              </button>
              
              <button
                onClick={() => setActiveTab('cash')}
                className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                  activeTab === 'cash' 
                    ? 'bg-secondary text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-primary-light'
                }`}
              >
                <DollarSign size={14} />
                <span>Cash Handover</span>
              </button>
              
              <button
                onClick={() => setActiveTab('history')}
                className={`flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                  activeTab === 'history' 
                    ? 'bg-secondary text-white shadow-sm' 
                    : 'text-gray-300 hover:text-white hover:bg-primary-light'
                }`}
              >
                <History size={14} />
                <span>Past Reports</span>
              </button>
            </nav>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={saveReport}
              className="flex items-center space-x-1.5 bg-secondary hover:bg-secondary-dark px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow transition-all duration-200"
              title="Save today's changes to past history"
            >
              <Save size={14} />
              <span>Save Report</span>
            </button>
            
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow transition-all duration-200"
              title="Open browser print dialog (A4 pre-formatted)"
            >
              <Printer size={14} />
              <span>Print A4</span>
            </button>
            
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow transition-all duration-200"
              title="Alternative print method for PDF saving"
            >
              <FileText size={14} />
              <span>Export PDF</span>
            </button>
            
            <button
              onClick={handleExportExcel}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow transition-all duration-200"
              title="Export all tables to a clean Excel workbook"
            >
              <FileSpreadsheet size={14} />
              <span>Export Excel</span>
            </button>
            
            <button
              onClick={clearToday}
              className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-700 px-3 py-1.5 rounded-lg text-xs font-semibold text-white shadow transition-all duration-200"
              title="Reset today's spreadsheet data"
            >
              <Trash2 size={14} />
              <span>Clear Draft</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
