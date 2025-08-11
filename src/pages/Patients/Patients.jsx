import { useState } from "react";
import {
  Search,
  Users,
  UserPlus,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Activity,
  Eye,
  MessageCircle,
  Heart,
  FileText,
  Shield,
  Stethoscope,
  X,
  SortAsc,
  SortDesc,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import ViewPatients from "./ViewPatients";

const Patients = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock patient data based on PDF requirements
  const [patients] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      age: 34,
      gender: "Female",
      bloodType: "A+",
      phone: "+1 (555) 123-4567",
      email: "sarah.johnson@email.com",
      address: "123 Main St, Cityville, CA 90210",
      emergencyContact: "John Johnson - (555) 987-6543",
      insurance: "Blue Cross Premium",
      riskLevel: "low",
      primaryConditions: ["Hypertension", "Diabetes Type 2"],
      lastVisit: "2025-08-01",
      nextAppointment: "2025-08-15",
      primaryPhysician: "Dr. Smith",
      status: "active",
      profilePhoto: "SJ",
      vitals: { bp: "120/80", hr: "72", temp: "98.6", weight: "145" },
      allergies: ["Penicillin", "Peanuts"],
      medications: ["Metformin 500mg", "Lisinopril 10mg"],
      mrn: "MRN001234",
    },
    {
      id: 2,
      name: "Michael Chen",
      age: 45,
      gender: "Male",
      bloodType: "O-",
      phone: "+1 (555) 234-5678",
      email: "michael.chen@email.com",
      address: "456 Oak Ave, Downtown, CA 90211",
      emergencyContact: "Lisa Chen - (555) 876-5432",
      insurance: "Aetna Health Plus",
      riskLevel: "high",
      primaryConditions: ["Cardiac Risk", "High Cholesterol"],
      lastVisit: "2025-07-28",
      nextAppointment: "2025-08-08",
      primaryPhysician: "Dr. Williams",
      status: "active",
      profilePhoto: "MC",
      vitals: { bp: "145/95", hr: "88", temp: "99.1", weight: "180" },
      allergies: ["Shellfish"],
      medications: ["Atorvastatin 20mg", "Metoprolol 50mg"],
      mrn: "MRN001235",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      age: 28,
      gender: "Female",
      bloodType: "B+",
      phone: "+1 (555) 345-6789",
      email: "emma.rodriguez@email.com",
      address: "789 Pine St, Westside, CA 90212",
      emergencyContact: "Carlos Rodriguez - (555) 765-4321",
      insurance: "Kaiser Permanente",
      riskLevel: "low",
      primaryConditions: ["Allergic Rhinitis"],
      lastVisit: "2025-08-03",
      nextAppointment: "2025-08-20",
      primaryPhysician: "Dr. Davis",
      status: "active",
      profilePhoto: "ER",
      vitals: { bp: "110/70", hr: "68", temp: "98.4", weight: "125" },
      allergies: ["Pollen", "Dust mites"],
      medications: ["Claritin 10mg"],
      mrn: "MRN001236",
    },
    {
      id: 4,
      name: "Robert Thompson",
      age: 67,
      gender: "Male",
      bloodType: "AB+",
      phone: "+1 (555) 456-7890",
      email: "robert.thompson@email.com",
      address: "321 Elm St, Northside, CA 90213",
      emergencyContact: "Mary Thompson - (555) 654-3210",
      insurance: "Medicare + Supplement",
      riskLevel: "medium",
      primaryConditions: ["COPD", "Arthritis"],
      lastVisit: "2025-07-25",
      nextAppointment: "2025-08-12",
      primaryPhysician: "Dr. Brown",
      status: "active",
      profilePhoto: "RT",
      vitals: { bp: "135/85", hr: "75", temp: "98.8", weight: "165" },
      allergies: ["Sulfa drugs"],
      medications: ["Albuterol Inhaler", "Ibuprofen 400mg"],
      mrn: "MRN001237",
    },
    {
      id: 5,
      name: "Jessica Wilson",
      age: 31,
      gender: "Female",
      bloodType: "O+",
      phone: "+1 (555) 567-8901",
      email: "jessica.wilson@email.com",
      address: "654 Maple Dr, Eastside, CA 90214",
      emergencyContact: "David Wilson - (555) 543-2109",
      insurance: "Cigna Select",
      riskLevel: "low",
      primaryConditions: ["Migraine"],
      lastVisit: "2025-08-05",
      nextAppointment: "2025-09-02",
      primaryPhysician: "Dr. Johnson",
      status: "active",
      profilePhoto: "JW",
      vitals: { bp: "115/75", hr: "70", temp: "98.2", weight: "130" },
      allergies: ["None known"],
      medications: ["Sumatriptan 50mg"],
      mrn: "MRN001238",
    },
    {
      id: 6,
      name: "David Martinez",
      age: 52,
      gender: "Male",
      bloodType: "A-",
      phone: "+1 (555) 678-9012",
      email: "david.martinez@email.com",
      address: "987 Cedar Ln, Midtown, CA 90215",
      emergencyContact: "Maria Martinez - (555) 432-1098",
      insurance: "UnitedHealth",
      riskLevel: "medium",
      primaryConditions: ["Sleep Apnea", "Obesity"],
      lastVisit: "2025-07-30",
      nextAppointment: "2025-08-18",
      primaryPhysician: "Dr. Anderson",
      status: "active",
      profilePhoto: "DM",
      vitals: { bp: "140/90", hr: "80", temp: "98.6", weight: "220" },
      allergies: ["Latex"],
      medications: ["CPAP Therapy"],
      mrn: "MRN001239",
    },
  ]);

  // Filter and search logic
  const filteredPatients = patients.filter((patient) => {
    const matchesSearch =
      patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.phone.includes(searchQuery) ||
      patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.mrn.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "active" && patient.status === "active") ||
      (activeFilter === "critical" && patient.riskLevel === "high") ||
      (activeFilter === "new" &&
        new Date(patient.lastVisit) > new Date("2025-08-01"));

    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedPatients = [...filteredPatients].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "name":
        aValue = a.name;
        bValue = b.name;
        break;
      case "age":
        aValue = a.age;
        bValue = b.age;
        break;
      case "lastVisit":
        aValue = new Date(a.lastVisit);
        bValue = new Date(b.lastVisit);
        break;
      case "riskLevel": {
        const riskOrder = { low: 1, medium: 2, high: 3 };
        aValue = riskOrder[a.riskLevel];
        bValue = riskOrder[b.riskLevel];
        break;
      }
      default:
        aValue = a.name;
        bValue = b.name;
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const getRiskLevelColor = (level) => {
    switch (level) {
      case "high":
        return "bg-red-100 text-red-700 border-red-200";
      case "medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const quickFilters = [
    { id: "all", label: "All Patients", count: patients.length },
    {
      id: "active",
      label: "Active Today",
      count: patients.filter((p) => p.status === "active").length,
    },
    {
      id: "critical",
      label: "Critical Risk",
      count: patients.filter((p) => p.riskLevel === "high").length,
    },
    {
      id: "new",
      label: "New Patients",
      count: patients.filter(
        (p) => new Date(p.lastVisit) > new Date("2025-08-01")
      ).length,
    },
  ];

  const PatientTableHeader = () => (
    <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
          <div className="col-span-3">Patient Info</div>
          <div className="col-span-2">Contact</div>
          <div className="col-span-2">Medical Info</div>
          <div className="col-span-2">Vitals</div>
          <div className="col-span-2">Appointments</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
    </div>
  );

  const PatientTableRow = ({ patient }) => (
    <div className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group">
      <div className="px-4 lg:px-6 py-4">
        {/* Desktop Table Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
          {/* Patient Info - 3 columns */}
          <div className="col-span-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {patient.profilePhoto}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">
                    {patient.name}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${getRiskLevelColor(
                      patient.riskLevel
                    )}`}
                  >
                    {patient.riskLevel.toUpperCase()}
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  <span>
                    {patient.age}y • {patient.gender} • {patient.bloodType}
                  </span>
                </div>
                <div className="text-xs text-gray-500">MRN: {patient.mrn}</div>
              </div>
            </div>
          </div>

          {/* Contact - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Phone className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{patient.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Mail className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{patient.email}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Shield className="h-3 w-3 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{patient.insurance}</span>
              </div>
            </div>
          </div>

          {/* Medical Info - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="text-xs text-gray-500 mb-1">Conditions</div>
              <div className="flex flex-wrap gap-1">
                {patient.primaryConditions
                  .slice(0, 1)
                  .map((condition, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded border border-red-200"
                    >
                      {condition}
                    </span>
                  ))}
                {patient.primaryConditions.length > 1 && (
                  <span className="px-2 py-1 bg-gray-50 text-gray-600 text-xs rounded border border-gray-200">
                    +{patient.primaryConditions.length - 1}
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-600 mt-1">
                Dr: {patient.primaryPhysician}
              </div>
            </div>
          </div>

          {/* Vitals - 2 columns */}
          <div className="col-span-2">
            <div className="grid grid-cols-2 gap-1 text-xs">
              <div>
                <span className="text-gray-500">BP:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {patient.vitals.bp}
                </span>
              </div>
              <div>
                <span className="text-gray-500">HR:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {patient.vitals.hr}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Temp:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {patient.vitals.temp}°F
                </span>
              </div>
              <div>
                <span className="text-gray-500">Wt:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {patient.vitals.weight}lb
                </span>
              </div>
            </div>
          </div>

          {/* Appointments - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1 text-xs">
              <div>
                <span className="text-gray-500">Last:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {new Date(patient.lastVisit).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div>
                <span className="text-gray-500">Next:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {new Date(patient.nextAppointment).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric" }
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Actions - 1 column */}
          <div className="col-span-1">
            <div className="flex flex-col gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPatient(patient);
                }}
                className="flex items-center justify-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors"
              >
                <Eye className="h-3 w-3" />
                <span>View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Card Layout */}
        <div className="lg:hidden">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm">
                {patient.profilePhoto}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-bold text-gray-900">
                    {patient.name}
                  </h3>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium border ${getRiskLevelColor(
                      patient.riskLevel
                    )}`}
                  >
                    {patient.riskLevel.toUpperCase()}
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  {patient.age}y • {patient.gender} • {patient.bloodType} • MRN:{" "}
                  {patient.mrn}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-xs text-gray-500 mb-1">Contact</div>
              <div className="space-y-1">
                <div className="text-xs text-gray-900">{patient.phone}</div>
                <div className="text-xs text-gray-900 truncate">
                  {patient.email}
                </div>
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Vitals</div>
              <div className="text-xs text-gray-900">
                BP: {patient.vitals.bp} • HR: {patient.vitals.hr}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-600">
              Next:{" "}
              {new Date(patient.nextAppointment).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedPatient(patient);
              }}
              className="flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors"
            >
              <Eye className="h-3 w-3" />
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage="patients" setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Top Controls Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
              {/* Search Bar */}
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, phone, email, MRN..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowAddPatient(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <UserPlus className="h-5 w-5" />
                  <span className="font-medium">Add Patient</span>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="name">Sort by Name</option>
                    <option value="age">Sort by Age</option>
                    <option value="lastVisit">Sort by Last Visit</option>
                    <option value="riskLevel">Sort by Risk Level</option>
                  </select>

                  <button
                    onClick={() =>
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                    }
                    className="p-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    {sortOrder === "asc" ? (
                      <SortAsc className="h-5 w-5 text-gray-600" />
                    ) : (
                      <SortDesc className="h-5 w-5 text-gray-600" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
              {quickFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
                    activeFilter === filter.id
                      ? filter.id === "critical"
                        ? "bg-gradient-to-r from-red-500 to-red-600 text-white border-red-600 shadow-lg"
                        : "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-emerald-600 shadow-lg"
                      : "bg-white/70 backdrop-blur-sm text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <span className="font-medium">{filter.label}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      activeFilter === filter.id
                        ? "bg-white/20 text-white"
                        : filter.id === "critical"
                        ? "bg-red-100 text-red-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Patients Table */}
          <div className="space-y-0">
            <PatientTableHeader />
            <div className="space-y-2">
              {sortedPatients.map((patient) => (
                <PatientTableRow key={patient.id} patient={patient} />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedPatients.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No patients found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || activeFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by adding your first patient"}
              </p>
              {!searchQuery && activeFilter === "all" && (
                <button
                  onClick={() => setShowAddPatient(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <UserPlus className="h-5 w-5" />
                  <span className="font-medium">Add First Patient</span>
                </button>
              )}
            </div>
          )}

          {/* Patient Profile Slide-out Panel */}
          {selectedPatient && (
            <ViewPatients
              patient={selectedPatient}
              onClose={() => setSelectedPatient(null)}
            />
          )}

          {/* Add Patient Modal */}
          {showAddPatient && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Add New Patient
                  </h2>
                  <button
                    onClick={() => setShowAddPatient(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-6">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Basic Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Basic Information
                        </h3>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="Enter full name"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Date of Birth *
                            </label>
                            <input
                              type="date"
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Gender *
                            </label>
                            <select
                              required
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            >
                              <option value="">Select gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email Address
                          </label>
                          <input
                            type="email"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="patient@email.com"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Address *
                          </label>
                          <textarea
                            required
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="Full address including city, state, zip"
                          />
                        </div>
                      </div>

                      {/* Medical Information */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900">
                          Medical Information
                        </h3>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Blood Type
                          </label>
                          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                            <option value="">Select blood type</option>
                            <option value="A+">A+</option>
                            <option value="A-">A-</option>
                            <option value="B+">B+</option>
                            <option value="B-">B-</option>
                            <option value="AB+">AB+</option>
                            <option value="AB-">AB-</option>
                            <option value="O+">O+</option>
                            <option value="O-">O-</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Emergency Contact *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="Name - Phone Number"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Insurance Information *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="Insurance provider and plan"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Primary Care Physician *
                          </label>
                          <select
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          >
                            <option value="">Select physician</option>
                            <option value="Dr. Smith">Dr. Smith</option>
                            <option value="Dr. Williams">Dr. Williams</option>
                            <option value="Dr. Davis">Dr. Davis</option>
                            <option value="Dr. Brown">Dr. Brown</option>
                            <option value="Dr. Johnson">Dr. Johnson</option>
                            <option value="Dr. Anderson">Dr. Anderson</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Medical History
                          </label>
                          <textarea
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="Major conditions, surgeries, etc."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Current Medications
                          </label>
                          <textarea
                            rows={2}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="List current medications"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Known Allergies *
                          </label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                            placeholder="List allergies or 'None known'"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => setShowAddPatient(false)}
                        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                      >
                        Add Patient
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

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

export default Patients;
