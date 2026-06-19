import React, { useState } from 'react';
import { format } from 'date-fns';
import { ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';

export default function EmployeeTable({ employees, onRemove }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(employees.length / itemsPerPage);

  const paginatedEmployees = employees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-emerald-teal/10 text-emerald-teal border-emerald-teal/20';
      case 'On Notice': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'On Leave': return 'bg-cyber-accent/10 text-cyber-accent border-cyber-accent/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col">
      <div className="p-6 border-b border-slate-200 dark:border-cyber-purple/50 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Employee Directory</h3>
        <span className="text-sm text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-cyber-indigo px-3 py-1 rounded-full">
          {employees.length} Members
        </span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 dark:bg-cyber-indigo/30 border-b border-slate-200 dark:border-cyber-purple/50">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Role & Dept</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Salary</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Attendance</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-cyber-purple/30">
            {paginatedEmployees.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                  No employees found matching the filters.
                </td>
              </tr>
            ) : (
              paginatedEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50 dark:hover:bg-cyber-indigo/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={emp.avatarUrl} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-cyber-purple/50" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-cyber-accent transition-colors">{emp.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-800 dark:text-slate-200">{emp.role}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{emp.department}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(emp.status)}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800 dark:text-slate-200 font-medium">
                    ${emp.salary.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-200 dark:bg-cyber-indigo rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${emp.attendanceRate >= 95 ? 'bg-emerald-teal' : emp.attendanceRate >= 90 ? 'bg-cyber-accent' : 'bg-amber-500'}`}
                          style={{ width: `${emp.attendanceRate}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-slate-600 dark:text-slate-400">{emp.attendanceRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      id={`remove-emp-${emp.id}`}
                      onClick={() => onRemove && onRemove(emp.id)}
                      title="Remove employee"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-500 hover:text-white hover:bg-red-500 border border-red-500/30 hover:border-red-500 rounded-lg transition-all duration-200"
                    >
                      <Trash2 size={13} />
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-200 dark:border-cyber-purple/50 flex items-center justify-between">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-medium text-slate-900 dark:text-white">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="font-medium text-slate-900 dark:text-white">{Math.min(currentPage * itemsPerPage, employees.length)}</span> of <span className="font-medium text-slate-900 dark:text-white">{employees.length}</span> results
          </p>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-cyber-indigo disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                    currentPage === i + 1
                      ? 'bg-cyber-accent text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-cyber-indigo'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-cyber-indigo disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
