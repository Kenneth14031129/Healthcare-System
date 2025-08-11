import { useState, useEffect } from "react";
import { Menu, Bell, Search, X, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = ({
  currentPage,
  setIsMobileOpen,
  subtitle = "Welcome back, Dr. Sample Only. Here's your real-time overview.",
}) => {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "alert",
      title: "Critical Patient Alert",
      message: "John Doe shows high cardiac risk (87%)",
      time: "2 mins ago",
      unread: true,
    },
    {
      id: 2,
      type: "info",
      title: "AI Analysis Complete",
      message: "Weekly health report generated successfully",
      time: "15 mins ago",
      unread: true,
    },
    {
      id: 3,
      type: "success",
      title: "System Update",
      message: "AI models updated with latest medical data",
      time: "1 hour ago",
      unread: false,
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {}, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setShowNotifications(false);
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("ai-healthcare-token");
    navigate("/login");
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notif) => ({ ...notif, unread: false }))
    );
  };

  const unreadCount = notifications.filter((notif) => notif.unread).length;

  const getPageTitle = (page) => {
    const titles = {
      dashboard: "Healthcare Dashboard",
      patients: "Patient Management",
      "medical-records": "Medical Records",
      appointments: "Appointments",
      medications: "Medications",
      "lab-results": "Lab Results",
      billing: "Billing & Insurance",
      "clinical-notes": "Clinical Notes",
      "medical-imaging": "Medical Imaging",
      nursing: "Nursing Care",
      inventory: "Inventory Management",
      staff: "Staff Management",
      reports: "Reports & Analytics",
      settings: "System Settings",
    };
    return titles[page] || "Healthcare Dashboard";
  };

  const getPageSubtitle = (page) => {
    const subtitles = {
      dashboard:
        "Welcome back, Dr. Sample Only. Here's your real-time overview.",
      patients: "Manage patient records, demographics, and health profiles",
      "medical-records":
        "Access and manage comprehensive medical documentation",
      appointments: "Schedule, manage, and track patient appointments",
      medications: "Manage prescriptions, dosages, and medication history",
      "lab-results": "View and analyze laboratory test results",
      billing: "Handle billing, insurance claims, and payment processing",
      "clinical-notes": "Create and manage clinical documentation and notes",
      "medical-imaging": "View and manage diagnostic imaging studies",
      nursing: "Nursing care plans, assessments, and patient monitoring",
      inventory:
        "Track medical supplies, equipment, and pharmaceutical inventory",
      staff: "Manage healthcare staff schedules, roles, and assignments",
      reports: "Generate comprehensive healthcare analytics and reports",
      settings: "Configure system settings and user preferences",
    };
    return subtitles[page] || subtitle;
  };

  return (
    <header className="px-4 lg:px-6 py-4 relative">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </button>

          {/* Page Title Section */}
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900">
              {getPageTitle(currentPage)}
            </h1>
            <p className="text-sm text-gray-600 hidden sm:block">
              {getPageSubtitle(currentPage)}
            </p>
          </div>
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center space-x-2 lg:space-x-3">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotifications(!showNotifications);
              }}
              className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Bell className="h-5 w-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Notifications
                    </h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllAsRead}
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        notification.unread ? "bg-blue-50/50" : ""
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            notification.type === "alert"
                              ? "bg-red-500"
                              : notification.type === "success"
                              ? "bg-green-500"
                              : "bg-blue-500"
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-gray-200">
                  <button className="w-full text-center text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:block text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showSearch && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-4 z-40">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patients, records..."
              className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              autoFocus
            />
            <button
              onClick={() => setShowSearch(false)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2"
            >
              <X className="h-4 w-4 text-gray-400" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
