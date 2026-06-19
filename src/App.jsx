import React, { useState, useEffect } from 'react';
import DashboardLayout from './components/layout/DashboardLayout';
import MetricCards from './components/dashboard/MetricCards';
import Charts from './components/dashboard/Charts';
import EmployeeTable from './components/dashboard/EmployeeTable';
import AddEmployeeModal from './components/AddEmployeeModal';
import Login from './components/Login';
import { useDashboardData } from './utils/useDashboardData';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('Dashboard');

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('Dashboard');
  };
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);

  const { 
    metrics, 
    chartData, 
    employees, 
    setDateRange, 
    setSearchQuery, 
    setCategoryFilter,
    addEmployee,
    removeEmployee,
    dateRange,
    categoryFilter,
    searchQuery
  } = useDashboardData();

  // Helper function to render the correct view content
  const renderView = () => {
    switch(currentView) {
      case 'Employees':
        return (
          <div className="animate-in fade-in duration-500">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Employee Directory</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">
              Employee management has been removed from this dashboard.
            </p>
          </div>
        );
      case 'Attendance':
        return (
          <div className="animate-in fade-in duration-500 space-y-6">
            {/* Attendance Summary Card */}
            <div className="glass-panel p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Attendance Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-emerald-teal/10 to-emerald-teal/5 rounded-xl p-6 border border-emerald-teal/20">
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Overall Attendance Rate</p>
                  <p className="text-4xl font-bold text-emerald-teal">96.1%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">↑ 1.2% from last month</p>
                </div>
                <div className="bg-gradient-to-br from-cyber-accent/10 to-cyber-accent/5 rounded-xl p-6 border border-cyber-accent/20">
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Present Today</p>
                  <p className="text-4xl font-bold text-cyber-accent">42/45</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">3 employees on leave</p>
                </div>
                <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 rounded-xl p-6 border border-amber-500/20">
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Average Check-in Time</p>
                  <p className="text-4xl font-bold text-amber-500">9:12 AM</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">3 min early than usual</p>
                </div>
              </div>
            </div>

            {/* Recent Attendance Log */}
            <div className="glass-panel rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-cyber-purple/50">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white">Recent Check-ins</h3>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-cyber-purple/30">
                {[
                  { name: 'John Doe', time: '09:05 AM', status: 'On Time', date: 'Today' },
                  { name: 'Jane Smith', time: '09:15 AM', status: 'On Time', date: 'Today' },
                  { name: 'Mike Johnson', time: '08:55 AM', status: 'Early', date: 'Today' },
                  { name: 'Sarah Williams', time: 'On Leave', status: 'On Leave', date: 'Today' },
                  { name: 'Emma Brown', time: '09:20 AM', status: 'On Time', date: 'Today' },
                ].map((log, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-cyber-indigo/20 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyber-accent to-emerald-teal p-[2px]">
                        <div className="w-full h-full rounded-full bg-white dark:bg-cyber-dark flex items-center justify-center">
                          <span className="text-sm font-bold text-cyber-accent">{log.name.charAt(0)}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">{log.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{log.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{log.time}</p>
                      <span className={`text-xs font-medium ${
                        log.status === 'Early' ? 'text-emerald-teal' : 
                        log.status === 'On Time' ? 'text-emerald-teal' :
                        'text-amber-500'
                      }`}>
                        {log.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'Settings':
        return (
          <div className="animate-in fade-in duration-500 space-y-6 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">System Settings</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your preferences and notifications</p>
            </div>

            {/* Notification Settings */}
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Notifications</h3>
              <div className="space-y-4">
                {[
                  { label: 'Email Notifications', desc: 'Receive updates via email', default: true },
                  { label: 'Weekly Reports', desc: 'Get weekly summary reports', default: true },
                  { label: 'Attendance Alerts', desc: 'Alerts for attendance anomalies', default: false },
                  { label: 'Push Notifications', desc: 'Desktop notifications for urgent items', default: true },
                ].map((setting, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-cyber-indigo/20 rounded-xl">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{setting.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{setting.desc}</p>
                    </div>
                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      setting.default 
                        ? 'bg-emerald-teal' 
                        : 'bg-slate-300 dark:bg-cyber-purple/50'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        setting.default ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* System Settings */}
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">System</h3>
              <div className="space-y-4">
                {[
                  { label: 'Auto Logout', desc: 'Logout after 30 minutes of inactivity', default: true },
                  { label: 'Two-Factor Authentication', desc: 'Add extra security to your account', default: false },
                  { label: 'Remember Login', desc: 'Keep me logged in on this device', default: true },
                ].map((setting, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-cyber-indigo/20 rounded-xl">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{setting.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{setting.desc}</p>
                    </div>
                    <button className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      setting.default 
                        ? 'bg-emerald-teal' 
                        : 'bg-slate-300 dark:bg-cyber-purple/50'
                    }`}>
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        setting.default ? 'translate-x-6' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'Dashboard':
      default:
        return (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  Employee <span className="text-gradient">Overview</span>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                  Real-time analytics and workforce management
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {/* Category Filters */}
                <div className="flex bg-white dark:bg-cyber-indigo rounded-lg p-1 shadow-sm border border-slate-200 dark:border-cyber-purple/30">
                  {['All', 'Engineering', 'Design', 'Product', 'HR'].map(category => (
                    <button
                      key={category}
                      onClick={() => setCategoryFilter(category === 'All' ? null : category)}
                      className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                        (category === 'All' && !categoryFilter) || category === categoryFilter
                          ? 'bg-cyber-accent text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-cyber-purple/50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Add Employee Button */}
                <button
                  id="add-employee-btn"
                  onClick={() => setIsAddEmployeeOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-teal hover:bg-emerald-600 text-white text-sm font-semibold rounded-lg shadow-md shadow-emerald-teal/30 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <span className="text-lg leading-none">+</span> Add Employee
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <MetricCards metrics={metrics} />

            {/* Charts Grid */}
            <Charts chartData={chartData} />

            {/* Data Table */}
            <EmployeeTable employees={employees} onRemove={removeEmployee} />
          </div>
        );
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={setIsAuthenticated} />;
  }

  return (
    <>
      <DashboardLayout 
        setDateRange={setDateRange} 
        setSearchQuery={setSearchQuery}
        searchQuery={searchQuery}
        dateRange={dateRange}
        currentView={currentView}
        setCurrentView={setCurrentView}
        onLogout={handleLogout}
      >
        {renderView()}
      </DashboardLayout>
      <AddEmployeeModal 
        isOpen={isAddEmployeeOpen}
        onClose={() => setIsAddEmployeeOpen(false)}
        onAdd={addEmployee}
      />
    </>
  );
}

export default App;
