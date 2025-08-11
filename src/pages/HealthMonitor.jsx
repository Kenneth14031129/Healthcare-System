import { useState, useEffect } from "react";
import {
  Activity,
  Heart,
  Thermometer,
  Droplets,
  Wind,
  Zap,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Phone,
  Brain,
  Shield,
  TrendingUp,
  TrendingDown,
  Minus,
  Play,
  Pause,
  Settings,
  Bell,
  BellOff,
  Eye,
  X,
  Calendar,
  MapPin,
} from "lucide-react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const HealthMonitor = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedWard, setSelectedWard] = useState("all");
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock real-time patient monitoring data
  const [patients, setPatients] = useState([
    {
      id: 1,
      name: "Sample 1",
      age: 45,
      room: "ICU-201",
      ward: "ICU",
      condition: "Critical",
      vitals: {
        heartRate: 88,
        bloodPressure: { systolic: 145, diastolic: 92 },
        temperature: 101.2,
        oxygenSaturation: 94,
        respiratoryRate: 22,
      },
      alerts: [
        {
          type: "critical",
          message: "High temperature detected",
          time: "2 mins ago",
        },
        { type: "warning", message: "Elevated heart rate", time: "5 mins ago" },
      ],
      aiStatus: "High Risk",
      aiScore: 87,
      lastUpdate: new Date(),
      trend: {
        heartRate: "up",
        bloodPressure: "up",
        temperature: "up",
        oxygenSaturation: "down",
      },
    },
    {
      id: 2,
      name: "Sample 2",
      age: 32,
      room: "Ward-105",
      ward: "General",
      condition: "Stable",
      vitals: {
        heartRate: 72,
        bloodPressure: { systolic: 118, diastolic: 76 },
        temperature: 98.6,
        oxygenSaturation: 98,
        respiratoryRate: 16,
      },
      alerts: [],
      aiStatus: "Low Risk",
      aiScore: 23,
      lastUpdate: new Date(),
      trend: {
        heartRate: "stable",
        bloodPressure: "stable",
        temperature: "stable",
        oxygenSaturation: "stable",
      },
    },
    {
      id: 3,
      name: "Sample 3",
      age: 67,
      room: "ICU-203",
      ward: "ICU",
      condition: "Critical",
      vitals: {
        heartRate: 102,
        bloodPressure: { systolic: 160, diastolic: 100 },
        temperature: 99.8,
        oxygenSaturation: 91,
        respiratoryRate: 26,
      },
      alerts: [
        {
          type: "critical",
          message: "Low oxygen saturation",
          time: "1 min ago",
        },
        {
          type: "critical",
          message: "High blood pressure",
          time: "3 mins ago",
        },
      ],
      aiStatus: "Critical Risk",
      aiScore: 94,
      lastUpdate: new Date(),
      trend: {
        heartRate: "up",
        bloodPressure: "up",
        temperature: "up",
        oxygenSaturation: "down",
      },
    },
    {
      id: 4,
      name: "Sample 4",
      age: 28,
      room: "Maternity-301",
      ward: "Maternity",
      condition: "Stable",
      vitals: {
        heartRate: 78,
        bloodPressure: { systolic: 110, diastolic: 70 },
        temperature: 98.4,
        oxygenSaturation: 99,
        respiratoryRate: 18,
      },
      alerts: [],
      aiStatus: "Low Risk",
      aiScore: 15,
      lastUpdate: new Date(),
      trend: {
        heartRate: "stable",
        bloodPressure: "stable",
        temperature: "stable",
        oxygenSaturation: "stable",
      },
    },
    {
      id: 5,
      name: "Sample 5",
      age: 54,
      room: "Ward-208",
      ward: "Cardiology",
      condition: "Monitoring",
      vitals: {
        heartRate: 95,
        bloodPressure: { systolic: 135, diastolic: 85 },
        temperature: 98.9,
        oxygenSaturation: 96,
        respiratoryRate: 20,
      },
      alerts: [
        {
          type: "warning",
          message: "Slightly elevated heart rate",
          time: "10 mins ago",
        },
      ],
      aiStatus: "Medium Risk",
      aiScore: 62,
      lastUpdate: new Date(),
      trend: {
        heartRate: "up",
        bloodPressure: "stable",
        temperature: "stable",
        oxygenSaturation: "stable",
      },
    },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      setPatients((prev) =>
        prev.map((patient) => ({
          ...patient,
          vitals: {
            heartRate: Math.max(
              60,
              Math.min(120, patient.vitals.heartRate + (Math.random() * 6 - 3))
            ),
            bloodPressure: {
              systolic: Math.max(
                90,
                Math.min(
                  180,
                  patient.vitals.bloodPressure.systolic +
                    (Math.random() * 4 - 2)
                )
              ),
              diastolic: Math.max(
                60,
                Math.min(
                  110,
                  patient.vitals.bloodPressure.diastolic +
                    (Math.random() * 4 - 2)
                )
              ),
            },
            temperature: Math.max(
              97,
              Math.min(
                104,
                +(
                  patient.vitals.temperature +
                  (Math.random() * 0.4 - 0.2)
                ).toFixed(1)
              )
            ),
            oxygenSaturation: Math.max(
              85,
              Math.min(
                100,
                Math.round(
                  patient.vitals.oxygenSaturation + (Math.random() * 2 - 1)
                )
              )
            ),
            respiratoryRate: Math.max(
              12,
              Math.min(
                30,
                Math.round(
                  patient.vitals.respiratoryRate + (Math.random() * 2 - 1)
                )
              )
            ),
          },
          lastUpdate: new Date(),
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const filteredPatients = patients.filter(
    (patient) => selectedWard === "all" || patient.ward === selectedWard
  );

  const getVitalStatus = (vital, type) => {
    switch (type) {
      case "heartRate":
        if (vital < 60 || vital > 100) return "critical";
        if (vital < 70 || vital > 90) return "warning";
        return "normal";
      case "temperature":
        if (vital > 100.4 || vital < 97) return "critical";
        if (vital > 99.5 || vital < 97.5) return "warning";
        return "normal";
      case "oxygenSaturation":
        if (vital < 90) return "critical";
        if (vital < 95) return "warning";
        return "normal";
      case "bloodPressure":
        if (vital.systolic > 140 || vital.diastolic > 90 || vital.systolic < 90)
          return "critical";
        if (vital.systolic > 130 || vital.diastolic > 80) return "warning";
        return "normal";
      default:
        return "normal";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "critical":
        return "text-red-700 bg-red-100 border-red-200";
      case "warning":
        return "text-orange-700 bg-orange-100 border-orange-200";
      case "normal":
        return "text-green-700 bg-green-100 border-green-200";
      default:
        return "text-gray-700 bg-gray-100 border-gray-200";
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-red-500" />;
      case "down":
        return <TrendingDown className="h-3 w-3 text-red-500" />;
      case "stable":
        return <Minus className="h-3 w-3 text-green-500" />;
      default:
        return <Minus className="h-3 w-3 text-gray-500" />;
    }
  };

  const PatientCard = ({ patient }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              patient.condition === "Critical"
                ? "bg-red-100"
                : patient.condition === "Monitoring"
                ? "bg-orange-100"
                : "bg-green-100"
            }`}
          >
            <User
              className={`h-5 w-5 ${
                patient.condition === "Critical"
                  ? "text-red-600"
                  : patient.condition === "Monitoring"
                  ? "text-orange-600"
                  : "text-green-600"
              }`}
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{patient.name}</h3>
            <p className="text-sm text-gray-600">
              {patient.room} • {patient.age} years
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {patient.alerts.length > 0 && (
            <div className="flex items-center space-x-1">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-xs text-red-600">
                {patient.alerts.length}
              </span>
            </div>
          )}
          <button
            onClick={() => setSelectedPatient(patient)}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <Eye className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center space-x-2">
          <Heart className="h-4 w-4 text-red-500" />
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium">
              {Math.round(patient.vitals.heartRate)}
            </span>
            <span className="text-xs text-gray-500">bpm</span>
            {getTrendIcon(patient.trend.heartRate)}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Activity className="h-4 w-4 text-blue-500" />
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium">
              {Math.round(patient.vitals.bloodPressure.systolic)}/
              {Math.round(patient.vitals.bloodPressure.diastolic)}
            </span>
            {getTrendIcon(patient.trend.bloodPressure)}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Thermometer className="h-4 w-4 text-orange-500" />
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium">
              {patient.vitals.temperature}°F
            </span>
            {getTrendIcon(patient.trend.temperature)}
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Wind className="h-4 w-4 text-purple-500" />
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium">
              {patient.vitals.oxygenSaturation}%
            </span>
            {getTrendIcon(patient.trend.oxygenSaturation)}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span
          className={`px-2 py-1 text-xs font-medium rounded-full ${
            patient.aiScore >= 80
              ? "bg-red-100 text-red-700"
              : patient.aiScore >= 60
              ? "bg-orange-100 text-orange-700"
              : patient.aiScore >= 40
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          AI Risk: {patient.aiScore}%
        </span>
        <span className="text-xs text-gray-500">
          Updated {Math.floor((new Date() - patient.lastUpdate) / 1000)}s ago
        </span>
      </div>
    </div>
  );

  const PatientDetailsModal = ({ patient, onClose }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  patient.condition === "Critical"
                    ? "bg-red-100"
                    : patient.condition === "Monitoring"
                    ? "bg-orange-100"
                    : "bg-green-100"
                }`}
              >
                <User
                  className={`h-6 w-6 ${
                    patient.condition === "Critical"
                      ? "text-red-600"
                      : patient.condition === "Monitoring"
                      ? "text-orange-600"
                      : "text-green-600"
                  }`}
                />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {patient.name}
                </h2>
                <p className="text-gray-600">
                  {patient.room} • {patient.ward} Ward • {patient.age} years
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="h-6 w-6 text-gray-400" />
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vital Signs */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Live Vital Signs
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div
                    className={`p-4 rounded-lg border ${getStatusColor(
                      getVitalStatus(patient.vitals.heartRate, "heartRate")
                    )}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Heart className="h-6 w-6 text-red-500" />
                      {getTrendIcon(patient.trend.heartRate)}
                    </div>
                    <div className="text-2xl font-bold">
                      {Math.round(patient.vitals.heartRate)}
                    </div>
                    <div className="text-sm opacity-75">Heart Rate (bpm)</div>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${getStatusColor(
                      getVitalStatus(
                        patient.vitals.bloodPressure,
                        "bloodPressure"
                      )
                    )}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Activity className="h-6 w-6 text-blue-500" />
                      {getTrendIcon(patient.trend.bloodPressure)}
                    </div>
                    <div className="text-2xl font-bold">
                      {Math.round(patient.vitals.bloodPressure.systolic)}/
                      {Math.round(patient.vitals.bloodPressure.diastolic)}
                    </div>
                    <div className="text-sm opacity-75">Blood Pressure</div>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${getStatusColor(
                      getVitalStatus(patient.vitals.temperature, "temperature")
                    )}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Thermometer className="h-6 w-6 text-orange-500" />
                      {getTrendIcon(patient.trend.temperature)}
                    </div>
                    <div className="text-2xl font-bold">
                      {patient.vitals.temperature}°F
                    </div>
                    <div className="text-sm opacity-75">Temperature</div>
                  </div>

                  <div
                    className={`p-4 rounded-lg border ${getStatusColor(
                      getVitalStatus(
                        patient.vitals.oxygenSaturation,
                        "oxygenSaturation"
                      )
                    )}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Wind className="h-6 w-6 text-purple-500" />
                      {getTrendIcon(patient.trend.oxygenSaturation)}
                    </div>
                    <div className="text-2xl font-bold">
                      {patient.vitals.oxygenSaturation}%
                    </div>
                    <div className="text-sm opacity-75">Oxygen Saturation</div>
                  </div>
                </div>
              </div>

              {/* Active Alerts */}
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Active Alerts
                </h3>
                {patient.alerts.length > 0 ? (
                  <div className="space-y-3">
                    {patient.alerts.map((alert, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border ${
                          alert.type === "critical"
                            ? "bg-red-50 border-red-200 text-red-800"
                            : "bg-orange-50 border-orange-200 text-orange-800"
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4" />
                          <span className="font-medium">{alert.message}</span>
                        </div>
                        <p className="text-xs mt-1 opacity-75">{alert.time}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-gray-500">
                    <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                    <p>No active alerts</p>
                  </div>
                )}
              </div>
            </div>

            {/* AI Assessment & Actions */}
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg p-4 text-white">
                <div className="flex items-center space-x-2 mb-3">
                  <Brain className="h-6 w-6" />
                  <h3 className="text-lg font-semibold">AI Assessment</h3>
                </div>
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold mb-1">
                    {patient.aiScore}%
                  </div>
                  <div className="text-sm opacity-90">{patient.aiStatus}</div>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2">
                  <div
                    className="h-2 bg-white rounded-full transition-all duration-500"
                    style={{ width: `${patient.aiScore}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Patient Info
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span>
                      {patient.room} - {patient.ward} Ward
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span>{patient.age} years old</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>
                      Last updated:{" "}
                      {Math.floor((new Date() - patient.lastUpdate) / 1000)}s
                      ago
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <button className="w-full flex items-center space-x-2 p-2 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <Phone className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Call Nurse</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 p-2 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <Bell className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Set Alert</span>
                  </button>
                  <button className="w-full flex items-center space-x-2 p-2 text-left hover:bg-gray-50 rounded-lg transition-colors">
                    <Settings className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Configure Monitoring</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        currentPage="health-monitoring"
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      <div className="flex-1 flex flex-col">
        <Header
          currentPage="health-monitoring"
          setIsMobileOpen={setIsMobileOpen}
        />

        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {/* Top Controls */}
          <div className="mb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div
                  className={`h-3 w-3 rounded-full ${
                    isMonitoring ? "bg-green-500 animate-pulse" : "bg-red-500"
                  }`}
                ></div>
                <span className="text-sm font-medium text-gray-700">
                  Monitoring: {isMonitoring ? "Active" : "Paused"}
                </span>
              </div>
              <button
                onClick={() => setIsMonitoring(!isMonitoring)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isMonitoring
                    ? "bg-red-100 text-red-700 hover:bg-red-200"
                    : "bg-green-100 text-green-700 hover:bg-green-200"
                }`}
              >
                {isMonitoring ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
                <span>{isMonitoring ? "Pause" : "Resume"}</span>
              </button>
            </div>

            <div className="flex items-center space-x-3">
              <select
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Wards</option>
                <option value="ICU">ICU</option>
                <option value="General">General</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Maternity">Maternity</option>
              </select>
              <button
                onClick={() => setAlertsEnabled(!alertsEnabled)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  alertsEnabled
                    ? "bg-green-100 text-green-700 hover:bg-green-200"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {alertsEnabled ? (
                  <Bell className="h-4 w-4" />
                ) : (
                  <BellOff className="h-4 w-4" />
                )}
                <span>Alerts {alertsEnabled ? "On" : "Off"}</span>
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Patients
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {filteredPatients.length}
                  </p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Critical</p>
                  <p className="text-2xl font-bold text-red-600">
                    {
                      filteredPatients.filter((p) => p.condition === "Critical")
                        .length
                    }
                  </p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Active Alerts
                  </p>
                  <p className="text-2xl font-bold text-orange-600">
                    {filteredPatients.reduce(
                      (sum, p) => sum + p.alerts.length,
                      0
                    )}
                  </p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <Bell className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    AI Monitoring
                  </p>
                  <p className="text-2xl font-bold text-purple-600">
                    {Math.round(
                      filteredPatients.reduce((sum, p) => sum + p.aiScore, 0) /
                        filteredPatients.length
                    )}
                    %
                  </p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <Brain className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Patient Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPatients.map((patient) => (
              <PatientCard key={patient.id} patient={patient} />
            ))}
          </div>

          {/* AI Monitoring Status */}
          <div className="mt-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  AI Health Monitor Status
                </h3>
                <p className="opacity-90">
                  Real-time patient monitoring with predictive analytics
                </p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold mb-1">
                  {filteredPatients.filter((p) => p.aiScore >= 70).length}
                </div>
                <div className="text-sm opacity-90">High-Risk Patients</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/20">
              <div className="text-center">
                <div className="text-lg font-semibold">
                  {filteredPatients.filter((p) => p.alerts.length > 0).length}
                </div>
                <div className="text-xs opacity-75">Active Alerts</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">99.8%</div>
                <div className="text-xs opacity-75">System Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">2.1ms</div>
                <div className="text-xs opacity-75">Response Time</div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <PatientDetailsModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
        />
      )}
    </div>
  );
};

export default HealthMonitor;
