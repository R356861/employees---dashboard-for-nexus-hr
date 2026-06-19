import { useState, useEffect, useMemo } from 'react';
import { generateInitialEmployees, initialChartData, departmentDistribution } from './mockData';

export const useDashboardData = () => {
  const [employees, setEmployees] = useState(generateInitialEmployees());
  const [chartData, setChartData] = useState(initialChartData);
  const [deptDist, setDeptDist] = useState(departmentDistribution);

  // Filters
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(null);

  // Live Metrics state
  const [metrics, setMetrics] = useState({
    totalEmployees: 45,
    employeesTrend: '+12%',
    avgSalary: 95000,
    salaryTrend: '+5.2%',
    attendanceRate: 96,
    attendanceTrend: '+1.1%',
    newJoiners: 5,
    layoffs: 1,
    onlineNow: 38
  });

  // Simulated Live Update Interval
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        onlineNow: Math.max(30, Math.min(45, prev.onlineNow + (Math.random() > 0.5 ? 1 : -1))),
        attendanceRate: prev.attendanceRate + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 0.1 : -0.1) : 0)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Recalculate payroll metrics whenever the base employee list changes
  useEffect(() => {
    const totalPayroll = employees.reduce((sum, e) => sum + (e.salary || 0), 0);
    const avgSalary = employees.length ? Math.round(totalPayroll / employees.length) : 0;
    setMetrics(prev => ({
      ...prev,
      totalEmployees: employees.length,
      avgSalary,
      totalPayroll
    }));
  }, [employees]);

  // Compute filtered employees
  const filteredEmployees = useMemo(() => {
    const sq = searchQuery.trim();
    let salaryFilter = null;
    const mRange = sq.match(/(?:salary\s*[:=]\s*)?(\d+)\s*-\s*(\d+)/i);
    const mGt = sq.match(/(?:salary\s*[:=]\s*)?>\s*(\d+)/i);
    const mLt = sq.match(/(?:salary\s*[:=]\s*)?<\s*(\d+)/i);
    const mEq = sq.match(/(?:salary\s*[:=]\s*)?(\d+)$/i);

    if (mRange) {
      salaryFilter = { type: 'range', min: parseInt(mRange[1], 10), max: parseInt(mRange[2], 10) };
    } else if (mGt) {
      salaryFilter = { type: 'gt', value: parseInt(mGt[1], 10) };
    } else if (mLt) {
      salaryFilter = { type: 'lt', value: parseInt(mLt[1], 10) };
    } else if (mEq && /salary/i.test(sq)) {
      salaryFilter = { type: 'eq', value: parseInt(mEq[1], 10) };
    }

    return employees.filter(emp => {
      const matchesCategory = categoryFilter ? emp.department === categoryFilter : true;

      if (salaryFilter) {
        const s = emp.salary || 0;
        switch (salaryFilter.type) {
          case 'range':
            return matchesCategory && s >= salaryFilter.min && s <= salaryFilter.max;
          case 'gt':
            return matchesCategory && s > salaryFilter.value;
          case 'lt':
            return matchesCategory && s < salaryFilter.value;
          case 'eq':
            return matchesCategory && s === salaryFilter.value;
          default:
            return false;
        }
      }

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        emp.name.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q);
      return matchesSearch && matchesCategory;
    });
  }, [employees, searchQuery, categoryFilter]);

  // Adjust chart data based on date range (simulated)
  const filteredChartData = useMemo(() => {
    if (dateRange === 'Today') return [chartData[chartData.length - 1]];
    if (dateRange === 'Last 7 Days') return chartData.slice(-2);
    return chartData;
  }, [dateRange, chartData]);

  // Add new employee
  const addEmployee = (newEmpData) => {
    const newEmployee = {
      id: `EMP-${1000 + employees.length + 1}`,
      name: newEmpData.name,
      department: newEmpData.department,
      role: newEmpData.role,
      salary: newEmpData.salary,
      status: 'Active',
      joinDate: new Date().toISOString(),
      attendanceRate: 96,
      avatarUrl: `https://i.pravatar.cc/150?u=${newEmpData.name}`
    };
    setEmployees(prev => [newEmployee, ...prev]);
  };

  // Remove employee by id
  const removeEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  // Compute display metrics based on filtered employees
  const displayMetrics = useMemo(() => {
    const totalEmployees = filteredEmployees.length;
    const totalPayroll = filteredEmployees.reduce((sum, e) => sum + (e.salary || 0), 0);
    const avgSalary = totalEmployees ? Math.round(totalPayroll / totalEmployees) : 0;
    const attendanceRate = totalEmployees
      ? filteredEmployees.reduce((s, e) => s + (e.attendanceRate || 0), 0) / totalEmployees
      : metrics.attendanceRate;

    return {
      ...metrics,
      totalEmployees,
      avgSalary,
      totalPayroll,
      attendanceRate
    };
  }, [metrics, filteredEmployees]);

  return {
    metrics: displayMetrics,
    chartData: filteredChartData,
    deptDist,
    employees: filteredEmployees,
    allEmployees: employees,
    setDateRange,
    setSearchQuery,
    setCategoryFilter,
    addEmployee,
    removeEmployee,
    dateRange,
    searchQuery,
    categoryFilter
  };
};
