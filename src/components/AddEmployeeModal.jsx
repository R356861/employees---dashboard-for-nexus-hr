import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AddEmployeeModal({ isOpen, onClose, onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    department: 'Engineering',
    role: '',
    salary: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      name: formData.name,
      department: formData.department,
      role: formData.role,
      salary: parseInt(formData.salary, 10) || 60000,
    });
    setFormData({ name: '', department: 'Engineering', role: '', salary: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="glass-panel w-full max-w-lg rounded-3xl p-6 md:p-8 relative z-10 animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Add New Employee</h2>
          <button 
            onClick={onClose}
            className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-cyber-purple/50 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-cyber-indigo/50 border border-slate-200 dark:border-cyber-purple/30 rounded-xl focus:ring-2 focus:ring-emerald-teal outline-none text-slate-900 dark:text-white"
              placeholder="Jane Doe"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department</label>
              <select 
                value={formData.department}
                onChange={e => setFormData({...formData, department: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-cyber-indigo/50 border border-slate-200 dark:border-cyber-purple/30 rounded-xl focus:ring-2 focus:ring-emerald-teal outline-none text-slate-900 dark:text-white"
              >
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Product">Product</option>
                <option value="HR">HR</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Role</label>
              <input 
                required
                type="text" 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-cyber-indigo/50 border border-slate-200 dark:border-cyber-purple/30 rounded-xl focus:ring-2 focus:ring-emerald-teal outline-none text-slate-900 dark:text-white"
                placeholder="e.g. Frontend Dev"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Annual Salary ($)</label>
            <input 
              required
              type="number" 
              value={formData.salary}
              onChange={e => setFormData({...formData, salary: e.target.value})}
              className="w-full px-4 py-2 bg-slate-50 dark:bg-cyber-indigo/50 border border-slate-200 dark:border-cyber-purple/30 rounded-xl focus:ring-2 focus:ring-emerald-teal outline-none text-slate-900 dark:text-white"
              placeholder="85000"
            />
          </div>

          <div className="mt-8 flex gap-3 justify-end">
            <button 
              type="button" 
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-cyber-purple/30 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-5 py-2 text-sm font-medium text-white bg-emerald-teal hover:bg-emerald-accent rounded-xl shadow-lg shadow-emerald-teal/30 transition-all"
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
