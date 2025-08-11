import { useState } from "react";
import {
  Search,
  Plus,
  Camera,
  Eye,
  Download,
  Printer,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Ruler,
  Calendar,
  AlertTriangle,
  Shield,
  Clock,
  User,
  Stethoscope,
  FileImage,
  SortAsc,
  SortDesc,
  Filter,
  CheckCircle,
  XCircle,
  RefreshCw,
  Settings,
  Share2,
  Archive,
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Monitor,
  Disc,
} from "lucide-react";

const MedicalImaging = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [selectedImage, setSelectedImage] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [zoom, setZoom] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [showMeasurement, setShowMeasurement] = useState(false);

  // Mock imaging data
  const [imagingStudies] = useState([
    {
      id: 1,
      patientId: 1,
      patientName: "Sarah Johnson",
      patientAge: 34,
      patientMRN: "MRN001234",
      studyType: "Chest X-Ray",
      studyDate: "2025-08-10",
      orderDate: "2025-08-09",
      status: "completed",
      priority: "routine",
      indication: "Chronic cough evaluation",
      orderingPhysician: "Dr. Smith",
      radiologist: "Dr. Williams",
      facility: "Main Radiology",
      modality: "X-Ray",
      bodyPart: "Chest",
      findings: "Clear lung fields, no acute cardiopulmonary process",
      impression: "Normal chest X-ray",
      images: ["chest_xray_1.jpg", "chest_xray_2.jpg"],
      reportStatus: "finalized",
      criticalResults: false,
      contrastUsed: false,
      technician: "Tech Johnson",
      equipment: "GE Revolution",
      protocolUsed: "Standard Chest PA/Lateral",
      radiationDose: "0.02 mSv",
    },
    {
      id: 2,
      patientId: 2,
      patientName: "Michael Chen",
      patientAge: 45,
      patientMRN: "MRN001235",
      studyType: "Brain MRI",
      studyDate: "2025-08-09",
      orderDate: "2025-08-07",
      status: "completed",
      priority: "urgent",
      indication: "Headache and vision changes",
      orderingPhysician: "Dr. Davis",
      radiologist: "Dr. Anderson",
      facility: "Neuro Imaging Center",
      modality: "MRI",
      bodyPart: "Brain",
      findings: "Small T2 hyperintense lesion in left frontal lobe",
      impression: "Possible demyelinating lesion, recommend follow-up",
      images: ["brain_mri_1.jpg", "brain_mri_2.jpg", "brain_mri_3.jpg"],
      reportStatus: "finalized",
      criticalResults: true,
      contrastUsed: true,
      technician: "Tech Martinez",
      equipment: "Siemens Skyra 3T",
      protocolUsed: "Brain with and without contrast",
      radiationDose: "N/A",
    },
    {
      id: 3,
      patientId: 3,
      patientName: "Emma Rodriguez",
      patientAge: 28,
      patientMRN: "MRN001236",
      studyType: "Abdominal CT",
      studyDate: "2025-08-08",
      orderDate: "2025-08-08",
      status: "completed",
      priority: "stat",
      indication: "Acute abdominal pain",
      orderingPhysician: "Dr. Brown",
      radiologist: "Dr. Johnson",
      facility: "Emergency Imaging",
      modality: "CT",
      bodyPart: "Abdomen/Pelvis",
      findings: "Acute appendicitis with surrounding inflammation",
      impression: "Acute appendicitis, recommend surgical consultation",
      images: ["ct_abdomen_1.jpg", "ct_abdomen_2.jpg", "ct_abdomen_3.jpg"],
      reportStatus: "finalized",
      criticalResults: true,
      contrastUsed: true,
      technician: "Tech Wilson",
      equipment: "Philips Brilliance CT",
      protocolUsed: "Abdomen/Pelvis with IV contrast",
      radiationDose: "8.5 mSv",
    },
    {
      id: 4,
      patientId: 4,
      patientName: "Robert Thompson",
      patientAge: 67,
      patientMRN: "MRN001237",
      studyType: "Cardiac Echo",
      studyDate: "2025-08-07",
      orderDate: "2025-08-06",
      status: "completed",
      priority: "routine",
      indication: "Heart murmur evaluation",
      orderingPhysician: "Dr. Wilson",
      radiologist: "Dr. Garcia",
      facility: "Cardiac Imaging",
      modality: "Ultrasound",
      bodyPart: "Heart",
      findings: "Mild mitral regurgitation, normal LV function",
      impression: "Mild mitral regurgitation, EF 55%",
      images: ["echo_1.jpg", "echo_2.jpg"],
      reportStatus: "finalized",
      criticalResults: false,
      contrastUsed: false,
      technician: "Tech Davis",
      equipment: "GE Vivid E95",
      protocolUsed: "Complete Echo with Doppler",
      radiationDose: "N/A",
    },
    {
      id: 5,
      patientId: 5,
      patientName: "Jessica Wilson",
      patientAge: 31,
      patientMRN: "MRN001238",
      studyType: "Mammography",
      studyDate: "2025-08-06",
      orderDate: "2025-08-05",
      status: "pending_read",
      priority: "routine",
      indication: "Annual screening",
      orderingPhysician: "Dr. Taylor",
      radiologist: "Dr. Miller",
      facility: "Women's Imaging",
      modality: "Mammography",
      bodyPart: "Bilateral Breasts",
      findings: "Pending radiologist review",
      impression: "Pending",
      images: ["mammo_1.jpg", "mammo_2.jpg", "mammo_3.jpg", "mammo_4.jpg"],
      reportStatus: "pending",
      criticalResults: false,
      contrastUsed: false,
      technician: "Tech Thompson",
      equipment: "Hologic Selenia",
      protocolUsed: "Digital Bilateral Mammography",
      radiationDose: "0.4 mSv",
    },
    {
      id: 6,
      patientId: 6,
      patientName: "David Martinez",
      patientAge: 52,
      patientMRN: "MRN001239",
      studyType: "Lumbar Spine MRI",
      studyDate: "2025-08-05",
      orderDate: "2025-08-03",
      status: "completed",
      priority: "routine",
      indication: "Lower back pain",
      orderingPhysician: "Dr. Rodriguez",
      radiologist: "Dr. Lee",
      facility: "Orthopedic Imaging",
      modality: "MRI",
      bodyPart: "Lumbar Spine",
      findings: "L4-L5 disc herniation with nerve root compression",
      impression: "Moderate L4-L5 disc herniation",
      images: ["spine_mri_1.jpg", "spine_mri_2.jpg", "spine_mri_3.jpg"],
      reportStatus: "finalized",
      criticalResults: false,
      contrastUsed: false,
      technician: "Tech Anderson",
      equipment: "Siemens Magnetom",
      protocolUsed: "Lumbar Spine without contrast",
      radiationDose: "N/A",
    },
  ]);

  // Filter and search logic
  const filteredStudies = imagingStudies.filter((study) => {
    const matchesSearch =
      study.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.studyType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.patientMRN.toLowerCase().includes(searchQuery.toLowerCase()) ||
      study.orderingPhysician
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      study.radiologist.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "pending" && study.status === "pending_read") ||
      (activeFilter === "completed" && study.status === "completed") ||
      (activeFilter === "critical" && study.criticalResults) ||
      (activeFilter === "urgent" && study.priority === "urgent") ||
      (activeFilter === "stat" && study.priority === "stat") ||
      (activeFilter === "today" &&
        new Date(study.studyDate).toDateString() === new Date().toDateString());

    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedStudies = [...filteredStudies].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "date":
        aValue = new Date(a.studyDate);
        bValue = new Date(b.studyDate);
        break;
      case "patient":
        aValue = a.patientName;
        bValue = b.patientName;
        break;
      case "type":
        aValue = a.studyType;
        bValue = b.studyType;
        break;
      case "priority": {
        const priorityOrder = { stat: 3, urgent: 2, routine: 1 };
        aValue = priorityOrder[a.priority];
        bValue = priorityOrder[b.priority];
        break;
      }
      case "status":
        aValue = a.status;
        bValue = b.status;
        break;
      default:
        aValue = new Date(a.studyDate);
        bValue = new Date(b.studyDate);
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "stat":
        return "bg-red-100 text-red-700 border-red-200";
      case "urgent":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "routine":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "pending_read":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "in_progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getModalityIcon = (modality) => {
    switch (modality.toLowerCase()) {
      case "x-ray":
        return <FileImage className="h-5 w-5" />;
      case "ct":
        return <Monitor className="h-5 w-5" />;
      case "mri":
        return <Camera className="h-5 w-5" />;
      case "ultrasound":
        return <Stethoscope className="h-5 w-5" />;
      case "mammography":
        return <FileImage className="h-5 w-5" />;
      default:
        return <FileImage className="h-5 w-5" />;
    }
  };

  const quickFilters = [
    {
      id: "all",
      label: "All Studies",
      count: imagingStudies.length,
      icon: FileImage,
    },
    {
      id: "today",
      label: "Today's Studies",
      count: imagingStudies.filter(
        (s) =>
          new Date(s.studyDate).toDateString() === new Date().toDateString()
      ).length,
      icon: Calendar,
    },
    {
      id: "pending",
      label: "Pending Review",
      count: imagingStudies.filter((s) => s.status === "pending_read").length,
      icon: Clock,
    },
    {
      id: "critical",
      label: "Critical Results",
      count: imagingStudies.filter((s) => s.criticalResults).length,
      icon: AlertTriangle,
    },
    {
      id: "urgent",
      label: "Urgent Priority",
      count: imagingStudies.filter((s) => s.priority === "urgent").length,
      icon: RefreshCw,
    },
    {
      id: "stat",
      label: "STAT Priority",
      count: imagingStudies.filter((s) => s.priority === "stat").length,
      icon: AlertTriangle,
    },
  ];

  // Image Viewer Component
  const ImageViewer = ({ study, onClose }) => (
    <>
      <div
        className="fixed inset-0 bg-black/80 z-50 transition-opacity duration-300"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full h-full max-h-[90vh] flex flex-col">
          {/* Viewer Header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white">
                {getModalityIcon(study.modality)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  {study.studyType}
                </h3>
                <p className="text-sm text-gray-600">
                  {study.patientName} •{" "}
                  {new Date(study.studyDate).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          {/* Viewer Content */}
          <div className="flex-1 flex">
            {/* Image Display Area */}
            <div className="flex-1 bg-black relative flex items-center justify-center">
              <div
                className="bg-gray-800 rounded-lg p-8 text-center"
                style={{
                  transform: `scale(${zoom / 100}) rotate(${rotation}deg)`,
                  transition: "transform 0.3s ease",
                }}
              >
                <FileImage className="h-32 w-32 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400">DICOM Image Viewer</p>
                <p className="text-gray-500 text-sm mt-2">
                  {study.images[0]} ({study.images.length} images)
                </p>
              </div>

              {/* Image Navigation */}
              {study.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-black/70 rounded-lg px-4 py-2">
                  <button className="p-1 text-white hover:bg-white/20 rounded">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-white text-sm">
                    1 / {study.images.length}
                  </span>
                  <button className="p-1 text-white hover:bg-white/20 rounded">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* Measurement Tools Overlay */}
              {showMeasurement && (
                <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded text-sm font-medium">
                  Measurement Mode Active
                </div>
              )}
            </div>

            {/* Control Panel */}
            <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col">
              {/* Image Controls */}
              <div className="p-4 border-b border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Image Controls
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setZoom(Math.max(25, zoom - 25))}
                      className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <ZoomOut className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-medium text-gray-700 min-w-[4rem] text-center">
                      {zoom}%
                    </span>
                    <button
                      onClick={() => setZoom(Math.min(400, zoom + 25))}
                      className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRotation((rotation - 90) % 360)}
                      className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <RotateCw className="h-4 w-4 transform rotate-180" />
                    </button>
                    <button
                      onClick={() => setRotation((rotation + 90) % 360)}
                      className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50"
                    >
                      <RotateCw className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setShowMeasurement(!showMeasurement)}
                      className={`p-2 border border-gray-300 rounded hover:bg-gray-50 ${
                        showMeasurement
                          ? "bg-yellow-500 text-white"
                          : "bg-white"
                      }`}
                    >
                      <Ruler className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                      <Download className="h-4 w-4 inline mr-1" />
                      Export
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-500 text-white rounded text-sm hover:bg-gray-600">
                      <Printer className="h-4 w-4 inline mr-1" />
                      Print
                    </button>
                  </div>
                </div>
              </div>

              {/* Study Information */}
              <div className="p-4 border-b border-gray-200 flex-1 overflow-y-auto">
                <h4 className="font-semibold text-gray-900 mb-3">
                  Study Details
                </h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600">Patient:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {study.patientName}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">MRN:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {study.patientMRN}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Study Date:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {new Date(study.studyDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Modality:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {study.modality}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Body Part:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {study.bodyPart}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-600">Radiologist:</span>
                    <span className="font-medium text-gray-900 ml-2">
                      {study.radiologist}
                    </span>
                  </div>

                  {study.findings && (
                    <div>
                      <span className="text-gray-600">Findings:</span>
                      <p className="text-gray-900 mt-1 text-xs leading-relaxed bg-white p-2 rounded border">
                        {study.findings}
                      </p>
                    </div>
                  )}

                  {study.impression && (
                    <div>
                      <span className="text-gray-600">Impression:</span>
                      <p className="text-gray-900 mt-1 text-xs leading-relaxed bg-white p-2 rounded border font-medium">
                        {study.impression}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 space-y-2">
                <button className="w-full px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2">
                  <Share2 className="h-4 w-4" />
                  Share with Provider
                </button>
                <button className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors flex items-center justify-center gap-2">
                  <Disc className="h-4 w-4" />
                  Burn to CD
                </button>
                <button className="w-full px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center gap-2">
                  <Archive className="h-4 w-4" />
                  Archive Study
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // Order Imaging Modal Component
  const OrderImagingModal = ({ onClose }) => (
    <>
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity duration-300"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 h-full w-full max-w-4xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
              <Camera className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Order Imaging Study
              </h2>
              <p className="text-sm text-gray-600">
                Schedule new imaging examination
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 pb-32 space-y-6">
          <form className="space-y-6">
            {/* Patient Selection */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-500" />
                Patient Information
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Patient *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Search and select a patient</option>
                  <option value="1">Sarah Johnson - MRN001234 (34y)</option>
                  <option value="2">Michael Chen - MRN001235 (45y)</option>
                  <option value="3">Emma Rodriguez - MRN001236 (28y)</option>
                  <option value="4">Robert Thompson - MRN001237 (67y)</option>
                  <option value="5">Jessica Wilson - MRN001238 (31y)</option>
                  <option value="6">David Martinez - MRN001239 (52y)</option>
                </select>
              </div>
            </div>

            {/* Study Details */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Camera className="h-5 w-5 text-blue-500" />
                Study Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Study Type *
                  </label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select study type</option>
                    <option value="chest-xray">Chest X-Ray</option>
                    <option value="ct-head">CT Head</option>
                    <option value="ct-abdomen">CT Abdomen/Pelvis</option>
                    <option value="mri-brain">MRI Brain</option>
                    <option value="mri-spine">MRI Spine</option>
                    <option value="ultrasound">Ultrasound</option>
                    <option value="mammography">Mammography</option>
                    <option value="bone-scan">Bone Scan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Body Part *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Chest, Abdomen, Brain"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority Level *
                  </label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select priority</option>
                    <option value="routine">Routine</option>
                    <option value="urgent">Urgent</option>
                    <option value="stat">STAT</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    defaultValue={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Clinical Indication *
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe the clinical reason for this imaging study"
                />
              </div>
            </div>

            {/* Contrast and Safety */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-500" />
                Contrast & Safety Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contrast Required
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="none">No Contrast</option>
                    <option value="iv">IV Contrast</option>
                    <option value="oral">Oral Contrast</option>
                    <option value="both">IV + Oral Contrast</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Creatinine Level (if contrast)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="mg/dL"
                  />
                </div>
              </div>

              {/* Allergy Checks */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Allergy Screening
                </label>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Contrast Allergy Check
                      </p>
                      <p className="text-xs text-gray-600">
                        No known contrast allergies
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Kidney Function Check
                      </p>
                      <p className="text-xs text-gray-600">
                        Verify creatinine if contrast needed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scheduling Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                Scheduling & Location
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Imaging Facility
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select facility</option>
                    <option value="main">Main Radiology Department</option>
                    <option value="emergency">Emergency Imaging</option>
                    <option value="outpatient">
                      Outpatient Imaging Center
                    </option>
                    <option value="cardiac">Cardiac Imaging Suite</option>
                    <option value="womens">Women's Imaging Center</option>
                    <option value="neuro">Neuro Imaging Center</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Time
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Any time</option>
                    <option value="morning">Morning (8AM-12PM)</option>
                    <option value="afternoon">Afternoon (12PM-5PM)</option>
                    <option value="evening">Evening (5PM-8PM)</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Instructions
                </label>
                <textarea
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any special preparation or instructions for the patient"
                />
              </div>
            </div>

            {/* Insurance Authorization */}
            <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-yellow-500" />
                Insurance & Authorization
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Insurance Verification
                    </p>
                    <p className="text-xs text-gray-600">
                      Patient insurance active and verified
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Prior Authorization
                    </p>
                    <p className="text-xs text-gray-600">
                      Checking if prior auth required for this study
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg font-medium"
              >
                Submit Order
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );

  // Study Card Component
  const StudyCard = ({ study }) => (
    <div className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group">
      <div className="px-4 lg:px-6 py-4">
        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
          {/* Study Info - 3 columns */}
          <div className="col-span-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg flex-shrink-0">
                {getModalityIcon(study.modality)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-blue-600 transition-colors truncate">
                  {study.studyType}
                </h3>
                <p className="text-xs text-gray-600 truncate">
                  {study.bodyPart}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(
                      study.priority
                    )}`}
                  >
                    {study.priority.toUpperCase()}
                  </span>
                  {study.criticalResults && (
                    <span className="px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 border border-red-200">
                      CRITICAL
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Patient Info - 2 columns */}
          <div className="col-span-2">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {study.patientName}
              </p>
              <p className="text-xs text-gray-600">MRN: {study.patientMRN}</p>
              <p className="text-xs text-gray-500">
                {study.patientAge} years old
              </p>
            </div>
          </div>

          {/* Provider Info - 2 columns */}
          <div className="col-span-2">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {study.orderingPhysician}
              </p>
              <p className="text-xs text-gray-600">{study.radiologist}</p>
              <p className="text-xs text-gray-500">{study.facility}</p>
            </div>
          </div>

          {/* Study Details - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="text-xs">
                <span className="text-gray-500">Date:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {new Date(study.studyDate).toLocaleDateString()}
                </span>
              </div>
              <div className="text-xs">
                <span className="text-gray-500">Images:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {study.images.length}
                </span>
              </div>
              {study.contrastUsed && (
                <div className="text-xs">
                  <span className="text-blue-600 font-medium">
                    Contrast Used
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Status & Actions - 3 columns */}
          <div className="col-span-3">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                    study.status
                  )}`}
                >
                  {study.status.replace("_", " ").toUpperCase()}
                </span>
                <div className="text-xs text-gray-600">
                  Report:{" "}
                  <span className="font-medium">{study.reportStatus}</span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => setSelectedImage(study)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors"
                >
                  <Eye className="h-3 w-3" />
                  <span>View</span>
                </button>
                <button className="flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors">
                  <Download className="h-3 w-3" />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                {getModalityIcon(study.modality)}
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {study.studyType}
                </h3>
                <p className="text-xs text-gray-600">{study.bodyPart}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                      study.priority
                    )}`}
                  >
                    {study.priority.toUpperCase()}
                  </span>
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(
                      study.status
                    )}`}
                  >
                    {study.status.replace("_", " ").toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-xs text-gray-500 mb-1">Patient</div>
              <div className="text-xs text-gray-900">{study.patientName}</div>
              <div className="text-xs text-gray-600">
                MRN: {study.patientMRN}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Study Date</div>
              <div className="text-xs text-gray-900">
                {new Date(study.studyDate).toLocaleDateString()}
              </div>
              <div className="text-xs text-gray-600">
                {study.images.length} images
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-600">
              {study.orderingPhysician} → {study.radiologist}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedImage(study)}
                className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors"
              >
                <Eye className="h-3 w-3" />
                <span>View</span>
              </button>
              <button className="flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors">
                <Download className="h-3 w-3" />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Medical Imaging
            </h1>
            <p className="text-gray-600">
              Manage imaging studies and DICOM images
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-2xl">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient, study type, MRN, provider..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowOrderModal(true)}
              className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">Order Study</span>
            </button>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="date">Sort by Date</option>
                <option value="patient">Sort by Patient</option>
                <option value="type">Sort by Study Type</option>
                <option value="priority">Sort by Priority</option>
                <option value="status">Sort by Status</option>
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
          {quickFilters.map((filter) => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
                  activeFilter === filter.id
                    ? filter.id === "critical" || filter.id === "stat"
                      ? "bg-gradient-to-r from-red-500 to-red-600 text-white border-red-600 shadow-lg"
                      : "bg-gradient-to-r from-blue-500 to-blue-600 text-white border-blue-600 shadow-lg"
                    : "bg-white/70 backdrop-blur-sm text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="font-medium">{filter.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    activeFilter === filter.id
                      ? "bg-white/20 text-white"
                      : filter.id === "critical" || filter.id === "stat"
                      ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Studies List */}
      <div className="space-y-0">
        {/* Table Header */}
        <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
              <div className="col-span-3">Study Information</div>
              <div className="col-span-2">Patient</div>
              <div className="col-span-2">Providers</div>
              <div className="col-span-2">Details</div>
              <div className="col-span-3">Status & Actions</div>
            </div>
          </div>
        </div>

        {/* Studies */}
        <div className="space-y-2">
          {sortedStudies.map((study) => (
            <StudyCard key={study.id} study={study} />
          ))}
        </div>
      </div>

      {/* Empty State */}
      {sortedStudies.length === 0 && (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileImage className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No imaging studies found
          </h3>
          <p className="text-gray-600 mb-6">
            {searchQuery || activeFilter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "Get started by ordering your first imaging study"}
          </p>
          {!searchQuery && activeFilter === "all" && (
            <button
              onClick={() => setShowOrderModal(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span className="font-medium">Order First Study</span>
            </button>
          )}
        </div>
      )}

      {/* Image Viewer Modal */}
      {selectedImage && (
        <ImageViewer
          study={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}

      {/* Order Imaging Modal */}
      {showOrderModal && (
        <OrderImagingModal onClose={() => setShowOrderModal(false)} />
      )}

      <style jsx>{`
        .glassmorphism {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
      `}</style>
    </div>
  );
};

export default MedicalImaging;
