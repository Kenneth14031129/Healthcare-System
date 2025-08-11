import { useState } from "react";
import {
  Search,
  Plus,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Eye,
  Edit,
  X,
  AlertTriangle,
  Stethoscope,
  Video,
  Bell,
  CheckCircle,
  XCircle,
  FileText,
  MessageSquare,
  Shield,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import ViewAppointments from "./ViewAppointments";

const Appointments = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showCreateAppointment, setShowCreateAppointment] = useState(false);

  // Mock appointments data based on PDF requirements
  const [appointments] = useState([
    {
      id: 1,
      patientName: "Sarah Johnson",
      patientMRN: "MRN001234",
      patientAge: 34,
      patientPhone: "+1 (555) 123-4567",
      patientEmail: "sarah.johnson@email.com",
      appointmentType: "Follow-up",
      date: "2025-08-08",
      time: "09:00",
      duration: 30,
      providerName: "Dr. Smith",
      providerSpecialty: "Endocrinology",
      location: "Building A - Room 201",
      reason: "Diabetes management checkup",
      status: "Confirmed",
      priority: "Normal",
      appointmentMethod: "In-Person",
      insurance: "Blue Cross Premium",
      notes: "Patient requested morning slot. Fasting required for lab work.",
      reminderSent: true,
      patientPhoto: "SJ",
      color: "bg-emerald-500",
    },
    {
      id: 2,
      patientName: "Michael Chen",
      patientMRN: "MRN001235",
      patientAge: 45,
      patientPhone: "+1 (555) 234-5678",
      patientEmail: "michael.chen@email.com",
      appointmentType: "Consultation",
      date: "2025-08-08",
      time: "10:30",
      duration: 45,
      providerName: "Dr. Williams",
      providerSpecialty: "Cardiology",
      location: "Building B - Room 105",
      reason: "Chest pain evaluation",
      status: "Pending",
      priority: "High",
      appointmentMethod: "In-Person",
      insurance: "Aetna Health Plus",
      notes: "Patient reports intermittent chest pain. ECG scheduled.",
      reminderSent: false,
      patientPhoto: "MC",
      color: "bg-emerald-500",
    },
    {
      id: 3,
      patientName: "Emma Rodriguez",
      patientMRN: "MRN001236",
      patientAge: 28,
      patientPhone: "+1 (555) 345-6789",
      patientEmail: "emma.rodriguez@email.com",
      appointmentType: "Routine",
      date: "2025-08-08",
      time: "14:00",
      duration: 30,
      providerName: "Dr. Davis",
      providerSpecialty: "Obstetrics & Gynecology",
      location: "Building A - Room 301",
      reason: "Prenatal care visit",
      status: "Confirmed",
      priority: "Normal",
      appointmentMethod: "In-Person",
      insurance: "Kaiser Permanente",
      notes: "Second trimester checkup. Ultrasound scheduled.",
      reminderSent: true,
      patientPhoto: "ER",
      color: "bg-emerald-500",
    },
    {
      id: 4,
      patientName: "Robert Thompson",
      patientMRN: "MRN001237",
      patientAge: 67,
      patientPhone: "+1 (555) 456-7890",
      patientEmail: "robert.thompson@email.com",
      appointmentType: "Follow-up",
      date: "2025-08-08",
      time: "11:15",
      duration: 30,
      providerName: "Dr. Brown",
      providerSpecialty: "Pulmonology",
      location: "Telehealth",
      reason: "COPD management review",
      status: "Confirmed",
      priority: "Normal",
      appointmentMethod: "Video Call",
      insurance: "Medicare + Supplement",
      notes: "Virtual visit for medication review and symptom assessment.",
      reminderSent: true,
      patientPhoto: "RT",
      color: "bg-emerald-500",
    },
    {
      id: 5,
      patientName: "Jessica Wilson",
      patientMRN: "MRN001238",
      patientAge: 31,
      patientPhone: "+1 (555) 567-8901",
      patientEmail: "jessica.wilson@email.com",
      appointmentType: "Emergency",
      date: "2025-08-08",
      time: "16:00",
      duration: 60,
      providerName: "Dr. Johnson",
      providerSpecialty: "Emergency Medicine",
      location: "Emergency Department",
      reason: "Severe headache",
      status: "Completed",
      priority: "High",
      appointmentMethod: "In-Person",
      insurance: "Cigna Select",
      notes: "Patient seen for acute migraine. Medication administered.",
      reminderSent: true,
      patientPhoto: "JW",
      color: "bg-emerald-500",
    },
    {
      id: 6,
      patientName: "David Martinez",
      patientMRN: "MRN001239",
      patientAge: 52,
      patientPhone: "+1 (555) 678-9012",
      patientEmail: "david.martinez@email.com",
      appointmentType: "Procedure",
      date: "2025-08-09",
      time: "08:00",
      duration: 90,
      providerName: "Dr. Anderson",
      providerSpecialty: "Sleep Medicine",
      location: "Sleep Lab - Room 1",
      reason: "Sleep study - polysomnography",
      status: "Confirmed",
      priority: "Normal",
      appointmentMethod: "In-Person",
      insurance: "UnitedHealth",
      notes: "Overnight sleep study. Patient preparation instructions sent.",
      reminderSent: true,
      patientPhoto: "DM",
      color: "bg-emerald-500",
    },
  ]);

  // Filter appointments based on current filters
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.patientName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      appointment.providerName
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      appointment.reason.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "today" &&
        appointment.date === new Date().toISOString().split("T")[0]) ||
      (activeFilter === "confirmed" && appointment.status === "Confirmed") ||
      (activeFilter === "pending" && appointment.status === "Pending") ||
      (activeFilter === "emergency" &&
        appointment.appointmentType === "Emergency");

    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-100 text-green-700 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Completed":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      case "No-show":
        return "bg-gray-100 text-gray-700 border-gray-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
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
    { id: "all", label: "All Appointments", count: appointments.length },
    {
      id: "today",
      label: "Today",
      count: appointments.filter(
        (a) => a.date === new Date().toISOString().split("T")[0]
      ).length,
    },
    {
      id: "confirmed",
      label: "Confirmed",
      count: appointments.filter((a) => a.status === "Confirmed").length,
    },
    {
      id: "pending",
      label: "Pending",
      count: appointments.filter((a) => a.status === "Pending").length,
    },
    {
      id: "emergency",
      label: "Emergency",
      count: appointments.filter((a) => a.appointmentType === "Emergency")
        .length,
    },
  ];

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}:00`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const AppointmentTableHeader = () => (
    <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
          <div className="col-span-3">Patient Info</div>
          <div className="col-span-2">Provider</div>
          <div className="col-span-2">Date & Time</div>
          <div className="col-span-2">Location</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
    </div>
  );

  const AppointmentTableRow = ({ appointment }) => (
    <div
      className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group border-l-4"
      style={{ borderLeftColor: appointment.color.replace("bg-", "#") }}
    >
      <div className="px-4 lg:px-6 py-4">
        {/* Desktop Table Layout */}
        <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
          {/* Patient Info - 3 columns */}
          <div className="col-span-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-xl ${appointment.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}
              >
                {appointment.patientPhoto}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">
                  {appointment.patientName}
                </h3>
                <div className="text-xs text-gray-600">
                  <span>MRN: {appointment.patientMRN}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {appointment.patientAge} years old
                </div>
              </div>
            </div>
          </div>

          {/* Provider - 2 columns */}
          <div className="col-span-2">
            <div>
              <p className="text-sm font-medium text-gray-900">
                {appointment.providerName}
              </p>
              <p className="text-xs text-gray-600">
                {appointment.providerSpecialty}
              </p>
              <p className="text-xs text-gray-500">
                {appointment.appointmentType}
              </p>
            </div>
          </div>

          {/* Date & Time - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="text-xs">
                <span className="text-gray-500">Date:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {new Date(appointment.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
              <div className="text-xs">
                <span className="text-gray-500">Time:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {formatTime(appointment.time)}
                </span>
              </div>
              <div className="text-xs">
                <span className="text-gray-500">Duration:</span>
                <span className="font-medium text-gray-900 ml-1">
                  {appointment.duration} min
                </span>
              </div>
            </div>
          </div>

          {/* Location - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                {appointment.appointmentMethod === "Video Call" ? (
                  <>
                    <Video className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-900">Virtual</span>
                  </>
                ) : (
                  <>
                    <MapPin className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-900 truncate">
                      {appointment.location}
                    </span>
                  </>
                )}
              </div>
              <div className="text-xs text-gray-600 truncate">
                {appointment.reason}
              </div>
              {appointment.reminderSent && (
                <div className="flex items-center gap-1 text-green-600">
                  <Bell className="h-3 w-3" />
                  <span className="text-xs">Reminded</span>
                </div>
              )}
            </div>
          </div>

          {/* Status - 2 columns */}
          <div className="col-span-2">
            <div className="space-y-2">
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                  appointment.status
                )}`}
              >
                {appointment.status}
              </span>
              <div className="flex items-center gap-1">
                <span
                  className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                    appointment.priority
                  )}`}
                >
                  {appointment.priority}
                </span>
                {appointment.priority === "High" && (
                  <AlertTriangle className="h-3 w-3 text-red-500" />
                )}
              </div>
            </div>
          </div>

          {/* Actions - 1 column */}
          <div className="col-span-1">
            <div className="flex flex-col gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedAppointment(appointment);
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
              <div
                className={`w-12 h-12 rounded-xl ${appointment.color} flex items-center justify-center text-white font-bold text-sm`}
              >
                {appointment.patientPhoto}
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  {appointment.patientName}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(
                      appointment.status
                    )}`}
                  >
                    {appointment.status}
                  </span>
                  {appointment.priority === "High" && (
                    <AlertTriangle className="h-3 w-3 text-red-500" />
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            <div>
              <div className="text-xs text-gray-500 mb-1">Provider</div>
              <div className="text-xs text-gray-900">
                {appointment.providerName}
              </div>
              <div className="text-xs text-gray-600">
                {appointment.providerSpecialty}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Date & Time</div>
              <div className="text-xs text-gray-900">
                {new Date(appointment.date).toLocaleDateString()} at{" "}
                {formatTime(appointment.time)}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <div className="text-xs text-gray-600 truncate flex-1">
              {appointment.reason}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedAppointment(appointment);
              }}
              className="flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors ml-2"
            >
              <Eye className="h-3 w-3" />
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const CreateAppointmentModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Schedule New Appointment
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
              {/* Patient Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select patient or search by name</option>
                  <option value="sarah">Sarah Johnson - MRN001234</option>
                  <option value="michael">Michael Chen - MRN001235</option>
                  <option value="emma">Emma Rodriguez - MRN001236</option>
                  <option value="robert">Robert Thompson - MRN001237</option>
                  <option value="jessica">Jessica Wilson - MRN001238</option>
                  <option value="david">David Martinez - MRN001239</option>
                </select>
              </div>

              {/* Provider Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Provider *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select healthcare provider</option>
                  <option value="dr-smith">Dr. Smith - Endocrinology</option>
                  <option value="dr-williams">Dr. Williams - Cardiology</option>
                  <option value="dr-davis">
                    Dr. Davis - Obstetrics & Gynecology
                  </option>
                  <option value="dr-brown">Dr. Brown - Pulmonology</option>
                  <option value="dr-johnson">
                    Dr. Johnson - Emergency Medicine
                  </option>
                  <option value="dr-anderson">
                    Dr. Anderson - Sleep Medicine
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Appointment Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Appointment Type *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select type</option>
                  <option value="consultation">Consultation</option>
                  <option value="follow-up">Follow-up</option>
                  <option value="routine">Routine Checkup</option>
                  <option value="procedure">Procedure</option>
                  <option value="emergency">Emergency</option>
                </select>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  defaultValue={new Date().toISOString().split("T")[0]}
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Time *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select time</option>
                  <option value="08:00">8:00 AM</option>
                  <option value="08:30">8:30 AM</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="09:30">9:30 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="10:30">10:30 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="14:30">2:30 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="15:30">3:30 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="16:30">4:30 PM</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                  <option value="15">15 minutes</option>
                  <option value="30" selected>
                    30 minutes
                  </option>
                  <option value="45">45 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                </select>
              </div>

              {/* Location/Method */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Appointment Method *
                </label>
                <select
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="in-person">In-Person Visit</option>
                  <option value="video-call">Video Consultation</option>
                  <option value="phone-call">Phone Consultation</option>
                </select>
              </div>
            </div>

            {/* Room/Location Assignment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room/Location
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                <option value="">Auto-assign based on provider</option>
                <option value="building-a-201">Building A - Room 201</option>
                <option value="building-a-301">Building A - Room 301</option>
                <option value="building-b-105">Building B - Room 105</option>
                <option value="building-b-205">Building B - Room 205</option>
                <option value="sleep-lab-1">Sleep Lab - Room 1</option>
                <option value="emergency-dept">Emergency Department</option>
              </select>
            </div>

            {/* Reason for Visit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Visit *
              </label>
              <textarea
                required
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Describe the reason for this appointment..."
              />
            </div>

            {/* Insurance Verification */}
            <div className="glassmorphism p-4 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Insurance Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insurance Provider
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="e.g., Blue Cross Blue Shield"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Policy Number
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Insurance policy number"
                  />
                </div>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Shield className="h-4 w-4" />
                  <span className="text-sm font-medium">Verify Insurance</span>
                </button>
              </div>
            </div>

            {/* Special Instructions */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient Notes/Special Instructions
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Any special instructions, preparation requirements, or notes..."
              />
            </div>

            {/* Reminder Settings */}
            <div className="glassmorphism p-4 rounded-xl">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Reminder Settings
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    defaultChecked
                  />
                  <span className="text-sm text-gray-700">
                    Send SMS reminder 24 hours before
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    defaultChecked
                  />
                  <span className="text-sm text-gray-700">
                    Send email reminder 24 hours before
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="text-sm text-gray-700">
                    Send additional reminder 2 hours before
                  </span>
                </label>
              </div>
            </div>

            {/* Form Actions */}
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
                Schedule Appointment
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
        <Header currentPage="appointments" setIsMobileOpen={setIsMobileOpen} />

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
                  placeholder="Search by patient name, provider, or reason..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowCreateAppointment(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">New Appointment</span>
                </button>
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
                      ? filter.id === "emergency"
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
                        : filter.id === "emergency"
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

          {/* Appointments Table */}
          <div className="space-y-0">
            <AppointmentTableHeader />
            <div className="space-y-2">
              {filteredAppointments.map((appointment) => (
                <AppointmentTableRow
                  key={appointment.id}
                  appointment={appointment}
                />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {filteredAppointments.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No appointments found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || activeFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by scheduling your first appointment"}
              </p>
              {!searchQuery && activeFilter === "all" && (
                <button
                  onClick={() => setShowCreateAppointment(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">
                    Schedule First Appointment
                  </span>
                </button>
              )}
            </div>
          )}

          {/* ViewAppointments Slide-out Panel */}
          {selectedAppointment && (
            <ViewAppointments
              appointment={selectedAppointment}
              onClose={() => setSelectedAppointment(null)}
            />
          )}

          {/* Create Appointment Modal */}
          {showCreateAppointment && (
            <CreateAppointmentModal
              onClose={() => setShowCreateAppointment(false)}
            />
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

export default Appointments;
