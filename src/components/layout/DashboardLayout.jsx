import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Settings, 
  Menu, 
  Bell, 
  Search, 
  Sun, 
  Moon,
  LogOut
} from 'lucide-react';

const Sidebar = ({ isOpen, setIsOpen, currentView, setCurrentView, onLogout }) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Calendar, label: 'Attendance' },
    { icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-cyber-dark border-r border-slate-200 dark:border-cyber-purple/50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
      <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200 dark:border-cyber-purple/50">
        <span className="text-xl font-bold text-gradient">NexusHR</span>
        <button onClick={() => setIsOpen(false)} className="md:hidden text-slate-500 dark:text-slate-400">
          <Menu size={20} />
        </button>
      </div>
      <nav className="p-4 space-y-2">
        {navItems.map((item, idx) => {
          const isActive = currentView === item.label;
          return (
            <button
              key={idx}
              onClick={() => {
                setCurrentView(item.label);
                setIsOpen(false); // Close mobile sidebar on click
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                isActive 
                  ? 'bg-cyber-indigo text-white dark:bg-cyber-purple dark:text-white' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-cyber-purple/20 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <item.icon size={20} className={isActive ? 'text-emerald-teal' : ''} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
        
        <div className="mt-auto pt-4 border-t border-slate-200 dark:border-cyber-purple/50">
          <button
            onClick={() => {
              setIsOpen(false);
              onLogout();
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-slate-600 dark:text-slate-400 hover:bg-red-500/10 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  );
};

const Header = ({ setIsSidebarOpen, setDateRange, setSearchQuery, searchQuery, dateRange, onLogout }) => {
  const [isDark, setIsDark] = useState(true);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [notificationFilter, setNotificationFilter] = useState('All');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Mock notifications with department info
  const notifications = [
    { id: 1, title: 'New employee joined', message: 'Sarah Johnson joined Engineering team', time: '2 mins ago', type: 'new-employee', read: false, department: 'Engineering' },
    { id: 2, title: 'System update completed', message: 'Dashboard has been updated to v2.1.0', time: '1 hour ago', type: 'system', read: false, department: 'All' },
    { id: 3, title: 'Attendance alert', message: 'Employee absence rate increased by 5%', time: '3 hours ago', type: 'alert', read: true, department: 'Design' },
    { id: 4, title: 'Payroll processed', message: 'Monthly payroll for June has been processed', time: '1 day ago', type: 'payroll', read: true, department: 'All' },
    { id: 5, title: 'Team update', message: 'New Project Manager joined Product team', time: '2 days ago', type: 'new-employee', read: true, department: 'Product' },
    { id: 6, title: 'HR notification', message: 'Benefits enrollment open for HR team', time: '3 days ago', type: 'alert', read: true, department: 'HR' },
  ];

  // Filter notifications based on selected category
  const filteredNotifications = notificationFilter === 'All' 
    ? notifications 
    : notifications.filter(n => n.department === notificationFilter || n.department === 'All');

  return (
    <header className="h-16 glass-panel sticky top-0 z-40 flex items-center justify-between px-4 md:px-6">
      <div className="flex items-center gap-4 flex-1">
        <button onClick={() => setIsSidebarOpen(true)} className="md:hidden text-slate-600 dark:text-slate-300">
          <Menu size={24} />
        </button>
        
        {/* Search */}
        <div className="relative max-w-md w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            id="header-search"
            type="text" 
            placeholder="Search employees or roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-12 py-2 bg-slate-100 dark:bg-cyber-indigo/50 border border-transparent dark:border-cyber-purple/30 focus:border-emerald-teal rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-teal/20 text-slate-900 dark:text-slate-100 transition-all"
          />

          {/* Search Button: focuses input and triggers the current query */}
          <button
            onClick={() => {
              const el = document.getElementById('header-search');
              if (el) el.focus();
              // Optional: trigger a search action if needed (keeps current behavior)
            }}
            aria-label="Search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 dark:text-slate-300 p-1 rounded-full hover:bg-slate-200 dark:hover:bg-cyber-purple/30 transition-colors"
          >
            <Search size={16} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Date Range Picker */}
        <select 
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="bg-slate-100 dark:bg-cyber-indigo text-slate-700 dark:text-slate-200 text-sm rounded-lg px-3 py-2 border-none focus:ring-2 focus:ring-emerald-teal outline-none cursor-pointer"
        >
          <option value="Today">Today</option>
          <option value="Last 7 Days">Last 7 Days</option>
          <option value="Last 30 Days">Last 30 Days</option>
        </select>

        {/* Theme Toggle */}
        <button 
          onClick={() => setIsDark(!isDark)} 
          className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-cyber-purple/50 transition-colors"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="relative p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-cyber-purple/50 transition-colors"
          >
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-teal rounded-full animate-pulse"></span>
          </button>

          {/* Notifications Dropdown Panel */}
          {isNotificationsOpen && (
            <>
              {/* Backdrop */}
              <div 
                className="fixed inset-0 z-30"
                onClick={() => setIsNotificationsOpen(false)}
              ></div>

              {/* Panel */}
              <div className="absolute right-0 top-12 w-96 glass-panel rounded-2xl shadow-2xl z-40 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[600px] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-4 border-b border-slate-200 dark:border-cyber-purple/50 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                  <span className="text-xs bg-cyber-accent text-white px-2 py-1 rounded-full">
                    {filteredNotifications.filter(n => !n.read).length} New
                  </span>
                </div>

                {/* Filter Buttons */}
                <div className="px-3 py-3 border-b border-slate-200 dark:border-cyber-purple/30 flex gap-2 overflow-x-auto">
                  {['All', 'Engineering', 'Design', 'Product', 'HR'].map((dept) => (
                    <button
                      key={dept}
                      onClick={() => setNotificationFilter(dept)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                        notificationFilter === dept
                          ? 'bg-cyber-accent text-white shadow-md shadow-cyber-accent/50'
                          : 'bg-slate-100 dark:bg-cyber-indigo/30 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-cyber-purple/50'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>

                {/* Notifications List */}
                <div className="overflow-y-auto flex-1 divide-y divide-slate-200 dark:divide-cyber-purple/30">
                  {filteredNotifications.length === 0 ? (
                    <div className="p-8 flex flex-col items-center justify-center h-full">
                      <p className="text-slate-500 dark:text-slate-400 text-sm">No notifications for {notificationFilter}</p>
                    </div>
                  ) : (
                    filteredNotifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-4 hover:bg-slate-50 dark:hover:bg-cyber-indigo/20 transition-colors cursor-pointer border-l-4 ${
                          notif.type === 'new-employee' ? 'border-emerald-teal' :
                          notif.type === 'system' ? 'border-cyber-accent' :
                          notif.type === 'alert' ? 'border-amber-500' :
                          'border-slate-300'
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                            notif.type === 'new-employee' ? 'bg-emerald-teal/10' :
                            notif.type === 'system' ? 'bg-cyber-accent/10' :
                            notif.type === 'alert' ? 'bg-amber-500/10' :
                            'bg-slate-200 dark:bg-cyber-indigo/30'
                          }`}>
                            {!notif.read && <div className="w-2 h-2 bg-emerald-teal rounded-full animate-pulse"></div>}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 dark:text-white">{notif.title}</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">{notif.message}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2">{notif.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Footer */}
                <div className="p-3 border-t border-slate-200 dark:border-cyber-purple/50 text-center">
                  <button className="text-sm text-emerald-teal hover:text-cyber-accent font-medium transition-colors">
                    View All Notifications
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile with User Menu */}
        <div className="relative">
          <button
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyber-accent to-emerald-teal p-[2px] hover:shadow-lg hover:shadow-cyber-accent/50 transition-all"
          >
            <div className="w-full h-full rounded-full bg-white dark:bg-cyber-dark overflow-hidden">
              <img src="https://i.pravatar.cc/150?u=admin" alt="Admin" className="w-full h-full object-cover" />
            </div>
          </button>

          {/* User Menu Dropdown */}
          {isUserMenuOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setIsUserMenuOpen(false)}></div>
              <div className="absolute right-0 top-12 w-48 glass-panel rounded-xl shadow-xl z-40 animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
                <div className="p-4 border-b border-slate-200 dark:border-cyber-purple/50">
                  <p className="font-semibold text-slate-900 dark:text-white">Admin User</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">admin@company.com</p>
                </div>
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-slate-700 dark:text-slate-300 hover:bg-red-500/10 dark:hover:bg-red-500/20 hover:text-red-600 dark:hover:text-red-400 transition-colors border-t border-slate-200 dark:border-cyber-purple/50"
                >
                  <LogOut size={18} />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default function DashboardLayout({ children, setDateRange, setSearchQuery, searchQuery, dateRange, currentView, setCurrentView, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-cyber-dark selection:bg-emerald-teal/30">
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} currentView={currentView} setCurrentView={setCurrentView} onLogout={onLogout} />
      
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <Header 
          setIsSidebarOpen={setIsSidebarOpen} 
          setDateRange={setDateRange}
          setSearchQuery={setSearchQuery}
          searchQuery={searchQuery}
          dateRange={dateRange}
          onLogout={onLogout}
        />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 scroll-smooth">
          {children}
        </main>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
