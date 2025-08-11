import {
  X,
  Pill,
  User,
  Shield,
  Activity,
  RefreshCw,
  Edit,
  Trash2,
  AlertTriangle,
  Stethoscope,
  DollarSign,
  Calendar,
} from "lucide-react";

const ViewMedications = ({ medication, onClose }) => {
  if (!medication) return null;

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

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div
        className="fixed top-0 right-0 h-full w-full max-w-3xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out"
        style={{
          animation: "slideInFromRight 0.3s ease-out",
        }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg">
              <Pill className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {medication.drugName}
              </h2>
              <p className="text-sm text-gray-600">{medication.brandName}</p>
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
            <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-200">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-lg text-sm font-medium border ${getPriorityColor(
                    medication.priority
                  )}`}
                >
                  {medication.priority.toUpperCase()} PRIORITY
                </span>
                <span
                  className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(
                    medication.status
                  )}`}
                >
                  {medication.status.toUpperCase()}
                </span>
              </div>
              {medication.priority === "critical" && (
                <div className="flex items-center gap-1 text-red-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-sm font-medium">
                    Critical Medication
                  </span>
                </div>
              )}
            </div>

            {/* Drug Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Pill className="h-5 w-5 text-emerald-500" />
                Medication Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Generic Name
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {medication.drugName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Brand Name
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {medication.brandName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Dosage
                  </label>
                  <p className="text-sm text-gray-900">{medication.dosage}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Frequency
                  </label>
                  <p className="text-sm text-gray-900">
                    {medication.frequency}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Route
                  </label>
                  <p className="text-sm text-gray-900">{medication.route}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Indication
                  </label>
                  <p className="text-sm text-gray-900">
                    {medication.indication}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Instructions
                </label>
                <p className="text-sm text-gray-900 bg-white p-3 rounded-lg border">
                  {medication.instructions}
                </p>
              </div>
            </div>

            {/* Patient Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-emerald-500" />
                Patient Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Patient Name
                  </label>
                  <p className="text-lg font-bold text-gray-900">
                    {medication.patientName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Age
                  </label>
                  <p className="text-sm text-gray-900">
                    {medication.patientAge} years old
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    MRN
                  </label>
                  <p className="text-sm text-gray-900">
                    {medication.patientMRN}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Prescribing Physician
                  </label>
                  <p className="text-sm text-gray-900">
                    {medication.prescribingPhysician}
                  </p>
                </div>
              </div>

              {/* Allergies */}
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Known Allergies
                </label>
                <div className="flex flex-wrap gap-2">
                  {medication.allergies.length > 0 ? (
                    medication.allergies.map((allergy, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200"
                      >
                        {allergy}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500">
                      No known allergies
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Prescription Details */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-emerald-500" />
                Prescription Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Quantity
                  </label>
                  <p className="text-sm text-gray-900">{medication.quantity}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Refills Remaining
                  </label>
                  <p className="text-sm text-gray-900">{medication.refills}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Prescribed Date
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {new Date(medication.prescribedDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Start Date
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {new Date(medication.startDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Pharmacy
                  </label>
                  <p className="text-sm text-gray-900">{medication.pharmacy}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Cost
                  </label>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {medication.cost}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Refill Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <RefreshCw className="h-5 w-5 text-emerald-500" />
                Refill Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Last Filled
                  </label>
                  <p className="text-sm text-gray-900">
                    {new Date(medication.lastFilled).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Next Refill Due
                  </label>
                  <p
                    className={`text-sm font-medium ${
                      medication.nextRefill === "Renewal needed"
                        ? "text-red-600"
                        : "text-gray-900"
                    }`}
                  >
                    {medication.nextRefill === "Renewal needed"
                      ? "Renewal needed"
                      : new Date(medication.nextRefill).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Insurance Coverage
                  </label>
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {medication.insurance}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Adherence Rate
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-20">
                      <div
                        className={`h-2 rounded-full ${
                          medication.adherence >= 90
                            ? "bg-green-500"
                            : medication.adherence >= 70
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${medication.adherence}%` }}
                      />
                    </div>
                    <span
                      className={`text-sm font-medium ${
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

            {/* Safety Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                Safety Information
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Side Effects
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {medication.sideEffects.map((effect, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded-lg border border-orange-200"
                      >
                        {effect}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Drug Interactions
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {medication.interactions.map((interaction, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200"
                      >
                        {interaction}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Contraindications
                  </label>
                  <div className="space-y-2">
                    {medication.contraindications.map(
                      (contraindication, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 text-sm text-red-700 bg-red-50 p-2 rounded-lg"
                        >
                          <AlertTriangle className="h-3 w-3 flex-shrink-0" />
                          <span>{contraindication}</span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors font-medium">
                <RefreshCw className="h-5 w-5" />
                Request Refill
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium">
                <Edit className="h-5 w-5" />
                Modify Prescription
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-3">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors font-medium">
                <Activity className="h-5 w-5" />
                View History
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors font-medium">
                <Trash2 className="h-5 w-5" />
                Discontinue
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

export default ViewMedications;
