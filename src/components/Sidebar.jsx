import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { 
  ClipboardList, 
  TrendingUp, 
  DollarSign, 
  History, 
  Users, 
  Package, 
  Clock, 
  Settings,
  Save,
  Printer,
  FileText,
  FileSpreadsheet,
  Trash2,
  Menu,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import * as XLSX from 'xlsx';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { 
    saveReport, 
    clearToday, 
    metadata, 
    stock, 
    dump, 
    customerRequests, 
    packing, 
    sales, 
    cashHandover 
  } = useDashboard();

  const handlePrint = () => {
    window.print();
  };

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
          "Discount": parseFloat(s.discount) || 0,
          "Total Amount": Math.max(0, ((parseFloat(s.quantity) || 0) * (parseFloat(s.rate) || 0)) - (parseFloat(s.discount) || 0)),
          "Payment Mode": s.paymentMode,
          "Remarks": s.remarks || ""
        }));
      const salesSheet = XLSX.utils.json_to_sheet(salesData);
      XLSX.utils.book_append_sheet(wb, salesSheet, "Daily Sales");

      // 5. Cash Handover Sheet
      const totalCashSales = sales
        .filter(s => s.paymentMode === 'Cash')
        .reduce((sum, s) => {
          const qty = parseFloat(s.quantity) || 0;
          const rate = parseFloat(s.rate) || 0;
          const disc = parseFloat(s.discount) || 0;
          return sum + Math.max(0, (qty * rate) - disc);
        }, 0);
      
      const expectedCash = (parseFloat(cashHandover.openingCash) || 0) + 
        totalCashSales - 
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

      XLSX.writeFile(wb, `Fishermen_Catch_Report_${metadata.date}.xlsx`);
    } catch (err) {
      console.error(err);
      alert("Error exporting Excel file.");
    }
  };

  const navLinks = [
    { id: 'stock', label: 'Daily Stock', icon: ClipboardList },
    { id: 'sales', label: 'Daily Sales', icon: TrendingUp },
    { id: 'cash', label: 'Cash Handover', icon: DollarSign },
    { id: 'history', label: 'Past Reports', icon: History },
    { id: 'attendance', label: 'Attendance', icon: Clock },
    { id: 'products', label: 'Product Master', icon: Package },
    { id: 'employees', label: 'Employee Management', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div 
      className={`no-print bg-primary text-white flex flex-col justify-between transition-all duration-300 relative border-r border-primary-dark ${
        isCollapsed ? 'w-20' : 'w-72'
      } min-h-screen shrink-0`}
    >
      {/* Sidebar Header */}
      <div>
        <div className="flex items-center justify-between p-4 border-b border-primary-light">
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🐟</span>
              <span className="font-bold text-sm tracking-widest font-poppins uppercase">FC ERP</span>
            </div>
          )}
          {isCollapsed && <span className="text-2xl mx-auto">🐟</span>}
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg bg-primary-light hover:bg-primary-dark transition-colors"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="p-3 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`w-full flex items-center rounded-lg p-3 text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-secondary text-white shadow-md' 
                    : 'text-blue-100 hover:bg-primary-light hover:text-white'
                } ${isCollapsed ? 'justify-center' : 'space-x-3'}`}
                title={link.label}
              >
                <Icon size={18} className="shrink-0" />
                {!isCollapsed && <span>{link.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Action Buttons Section */}
      <div className="p-3 border-t border-primary-light bg-primary-dark/40 space-y-2">
        <button
          onClick={saveReport}
          className={`w-full flex items-center rounded-lg p-2.5 text-xs font-bold bg-secondary hover:bg-secondary-dark text-white shadow transition-colors ${
            isCollapsed ? 'justify-center' : 'space-x-2'
          }`}
          title="Save Report"
        >
          <Save size={14} className="shrink-0" />
          {!isCollapsed && <span>Save Report</span>}
        </button>

        <button
          onClick={handlePrint}
          className={`w-full flex items-center rounded-lg p-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow transition-colors ${
            isCollapsed ? 'justify-center' : 'space-x-2'
          }`}
          title="Print A4"
        >
          <Printer size={14} className="shrink-0" />
          {!isCollapsed && <span>Print A4</span>}
        </button>

        <button
          onClick={handlePrint}
          className={`w-full flex items-center rounded-lg p-2.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow transition-colors ${
            isCollapsed ? 'justify-center' : 'space-x-2'
          }`}
          title="Export PDF"
        >
          <FileText size={14} className="shrink-0" />
          {!isCollapsed && <span>Export PDF</span>}
        </button>

        <button
          onClick={handleExportExcel}
          className={`w-full flex items-center rounded-lg p-2.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow transition-colors ${
            isCollapsed ? 'justify-center' : 'space-x-2'
          }`}
          title="Export Excel"
        >
          <FileSpreadsheet size={14} className="shrink-0" />
          {!isCollapsed && <span>Export Excel</span>}
        </button>

        <button
          onClick={clearToday}
          className={`w-full flex items-center rounded-lg p-2.5 text-xs font-bold bg-red-600 hover:bg-red-700 text-white shadow transition-colors ${
            isCollapsed ? 'justify-center' : 'space-x-2'
          }`}
          title="Clear Draft"
        >
          <Trash2 size={14} className="shrink-0" />
          {!isCollapsed && <span>Clear Draft</span>}
        </button>
      </div>

    </div>
  );
}
