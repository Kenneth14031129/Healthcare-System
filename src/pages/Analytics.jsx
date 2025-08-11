import { useState } from "react";
import {
  BarChart3,
  PieChart,
  LineChart,
  TrendingUp,
  Users,
  Heart,
  Brain,
  Download,
  Filter,
  FileText,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const Analytics = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("30d");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [activeChart, setActiveChart] = useState("overview");
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  // Mock chart data

  const departmentMetrics = [
    {
      name: "Emergency",
      patients: 1247,
      satisfaction: 92.3,
      capacity: 95,
      avgStay: 0.5,
      color: "red",
    },
    {
      name: "Cardiology",
      patients: 892,
      satisfaction: 96.1,
      capacity: 78,
      avgStay: 2.8,
      color: "blue",
    },
    {
      name: "ICU",
      patients: 234,
      satisfaction: 94.7,
      capacity: 89,
      avgStay: 5.2,
      color: "purple",
    },
    {
      name: "Surgery",
      patients: 567,
      satisfaction: 95.8,
      capacity: 82,
      avgStay: 3.1,
      color: "green",
    },
    {
      name: "Pediatrics",
      patients: 445,
      satisfaction: 97.2,
      capacity: 67,
      avgStay: 2.4,
      color: "orange",
    },
    {
      name: "Maternity",
      patients: 189,
      satisfaction: 98.1,
      capacity: 71,
      avgStay: 2.9,
      color: "pink",
    },
  ];

  const aiPerformanceMetrics = [
    {
      model: "Cardiac Risk Predictor",
      accuracy: 96.3,
      predictions: 342,
      savings: "$125,000",
      impact: "High",
    },
    {
      model: "Readmission Predictor",
      accuracy: 89.2,
      predictions: 156,
      savings: "$78,000",
      impact: "High",
    },
    {
      model: "Sepsis Early Warning",
      accuracy: 93.4,
      predictions: 67,
      savings: "$234,000",
      impact: "Critical",
    },
    {
      model: "Image Analysis",
      accuracy: 97.1,
      predictions: 78,
      savings: "$45,000",
      impact: "Medium",
    },
  ];

  const trendData = [
    {
      title: "Patient Admissions",
      value: "1,247",
      change: "+12.3%",
      trend: "up",
      period: "vs last month",
      icon: Users,
      color: "blue",
    },
    {
      title: "Average Length of Stay",
      value: "3.2 days",
      change: "-0.8 days",
      trend: "down",
      period: "vs last month",
      icon: Clock,
      color: "green",
    },
    {
      title: "Patient Satisfaction",
      value: "94.7%",
      change: "+2.1%",
      trend: "up",
      period: "vs last month",
      icon: Heart,
      color: "purple",
    },
    {
      title: "AI Prediction Accuracy",
      value: "94.8%",
      change: "+1.2%",
      trend: "up",
      period: "vs last month",
      icon: Brain,
      color: "orange",
    },
  ];

  const handleGenerateReport = () => {
    setIsGeneratingReport(true);
    setTimeout(() => {
      setIsGeneratingReport(false);
    }, 3000);
  };

  const MetricCard = ({
    title,
    value,
    change,
    trend,
    period,
    icon: Icon,
    color,
  }) => {
    const colorClasses = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600",
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div
            className={`bg-gradient-to-r ${colorClasses[color]} p-3 rounded-lg`}
          >
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="flex items-center space-x-1">
            {trend === "up" ? (
              <ArrowUpRight className="h-4 w-4 text-green-500" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500" />
            )}
            <span
              className={`text-sm font-medium ${
                trend === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {change}
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
          <p className="text-sm font-medium text-gray-700 mb-1">{title}</p>
          <p className="text-xs text-gray-500">{period}</p>
        </div>
      </div>
    );
  };

  const ChartPlaceholder = ({ type, title, description }) => {
    const icons = {
      bar: BarChart3,
      pie: PieChart,
      line: LineChart,
    };
    const Icon = icons[type];

    return (
      <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h4 className="text-lg font-medium text-gray-600 mb-1">{title}</h4>
          <p className="text-sm text-gray-400">{description}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        currentPage="analytics"
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 flex flex-col">
        <Header currentPage="analytics" setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {/* Top Controls */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <select
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="6m">Last 6 Months</option>
                  <option value="1y">Last Year</option>
                </select>

                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Departments</option>
                  <option value="emergency">Emergency</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="icu">ICU</option>
                  <option value="surgery">Surgery</option>
                  <option value="pediatrics">Pediatrics</option>
                </select>

                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Filter className="h-4 w-4" />
                  <span>More Filters</span>
                </button>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={handleGenerateReport}
                  disabled={isGeneratingReport}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                >
                  {isGeneratingReport ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Generating...</span>
                    </>
                  ) : (
                    <>
                      <FileText className="h-4 w-4" />
                      <span>Generate Report</span>
                    </>
                  )}
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {trendData.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          {/* Chart Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: "overview", label: "Overview", icon: BarChart3 },
                  { id: "departments", label: "Departments", icon: Users },
                  {
                    id: "ai-performance",
                    label: "AI Performance",
                    icon: Brain,
                  },
                  { id: "trends", label: "Trends", icon: TrendingUp },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveChart(tab.id)}
                      className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                        activeChart === tab.id
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="p-6">
              {activeChart === "overview" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Patient Flow Trends
                    </h3>
                    <ChartPlaceholder
                      type="line"
                      title="Interactive Line Chart"
                      description="Admissions vs Discharges over time"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Capacity Utilization
                    </h3>
                    <ChartPlaceholder
                      type="bar"
                      title="Capacity Bar Chart"
                      description="Department capacity utilization rates"
                    />
                  </div>
                </div>
              )}

              {activeChart === "departments" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Department Performance Metrics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {departmentMetrics.map((dept, index) => (
                      <div
                        key={index}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-gray-900">
                            {dept.name}
                          </h4>
                          <div
                            className={`w-3 h-3 rounded-full ${
                              dept.color === "red"
                                ? "bg-red-500"
                                : dept.color === "blue"
                                ? "bg-blue-500"
                                : dept.color === "purple"
                                ? "bg-purple-500"
                                : dept.color === "green"
                                ? "bg-green-500"
                                : dept.color === "orange"
                                ? "bg-orange-500"
                                : "bg-pink-500"
                            }`}
                          ></div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Patients</span>
                            <span className="font-medium">
                              {dept.patients.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Satisfaction</span>
                            <span className="font-medium">
                              {dept.satisfaction}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Capacity</span>
                            <span className="font-medium">
                              {dept.capacity}%
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Avg Stay</span>
                            <span className="font-medium">
                              {dept.avgStay} days
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-gray-100">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                dept.color === "red"
                                  ? "bg-red-500"
                                  : dept.color === "blue"
                                  ? "bg-blue-500"
                                  : dept.color === "purple"
                                  ? "bg-purple-500"
                                  : dept.color === "green"
                                  ? "bg-green-500"
                                  : dept.color === "orange"
                                  ? "bg-orange-500"
                                  : "bg-pink-500"
                              }`}
                              style={{ width: `${dept.capacity}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeChart === "ai-performance" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    AI Model Performance & ROI
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Model Name
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Accuracy
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Predictions
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Cost Savings
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Impact
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {aiPerformanceMetrics.map((model, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">
                                {model.model}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                                  <div
                                    className="bg-green-500 h-2 rounded-full"
                                    style={{ width: `${model.accuracy}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm font-medium text-gray-900">
                                  {model.accuracy}%
                                </span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {model.predictions}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                              {model.savings}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded-full ${
                                  model.impact === "Critical"
                                    ? "bg-red-100 text-red-700"
                                    : model.impact === "High"
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-yellow-100 text-yellow-700"
                                }`}
                              >
                                {model.impact}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeChart === "trends" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Health Trends & Predictions
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <ChartPlaceholder
                        type="line"
                        title="Disease Trend Analysis"
                        description="Seasonal patterns and outbreak predictions"
                      />
                    </div>
                    <div>
                      <ChartPlaceholder
                        type="pie"
                        title="Risk Distribution"
                        description="Patient risk level distribution"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Analytics;
