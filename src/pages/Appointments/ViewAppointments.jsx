import {
  X,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Stethoscope,
  Video,
  Bell,
  CheckCircle,
  XCircle,
  FileText,
  MessageSquare,
  Shield,
  Edit,
  AlertTriangle,
  Clock,
  User,
} from "lucide-react";

const ViewAppointments = ({ appointment, onClose }) => {
  if (!appointment) return null;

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

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}:00`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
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
            <div
              className={`w-12 h-12 rounded-xl ${appointment.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
            >
              {appointment.patientPhoto}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {appointment.patientName}
              </h2>
              <p className="text-sm text-gray-600">
                MRN: {appointment.patientMRN} • {appointment.patientAge} years
                old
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
        <div className="h-full overflow-y-auto">
          <div className="p-6 pb-32 space-y-6">
            {/* Status Alert */}
            <div
              className={`p-4 rounded-xl border ${getStatusColor(
                appointment.status
              )}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span className="font-semibold">
                    {appointment.status.toUpperCase()} APPOINTMENT
                  </span>
                </div>
                {appointment.priority === "High" && (
                  <div className="flex items-center gap-1 text-red-600">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm font-medium">High Priority</span>
                  </div>
                )}
              </div>
            </div>

            {/* Appointment Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-emerald-500" />
                Appointment Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Date
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {new Date(appointment.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Time
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {formatTime(appointment.time)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Duration
                  </label>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {appointment.duration} minutes
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Type
                  </label>
                  <span
                    className={`px-3 py-1 rounded-lg text-sm font-medium ${getPriorityColor(
                      appointment.priority
                    )}`}
                  >
                    {appointment.appointmentType}
                  </span>
                </div>
              </div>
            </div>

            {/* Provider Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-emerald-500" />
                Healthcare Provider
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Provider Name
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {appointment.providerName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Specialty
                  </label>
                  <p className="text-sm text-gray-900">
                    {appointment.providerSpecialty}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Location
                  </label>
                  <div className="flex items-center gap-2">
                    {appointment.appointmentMethod === "Video Call" ? (
                      <>
                        <Video className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-900">
                          Virtual Consultation
                        </span>
                      </>
                    ) : (
                      <>
                        <MapPin className="h-4 w-4 text-emerald-500" />
                        <span className="text-sm text-gray-900">
                          {appointment.location}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Patient Contact Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-emerald-500" />
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-900">
                    {appointment.patientPhone}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-900">
                    {appointment.patientEmail}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Insurance
                  </label>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-medium text-gray-900">
                      {appointment.insurance}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Reason for Visit */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-500" />
                Visit Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Reason for Visit
                  </label>
                  <p className="text-sm text-gray-900 bg-white p-3 rounded-lg border">
                    {appointment.reason}
                  </p>
                </div>
                {appointment.notes && (
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Notes
                    </label>
                    <p className="text-sm text-gray-900 bg-blue-50 p-3 rounded-lg border border-blue-200">
                      {appointment.notes}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Reminder Status */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Bell className="h-5 w-5 text-emerald-500" />
                Reminder Status
              </h3>
              <div className="flex items-center gap-3">
                {appointment.reminderSent ? (
                  <>
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-green-600">
                        Reminder Sent
                      </p>
                      <p className="text-xs text-gray-600">
                        Patient has been notified about this appointment
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        No Reminder Sent
                      </p>
                      <p className="text-xs text-gray-600">
                        Patient has not been notified yet
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Appointment Method Details */}
            {appointment.appointmentMethod === "Video Call" && (
              <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Video className="h-5 w-5 text-blue-500" />
                  Virtual Consultation Details
                </h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-900">
                    This is a virtual appointment conducted via video call.
                  </p>
                  <p className="text-xs text-gray-600">
                    Meeting link will be sent to the patient 30 minutes before
                    the appointment.
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors font-medium">
                <Edit className="h-5 w-5" />
                Edit
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium">
                <MessageSquare className="h-5 w-5" />
                Message Patient
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-3">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors font-medium">
                <Bell className="h-5 w-5" />
                Send Reminder
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-50 text-orange-600 rounded-xl hover:bg-orange-100 transition-colors font-medium">
                <FileText className="h-5 w-5" />
                View Records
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

export default ViewAppointments;
