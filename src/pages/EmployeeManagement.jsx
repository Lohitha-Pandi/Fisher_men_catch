import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Plus, Edit2, Trash2, Search, UserCheck } from 'lucide-react';

export default function EmployeeManagement() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useDashboard();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [formState, setFormState] = useState({
    id: '',
    name: '',
    phone: '',
    address: '',
    department: 'Sales',
    role: 'Sales Executive',
    joiningDate: '',
    salary: '',
    status: 'Active'
  });

  const departments = ['Operations', 'Sales', 'Store Room', 'Cleaning', 'Finance'];
  const roles = ['Store Manager', 'Stock Supervisor', 'Sales Executive', 'Hygiene Helper', 'Accountant'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.id.trim()) {
      alert("Employee ID is required");
      return;
    }
    if (!formState.name.trim()) {
      alert("Employee Name is required");
      return;
    }

    if (isEditing) {
      updateEmployee(formState);
      setIsEditing(false);
      setEditingId(null);
    } else {
      // Check for duplicate ID
      const isDuplicate = employees.some(emp => emp.id.toLowerCase() === formState.id.toLowerCase());
      if (isDuplicate) {
        alert("An employee with this ID already exists.");
        return;
      }
      addEmployee(formState);
    }

    // Reset Form
    setFormState({
      id: '',
      name: '',
      phone: '',
      address: '',
      department: 'Sales',
      role: 'Sales Executive',
      joiningDate: '',
      salary: '',
      status: 'Active'
    });
  };

  const handleEdit = (emp) => {
    setIsEditing(true);
    setEditingId(emp.id);
    setFormState({ ...emp });
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete employee "${name}" (${id})? This will also wipe associated attendance logs.`)) {
      deleteEmployee(id);
    }
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200">
      
      {/* Page Title */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Employee Master</h2>
        <p className="text-[15px] text-gray-500 mt-1">Manage store personnel profiles. Employee directories feed checkout lists and checking attendance logs.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Form: Add / Edit Employee */}
        <div className="xl:col-span-1 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
          <h3 className="font-bold text-[18px] text-primary pb-3 border-b mb-4 flex items-center gap-2">
            <UserCheck size={18} />
            {isEditing ? "Edit Staff Profile" : "Register New Employee"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-[15px] font-semibold text-gray-700">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Employee ID</label>
                <input
                  type="text"
                  placeholder="EMP001"
                  value={formState.id}
                  disabled={isEditing}
                  onChange={(e) => setFormState(prev => ({ ...prev, id: e.target.value.toUpperCase() }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-bold disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="K. Rajesh"
                  value={formState.name}
                  onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Phone Number</label>
                <input
                  type="text"
                  placeholder="9876543210"
                  value={formState.phone}
                  onChange={(e) => setFormState(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Monthly Salary (₹)</label>
                <input
                  type="number"
                  placeholder="25000"
                  value={formState.salary}
                  onChange={(e) => setFormState(prev => ({ ...prev, salary: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-600 mb-1">Home Address</label>
              <textarea
                rows="2"
                placeholder="Residential Address..."
                value={formState.address}
                onChange={(e) => setFormState(prev => ({ ...prev, address: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-normal"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Department</label>
                <select
                  value={formState.department}
                  onChange={(e) => setFormState(prev => ({ ...prev, department: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                >
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Role / Designation</label>
                <select
                  value={formState.role}
                  onChange={(e) => setFormState(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                >
                  {roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Joining Date</label>
                <input
                  type="date"
                  value={formState.joiningDate}
                  onChange={(e) => setFormState(prev => ({ ...prev, joiningDate: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Status</label>
                <select
                  value={formState.status}
                  onChange={(e) => setFormState(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2 font-bold">
              <button
                type="submit"
                className="flex-grow bg-secondary hover:bg-secondary-dark text-white p-2.5 rounded-lg shadow transition-colors"
              >
                {isEditing ? "Save Staff Details" : "Register Employee"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormState({ id: '', name: '', phone: '', address: '', department: 'Sales', role: 'Sales Executive', joiningDate: '', salary: '', status: 'Active' });
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 p-2.5 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Columns: Employees Grid List */}
        <div className="xl:col-span-2 space-y-4">
          
          {/* Live Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search staff directory by name, ID, or designation..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-[15px] focus:outline-none focus:border-primary bg-white"
            />
          </div>

          {/* List Wrapper */}
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
            <div className="max-h-[500px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-[15px]">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 font-bold text-[15px]">
                    <th className="p-3 w-20 text-center">ID</th>
                    <th className="p-3">EMPLOYEE NAME</th>
                    <th className="p-3">ROLE & DEPT</th>
                    <th className="p-3 text-center">PHONE</th>
                    <th className="p-3 text-center">SALARY</th>
                    <th className="p-3 text-center">STATUS</th>
                    <th className="p-3 w-20 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp) => (
                    <tr key={emp.id} className="border-b border-gray-100 hover:bg-blue-50/20 transition-colors">
                      <td className="p-3 text-center font-bold text-gray-500">{emp.id}</td>
                      <td className="p-3">
                        <p className="font-semibold text-gray-800">{emp.name}</p>
                        <p className="text-[11px] text-gray-400">Joined: {emp.joiningDate || 'N/A'}</p>
                      </td>
                      <td className="p-3">
                        <p className="font-semibold text-gray-700 text-xs uppercase">{emp.role}</p>
                        <p className="text-[11px] text-gray-500">{emp.department}</p>
                      </td>
                      <td className="p-3 text-center text-gray-600 font-medium">{emp.phone || '--'}</td>
                      <td className="p-3 text-center text-gray-600 font-bold">₹ {parseInt(emp.salary).toLocaleString('en-IN') || '--'}</td>
                      <td className="p-3 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          emp.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {emp.status}
                        </span>
                      </td>
                      <td className="p-3 text-center flex items-center justify-center gap-1.5 mt-1">
                        <button
                          onClick={() => handleEdit(emp)}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                          title="Edit Staff Member"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(emp.id, emp.name)}
                          className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                          title="Delete Staff Member"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td colSpan="7" className="p-6 text-center text-gray-400 italic">No employees registered.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
