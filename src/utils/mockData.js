export const generateInitialEmployees = () => {
  const departments = ['Engineering', 'Design', 'Product', 'HR'];
  const roles = {
    'Engineering': ['Frontend Dev', 'Backend Dev', 'DevOps', 'Tech Lead'],
    'Design': ['UI/UX Designer', 'Product Designer', 'Design Lead'],
    'Product': ['Product Manager', 'Scrum Master', 'Data Analyst'],
    'HR': ['HR Manager', 'Recruiter', 'Employee Relations']
  };
  const statuses = ['Active', 'On Notice', 'On Leave'];

  const employees = [];
  for (let i = 1; i <= 45; i++) {
    const dept = departments[Math.floor(Math.random() * departments.length)];
    const roleList = roles[dept];
    const joinDate = new Date();
    joinDate.setMonth(joinDate.getMonth() - Math.floor(Math.random() * 24)); // Joined in last 2 years

    employees.push({
      id: `EMP-${1000 + i}`,
      name: `Employee ${i}`,
      department: dept,
      role: roleList[Math.floor(Math.random() * roleList.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      salary: 60000 + Math.floor(Math.random() * 90000), // 60k to 150k
      joinDate: joinDate.toISOString(),
      attendanceRate: 85 + Math.floor(Math.random() * 15), // 85% to 100%
      avatarUrl: `https://i.pravatar.cc/150?u=${1000 + i}`
    });
  }
  return employees;
};

export const initialChartData = [
  { month: 'Jan', expense: 120000, headcount: 30, attendance: 96 },
  { month: 'Feb', expense: 125000, headcount: 32, attendance: 95 },
  { month: 'Mar', expense: 135000, headcount: 35, attendance: 97 },
  { month: 'Apr', expense: 132000, headcount: 34, attendance: 92 },
  { month: 'May', expense: 140000, headcount: 38, attendance: 94 },
  { month: 'Jun', expense: 148000, headcount: 42, attendance: 98 },
  { month: 'Jul', expense: 155000, headcount: 45, attendance: 96 },
];

export const departmentDistribution = [
  { name: 'Engineering', value: 20 },
  { name: 'Design', value: 8 },
  { name: 'Product', value: 12 },
  { name: 'HR', value: 5 },
];
