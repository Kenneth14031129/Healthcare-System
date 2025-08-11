import { useState, useEffect } from "react";
import {
  Brain,
  Heart,
  Activity,
  TrendingUp,
  AlertTriangle,
  Users,
  Target,
  Zap,
  Shield,
  Eye,
  Download,
  BarChart3,
  PieChart,
  LineChart,
  Settings,
  Play,
  Pause,
  CheckCircle,
  Clock,
  Scan,
  Thermometer,
  Droplets,
  Plus,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const AIInsights = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d");
  const [activeTab, setActiveTab] = useState("models");
  const [isModelRunning, setIsModelRunning] = useState(true);
  const [selectedModel, setSelectedModel] = useState("all");

  // Mock real-time AI data
  const [aiMetrics, setAiMetrics] = useState({
    overallAccuracy: 94.7,
    predictionsToday: 1247,
    alertsGenerated: 23,
    modelsActive: 8,
    processingSpeed: 2.3,
    confidenceScore: 91.2,
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isModelRunning) {
        setAiMetrics((prev) => ({
          ...prev,
          overallAccuracy: +(
            prev.overallAccuracy +
            (Math.random() * 0.4 - 0.2)
          ).toFixed(1),
          predictionsToday:
            prev.predictionsToday + Math.floor(Math.random() * 3),
          alertsGenerated: Math.max(
            0,
            prev.alertsGenerated + Math.floor(Math.random() * 3) - 1
          ),
          processingSpeed: +(
            prev.processingSpeed +
            (Math.random() * 0.2 - 0.1)
          ).toFixed(1),
          confidenceScore: +(
            prev.confidenceScore +
            (Math.random() * 0.6 - 0.3)
          ).toFixed(1),
        }));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isModelRunning]);

  const aiModels = [
    {
      id: "cardiac",
      name: "Cardiac Risk Predictor",
      accuracy: 96.3,
      status: "active",
      predictions: 342,
      type: "Classification",
      lastTrained: "2024-01-28",
      confidence: 94.1,
      icon: Heart,
      color: "red",
      description: "Predicts cardiovascular events within 6 months",
    },
    {
      id: "diabetes",
      name: "Diabetes Complication Model",
      accuracy: 91.8,
      status: "active",
      predictions: 189,
      type: "Regression",
      lastTrained: "2024-01-26",
      confidence: 88.7,
      icon: Droplets,
      color: "blue",
      description: "Forecasts diabetic complications and glucose trends",
    },
    {
      id: "readmission",
      name: "Hospital Readmission Predictor",
      accuracy: 89.2,
      status: "active",
      predictions: 156,
      type: "Classification",
      lastTrained: "2024-01-25",
      confidence: 85.3,
      icon: Activity,
      color: "orange",
      description: "Identifies patients at risk of 30-day readmission",
    },
    {
      id: "imaging",
      name: "Medical Image Analyzer",
      accuracy: 97.1,
      status: "training",
      predictions: 78,
      type: "Deep Learning",
      lastTrained: "2024-01-29",
      confidence: 96.8,
      icon: Scan,
      color: "purple",
      description: "AI-powered analysis of X-rays, MRIs, and CT scans",
    },
    {
      id: "sepsis",
      name: "Sepsis Early Warning",
      accuracy: 93.4,
      status: "active",
      predictions: 67,
      type: "Time Series",
      lastTrained: "2024-01-27",
      confidence: 90.2,
      icon: Thermometer,
      color: "green",
      description: "Early detection of sepsis onset in ICU patients",
    },
    {
      id: "outbreak",
      name: "Disease Outbreak Predictor",
      accuracy: 87.6,
      status: "maintenance",
      predictions: 23,
      type: "Epidemiological",
      lastTrained: "2024-01-20",
      confidence: 82.1,
      icon: Shield,
      color: "yellow",
      description: "Predicts potential disease outbreaks in population",
    },
  ];

  const recentPredictions = [
    {
      id: 1,
      patient: "John Mitchell",
      model: "Cardiac Risk Predictor",
      prediction: "High risk of cardiac event",
      confidence: 94.3,
      risk: "High",
      timestamp: "2 mins ago",
      status: "urgent",
      action: "Immediate consultation recommended",
    },
    {
      id: 2,
      patient: "Sarah Johnson",
      model: "Diabetes Complication Model",
      prediction: "Glucose levels trending upward",
      confidence: 87.1,
      risk: "Medium",
      timestamp: "8 mins ago",
      status: "warning",
      action: "Adjust medication dosage",
    },
    {
      id: 3,
      patient: "Robert Chen",
      model: "Hospital Readmission Predictor",
      prediction: "85% chance of readmission",
      confidence: 89.7,
      risk: "High",
      timestamp: "15 mins ago",
      status: "urgent",
      action: "Extend hospital stay for monitoring",
    },
    {
      id: 4,
      patient: "Emily Davis",
      model: "Medical Image Analyzer",
      prediction: "Normal chest X-ray findings",
      confidence: 98.2,
      risk: "Low",
      timestamp: "22 mins ago",
      status: "success",
      action: "No immediate action required",
    },
  ];

  const populationInsights = [
    {
      title: "Flu Outbreak Alert",
      description:
        "AI models detect 34% increase in flu-like symptoms across the region",
      impact: "High",
      confidence: 91.2,
      recommendation:
        "Increase vaccination campaigns and prepare additional ICU capacity",
      timeframe: "Next 2 weeks",
      icon: Shield,
      color: "red",
    },
    {
      title: "Diabetes Trend Analysis",
      description:
        "Rising diabetes cases in 25-45 age group, linked to lifestyle changes",
      impact: "Medium",
      confidence: 85.7,
      recommendation:
        "Launch targeted prevention programs and dietary counseling",
      timeframe: "Next 6 months",
      icon: TrendingUp,
      color: "orange",
    },
    {
      title: "Medication Adherence Improvement",
      description: "AI-powered reminders increased patient compliance by 23%",
      impact: "High",
      confidence: 96.4,
      recommendation: "Expand program to more patient groups",
      timeframe: "Immediate",
      icon: Target,
      color: "green",
    },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "text-green-700 bg-green-100";
      case "training":
        return "text-blue-700 bg-blue-100";
      case "maintenance":
        return "text-yellow-700 bg-yellow-100";
      case "inactive":
        return "text-gray-700 bg-gray-100";
      default:
        return "text-gray-700 bg-gray-100";
    }
  };

  const getRiskColor = (risk) => {
    switch (risk?.toLowerCase()) {
      case "high":
        return "text-red-700 bg-red-100 border-red-200";
      case "medium":
        return "text-orange-700 bg-orange-100 border-orange-200";
      case "low":
        return "text-green-700 bg-green-100 border-green-200";
      default:
        return "text-gray-700 bg-gray-100 border-gray-200";
    }
  };

  const ModelCard = ({ model }) => {
    const Icon = model.icon;
    const colorClasses = {
      red: "from-red-500 to-red-600",
      blue: "from-blue-500 to-blue-600",
      orange: "from-orange-500 to-orange-600",
      purple: "from-purple-500 to-purple-600",
      green: "from-green-500 to-green-600",
      yellow: "from-yellow-500 to-yellow-600",
    };

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className={`bg-gradient-to-r ${
                colorClasses[model.color]
              } p-3 rounded-lg`}
            >
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                {model.name}
              </h3>
              <p className="text-sm text-gray-600">{model.type}</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-600 mb-4">{model.description}</p>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Accuracy</span>
            <div className="flex items-center space-x-2">
              <div className="w-24 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${model.accuracy}%` }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-gray-900">
                {model.accuracy}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Confidence</span>
            <span className="text-sm font-semibold text-gray-900">
              {model.confidence}%
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Predictions Today</span>
            <span className="text-sm font-semibold text-gray-900">
              {model.predictions}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Last Trained</span>
            <span className="text-sm text-gray-500">
              {new Date(model.lastTrained).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="flex space-x-2 mt-4 pt-4 border-t border-gray-100">
          <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            <Eye className="h-4 w-4" />
            <span>View Details</span>
          </button>
          <button className="flex items-center justify-center px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        currentPage="ai-insights"
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 flex flex-col">
        <Header currentPage="ai-insights" setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {/* Top Controls */}
          <div className="mb-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div
                    className={`h-3 w-3 rounded-full ${
                      isModelRunning
                        ? "bg-green-500 animate-pulse"
                        : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-sm font-medium text-gray-700">
                    AI Models: {isModelRunning ? "Running" : "Paused"}
                  </span>
                </div>
                <button
                  onClick={() => setIsModelRunning(!isModelRunning)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    isModelRunning
                      ? "bg-red-100 text-red-700 hover:bg-red-200"
                      : "bg-green-100 text-green-700 hover:bg-green-200"
                  }`}
                >
                  {isModelRunning ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span>{isModelRunning ? "Pause" : "Resume"}</span>
                </button>
              </div>

              <div className="flex items-center space-x-3">
                <select
                  value={selectedTimeRange}
                  onChange={(e) => setSelectedTimeRange(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="1h">Last Hour</option>
                  <option value="24h">Last 24 Hours</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                </select>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* AI Metrics Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Overall Accuracy
                  </p>
                  <p className="text-xl font-bold text-green-600">
                    {aiMetrics.overallAccuracy}%
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Target className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Predictions Today
                  </p>
                  <p className="text-xl font-bold text-blue-600">
                    {aiMetrics.predictionsToday.toLocaleString()}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <Brain className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Active Alerts
                  </p>
                  <p className="text-xl font-bold text-red-600">
                    {aiMetrics.alertsGenerated}
                  </p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Models Active
                  </p>
                  <p className="text-xl font-bold text-purple-600">
                    {aiMetrics.modelsActive}
                  </p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <Zap className="h-5 w-5 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Speed (ms)
                  </p>
                  <p className="text-xl font-bold text-orange-600">
                    {aiMetrics.processingSpeed}
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <Activity className="h-5 w-5 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-600">
                    Confidence
                  </p>
                  <p className="text-xl font-bold text-green-600">
                    {aiMetrics.confidenceScore}%
                  </p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {[
                  { id: "models", label: "AI Models", icon: Brain },
                  { id: "predictions", label: "Live Predictions", icon: Zap },
                  {
                    id: "population",
                    label: "Population Insights",
                    icon: Users,
                  },
                ].map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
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
              {activeTab === "models" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      AI Model Management
                    </h3>
                    <div className="flex items-center space-x-3">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="all">All Models</option>
                        <option value="active">Active Only</option>
                        <option value="training">Training</option>
                        <option value="maintenance">Maintenance</option>
                      </select>
                      <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Plus className="h-4 w-4" />
                        <span>New Model</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {aiModels
                      .filter(
                        (model) =>
                          selectedModel === "all" ||
                          model.status === selectedModel
                      )
                      .map((model) => (
                        <ModelCard key={model.id} model={model} />
                      ))}
                  </div>
                </div>
              )}

              {activeTab === "predictions" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      Live AI Predictions
                    </h3>
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-sm text-gray-600">
                        Real-time updates
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {recentPredictions.map((prediction) => (
                      <div
                        key={prediction.id}
                        className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="bg-blue-100 p-2 rounded-lg">
                                <Brain className="h-4 w-4 text-blue-600" />
                              </div>
                              <div>
                                <h4 className="font-semibold text-gray-900">
                                  {prediction.patient}
                                </h4>
                                <p className="text-sm text-gray-600">
                                  {prediction.model}
                                </p>
                              </div>
                            </div>
                            <p className="text-sm text-gray-800 mb-2">
                              {prediction.prediction}
                            </p>
                            <p className="text-xs text-blue-600 mb-2">
                              {prediction.action}
                            </p>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <span className="text-xs text-gray-500">
                                  Confidence:
                                </span>
                                <span className="text-xs font-semibold text-gray-900">
                                  {prediction.confidence}%
                                </span>
                              </div>
                              <span
                                className={`px-2 py-1 text-xs font-medium rounded-full border ${getRiskColor(
                                  prediction.risk
                                )}`}
                              >
                                {prediction.risk} Risk
                              </span>
                              <span className="text-xs text-gray-500">
                                {prediction.timestamp}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            {prediction.status === "urgent" && (
                              <AlertTriangle className="h-5 w-5 text-red-500" />
                            )}
                            {prediction.status === "warning" && (
                              <Clock className="h-5 w-5 text-yellow-500" />
                            )}
                            {prediction.status === "success" && (
                              <CheckCircle className="h-5 w-5 text-green-500" />
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "population" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Population Health Insights
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {populationInsights.map((insight, index) => {
                      const Icon = insight.icon;
                      const colorClasses = {
                        red: "from-red-500 to-red-600",
                        orange: "from-orange-500 to-orange-600",
                        green: "from-green-500 to-green-600",
                      };

                      return (
                        <div
                          key={index}
                          className="bg-white border border-gray-200 rounded-xl p-6"
                        >
                          <div className="flex items-start space-x-4 mb-4">
                            <div
                              className={`bg-gradient-to-r ${
                                colorClasses[insight.color]
                              } p-3 rounded-lg`}
                            >
                              <Icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                                {insight.title}
                              </h4>
                              <p className="text-sm text-gray-600 mb-3">
                                {insight.description}
                              </p>

                              <div className="space-y-2 mb-4">
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">
                                    Confidence:
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    {insight.confidence}%
                                  </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span className="text-gray-600">
                                    Timeframe:
                                  </span>
                                  <span className="font-semibold text-gray-900">
                                    {insight.timeframe}
                                  </span>
                                </div>
                              </div>

                              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                                <h5 className="text-sm font-semibold text-gray-900 mb-1">
                                  Recommended Action:
                                </h5>
                                <p className="text-sm text-gray-700">
                                  {insight.recommendation}
                                </p>
                              </div>

                              <div className="flex items-center justify-between">
                                <span
                                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                                    insight.impact === "High"
                                      ? "bg-red-100 text-red-700"
                                      : insight.impact === "Medium"
                                      ? "bg-orange-100 text-orange-700"
                                      : "bg-green-100 text-green-700"
                                  }`}
                                >
                                  {insight.impact} Impact
                                </span>
                                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Population Health Trends Chart */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Disease Trend Analysis
                    </h4>
                    <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <LineChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-500">
                          Interactive trend charts would be implemented here
                        </p>
                        <p className="text-sm text-gray-400">
                          Showing disease patterns, seasonal trends, and
                          predictions
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Risk Stratification */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Population Risk Stratification
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {[
                        {
                          level: "Critical",
                          count: 147,
                          color: "red",
                          percentage: 3.2,
                        },
                        {
                          level: "High",
                          count: 892,
                          color: "orange",
                          percentage: 19.4,
                        },
                        {
                          level: "Medium",
                          count: 2341,
                          color: "yellow",
                          percentage: 51.0,
                        },
                        {
                          level: "Low",
                          count: 1205,
                          color: "green",
                          percentage: 26.4,
                        },
                      ].map((risk, index) => (
                        <div
                          key={index}
                          className="text-center p-4 border border-gray-200 rounded-lg"
                        >
                          <div
                            className={`text-2xl font-bold mb-1 ${
                              risk.color === "red"
                                ? "text-red-600"
                                : risk.color === "orange"
                                ? "text-orange-600"
                                : risk.color === "yellow"
                                ? "text-yellow-600"
                                : "text-green-600"
                            }`}
                          >
                            {risk.count.toLocaleString()}
                          </div>
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {risk.level} Risk
                          </div>
                          <div className="text-xs text-gray-500">
                            {risk.percentage}% of population
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* AI Model Performance Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Model Accuracy Trends
              </h3>
              <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Accuracy trends chart</p>
                  <p className="text-sm text-gray-400">
                    Historical performance data
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Prediction Volume
              </h3>
              <div className="h-48 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <PieChart className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Prediction distribution</p>
                  <p className="text-sm text-gray-400">
                    By model and risk level
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AIInsights;
