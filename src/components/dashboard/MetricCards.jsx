import React from 'react';
import { Users, DollarSign, Activity, UserPlus, UserMinus } from 'lucide-react';

const MetricCard = ({ title, value, trend, icon: Icon, trendUp, progress }) => {
  return (
    <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br from-cyber-accent/10 to-emerald-teal/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <div>
          <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 dark:text-white">{value}</h3>
        </div>
        <div className="p-3 bg-slate-100 dark:bg-cyber-indigo rounded-xl text-cyber-accent dark:text-emerald-teal">
          <Icon size={24} />
        </div>
      </div>
      
      <div className="flex items-center justify-between mt-4 relative z-10">
        <div className={`flex items-center text-sm font-medium ${trendUp ? 'text-emerald-teal' : 'text-rose-500'}`}>
          <span className="flex items-center bg-emerald-teal/10 dark:bg-emerald-teal/20 px-2 py-0.5 rounded-full mr-2">
            {trend}
          </span>
          <span className="text-slate-400 dark:text-slate-500 font-normal text-xs">vs last month</span>
        </div>
      </div>

      {progress !== undefined && (
        <div className="mt-4 h-1.5 w-full bg-slate-100 dark:bg-cyber-indigo rounded-full overflow-hidden relative z-10">
          <div 
            className="h-full bg-gradient-to-r from-cyber-accent to-emerald-teal rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      )}
    </div>
  );
};

export default function MetricCards({ metrics }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <MetricCard 
        title="Active Employees" 
        value={metrics.totalEmployees} 
        trend={metrics.employeesTrend} 
        icon={Users}
        trendUp={true}
      />
      <MetricCard 
        title="Avg. Monthly Salary" 
        value={`$${(metrics.avgSalary / 1000).toFixed(1)}k`} 
        trend={metrics.salaryTrend} 
        icon={DollarSign}
        trendUp={false} // higher salary expense might be red, but let's just make it red
      />
      <MetricCard 
        title="Today's Attendance" 
        value={`${metrics.attendanceRate.toFixed(1)}%`} 
        trend={metrics.attendanceTrend} 
        icon={Activity}
        trendUp={true}
        progress={metrics.attendanceRate}
      />
      <MetricCard 
        title="Online Now (Live)" 
        value={metrics.onlineNow} 
        trend={`+${metrics.newJoiners} New`} 
        icon={Activity}
        trendUp={true}
      />
    </div>
  );
}
