import React, { useState, useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Plus, Edit2, Trash2, Search, Clock, ShieldAlert, FileSpreadsheet, CheckCircle } from 'lucide-react';

export default function Attendance() {
  const { employees, attendance, addAttendanceLog, updateAttendanceLog, deleteAttendanceLog } = useDashboard();

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [filterEmployeeId, setFilterEmployeeId] = useState('');

  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  const [formState, setFormState] = useState({
    employeeId: '',
    date: new Date().toISOString().split('T')[0],
    checkIn: '09:00',
    checkOut: '18:00',
    breakTime: '60', // minutes
    status: 'Present',
    remarks: ''
  });

  // Calculate Working Hours
  const calculatedHours = useMemo(() => {
    const checkIn = formState.checkIn;
    const checkOut = formState.checkOut;
    const breakMins = parseFloat(formState.breakTime) || 0;
    
    if (!checkIn || !checkOut || formState.status === 'Absent' || formState.status === 'Leave' || formState.status === 'Weekly Off') return 0;

    const [inH, inM] = checkIn.split(':').map(Number);
    const [outH, outM] = checkOut.split(':').map(Number);
    
    let diffMins = (outH * 60 + outM) - (inH * 60 + inM);
    if (diffMins < 0) diffMins += 24 * 60; // Handles overnight shifts

    const activeMins = diffMins - breakMins;
    return Math.max(0, activeMins / 60);
  }, [formState.checkIn, formState.checkOut, formState.breakTime, formState.status]);

  // Handle Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.employeeId) {
      alert("Please select an employee");
      return;
    }

    const selectedEmp = employees.find(emp => emp.id === formState.employeeId);
    if (!selectedEmp) return;

    // Calculate hours for this log
    let finalHours = 0;
    if (formState.status === 'Present' || formState.status === 'Half Day') {
      const checkIn = formState.checkIn;
      const checkOut = formState.checkOut;
      const breakMins = parseFloat(formState.breakTime) || 0;
      if (checkIn && checkOut) {
        const [inH, inM] = checkIn.split(':').map(Number);
        const [outH, outM] = checkOut.split(':').map(Number);
        let diffMins = (outH * 60 + outM) - (inH * 60 + inM);
        if (diffMins < 0) diffMins += 24 * 60;
        finalHours = Math.max(0, (diffMins - breakMins) / 60);
      }
    }

    const logPayload = {
      ...formState,
      employeeName: selectedEmp.name,
      department: selectedEmp.department,
      role: selectedEmp.role,
      workingHours: finalHours
    };

    if (isEditing) {
      updateAttendanceLog({ ...logPayload, id: editingId });
      setIsEditing(false);
      setEditingId(null);
    } else {
      // Check for duplicate attendance on the same date
      const isDuplicate = attendance.some(a => a.employeeId === formState.employeeId && a.date === formState.date);
      if (isDuplicate) {
        alert("Attendance for this employee has already been registered on this date.");
        return;
      }
      addAttendanceLog(logPayload);
    }

    // Reset Form
    setFormState({
      employeeId: '',
      date: new Date().toISOString().split('T')[0],
      checkIn: '09:00',
      checkOut: '18:00',
      breakTime: '60',
      status: 'Present',
      remarks: ''
    });
  };

  const handleEdit = (log) => {
    setIsEditing(true);
    setEditingId(log.id);
    setFormState({
      employeeId: log.employeeId,
      date: log.date,
      checkIn: log.checkIn || '',
      checkOut: log.checkOut || '',
      breakTime: String(log.breakTime || '0'),
      status: log.status,
      remarks: log.remarks || ''
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this attendance entry?")) {
      deleteAttendanceLog(id);
    }
  };

  // Filter Attendance Logs
  const filteredAttendance = useMemo(() => {
    return attendance.filter(log => {
      const matchSearch = log.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDate = filterDate ? log.date === filterDate : true;
      const matchEmp = filterEmployeeId ? log.employeeId === filterEmployeeId : true;
      return matchSearch && matchDate && matchEmp;
    });
  }, [attendance, searchTerm, filterDate, filterEmployeeId]);

  // Aggregate stats based on FILTERED logs
  const stats = useMemo(() => {
    let present = 0;
    let absent = 0;
    let halfDay = 0;
    let leave = 0;
    let weeklyOff = 0;
    let totalHours = 0;

    filteredAttendance.forEach(log => {
      if (log.status === 'Present') present++;
      if (log.status === 'Absent') absent++;
      if (log.status === 'Half Day') halfDay++;
      if (log.status === 'Leave') leave++;
      if (log.status === 'Weekly Off') weeklyOff++;
      totalHours += parseFloat(log.workingHours) || 0;
    });

    return {
      totalLogs: filteredAttendance.length,
      present,
      absent,
      halfDay,
      leave,
      weeklyOff,
      totalHours
    };
  }, [filteredAttendance]);

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 bg-white shadow-xl rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-200">
      
      {/* Page Title */}
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h2 className="text-[22px] font-bold text-primary tracking-wide">Employee Attendance Registers</h2>
        <p className="text-[15px] text-gray-500 mt-1">Record check-ins, check-outs, break periods, and working hours for store workers.</p>
      </div>

      {/* Aggregate Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-7 gap-4 mb-6">
        <div className="bg-primary text-white p-3 rounded-xl shadow-sm text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider text-blue-200">Total Logged</p>
          <h4 className="text-lg font-black mt-0.5">{stats.totalLogs}</h4>
        </div>
        <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 p-3 rounded-xl text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Present</p>
          <h4 className="text-lg font-black mt-0.5">{stats.present}</h4>
        </div>
        <div className="bg-rose-50 text-rose-800 border border-rose-200 p-3 rounded-xl text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Absent</p>
          <h4 className="text-lg font-black mt-0.5">{stats.absent}</h4>
        </div>
        <div className="bg-amber-50 text-amber-800 border border-amber-200 p-3 rounded-xl text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Half Day</p>
          <h4 className="text-lg font-black mt-0.5">{stats.halfDay}</h4>
        </div>
        <div className="bg-purple-50 text-purple-800 border border-purple-200 p-3 rounded-xl text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Leave</p>
          <h4 className="text-lg font-black mt-0.5">{stats.leave}</h4>
        </div>
        <div className="bg-gray-50 text-gray-800 border border-gray-200 p-3 rounded-xl text-center">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Weekly Off</p>
          <h4 className="text-lg font-black mt-0.5">{stats.weeklyOff}</h4>
        </div>
        <div className="bg-blue-50 text-blue-800 border border-blue-200 p-3 rounded-xl text-center col-span-2 md:col-span-1">
          <p className="text-[9px] font-bold uppercase tracking-wider opacity-85">Total Hours</p>
          <h4 className="text-lg font-black mt-0.5">{stats.totalHours.toFixed(1)} hrs</h4>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Left Form: Attendance Entry */}
        <div className="xl:col-span-1 bg-gray-50 p-6 rounded-xl border border-gray-200 h-fit">
          <h3 className="font-bold text-[18px] text-primary pb-3 border-b mb-4 flex items-center gap-2">
            <Clock size={18} />
            {isEditing ? "Modify Attendance Log" : "New Attendance Log"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-[15px] font-semibold text-gray-700">
            <div>
              <label className="block text-gray-600 mb-1">Select Employee</label>
              <select
                value={formState.employeeId}
                disabled={isEditing}
                onChange={(e) => setFormState(prev => ({ ...prev, employeeId: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-bold disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">-- Choose Employee --</option>
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id}>{emp.name} ({emp.id})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1">Work Date</label>
                <input
                  type="date"
                  value={formState.date}
                  onChange={(e) => setFormState(prev => ({ ...prev, date: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                />
              </div>

              <div>
                <label className="block text-gray-600 mb-1">Attendance Status</label>
                <select
                  value={formState.status}
                  onChange={(e) => setFormState(prev => ({ ...prev, status: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-bold"
                >
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Half Day">Half Day</option>
                  <option value="Leave">Leave</option>
                  <option value="Weekly Off">Weekly Off</option>
                </select>
              </div>
            </div>

            {/* Render Timings ONLY if Present / Half Day */}
            {(formState.status === 'Present' || formState.status === 'Half Day') && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 mb-1">Check-In Time</label>
                    <input
                      type="time"
                      value={formState.checkIn}
                      onChange={(e) => setFormState(prev => ({ ...prev, checkIn: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-600 mb-1">Check-Out Time</label>
                    <input
                      type="time"
                      value={formState.checkOut}
                      onChange={(e) => setFormState(prev => ({ ...prev, checkOut: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-600 mb-1">Break Time (Minutes)</label>
                    <input
                      type="number"
                      placeholder="60"
                      value={formState.breakTime}
                      onChange={(e) => setFormState(prev => ({ ...prev, breakTime: e.target.value }))}
                      className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-bold text-center"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 mb-1">Working Hours (Calc)</label>
                    <input
                      type="text"
                      disabled
                      value={`${calculatedHours.toFixed(2)} Hrs`}
                      className="w-full border border-gray-200 rounded-lg p-2 bg-gray-100 font-extrabold text-center text-gray-500 cursor-not-allowed text-[15px]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-gray-600 mb-1">Remarks / Comments</label>
              <input
                type="text"
                placeholder="E.g., late entry, medical leave..."
                value={formState.remarks}
                onChange={(e) => setFormState(prev => ({ ...prev, remarks: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:border-primary bg-white text-[15px] font-normal"
              />
            </div>

            <div className="flex gap-2 pt-2 font-bold">
              <button
                type="submit"
                className="flex-grow bg-secondary hover:bg-secondary-dark text-white p-2.5 rounded-lg shadow transition-colors"
              >
                {isEditing ? "Save Attendance Log" : "Log Attendance"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setFormState({ employeeId: '', date: new Date().toISOString().split('T')[0], checkIn: '09:00', checkOut: '18:00', breakTime: '60', status: 'Present', remarks: '' });
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700 p-2.5 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Columns: Registers Directory List & Filters */}
        <div className="xl:col-span-2 space-y-4">
          
          {/* Filters Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-gray-50 p-3 rounded-xl border border-gray-200">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Filter by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 border border-gray-300 rounded-lg text-xs focus:outline-none focus:border-primary bg-white"
              />
            </div>
            <div>
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-primary bg-white"
              />
            </div>
            <div>
              <select
                value={filterEmployeeId}
                onChange={(e) => setFilterEmployeeId(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-1.5 px-3 text-xs focus:outline-none focus:border-primary bg-white"
              >
                <option value="">-- All Staff --</option>
                {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
              </select>
            </div>
          </div>

          {/* List Wrapper */}
          <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white">
            <div className="max-h-[460px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-[15px]">
                <thead>
                  <tr className="bg-gray-100 text-gray-700 border-b border-gray-200 font-bold text-[15px]">
                    <th className="p-3">EMPLOYEE</th>
                    <th className="p-3 text-center">DATE</th>
                    <th className="p-3 text-center">TIMINGS</th>
                    <th className="p-3 text-center">HOURS</th>
                    <th className="p-3 text-center">STATUS</th>
                    <th className="p-3 w-20 text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttendance.map((log) => (
                    <tr key={log.id} className="border-b border-gray-100 hover:bg-blue-50/20 transition-colors">
                      <td className="p-3">
                        <p className="font-semibold text-gray-800">{log.employeeName}</p>
                        <p className="text-[11px] text-gray-400">{log.employeeId} • {log.role}</p>
                      </td>
                      <td className="p-3 text-center text-gray-600 font-medium">{log.date}</td>
                      <td className="p-3 text-center text-xs text-gray-500 font-semibold">
                        {log.status === 'Present' || log.status === 'Half Day' ? (
                          `${log.checkIn} - ${log.checkOut} (${log.breakTime}m break)`
                        ) : (
                          <span className="text-gray-400 italic">--</span>
                        )}
                      </td>
                      <td className="p-3 text-center text-gray-600 font-bold">
                        {parseFloat(log.workingHours) > 0 ? `${parseFloat(log.workingHours).toFixed(1)} hrs` : '--'}
                      </td>
                      <td className="p-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                          log.status === 'Present' ? 'bg-emerald-100 text-emerald-800' :
                          log.status === 'Half Day' ? 'bg-amber-100 text-amber-800' :
                          log.status === 'Leave' ? 'bg-purple-100 text-purple-800' :
                          log.status === 'Weekly Off' ? 'bg-gray-100 text-gray-600' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="p-3 text-center flex items-center justify-center gap-1.5 mt-1">
                        <button
                          onClick={() => handleEdit(log)}
                          className="text-blue-600 hover:text-blue-800 p-1 hover:bg-blue-50 rounded"
                          title="Edit Log"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(log.id)}
                          className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                          title="Delete Log"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredAttendance.length === 0 && (
                    <tr>
                      <td colSpan="6" className="p-6 text-center text-gray-400 italic">No attendance records found.</td>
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
