import React from "react";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Shield,
  Calendar,
  Activity,
  Heart,
  Stethoscope,
  User,
  FileText,
  AlertCircle,
} from "lucide-react";

const ViewPatients = ({ patient, onClose }) => {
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

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div
        className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out"
        style={{
          animation: "slideInFromRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg">
              {patient.profilePhoto}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {patient.name}
              </h2>
              <p className="text-sm text-gray-600">
                {patient.age} years old • {patient.gender} • MRN: {patient.mrn}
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

        {/* Content */}
        <div className="h-full overflow-y-auto pb-20">
          <div className="p-6 space-y-6">
            {/* Risk Level Alert */}
            <div
              className={`p-4 rounded-xl border ${getRiskLevelColor(
                patient.riskLevel
              )}`}
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                <span className="font-semibold">
                  {patient.riskLevel.toUpperCase()} RISK PATIENT
                </span>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-emerald-500" />
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-900">{patient.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-900">{patient.email}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-900">{patient.address}</span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Emergency Contact
                  </p>
                  <p className="text-gray-900">{patient.emergencyContact}</p>
                </div>
              </div>
            </div>

            {/* Basic Demographics */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Demographics & Insurance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    Blood Type
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {patient.bloodType}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Gender</p>
                  <p className="text-lg font-bold text-gray-900">
                    {patient.gender}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Insurance
                </p>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-500" />
                  <span className="font-medium text-gray-900">
                    {patient.insurance}
                  </span>
                </div>
              </div>
            </div>

            {/* Current Vitals */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5 text-emerald-500" />
                Recent Vitals
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">Blood Pressure</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patient.vitals.bp}
                  </p>
                  <p className="text-xs text-gray-500">mmHg</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">Heart Rate</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patient.vitals.hr}
                  </p>
                  <p className="text-xs text-gray-500">bpm</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">Temperature</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patient.vitals.temp}°F
                  </p>
                  <p className="text-xs text-gray-500">Fahrenheit</p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {patient.vitals.weight}
                  </p>
                  <p className="text-xs text-gray-500">lbs</p>
                </div>
              </div>
            </div>

            {/* Medical Conditions */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-red-500" />
                Medical Conditions
              </h3>
              <div className="space-y-3">
                {patient.primaryConditions.map((condition, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white rounded-lg border border-red-200"
                  >
                    <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                    <span className="font-medium text-gray-900">
                      {condition}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Current Medications */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-blue-500" />
                Current Medications
              </h3>
              <div className="space-y-3">
                {patient.medications.map((medication, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white rounded-lg border border-blue-200"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Stethoscope className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="font-medium text-gray-900">
                      {medication}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Allergies */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Known Allergies
              </h3>
              <div className="flex flex-wrap gap-2">
                {patient.allergies.map((allergy, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-lg border border-red-200 font-medium"
                  >
                    {allergy}
                  </span>
                ))}
              </div>
            </div>

            {/* Appointments */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-purple-500" />
                Appointments
              </h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Last Visit</p>
                      <p className="text-lg font-bold text-gray-900">
                        {new Date(patient.lastVisit).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">Next Appointment</p>
                      <p className="text-lg font-bold text-gray-900">
                        {new Date(patient.nextAppointment).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </p>
                    </div>
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Care Team */}
            <div className="bg-gray-50 rounded-xl p-5 pb-36">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Heart className="h-5 w-5 text-pink-500" />
                Care Team
              </h3>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <Activity className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      {patient.primaryPhysician}
                    </p>
                    <p className="text-sm text-gray-600">
                      Primary Care Physician
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors font-medium">
                <Calendar className="h-5 w-5" />
                Schedule Appointment
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium">
                <FileText className="h-5 w-5" />
                Medical History
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for slide animation */}
      <style jsx>{`
        @keyframes slideInFromRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default ViewPatients;
