import { useState } from 'react';
import {
  Users,
  BarChart3,
  FileText,
  Calendar,
  TrendingUp,
  Activity,
  UserX,
  Plus,
  Trash2,
  Ban,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export function AdminDashboardView() {
  const [activeTab, setActiveTab] = useState('analytics');

  const workloadData = [
    { name: 'Dr. Anderson', appointments: 45 },
    { name: 'Dr. Chen', appointments: 38 },
    { name: 'Dr. Rodriguez', appointments: 52 },
    { name: 'Dr. Wilson', appointments: 31 },
    { name: 'Dr. Martinez', appointments: 41 },
  ];

  const peakHoursData = [
    { hour: '8 AM', monday: 5, tuesday: 7, wednesday: 6, thursday: 8, friday: 9 },
    { hour: '9 AM', monday: 12, tuesday: 14, wednesday: 13, thursday: 15, friday: 16 },
    { hour: '10 AM', monday: 18, tuesday: 20, wednesday: 19, thursday: 21, friday: 22 },
    { hour: '11 AM', monday: 15, tuesday: 17, wednesday: 16, thursday: 18, friday: 19 },
    { hour: '12 PM', monday: 8, tuesday: 9, wednesday: 7, thursday: 10, friday: 11 },
    { hour: '2 PM', monday: 14, tuesday: 16, wednesday: 15, thursday: 17, friday: 18 },
    { hour: '3 PM', monday: 16, tuesday: 18, wednesday: 17, thursday: 19, friday: 20 },
    { hour: '4 PM', monday: 11, tuesday: 13, wednesday: 12, thursday: 14, friday: 15 },
  ];

  const appointmentStatusData = [
    { name: 'Completed', value: 342, color: '#14b8a6' },
    { name: 'Cancelled', value: 58, color: '#ef4444' },
    { name: 'No Show', value: 23, color: '#f59e0b' },
    { name: 'Rescheduled', value: 47, color: '#3b82f6' },
  ];

  const users = [
    { id: 1, name: 'Dr. Sarah Anderson', role: 'Cardiologist', status: 'Active', patients: 342 },
    { id: 2, name: 'Dr. Michael Chen', role: 'Dermatologist', status: 'Active', patients: 289 },
    { id: 3, name: 'Dr. Emily Rodriguez', role: 'Pediatrician', status: 'Active', patients: 412 },
    { id: 4, name: 'Dr. James Wilson', role: 'Orthopedic', status: 'Active', patients: 267 },
    { id: 5, name: 'Dr. Lisa Martinez', role: 'Neurologist', status: 'Inactive', patients: 198 },
  ];

  const patients = [
    { id: 1, name: 'John Doe', email: 'john.doe@email.com', appointments: 5, status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@email.com', appointments: 3, status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob.j@email.com', appointments: 8, status: 'Active' },
    { id: 4, name: 'Alice Williams', email: 'alice.w@email.com', appointments: 2, status: 'Blocked' },
    { id: 5, name: 'Charlie Brown', email: 'charlie.b@email.com', appointments: 6, status: 'Active' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-teal-700">MediBook Admin</h1>
          <p className="text-sm text-gray-500 mt-1">Management Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg ${
              activeTab === 'users'
                ? 'bg-teal-50 text-teal-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Users className="w-5 h-5" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg ${
              activeTab === 'analytics'
                ? 'bg-teal-50 text-teal-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Analytics
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg ${
              activeTab === 'reports'
                ? 'bg-teal-50 text-teal-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <FileText className="w-5 h-5" />
            Reports
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-semibold text-gray-900">
              {activeTab === 'analytics' ? 'Analytics Dashboard' : 'User Management'}
            </h2>
            <p className="text-gray-600 mt-1">
              {activeTab === 'analytics'
                ? 'Overview of system performance and key metrics'
                : 'Manage doctors and patients'}
            </p>
          </div>

          {activeTab === 'analytics' && (
            <>
              {/* Metric Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Total Appointments</p>
                      <p className="text-3xl font-semibold text-gray-900 mt-2">470</p>
                      <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +12% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-teal-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Active Doctors</p>
                      <p className="text-3xl font-semibold text-gray-900 mt-2">24</p>
                      <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +2 this month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Cancellation Rate</p>
                      <p className="text-3xl font-semibold text-gray-900 mt-2">12.3%</p>
                      <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +1.2% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <UserX className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Avg. Daily Bookings</p>
                      <p className="text-3xl font-semibold text-gray-900 mt-2">67</p>
                      <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" />
                        +8% from last month
                      </p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                {/* Doctor Workload */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor Workload</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={workloadData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="appointments" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Appointment Status */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Appointment Status Distribution
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={appointmentStatusData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {appointmentStatusData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Peak Hours */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Booking Hours</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={peakHoursData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="hour" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="monday" stroke="#14b8a6" strokeWidth={2} />
                    <Line type="monotone" dataKey="tuesday" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="wednesday" stroke="#8b5cf6" strokeWidth={2} />
                    <Line type="monotone" dataKey="thursday" stroke="#f59e0b" strokeWidth={2} />
                    <Line type="monotone" dataKey="friday" stroke="#ef4444" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <div className="space-y-6">
              {/* Doctors Table */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Doctors</h3>
                  <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Doctor
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Specialty
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Patients
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{user.role}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
                                user.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{user.patients}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <button className="text-red-600 hover:text-red-800 p-2">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Patients Table */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Patients</h3>
                  <button className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Patient
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Appointments
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {patients.map((patient) => (
                        <tr key={patient.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{patient.email}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-600">{patient.appointments}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
                                patient.status === 'Active'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {patient.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                            <button className="text-orange-600 hover:text-orange-800 p-2">
                              <Ban className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-800 p-2">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
