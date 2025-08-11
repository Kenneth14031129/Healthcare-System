import { useState } from "react";
import {
  Search,
  Plus,
  FileText,
  Eye,
  Download,
  Clock,
  Activity,
  TestTube,
  Camera,
  Stethoscope,
  Heart,
  X,
  SortAsc,
  SortDesc,
  CheckCircle,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import ViewRecords from "./ViewRecords";

const MedicalRecords = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [recordTypeFilter, setRecordTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showCreateRecord, setShowCreateRecord] = useState(false);

  // Mock medical records data based on PDF requirements
  const [medicalRecords] = useState([
    {
      id: 1,
      patientName: "Sarah Johnson",
      patientMRN: "MRN001234",
      patientAge: 34,
      recordType: "SOAP Notes",
      title: "Diabetes Follow-up Visit",
      date: "2025-08-05",
      time: "10:30 AM",
      providerName: "Dr. Smith",
      providerSpecialty: "Endocrinology",
      status: "Complete",
      priority: "Normal",
      chiefComplaint: "Routine diabetes management, blood sugar monitoring",
      subjective:
        "Patient reports good compliance with metformin. Occasional episodes of mild hypoglycemia in morning. Diet adherence good with carb counting. Exercise 3x/week.",
      objective:
        "BP: 128/82, HR: 74, Weight: 148 lbs, HbA1c: 7.2%, BG: 142 mg/dL",
      assessment:
        "Type 2 Diabetes Mellitus - well controlled with slight elevation in HbA1c",
      plan: "Continue metformin 1000mg BID. Add morning snack to prevent hypoglycemia. Recheck HbA1c in 3 months. Nutritionist referral.",
      medications: ["Metformin 1000mg BID", "Lisinopril 10mg daily"],
      followUp: "3 months",
      signature: "Dr. Smith, MD - Electronically Signed 08/05/2025 11:15 AM",
      attachments: ["glucose_log.pdf", "diet_plan.pdf"],
      lastModified: "2025-08-05T11:15:00Z",
      reviewStatus: "reviewed",
    },
    {
      id: 2,
      patientName: "Michael Chen",
      patientMRN: "MRN001235",
      patientAge: 45,
      recordType: "Lab Results",
      title: "Comprehensive Metabolic Panel & Lipid Profile",
      date: "2025-08-03",
      time: "8:00 AM",
      providerName: "Dr. Williams",
      providerSpecialty: "Cardiology",
      status: "Complete",
      priority: "High",
      testResults: [
        {
          name: "Total Cholesterol",
          value: "245",
          unit: "mg/dL",
          range: "<200",
          flag: "HIGH",
        },
        {
          name: "LDL Cholesterol",
          value: "165",
          unit: "mg/dL",
          range: "<100",
          flag: "HIGH",
        },
        {
          name: "HDL Cholesterol",
          value: "38",
          unit: "mg/dL",
          range: ">40",
          flag: "LOW",
        },
        {
          name: "Triglycerides",
          value: "220",
          unit: "mg/dL",
          range: "<150",
          flag: "HIGH",
        },
        {
          name: "Glucose",
          value: "98",
          unit: "mg/dL",
          range: "70-100",
          flag: "NORMAL",
        },
        {
          name: "Creatinine",
          value: "1.1",
          unit: "mg/dL",
          range: "0.7-1.3",
          flag: "NORMAL",
        },
      ],
      interpretation:
        "Dyslipidemia with elevated total cholesterol, LDL, and triglycerides. Low HDL cholesterol. Increased cardiovascular risk profile.",
      recommendations:
        "Initiate statin therapy. Lifestyle modifications including diet and exercise. Recheck lipid panel in 6-8 weeks.",
      criticalValues: ["LDL Cholesterol: 165 mg/dL"],
      lastModified: "2025-08-03T14:30:00Z",
      reviewStatus: "pending",
      notificationSent: true,
    },
    {
      id: 3,
      patientName: "Emma Rodriguez",
      patientMRN: "MRN001236",
      patientAge: 28,
      recordType: "Progress Notes",
      title: "Pregnancy - First Trimester Visit",
      date: "2025-08-01",
      time: "2:15 PM",
      providerName: "Dr. Davis",
      providerSpecialty: "Obstetrics & Gynecology",
      status: "Complete",
      priority: "Normal",
      currentCondition: "Pregnancy - 12 weeks gestation, doing well overall",
      treatmentResponse:
        "No significant nausea or vomiting this week. Prenatal vitamins well tolerated.",
      medicationChanges: "Started prenatal vitamins with folic acid 400mcg",
      vitalSigns:
        "BP: 112/68, HR: 78, Weight: 128 lbs (2 lb gain since last visit)",
      physicalExam:
        "Fundal height appropriate for gestational age. Fetal heart tones 150 bpm.",
      nextSteps:
        "Schedule nuchal translucency screening. Continue prenatal vitamins. Next visit in 4 weeks.",
      educationProvided:
        "Discussed nutrition during pregnancy, exercise guidelines, warning signs",
      lastModified: "2025-08-01T15:45:00Z",
      reviewStatus: "reviewed",
    },
    {
      id: 4,
      patientName: "Robert Thompson",
      patientMRN: "MRN001237",
      patientAge: 67,
      recordType: "Discharge Summary",
      title: "Hospital Discharge - COPD Exacerbation",
      date: "2025-07-28",
      time: "11:00 AM",
      providerName: "Dr. Brown",
      providerSpecialty: "Pulmonology",
      status: "Complete",
      priority: "High",
      admissionDate: "2025-07-25",
      dischargeDate: "2025-07-28",
      admissionDiagnosis: "COPD exacerbation with respiratory distress",
      hospitalCourse:
        "Patient admitted with shortness of breath and increased sputum production. Treated with bronchodilators, corticosteroids, and oxygen therapy. Responded well to treatment.",
      dischargeDiagnosis: [
        "COPD exacerbation - resolved",
        "Chronic bronchitis",
        "History of smoking",
      ],
      dischargeMedications: [
        "Albuterol MDI 2 puffs q4h PRN",
        "Tiotropium 18mcg daily",
        "Prednisone 20mg daily x 5 days then taper",
        "Azithromycin 250mg daily x 5 days",
      ],
      followUpCare: "Pulmonology clinic in 1-2 weeks. Primary care in 1 week.",
      dischargePlanning:
        "Home with spouse. Adequate support system. Smoking cessation counseling provided.",
      lastModified: "2025-07-28T12:30:00Z",
      reviewStatus: "reviewed",
    },
    {
      id: 5,
      patientName: "Jessica Wilson",
      patientMRN: "MRN001238",
      patientAge: 31,
      recordType: "Medical Imaging",
      title: "MRI Brain - Headache Evaluation",
      date: "2025-07-30",
      time: "3:00 PM",
      providerName: "Dr. Johnson",
      providerSpecialty: "Radiology",
      status: "Complete",
      priority: "Normal",
      studyType: "MRI Brain with and without contrast",
      indication: "Chronic headaches, rule out structural abnormality",
      technique: "Axial and sagittal T1, T2, and FLAIR sequences obtained",
      findings:
        "Normal brain parenchyma. No evidence of mass lesion, hemorrhage, or infarction. Ventricular system normal. No midline shift.",
      impression:
        "Normal MRI brain. No structural cause identified for patient's headaches.",
      radiologistRecommendation:
        "Clinical correlation recommended. Consider migraine workup if symptoms persist.",
      images: ["axial_t1.jpg", "sagittal_t2.jpg", "coronal_flair.jpg"],
      priorStudies: "None available for comparison",
      lastModified: "2025-07-30T16:45:00Z",
      reviewStatus: "reviewed",
    },
    {
      id: 6,
      patientName: "David Martinez",
      patientMRN: "MRN001239",
      patientAge: 52,
      recordType: "Clinical Notes",
      title: "Sleep Study Consultation",
      date: "2025-07-26",
      time: "9:45 AM",
      providerName: "Dr. Anderson",
      providerSpecialty: "Sleep Medicine",
      status: "Complete",
      priority: "Normal",
      reasonForVisit: "Sleep apnea evaluation, excessive daytime sleepiness",
      historyOfPresentIllness:
        "Patient reports loud snoring, witnessed apneas by spouse, morning headaches, and excessive daytime fatigue for past 2 years.",
      sleepHistory:
        "Bedtime 10 PM, wake time 6 AM, 3-4 awakenings per night, Epworth Sleepiness Scale: 16/24",
      physicalExam:
        "BMI 34, Neck circumference 18 inches, Mallampati Class III, Normal cardiopulmonary exam",
      assessment:
        "Clinical presentation highly suggestive of obstructive sleep apnea",
      recommendedStudies: "Overnight polysomnography scheduled",
      patientEducation:
        "Discussed sleep hygiene, weight loss benefits, CPAP therapy overview",
      lastModified: "2025-07-26T11:15:00Z",
      reviewStatus: "reviewed",
    },
  ]);

  // Filter and search logic
  const filteredRecords = medicalRecords.filter((record) => {
    const matchesSearch =
      record.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.patientMRN.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.providerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "pending" && record.reviewStatus === "pending") ||
      (activeFilter === "reviewed" && record.reviewStatus === "reviewed") ||
      (activeFilter === "critical" && record.priority === "High") ||
      (activeFilter === "today" &&
        new Date(record.date).toDateString() === new Date().toDateString());

    const matchesRecordType =
      recordTypeFilter === "all" || record.recordType === recordTypeFilter;

    return matchesSearch && matchesFilter && matchesRecordType;
  });

  // Sort logic
  const sortedRecords = [...filteredRecords].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "date":
        aValue = new Date(a.date);
        bValue = new Date(b.date);
        break;
      case "patient":
        aValue = a.patientName;
        bValue = b.patientName;
        break;
      case "type":
        aValue = a.recordType;
        bValue = b.recordType;
        break;
      case "provider":
        aValue = a.providerName;
        bValue = b.providerName;
        break;
      case "priority": {
        const priorityOrder = { Normal: 1, High: 2 };
        aValue = priorityOrder[a.priority] || 1;
        bValue = priorityOrder[b.priority] || 1;
        break;
      }
      default:
        aValue = new Date(a.date);
        bValue = new Date(b.date);
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const getRecordTypeIcon = (type) => {
    switch (type) {
      case "SOAP Notes":
        return Stethoscope;
      case "Lab Results":
        return TestTube;
      case "Progress Notes":
        return FileText;
      case "Discharge Summary":
        return Activity;
      case "Medical Imaging":
        return Camera;
      case "Clinical Notes":
        return Heart;
      default:
        return FileText;
    }
  };

  const getRecordTypeColor = (type) => {
    switch (type) {
      case "SOAP Notes":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Lab Results":
        return "bg-green-100 text-green-700 border-green-200";
      case "Progress Notes":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "Discharge Summary":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "Medical Imaging":
        return "bg-pink-100 text-pink-700 border-pink-200";
      case "Clinical Notes":
        return "bg-emerald-100 text-emerald-700 border-emerald-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Complete":
        return "bg-green-100 text-green-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "In Progress":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Normal":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const quickFilters = [
    { id: "all", label: "All Records", count: medicalRecords.length },
    {
      id: "today",
      label: "Today",
      count: medicalRecords.filter(
        (r) => new Date(r.date).toDateString() === new Date().toDateString()
      ).length,
    },
    {
      id: "pending",
      label: "Pending Review",
      count: medicalRecords.filter((r) => r.reviewStatus === "pending").length,
    },
    {
      id: "critical",
      label: "Priority",
      count: medicalRecords.filter((r) => r.priority === "High").length,
    },
  ];

  const recordTypes = [
    "SOAP Notes",
    "Lab Results",
    "Progress Notes",
    "Discharge Summary",
    "Medical Imaging",
    "Clinical Notes",
  ];

  const RecordTableHeader = () => (
    <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
          <div className="col-span-3">Record Info</div>
          <div className="col-span-2">Patient</div>
          <div className="col-span-2">Provider</div>
          <div className="col-span-2">Date & Time</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
    </div>
  );

  // Step 2: Replace RecordCard component with this RecordTableRow component

  const RecordTableRow = ({ record }) => {
    const IconComponent = getRecordTypeIcon(record.recordType);

    return (
      <div className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group">
        <div className="px-4 lg:px-6 py-4">
          {/* Desktop Table Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
            {/* Record Info - 3 columns */}
            <div className="col-span-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg shadow-sm flex-shrink-0">
                  <IconComponent className="h-4 w-4 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">
                    {record.title.length > 25
                      ? `${record.title.substring(0, 25)}...`
                      : record.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium border ${getRecordTypeColor(
                        record.recordType
                      )}`}
                    >
                      {record.recordType}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                        record.priority
                      )}`}
                    >
                      {record.priority}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Patient - 2 columns */}
            <div className="col-span-2">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {record.patientName}
                </p>
                <p className="text-xs text-gray-600">
                  MRN: {record.patientMRN}
                </p>
                <p className="text-xs text-gray-500">
                  {record.patientAge} years old
                </p>
              </div>
            </div>

            {/* Provider - 2 columns */}
            <div className="col-span-2">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {record.providerName}
                </p>
                <p className="text-xs text-gray-600">
                  {record.providerSpecialty}
                </p>
              </div>
            </div>

            {/* Date & Time - 2 columns */}
            <div className="col-span-2">
              <div className="space-y-1">
                <div className="text-xs">
                  <span className="text-gray-500">Date:</span>
                  <span className="font-medium text-gray-900 ml-1">
                    {new Date(record.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="text-gray-500">Time:</span>
                  <span className="font-medium text-gray-900 ml-1">
                    {record.time}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="text-gray-500">Modified:</span>
                  <span className="font-medium text-gray-900 ml-1">
                    {new Date(record.lastModified).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </div>

            {/* Status - 2 columns */}
            <div className="col-span-2">
              <div className="space-y-2">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    record.status
                  )}`}
                >
                  {record.status}
                </span>
                {record.reviewStatus === "reviewed" && (
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="h-3 w-3" />
                    <span className="text-xs font-medium">Reviewed</span>
                  </div>
                )}
                {record.reviewStatus === "pending" && (
                  <div className="flex items-center gap-1 text-yellow-600">
                    <Clock className="h-3 w-3" />
                    <span className="text-xs font-medium">Pending</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions - 1 column */}
            <div className="col-span-1">
              <div className="flex flex-col gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedRecord(record);
                  }}
                  className="flex items-center justify-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors"
                >
                  <Eye className="h-3 w-3" />
                  <span>View</span>
                </button>
                <button className="flex items-center justify-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors">
                  <Download className="h-3 w-3" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Card Layout */}
          <div className="lg:hidden">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg shadow-sm">
                  <IconComponent className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {record.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getRecordTypeColor(
                        record.recordType
                      )}`}
                    >
                      {record.recordType}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                        record.priority
                      )}`}
                    >
                      {record.priority}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Patient</div>
                <div className="text-xs text-gray-900">
                  {record.patientName}
                </div>
                <div className="text-xs text-gray-600">
                  MRN: {record.patientMRN}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Provider</div>
                <div className="text-xs text-gray-900">
                  {record.providerName}
                </div>
                <div className="text-xs text-gray-600">
                  {record.providerSpecialty}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-xs text-gray-600">
                {new Date(record.date).toLocaleDateString()} at {record.time}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                    record.status
                  )}`}
                >
                  {record.status}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedRecord(record);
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
      </div>
    );
  };

  const CreateRecordModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Create New Medical Record
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Record Type *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select record type</option>
                  {recordTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select patient</option>
                  <option value="sarah">Sarah Johnson - MRN001234</option>
                  <option value="michael">Michael Chen - MRN001235</option>
                  <option value="emma">Emma Rodriguez - MRN001236</option>
                  <option value="robert">Robert Thompson - MRN001237</option>
                  <option value="jessica">Jessica Wilson - MRN001238</option>
                  <option value="david">David Martinez - MRN001239</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Record Title *
              </label>
              <input
                type="text"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Enter record title"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  defaultValue={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time *
                </label>
                <input
                  type="time"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  defaultValue={new Date().toTimeString().slice(0, 5)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                <option value="Normal">Normal</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Record Content *
              </label>
              <textarea
                required
                rows={8}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Enter detailed medical record content..."
              />
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Create Record
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          currentPage="medical-records"
          setIsMobileOpen={setIsMobileOpen}
        />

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
                  placeholder="Search by patient name, MRN, title, provider..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCreateRecord(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">Create Record</span>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="patient">Sort by Patient</option>
                    <option value="type">Sort by Type</option>
                    <option value="provider">Sort by Provider</option>
                    <option value="priority">Sort by Priority</option>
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

            {/* Filters Row */}
            <div className="flex flex-wrap gap-3 mb-6">
              {/* Quick Filters */}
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
              <select
                value={recordTypeFilter}
                onChange={(e) => setRecordTypeFilter(e.target.value)}
                className="px-3 py-2 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              >
                <option value="all">All Record Types</option>
                {recordTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Medical Records Table */}
          <div className="space-y-0">
            <RecordTableHeader />
            <div className="space-y-2">
              {sortedRecords.map((record) => (
                <RecordTableRow key={record.id} record={record} />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedRecords.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No medical records found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery ||
                activeFilter !== "all" ||
                recordTypeFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by creating your first medical record"}
              </p>
              {!searchQuery &&
                activeFilter === "all" &&
                recordTypeFilter === "all" && (
                  <button
                    onClick={() => setShowCreateRecord(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                  >
                    <Plus className="h-5 w-5" />
                    <span className="font-medium">Create First Record</span>
                  </button>
                )}
            </div>
          )}

          {/* ViewRecords Modal */}
          {selectedRecord && (
            <ViewRecords
              record={selectedRecord}
              onClose={() => setSelectedRecord(null)}
            />
          )}

          {/* Create Record Modal */}
          {showCreateRecord && (
            <CreateRecordModal onClose={() => setShowCreateRecord(false)} />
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

export default MedicalRecords;
