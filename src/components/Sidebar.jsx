import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  BarChart3,
  Settings,
  Menu,
  X,
  FileText,
  UserCircle,
  PillIcon,
  Calendar,
  TestTube,
  CreditCard,
  Stethoscope,
  Scan,
  Heart,
  Package,
  UserCheck,
} from "lucide-react";

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Get current page from URL
  const getCurrentPage = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "dashboard";
    if (path === "/patients") return "patients";
    if (path === "/medical-records") return "medical-records";
    if (path === "/appointments") return "appointments";
    if (path === "/medications") return "medications";
    if (path === "/lab-results") return "lab-results";
    if (path === "/billing") return "billing";
    if (path === "/clinical-notes") return "clinical-notes";
    if (path === "/medical-imaging") return "medical-imaging";
    if (path === "/nursing") return "nursing";
    if (path === "/inventory") return "inventory";
    if (path === "/staff") return "staff";
    if (path === "/reports") return "reports";
    if (path === "/settings") return "settings";
    return "dashboard";
  };

  const currentPage = getCurrentPage();

  const navigationItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      color: "text-emerald-600",
      path: "/dashboard",
    },
    {
      id: "patients",
      label: "Patients",
      icon: Users,
      color: "text-emerald-600",
      path: "/patients",
    },
    {
      id: "medical-records",
      label: "Medical Records",
      icon: FileText,
      color: "text-emerald-600",
      path: "/medical-records",
    },
    {
      id: "appointments",
      label: "Appointments",
      icon: Calendar,
      color: "text-emerald-600",
      path: "/appointments",
    },
    {
      id: "medications",
      label: "Medications",
      icon: PillIcon,
      color: "text-emerald-600",
      path: "/medications",
    },
    {
      id: "medical-imaging",
      label: "Medical Imaging",
      icon: Scan,
      color: "text-emerald-600",
      path: "/medical-imaging",
    },
    {
      id: "nursing",
      label: "Nursing",
      icon: Heart,
      color: "text-emerald-600",
      path: "/nursing",
    },
    {
      id: "inventory",
      label: "Inventory",
      icon: Package,
      color: "text-emerald-600",
      path: "/inventory",
    },
    {
      id: "staff",
      label: "Staff",
      icon: UserCheck,
      color: "text-emerald-600",
      path: "/staff",
    },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3,
      color: "text-emerald-600",
      path: "/reports",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      color: "text-gray-600",
      path: "/settings",
    },
  ];

  const handleNavigation = (item) => {
    // Navigate to the route
    navigate(item.path);

    // Close mobile menu if open
    if (isMobileOpen) {
      setIsMobileOpen(false);
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center justify-between">
          {/* User Profile Section */}
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-emerald-700 to-emerald-500 p-2 rounded-full">
                <UserCircle className="h-8 w-8 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  Dr. Sample Only
                </p>
                <p className="text-xs text-gray-600 truncate">
                  Chief Medical Officer
                </p>
              </div>
            </div>
          )}
          {/* Desktop Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:block p-1.5 rounded-md hover:bg-white/60 transition-colors"
          >
            <Menu className="h-4 w-4 text-gray-600" />
          </button>

          {/* Mobile Close Button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md hover:bg-white/60 transition-colors"
          >
            <X className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <div
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200 group cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-emerald-700 to-emerald-500 text-white shadow-lg"
                  : "hover:bg-gray-100 text-gray-700 hover:text-gray-900"
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon
                  className={`h-5 w-5 ${isActive ? "text-white" : item.color}`}
                />
                {!isCollapsed && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Desktop Sidebar */}
      <div
        className={`hidden lg:flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ${
          isCollapsed ? "w-16" : "w-64"
        }`}
      >
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </div>
    </>
  );
};

export default Sidebar;
