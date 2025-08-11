import { useState } from "react";
import {
  Search,
  Plus,
  AlertTriangle,
  Pill,
  Activity,
  Eye,
  SortAsc,
  SortDesc,
  CheckCircle,
  XCircle,
  RefreshCw,
  Download,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import ViewMedications from "./ViewMedications";
import CreateMedications from "./CreateMedications";

const Medications = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("active");
  const [sortBy, setSortBy] = useState("patient");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showPrescribeModal, setShowPrescribeModal] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState(null);

  // Mock medication data based on PDF requirements
  const [medications] = useState([
    {
      id: 1,
      patientId: 1,
      patientName: "Sarah Johnson",
      patientAge: 34,
      patientMRN: "MRN001234",
      drugName: "Metformin",
      brandName: "Glucophage",
      dosage: "500mg",
      frequency: "Twice Daily",
      route: "Oral",
      quantity: "60 tablets",
      refills: "5 remaining",
      prescribedDate: "2025-07-15",
      startDate: "2025-07-15",
      endDate: "2025-10-15",
      prescribingPhysician: "Dr. Smith",
      pharmacy: "CVS Pharmacy",
      status: "active",
      priority: "routine",
      indication: "Type 2 Diabetes",
      instructions: "Take with food to reduce stomach upset",
      sideEffects: ["Nausea", "Diarrhea", "Metallic taste"],
      interactions: ["Alcohol", "Contrast dyes"],
      cost: "$45.99",
      insurance: "Covered",
      adherence: 95,
      lastFilled: "2025-08-01",
      nextRefill: "2025-08-30",
      allergies: [],
      contraindications: ["Kidney disease", "Liver disease"],
    },
    {
      id: 2,
      patientId: 2,
      patientName: "Michael Chen",
      patientAge: 45,
      patientMRN: "MRN001235",
      drugName: "Atorvastatin",
      brandName: "Lipitor",
      dosage: "20mg",
      frequency: "Once Daily",
      route: "Oral",
      quantity: "30 tablets",
      refills: "3 remaining",
      prescribedDate: "2025-06-20",
      startDate: "2025-06-20",
      endDate: "2025-12-20",
      prescribingPhysician: "Dr. Williams",
      pharmacy: "Walgreens",
      status: "active",
      priority: "high",
      indication: "High Cholesterol",
      instructions: "Take at bedtime for best effectiveness",
      sideEffects: ["Muscle pain", "Headache", "Fatigue"],
      interactions: ["Grapefruit", "Warfarin", "Digoxin"],
      cost: "$28.50",
      insurance: "Covered",
      adherence: 88,
      lastFilled: "2025-07-20",
      nextRefill: "2025-08-20",
      allergies: ["Shellfish"],
      contraindications: ["Active liver disease", "Pregnancy"],
    },
    {
      id: 3,
      patientId: 3,
      patientName: "Emma Rodriguez",
      patientAge: 28,
      patientMRN: "MRN001236",
      drugName: "Claritin",
      brandName: "Loratadine",
      dosage: "10mg",
      frequency: "Once Daily",
      route: "Oral",
      quantity: "30 tablets",
      refills: "2 remaining",
      prescribedDate: "2025-07-10",
      startDate: "2025-07-10",
      endDate: "2025-10-10",
      prescribingPhysician: "Dr. Davis",
      pharmacy: "Rite Aid",
      status: "active",
      priority: "routine",
      indication: "Allergic Rhinitis",
      instructions: "Take once daily, preferably at the same time",
      sideEffects: ["Drowsiness", "Dry mouth"],
      interactions: ["Ketoconazole", "Erythromycin"],
      cost: "$15.25",
      insurance: "Covered",
      adherence: 92,
      lastFilled: "2025-07-10",
      nextRefill: "2025-08-10",
      allergies: ["Pollen", "Dust mites"],
      contraindications: ["Liver dysfunction"],
    },
    {
      id: 4,
      patientId: 4,
      patientName: "Robert Thompson",
      patientAge: 67,
      patientMRN: "MRN001237",
      drugName: "Albuterol",
      brandName: "ProAir HFA",
      dosage: "90mcg",
      frequency: "As Needed",
      route: "Inhalation",
      quantity: "1 inhaler",
      refills: "1 remaining",
      prescribedDate: "2025-07-01",
      startDate: "2025-07-01",
      endDate: "2025-12-31",
      prescribingPhysician: "Dr. Brown",
      pharmacy: "CVS Pharmacy",
      status: "active",
      priority: "critical",
      indication: "COPD",
      instructions:
        "2 puffs every 4-6 hours as needed for breathing difficulty",
      sideEffects: ["Tremor", "Nervousness", "Headache"],
      interactions: ["Beta-blockers", "Digoxin"],
      cost: "$67.80",
      insurance: "Covered",
      adherence: 85,
      lastFilled: "2025-07-01",
      nextRefill: "2025-08-15",
      allergies: ["Sulfa drugs"],
      contraindications: ["Hypersensitivity to albuterol"],
    },
    {
      id: 5,
      patientId: 5,
      patientName: "Jessica Wilson",
      patientAge: 31,
      patientMRN: "MRN001238",
      drugName: "Sumatriptan",
      brandName: "Imitrex",
      dosage: "50mg",
      frequency: "As Needed",
      route: "Oral",
      quantity: "6 tablets",
      refills: "0 remaining",
      prescribedDate: "2025-06-15",
      startDate: "2025-06-15",
      endDate: "2025-09-15",
      prescribingPhysician: "Dr. Johnson",
      pharmacy: "Walgreens",
      status: "expired",
      priority: "routine",
      indication: "Migraine",
      instructions: "Take at first sign of migraine. Maximum 2 doses per day",
      sideEffects: ["Dizziness", "Nausea", "Fatigue"],
      interactions: ["MAO inhibitors", "Ergot alkaloids"],
      cost: "$89.99",
      insurance: "Partial coverage",
      adherence: 78,
      lastFilled: "2025-06-15",
      nextRefill: "Renewal needed",
      allergies: [],
      contraindications: [
        "Cardiovascular disease",
        "Uncontrolled hypertension",
      ],
    },
    {
      id: 6,
      patientId: 6,
      patientName: "David Martinez",
      patientAge: 52,
      patientMRN: "MRN001239",
      drugName: "CPAP Supplies",
      brandName: "ResMed AirFit",
      dosage: "N/A",
      frequency: "Nightly",
      route: "Respiratory",
      quantity: "1 mask + tubing",
      refills: "Ongoing",
      prescribedDate: "2025-05-01",
      startDate: "2025-05-01",
      endDate: "Ongoing",
      prescribingPhysician: "Dr. Anderson",
      pharmacy: "DME Supply Co.",
      status: "active",
      priority: "high",
      indication: "Sleep Apnea",
      instructions: "Use nightly for minimum 6 hours. Replace mask monthly",
      sideEffects: ["Skin irritation", "Dry mouth"],
      interactions: [],
      cost: "$125.00/month",
      insurance: "Covered",
      adherence: 82,
      lastFilled: "2025-08-01",
      nextRefill: "2025-09-01",
      allergies: ["Latex"],
      contraindications: [],
    },
  ]);

  // Filter and search logic
  const filteredMedications = medications.filter((medication) => {
    const matchesSearch =
      medication.patientName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      medication.drugName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medication.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medication.patientMRN.toLowerCase().includes(searchQuery.toLowerCase()) ||
      medication.prescribingPhysician
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "active" && medication.status === "active") ||
      (activeFilter === "critical" && medication.priority === "critical") ||
      (activeFilter === "high-risk" && medication.priority === "high") ||
      (activeFilter === "expired" && medication.status === "expired") ||
      (activeFilter === "due-refill" &&
        new Date(medication.nextRefill) <=
          new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));

    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedMedications = [...filteredMedications].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "patient":
        aValue = a.patientName;
        bValue = b.patientName;
        break;
      case "drug":
        aValue = a.drugName;
        bValue = b.drugName;
        break;
      case "prescriber":
        aValue = a.prescribingPhysician;
        bValue = b.prescribingPhysician;
        break;
      case "priority": {
        const priorityOrder = { critical: 3, high: 2, routine: 1 };
        aValue = priorityOrder[a.priority];
        bValue = priorityOrder[b.priority];
        break;
      }
      case "refill":
        aValue = new Date(a.nextRefill);
        bValue = new Date(b.nextRefill);
        break;
      default:
        aValue = a.patientName;
        bValue = b.patientName;
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "critical":
        return "bg-red-100 text-red-700 border-red-200";
      case "high":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "routine":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 border-green-200";
      case "expired":
        return "bg-red-100 text-red-700 border-red-200";
      case "paused":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const quickFilters = [
    {
      id: "active",
      label: "Active Medications",
      count: medications.filter((m) => m.status === "active").length,
      icon: CheckCircle,
    },
    {
      id: "critical",
      label: "Critical Priority",
      count: medications.filter((m) => m.priority === "critical").length,
      icon: AlertTriangle,
    },
    {
      id: "high-risk",
      label: "High Priority",
      count: medications.filter((m) => m.priority === "high").length,
      icon: Activity,
    },
    {
      id: "due-refill",
      label: "Due for Refill",
      count: medications.filter(
        (m) =>
          new Date(m.nextRefill) <=
          new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
      ).length,
      icon: RefreshCw,
    },
    {
      id: "expired",
      label: "Expired",
      count: medications.filter((m) => m.status === "expired").length,
      icon: XCircle,
    },
  ];

  const MedicationTableHeader = () => (
    <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
          <div className="col-span-3">Drug Info</div>
          <div className="col-span-2">Patient</div>
          <div className="col-span-2">Prescriber</div>
          <div className="col-span-2">Dosage & Schedule</div>
          <div className="col-span-2">Status & Refills</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
    </div>
  );

  const MedicationTableRow = ({ medication }) => (
    <div className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group">
      <div className="px-4 lg:px-6 py-4">
        {/* Desktop Table Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
          {/* Drug Info - 3 columns */}
          <div className="col-span-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg flex-shrink-0">
                <Pill className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">
                  {medication.drugName}
                </h3>
                <p className="text-xs text-gray-600 truncate">
                  {medication.brandName}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(
                      medication.priority
                    )}`}
                  >
                    {medication.priority.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Patient - 2 columns */}
          <div className="col-span-2">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {medication.patientName}
              </p>
              <p className="text-xs text-gray-600">
                MRN: {medication.patientMRN}
              </p>
              <p className="text-xs text-gray-500">
                {medication.patientAge} years old
              </p>
            </div>
          </div>

          {/* Prescriber - 2 columns */}
          <div className="col-span-2">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {medication.prescribingPhysician}
              </p>
              <p className="text-xs text-gray-600">{medication.indication}</p>
              <p className="text-xs text-gray-500">
                {new Date(medication.prescribedDate).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Dosage & Schedule - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="text-xs">
                <span className="text-gray-500">Dose:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {medication.dosage}
                </span>
              </div>
              <div className="text-xs">
                <span className="text-gray-500">Freq:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {medication.frequency}
                </span>
              </div>
              <div className="text-xs">
                <span className="text-gray-500">Route:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {medication.route}
                </span>
              </div>
            </div>
          </div>

          {/* Status & Refills - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-2">
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                  medication.status
                )}`}
              >
                {medication.status.toUpperCase()}
              </span>
              <div className="space-y-1">
                <div className="text-xs text-gray-600">
                  Refills:{" "}
                  <span className="font-medium">{medication.refills}</span>
                </div>
                <div className="text-xs text-gray-600">
                  Next:{" "}
                  {medication.nextRefill === "Renewal needed" ? (
                    <span className="text-red-600 font-medium">
                      Renewal needed
                    </span>
                  ) : (
                    <span className="font-medium">
                      {new Date(medication.nextRefill).toLocaleDateString(
                        "en-US",
                        { month: "short", day: "numeric" }
                      )}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <div className="text-xs text-gray-600">Adherence:</div>
                  <span
                    className={`text-xs font-medium ${
                      medication.adherence >= 90
                        ? "text-green-600"
                        : medication.adherence >= 70
                        ? "text-yellow-600"
                        : "text-red-600"
                    }`}
                  >
                    {medication.adherence}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions - 1 column */}
          <div className="col-span-1">
            <div className="flex flex-col gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedMedication(medication);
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
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg">
                <Pill className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {medication.drugName}
                </h3>
                <p className="text-xs text-gray-600">{medication.brandName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                      medication.priority
                    )}`}
                  >
                    {medication.priority.toUpperCase()}
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                      medication.status
                    )}`}
                  >
                    {medication.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-xs text-gray-500 mb-1">Patient</div>
              <div className="text-xs text-gray-900">
                {medication.patientName}
              </div>
              <div className="text-xs text-gray-600">
                MRN: {medication.patientMRN}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Dosage</div>
              <div className="text-xs text-gray-900">
                {medication.dosage} • {medication.frequency}
              </div>
              <div className="text-xs text-gray-600">{medication.route}</div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-600">
              Next refill:{" "}
              {medication.nextRefill === "Renewal needed" ? (
                <span className="text-red-600 font-medium">Renewal needed</span>
              ) : (
                new Date(medication.nextRefill).toLocaleDateString()
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedMedication(medication);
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
        <Header currentPage="medications" setIsMobileOpen={setIsMobileOpen} />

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
                  placeholder="Search by patient, drug, prescriber, MRN..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowPrescribeModal(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">Prescribe New</span>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="patient">Sort by Patient</option>
                    <option value="drug">Sort by Drug</option>
                    <option value="prescriber">Sort by Prescriber</option>
                    <option value="priority">Sort by Priority</option>
                    <option value="refill">Sort by Refill Date</option>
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

                <button className="flex items-center gap-2 px-4 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                  <Download className="h-4 w-4 text-gray-600" />
                  <span className="font-medium text-gray-700">Export</span>
                </button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 mb-6">
              {quickFilters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
                      activeFilter === filter.id
                        ? filter.id === "critical"
                          ? "bg-gradient-to-r from-red-500 to-red-600 text-white border-red-600 shadow-lg"
                          : filter.id === "expired"
                          ? "bg-gradient-to-r from-gray-500 to-gray-600 text-white border-gray-600 shadow-lg"
                          : "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white border-emerald-600 shadow-lg"
                        : "bg-white/70 backdrop-blur-sm text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{filter.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                        activeFilter === filter.id
                          ? "bg-white/20 text-white"
                          : filter.id === "critical"
                          ? "bg-red-100 text-red-700"
                          : filter.id === "expired"
                          ? "bg-gray-100 text-gray-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Medications Table */}
          <div className="space-y-0">
            <MedicationTableHeader />
            <div className="space-y-2">
              {sortedMedications.map((medication) => (
                <MedicationTableRow
                  key={medication.id}
                  medication={medication}
                />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedMedications.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Pill className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No medications found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || activeFilter !== "active"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by prescribing your first medication"}
              </p>
              {!searchQuery && activeFilter === "active" && (
                <button
                  onClick={() => setShowPrescribeModal(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">
                    Prescribe First Medication
                  </span>
                </button>
              )}
            </div>
          )}

          {/* ViewMedications Slide-out Panel */}
          {selectedMedication && (
            <ViewMedications
              medication={selectedMedication}
              onClose={() => setSelectedMedication(null)}
            />
          )}

          {/* CreateMedications Slide-out Panel */}
          {showPrescribeModal && (
            <CreateMedications onClose={() => setShowPrescribeModal(false)} />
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

export default Medications;
