import React, { createContext, useContext, useState, useEffect } from 'react';

const DashboardContext = createContext();

// Default list of 56 products to seed the database on first run
export const DEFAULT_PRODUCTS = [
  { id: '1', name: 'Blue Crab Large', category: 'Crab', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '2', name: 'Blue Crab Medium', category: 'Crab', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '3', name: 'Mud Crab', category: 'Crab', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '4', name: 'Sea Crab', category: 'Crab', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '5', name: 'Bangaru Theega', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '6', name: 'Basa', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '7', name: 'Black Pomfret', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '8', name: 'Bommidalu', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '9', name: 'Bochu Catla', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '10', name: 'Kanagarsalu', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '11', name: 'Koramenu Dead', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '12', name: 'Koramenu Live', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '13', name: 'Rohu', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '14', name: 'Salmon', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '15', name: 'Tilapia', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '16', name: 'Tuna', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '17', name: 'Vanjaram', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '18', name: 'White Pomfret', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '19', name: 'Colossal Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '20', name: 'Jumbo Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '21', name: 'Large Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '22', name: 'Medium Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '23', name: 'Small Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '24', name: 'XL Prawns', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '25', name: 'Spiny Lobster', category: 'Lobster', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '26', name: 'Nethallu', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '27', name: 'Red Snapper', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '28', name: 'Roopchand', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '29', name: 'Hilsa', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '30', name: 'Sea Tiger Large', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '31', name: 'Sea Prawns Medium', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '32', name: 'Milk Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '33', name: 'Bombay Duck', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '34', name: 'Vaaluga', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '35', name: 'Sea Tiger Jumbo', category: 'Prawns', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '36', name: 'Lady Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '37', name: 'Croaker', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '38', name: 'Shark', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '39', name: 'Yellowfin Tuna', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '40', name: 'Konam', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '41', name: 'Pony Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '42', name: 'White Snapper', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '43', name: 'Mullet', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '44', name: 'Sardine', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '45', name: 'Tengra', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '46', name: 'Sand Teeth', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '47', name: 'Trevally', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '48', name: 'Bronze Featherback', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '49', name: 'Gasket Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '50', name: 'Green Chromide', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '51', name: 'Needle Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '52', name: 'Ribbon Fish', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '53', name: 'Florida Pompano', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '54', name: 'Black Snapper', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '55', name: 'Squid', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' },
  { id: '56', name: 'Chinese Pomfret', category: 'Fish', unit: 'kg', defaultQty: '', status: 'Active' }
];

// Default list of employees to seed database
const DEFAULT_EMPLOYEES = [
  { id: 'EMP001', name: 'K. Rajesh', phone: '9876543210', address: 'Vizag Port Area', department: 'Operations', role: 'Store Manager', joiningDate: '2025-01-10', salary: '35000', status: 'Active' },
  { id: 'EMP002', name: 'M. Srinivas', phone: '8765432109', address: 'Kancharapalem, Vizag', department: 'Sales', role: 'Sales Executive', joiningDate: '2025-03-15', salary: '18000', status: 'Active' },
  { id: 'EMP003', name: 'T. Anil Kumar', phone: '7654321098', address: 'Gajuwaka, Vizag', department: 'Store Room', role: 'Stock Supervisor', joiningDate: '2025-02-01', salary: '22000', status: 'Active' },
  { id: 'EMP004', name: 'S. Prasad', phone: '6543210987', address: 'Madhurawada, Vizag', department: 'Cleaning', role: 'Hygiene Helper', joiningDate: '2025-04-20', salary: '12000', status: 'Active' }
];

export const PACKING_SIZES = [
  '8 INTO 10',
  '10 INTO 12',
  '11 INTO 14',
  '13 INTO 16',
  '16 INTO 20',
  '17 INTO 23'
];

const getDayName = (dateStr) => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const d = new Date(dateStr);
  return days[isNaN(d.getDay()) ? 0 : d.getDay()];
};

const getTodayDateString = () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

export const DashboardProvider = ({ children }) => {
  
  // --- METADATA DEFAULT ---
  const defaultMetadata = () => ({
    date: getTodayDateString(),
    day: getDayName(getTodayDateString()),
    storeName: 'Fishermen Catch - Main Branch',
    preparedBy: 'Store Manager',
    checkedBy: 'Supervisor',
    additionalNotes: '',
    dumpReason: ''
  });

  // --- MIGRATION FOR DYNAMIC STOCK ---
  // Calculates stock object dynamically from products list
  const defaultStock = (productList) => {
    const stockObj = {};
    productList.forEach(p => {
      stockObj[p.name] = { quantity: p.defaultQty || '', notes: '' };
    });
    return stockObj;
  };

  const defaultDump = () => Array.from({ length: 15 }, () => ({ product: '', quantity: '', reason: '', remarks: '' }));
  const defaultCustomerRequests = () => Array.from({ length: 15 }, () => ({ product: '', count: '', remarks: '' }));
  const defaultPacking = () => PACKING_SIZES.map(size => ({ size, plates: '', covers: '' }));
  const defaultHygiene = () => ({ mask: '', gloves: '', hairCap: '', apron: '', sanitizer: '', soap: '' });
  const defaultTools = () => ({ knives: '', sharpeningBoard: '', scissors: '', buckets: '', cleaningBrush: '' });
  const defaultIce = () => ({ opening: '', used: '', remaining: 0 });
  const defaultSales = () => [{ product: '', quantity: '', rate: '', discount: '', paymentMode: 'UPI', remarks: '' }];
  const defaultCashHandover = () => ({
    openingCash: '',
    expenses: [{ amount: '', reason: '' }],
    physicalCash: '',
    handedOver: '',
    handedOverTo: '',
    remarks: '',
    varianceReason: ''
  });

  // --- STATE DECLARATIONS ---
  const [products, setProducts] = useState(() => {
    const local = localStorage.getItem('erp_products');
    return local ? JSON.parse(local) : DEFAULT_PRODUCTS;
  });

  const [employees, setEmployees] = useState(() => {
    const local = localStorage.getItem('erp_employees');
    return local ? JSON.parse(local) : DEFAULT_EMPLOYEES;
  });

  const [attendance, setAttendance] = useState(() => {
    const local = localStorage.getItem('erp_attendance');
    return local ? JSON.parse(local) : [];
  });

  const [metadata, setMetadata] = useState(() => {
    const local = localStorage.getItem('erp_metadata');
    return local ? JSON.parse(local) : defaultMetadata();
  });

  const [stock, setStock] = useState(() => {
    const local = localStorage.getItem('erp_stock');
    if (local) return JSON.parse(local);
    // If not found, build from our current products state
    const pList = localStorage.getItem('erp_products') ? JSON.parse(localStorage.getItem('erp_products')) : DEFAULT_PRODUCTS;
    return defaultStock(pList);
  });

  const [dump, setDump] = useState(() => {
    const local = localStorage.getItem('erp_dump');
    return local ? JSON.parse(local) : defaultDump();
  });

  const [customerRequests, setCustomerRequests] = useState(() => {
    const local = localStorage.getItem('erp_customer_requests');
    return local ? JSON.parse(local) : defaultCustomerRequests();
  });

  const [packing, setPacking] = useState(() => {
    const local = localStorage.getItem('erp_packing');
    return local ? JSON.parse(local) : defaultPacking();
  });

  const [hygiene, setHygiene] = useState(() => {
    const local = localStorage.getItem('erp_hygiene');
    return local ? JSON.parse(local) : defaultHygiene();
  });

  const [tools, setTools] = useState(() => {
    const local = localStorage.getItem('erp_tools');
    return local ? JSON.parse(local) : defaultTools();
  });

  const [ice, setIce] = useState(() => {
    const local = localStorage.getItem('erp_ice');
    return local ? JSON.parse(local) : defaultIce();
  });

  const [sales, setSales] = useState(() => {
    const local = localStorage.getItem('erp_sales');
    return local ? JSON.parse(local) : defaultSales();
  });

  const [cashHandover, setCashHandover] = useState(() => {
    const local = localStorage.getItem('erp_cash_handover');
    return local ? JSON.parse(local) : defaultCashHandover();
  });

  const [pastReports, setPastReports] = useState(() => {
    const local = localStorage.getItem('erp_past_reports');
    return local ? JSON.parse(local) : [];
  });

  // Active loaded report
  const [activePastReport, setActivePastReport] = useState(null);

  // --- LOCAL STORAGE SYNCS ---
  useEffect(() => { localStorage.setItem('erp_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('erp_employees', JSON.stringify(employees)); }, [employees]);
  useEffect(() => { localStorage.setItem('erp_attendance', JSON.stringify(attendance)); }, [attendance]);
  useEffect(() => { localStorage.setItem('erp_metadata', JSON.stringify(metadata)); }, [metadata]);
  useEffect(() => { localStorage.setItem('erp_stock', JSON.stringify(stock)); }, [stock]);
  useEffect(() => { localStorage.setItem('erp_dump', JSON.stringify(dump)); }, [dump]);
  useEffect(() => { localStorage.setItem('erp_customer_requests', JSON.stringify(customerRequests)); }, [customerRequests]);
  useEffect(() => { localStorage.setItem('erp_packing', JSON.stringify(packing)); }, [packing]);
  useEffect(() => { localStorage.setItem('erp_hygiene', JSON.stringify(hygiene)); }, [hygiene]);
  useEffect(() => { localStorage.setItem('erp_tools', JSON.stringify(tools)); }, [tools]);
  useEffect(() => { localStorage.setItem('erp_ice', JSON.stringify(ice)); }, [ice]);
  useEffect(() => { localStorage.setItem('erp_sales', JSON.stringify(sales)); }, [sales]);
  useEffect(() => { localStorage.setItem('erp_cash_handover', JSON.stringify(cashHandover)); }, [cashHandover]);
  useEffect(() => { localStorage.setItem('erp_past_reports', JSON.stringify(pastReports)); }, [pastReports]);

  // --- DYNAMICALLY ADAPT STOCK STATES ON INVENTORY CHANGES ---
  useEffect(() => {
    setStock(prev => {
      const next = { ...prev };
      let changed = false;
      products.forEach(p => {
        if (next[p.name] === undefined) {
          next[p.name] = { quantity: p.defaultQty || '', notes: '' };
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [products]);

  // --- CRUD: PRODUCT MASTER ---
  const addProduct = (p) => {
    setProducts(prev => [...prev, { ...p, id: String(Date.now()) }]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (id) => {
    const productToDelete = products.find(p => p.id === id);
    if (!productToDelete) return;
    
    // Delete product from products list
    setProducts(prev => prev.filter(p => p.id !== id));
    
    // Clean from stock availability
    setStock(prev => {
      const next = { ...prev };
      delete next[productToDelete.name];
      return next;
    });
  };

  // --- CRUD: EMPLOYEE MASTER ---
  const addEmployee = (emp) => {
    setEmployees(prev => [...prev, emp]);
  };

  const updateEmployee = (updatedEmp) => {
    setEmployees(prev => prev.map(e => e.id === updatedEmp.id ? updatedEmp : e));
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
    // Optionally clean attendance records of this employee
    setAttendance(prev => prev.filter(a => a.employeeId !== id));
  };

  // --- CRUD: ATTENDANCE LOGS ---
  const addAttendanceLog = (log) => {
    setAttendance(prev => [...prev, { ...log, id: String(Date.now()) }]);
  };

  const updateAttendanceLog = (updatedLog) => {
    setAttendance(prev => prev.map(l => l.id === updatedLog.id ? updatedLog : l));
  };

  const deleteAttendanceLog = (id) => {
    setAttendance(prev => prev.filter(l => l.id !== id));
  };

  // --- CORE STATE UPDATERS ---
  const updateMetadataField = (field, val) => {
    setMetadata(prev => {
      const next = { ...prev, [field]: val };
      if (field === 'date') {
        next.day = getDayName(val);
      }
      return next;
    });
  };

  const updateStockQty = (product, val) => {
    setStock(prev => ({
      ...prev,
      [product]: { ...prev[product], quantity: val }
    }));
  };

  const updateStockNote = (product, val) => {
    setStock(prev => ({
      ...prev,
      [product]: { ...prev[product], notes: val }
    }));
  };

  const updateDumpRow = (idx, field, val) => {
    setDump(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const updateCustomerRequestRow = (idx, field, val) => {
    setCustomerRequests(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const updatePackingRow = (idx, field, val) => {
    setPacking(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const updateHygieneField = (field, val) => {
    setHygiene(prev => ({ ...prev, [field]: val }));
  };

  const updateToolField = (field, val) => {
    setTools(prev => ({ ...prev, [field]: val }));
  };

  const updateIceField = (field, val) => {
    setIce(prev => {
      const next = { ...prev, [field]: val };
      const opening = parseFloat(next.opening) || 0;
      const used = parseFloat(next.used) || 0;
      next.remaining = opening - used;
      return next;
    });
  };

  const updateSalesRow = (idx, field, val) => {
    setSales(prev => {
      const next = [...prev];
      next[idx] = { ...next[idx], [field]: val };
      return next;
    });
  };

  const addSalesRow = () => {
    setSales(prev => [...prev, { product: '', quantity: '', rate: '', discount: '', paymentMode: 'UPI', remarks: '' }]);
  };

  const deleteSalesRow = (idx) => {
    setSales(prev => {
      if (prev.length <= 1) return [{ product: '', quantity: '', rate: '', discount: '', paymentMode: 'UPI', remarks: '' }];
      return prev.filter((_, i) => i !== idx);
    });
  };

  const updateCashHandoverField = (field, val) => {
    setCashHandover(prev => ({ ...prev, [field]: val }));
  };

  const updateExpenseRow = (idx, field, val) => {
    setCashHandover(prev => {
      const nextExpenses = [...prev.expenses];
      nextExpenses[idx] = { ...nextExpenses[idx], [field]: val };
      return { ...prev, expenses: nextExpenses };
    });
  };

  const addExpenseRow = () => {
    setCashHandover(prev => ({
      ...prev,
      expenses: [...prev.expenses, { amount: '', reason: '' }]
    }));
  };

  const deleteExpenseRow = (idx) => {
    setCashHandover(prev => {
      const nextExpenses = prev.expenses.filter((_, i) => i !== idx);
      return {
        ...prev,
        expenses: nextExpenses.length === 0 ? [{ amount: '', reason: '' }] : nextExpenses
      };
    });
  };

  // --- ACTIONS ---
  const saveReport = () => {
    const reportDate = metadata.date;
    
    // Aggregated metrics for history summaries
    const totalAvailableStock = Object.values(stock).reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0);
    const totalDumpQty = dump.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0);
    
    let totalSales = 0;
    let cashSales = 0;
    let cardSales = 0;
    let upiSales = 0;

    sales.forEach(s => {
      const qty = parseFloat(s.quantity) || 0;
      const rate = parseFloat(s.rate) || 0;
      const discount = parseFloat(s.discount) || 0;
      const rowTotal = Math.max(0, (qty * rate) - discount);
      
      totalSales += rowTotal;
      if (s.paymentMode === 'Cash') cashSales += rowTotal;
      if (s.paymentMode === 'Card') cardSales += rowTotal;
      if (s.paymentMode === 'UPI') upiSales += rowTotal;
    });

    const newReport = {
      id: reportDate,
      metadata,
      stock,
      dump,
      customerRequests,
      packing,
      hygiene,
      tools,
      ice,
      sales,
      cashHandover,
      summary: {
        totalAvailableStock,
        totalDumpQty,
        totalSales,
        cashSales,
        cardSales,
        upiSales
      },
      savedAt: new Date().toISOString()
    };

    setPastReports(prev => {
      const filtered = prev.filter(r => r.id !== reportDate);
      return [...filtered, newReport].sort((a, b) => b.id.localeCompare(a.id));
    });

    alert(`Daily Report for ${reportDate} archived successfully!`);
  };

  const loadReport = (reportId) => {
    const report = pastReports.find(r => r.id === reportId);
    if (!report) return;

    setMetadata(report.metadata);
    setStock(report.stock);
    setDump(report.dump);
    setCustomerRequests(report.customerRequests);
    setPacking(report.packing);
    setHygiene(report.hygiene);
    setTools(report.tools);
    setIce(report.ice);
    setSales(report.sales);
    setCashHandover(report.cashHandover);
    
    setActivePastReport(report);
  };

  const deleteReport = (reportId) => {
    if (window.confirm(`Delete report for ${reportId}?`)) {
      setPastReports(prev => prev.filter(r => r.id !== reportId));
      if (activePastReport && activePastReport.id === reportId) {
        setActivePastReport(null);
      }
    }
  };

  const duplicateReport = (reportId) => {
    const report = pastReports.find(r => r.id === reportId);
    if (!report) return;

    // Load everything but override date to today
    setMetadata({
      ...report.metadata,
      date: getTodayDateString(),
      day: getDayName(getTodayDateString())
    });
    setStock(report.stock);
    setDump(report.dump);
    setCustomerRequests(report.customerRequests);
    setPacking(report.packing);
    setHygiene(report.hygiene);
    setTools(report.tools);
    setIce(report.ice);
    setSales(report.sales);
    setCashHandover(report.cashHandover);
    
    setActivePastReport(null);
    alert(`Report for ${reportId} duplicated to current editor draft with today's date.`);
  };

  const clearToday = () => {
    if (window.confirm("Clear active workspace inputs?")) {
      setStock(defaultStock(products));
      setDump(defaultDump());
      setCustomerRequests(defaultCustomerRequests());
      setPacking(defaultPacking());
      setHygiene(defaultHygiene());
      setTools(defaultTools());
      setIce(defaultIce());
      setSales(defaultSales());
      setCashHandover(defaultCashHandover());
      setMetadata(prev => ({
        ...prev,
        date: getTodayDateString(),
        day: getDayName(getTodayDateString()),
        additionalNotes: '',
        dumpReason: ''
      }));
      setActivePastReport(null);
    }
  };

  return (
    <DashboardContext.Provider value={{
      products,
      employees,
      attendance,
      metadata,
      stock,
      dump,
      customerRequests,
      packing,
      hygiene,
      tools,
      ice,
      sales,
      cashHandover,
      pastReports,
      activePastReport,
      setActivePastReport,
      addProduct,
      updateProduct,
      deleteProduct,
      addEmployee,
      updateEmployee,
      deleteEmployee,
      addAttendanceLog,
      updateAttendanceLog,
      deleteAttendanceLog,
      updateMetadataField,
      updateStockQty,
      updateStockNote,
      updateDumpRow,
      updateCustomerRequestRow,
      updatePackingRow,
      updateHygieneField,
      updateToolField,
      updateIceField,
      updateSalesRow,
      addSalesRow,
      deleteSalesRow,
      updateCashHandoverField,
      updateExpenseRow,
      addExpenseRow,
      deleteExpenseRow,
      saveReport,
      loadReport,
      deleteReport,
      duplicateReport,
      clearToday
    }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
