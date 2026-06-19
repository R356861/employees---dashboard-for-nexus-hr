# 🧑‍💼 Employee Dashboard

A modern, feature-rich **Employee Management Dashboard** built with **React 18**, **Vite**, **Tailwind CSS**, and **Recharts**. It delivers real-time workforce analytics, employee management, attendance tracking, and a clean dark-mode UI — all in a single-page application.

---

## ✨ Features

- 🔐 **Login / Authentication** — Secure login page with credential validation
- 📊 **Live Metric Cards** — Real-time counters for total employees, average salary, attendance rate, and online count (auto-updates every 3 seconds)
- 📈 **Interactive Charts** — Bar and line charts (Recharts) for payroll trends and department distribution
- 👥 **Employee Directory Table** — Paginated table with avatar, role, department, salary, attendance bar, and status badge
- ➕ **Add Employee** — Modal form to add a new employee (name, department, role, salary)
- 🗑️ **Remove Employee** — One-click remove button on every table row
- 🔍 **Search & Filter** — Search by name/role/department; filter by department category; salary range queries (`>90000`, `<70000`, `80000-100000`)
- 📅 **Date Range Filter** — Today / Last 7 Days / Last 30 Days chart views
- 🕐 **Attendance Overview** — Dedicated attendance page with summary cards and check-in log
- ⚙️ **Settings Page** — Notification and system preference toggles
- 🌙 **Dark Mode** — Full dark/light theme support via Tailwind CSS

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI Framework |
| [Vite 5](https://vitejs.dev/) | Build Tool & Dev Server |
| [Tailwind CSS 3](https://tailwindcss.com/) | Styling |
| [Recharts](https://recharts.org/) | Charts & Data Visualization |
| [Lucide React](https://lucide.dev/) | Icons |
| [date-fns](https://date-fns.org/) | Date Formatting |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Class Utilities |

---

## 📁 Project Structure

```
employee-dashboard/
├── public/
├── src/
│   ├── components/
│   │   ├── dashboard/
│   │   │   ├── Charts.jsx          # Bar & line chart components
│   │   │   ├── EmployeeTable.jsx   # Paginated employee table with remove
│   │   │   └── MetricCards.jsx     # Live KPI metric cards
│   │   ├── layout/
│   │   │   └── DashboardLayout.jsx # Sidebar, topbar, nav layout
│   │   ├── AddEmployeeModal.jsx    # Add employee form modal
│   │   └── Login.jsx               # Login page
│   ├── utils/
│   │   ├── useDashboardData.js     # Central state hook (employees, metrics, filters)
│   │   └── mockData.js             # Mock employee & chart seed data
│   ├── App.jsx                     # Root component & routing
│   ├── index.css                   # Global styles & Tailwind directives
│   └── main.jsx                    # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/employee-dashboard.git

# 2. Navigate to the project folder
cd employee-dashboard

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 🔑 Login Credentials

| Field | Value |
|---|---|
| Username / Email | `admin` |
| Password | `password` |

> These are mock credentials for demo purposes only.

---

## 📸 Screenshots

> Add screenshots here after deployment.

---

## 🔧 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

---

## 📦 Key Custom Hook — `useDashboardData`

All dashboard state is centralized in `src/utils/useDashboardData.js`:

- **`employees`** — Filtered employee list based on search/category
- **`metrics`** — Live-updating KPI metrics (salary, attendance, online count)
- **`chartData`** — Date-range-adjusted chart data
- **`addEmployee(data)`** — Adds a new employee to the list
- **`removeEmployee(id)`** — Removes an employee by ID
- **`setSearchQuery(q)`** — Triggers search/salary filter
- **`setCategoryFilter(dept)`** — Filters by department
- **`setDateRange(range)`** — Changes chart date range

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  Made with ❤️ using React + Vite + Tailwind CSS
</div>
