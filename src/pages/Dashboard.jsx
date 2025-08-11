import { useState, useEffect } from "react";
import {
  Users,
  Calendar,
  AlertTriangle,
  Bed,
  Activity,
  UserPlus,
  FileText,
  Stethoscope,
  ArrowUp,
  ArrowDown,
  Plus,
  ChevronRight,
} from "lucide-react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

const Dashboard = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => new Date(), 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data based on PDF requirements
  const keyMetrics = [
    {
      id: 1,
      title: "Active Patients Today",
      value: "247",
      change: "+12",
      changeType: "increase",
      icon: Users,
      color: "from-emerald-400 to-emerald-600",
      bgColor: "bg-blue-50",
      description: "Currently receiving care",
    },
    {
      id: 2,
      title: "Appointments Today",
      value: "89/104",
      change: "85%",
      changeType: "neutral",
      icon: Calendar,
      color: "from-emerald-400 to-emerald-600",
      bgColor: "bg-emerald-50",
      description: "Completed vs Scheduled",
    },
    {
      id: 3,
      title: "Critical Alerts",
      value: "7",
      change: "-3",
      changeType: "decrease",
      icon: AlertTriangle,
      color: "from-red-400 to-red-600",
      bgColor: "bg-red-50",
      description: "Require immediate attention",
    },
    {
      id: 4,
      title: "Available Beds",
      value: "23/150",
      change: "15%",
      changeType: "neutral",
      icon: Bed,
      color: "from-emerald-400 to-emerald-600",
      bgColor: "bg-purple-50",
      description: "Real-time capacity",
    },
  ];

  const criticalAlerts = [
    {
      id: 1,
      patient: "John Anderson",
      condition: "Cardiac Risk Alert",
      risk: "87%",
      time: "2 mins ago",
      priority: "critical",
      room: "ICU-204",
    },
    {
      id: 2,
      patient: "Sarah Johnson",
      condition: "Blood Pressure Spike",
      risk: "High",
      time: "8 mins ago",
      priority: "high",
      room: "Ward-15A",
    },
    {
      id: 3,
      patient: "Mike Chen",
      condition: "Drug Interaction Alert",
      risk: "Medium",
      time: "15 mins ago",
      priority: "medium",
      room: "ER-03",
    },
  ];

  const todayActivity = [
    {
      label: "Patient Admissions",
      count: 12,
      icon: UserPlus,
      color: "text-emerald-600",
    },
    {
      label: "Emergency Cases",
      count: 8,
      icon: Activity,
      color: "text-red-600",
    },
    {
      label: "Surgeries Completed",
      count: 5,
      icon: Stethoscope,
      color: "text-emerald-600",
    },
    {
      label: "Lab Reports",
      count: 34,
      icon: FileText,
      color: "text-emerald-600",
    },
  ];

  const recentPatients = [
    {
      id: 1,
      name: "Emma Wilson",
      age: 34,
      condition: "Routine Checkup",
      time: "10:30 AM",
      status: "completed",
      avatar: "EW",
    },
    {
      id: 2,
      name: "Robert Davis",
      age: 67,
      condition: "Diabetes Follow-up",
      time: "11:15 AM",
      status: "in-progress",
      avatar: "RD",
    },
    {
      id: 3,
      name: "Lisa Garcia",
      age: 29,
      condition: "Prenatal Care",
      time: "12:00 PM",
      status: "waiting",
      avatar: "LG",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Component */}
      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header Component */}
        <Header currentPage="dashboard" setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Key Metrics - Top Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {keyMetrics.map((metric) => {
              const Icon = metric.icon;
              return (
                <div
                  key={metric.id}
                  className="glassmorphism p-6 rounded-2xl hover:scale-105 transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 rounded-xl bg-gradient-to-r ${metric.color} shadow-lg`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div
                      className={`px-2 py-1 rounded-lg text-xs font-medium ${
                        metric.changeType === "increase"
                          ? "bg-green-100 text-green-700"
                          : metric.changeType === "decrease"
                          ? "bg-red-100 text-red-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {metric.change}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                      {metric.value}
                    </h3>
                    <p className="text-sm font-medium text-gray-700">
                      {metric.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {metric.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Critical Alerts Section */}
            <div className="lg:col-span-2">
              <div className="glassmorphism p-6 rounded-2xl h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-500" />
                    Critical Alerts
                  </h2>
                  <button className="text-gray-600 hover:text-emerald-700 text-sm font-medium">
                    View All
                  </button>
                </div>
                <div className="space-y-4">
                  {criticalAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-4 rounded-xl border-l-4 ${
                        alert.priority === "critical"
                          ? "border-red-500 bg-red-50"
                          : alert.priority === "high"
                          ? "border-orange-500 bg-orange-50"
                          : "border-yellow-500 bg-yellow-50"
                      } hover:scale-[1.02] transition-transform cursor-pointer`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold text-gray-900">
                              {alert.patient}
                            </h3>
                            <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600">
                              {alert.room}
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">
                            {alert.condition}
                          </p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>Risk: {alert.risk}</span>
                            <span>{alert.time}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glassmorphism p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl hover:scale-105 transition-all duration-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <Plus className="h-5 w-5" />
                    <span className="font-medium">Add New Patient</span>
                  </div>
                </button>
                <button className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-xl hover:scale-105 transition-all duration-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5" />
                    <span className="font-medium">Emergency Appointment</span>
                  </div>
                </button>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl hover:scale-105 transition-all duration-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5" />
                    <span className="font-medium">View Today's Schedule</span>
                  </div>
                </button>
                <button className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-4 rounded-xl hover:scale-105 transition-all duration-200 shadow-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5" />
                    <span className="font-medium">Recent Patient Records</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Today's Activity Overview */}
            <div className="glassmorphism p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Today's Activity Overview
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {todayActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div
                      key={index}
                      className="text-center p-4 rounded-xl bg-white/50 hover:bg-white/70 transition-colors"
                    >
                      <Icon
                        className={`h-8 w-8 mx-auto mb-2 ${activity.color}`}
                      />
                      <div className="text-2xl font-bold text-gray-900">
                        {activity.count}
                      </div>
                      <div className="text-sm text-gray-600">
                        {activity.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-emerald-50">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Emergency Room Status
                </h3>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Current Capacity:</span>
                  <span className="font-medium text-gray-900">12/20 beds</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Average Wait Time:</span>
                  <span className="font-medium text-gray-900">18 minutes</span>
                </div>
              </div>
            </div>

            {/* Recent Patient Activity */}
            <div className="glassmorphism p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Recent Patient Activity
              </h2>
              <div className="space-y-4">
                {recentPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className="flex items-center gap-4 p-3 rounded-xl bg-white/50 hover:bg-white/70 transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 flex items-center justify-center text-white font-semibold">
                      {patient.avatar}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {patient.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {patient.condition}
                      </p>
                      <p className="text-xs text-gray-500">
                        Age: {patient.age} • {patient.time}
                      </p>
                    </div>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        patient.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : patient.status === "in-progress"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {patient.status}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 text-gray-600 hover:text-emerald-700 text-sm font-medium py-2">
                View All Recent Activity
              </button>
            </div>
          </div>

          <style jsx>{`
            .glassmorphism {
              background: rgba(255, 255, 255, 0.25);
              backdrop-filter: blur(10px);
              border: 1px solid rgba(255, 255, 255, 0.18);
              box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
            }
          `}</style>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
