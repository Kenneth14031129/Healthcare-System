import {
  X,
  Calendar,
  UserCheck,
  CheckCircle,
  AlertCircle,
  Shield,
  TestTube,
  Camera,
  PillIcon,
  Stethoscope,
  FileText,
  Activity,
  Heart,
  Download,
  Share,
  Edit,
} from "lucide-react";

const ViewRecords = ({ record, onClose }) => {
  if (!record) return null;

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

  const IconComponent = getRecordTypeIcon(record.recordType);

  const renderRecordContent = () => {
    switch (record.recordType) {
      case "SOAP Notes":
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Chief Complaint
              </h4>
              <p className="text-sm text-gray-900">{record.chiefComplaint}</p>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Subjective
              </h4>
              <p className="text-sm text-gray-900">{record.subjective}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Objective
              </h4>
              <p className="text-sm text-gray-900">{record.objective}</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Assessment
              </h4>
              <p className="text-sm text-gray-900">{record.assessment}</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">Plan</h4>
              <p className="text-sm text-gray-900">{record.plan}</p>
            </div>
            {record.medications && record.medications.length > 0 && (
              <div className="bg-emerald-50 rounded-xl p-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  Current Medications
                </h4>
                <div className="space-y-2">
                  {record.medications.map((medication, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <PillIcon className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm text-gray-900">
                        {medication}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "Lab Results":
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Test Results
              </h4>
              <div className="space-y-3">
                {record.testResults?.map((test, index) => (
                  <div
                    key={index}
                    className="bg-white p-3 rounded-lg border border-gray-200"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{test.name}</p>
                        <p className="text-sm text-gray-600">
                          Range: {test.range}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">
                          {test.value} {test.unit}
                        </p>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${
                            test.flag === "HIGH"
                              ? "bg-red-100 text-red-700"
                              : test.flag === "LOW"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {test.flag}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {record.interpretation && (
              <div className="bg-blue-50 rounded-xl p-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  Interpretation
                </h4>
                <p className="text-sm text-gray-900">{record.interpretation}</p>
              </div>
            )}
            {record.recommendations && (
              <div className="bg-green-50 rounded-xl p-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  Recommendations
                </h4>
                <p className="text-sm text-gray-900">
                  {record.recommendations}
                </p>
              </div>
            )}
          </div>
        );

      case "Medical Imaging":
        return (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Study Information
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Study Type
                  </label>
                  <p className="text-sm text-gray-900">{record.studyType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Indication
                  </label>
                  <p className="text-sm text-gray-900">{record.indication}</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Findings
              </h4>
              <p className="text-sm text-gray-900">{record.findings}</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Impression
              </h4>
              <p className="text-sm text-gray-900">{record.impression}</p>
            </div>
            {record.images && record.images.length > 0 && (
              <div className="bg-pink-50 rounded-xl p-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  Images
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {record.images.map((image, index) => (
                    <div
                      key={index}
                      className="bg-white p-3 rounded-lg border border-gray-200 text-center"
                    >
                      <Camera className="h-6 w-6 text-gray-500 mx-auto mb-2" />
                      <p className="text-xs text-gray-600">{image}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );

      case "Progress Notes":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Current Condition
              </h4>
              <p className="text-sm text-gray-900">{record.currentCondition}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Treatment Response
              </h4>
              <p className="text-sm text-gray-900">
                {record.treatmentResponse}
              </p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Vital Signs
              </h4>
              <p className="text-sm text-gray-900">{record.vitalSigns}</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Next Steps
              </h4>
              <p className="text-sm text-gray-900">{record.nextSteps}</p>
            </div>
          </div>
        );

      case "Discharge Summary":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Hospital Course
              </h4>
              <p className="text-sm text-gray-900">{record.hospitalCourse}</p>
            </div>
            {record.dischargeDiagnosis &&
              record.dischargeDiagnosis.length > 0 && (
                <div className="bg-yellow-50 rounded-xl p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">
                    Discharge Diagnoses
                  </h4>
                  <div className="space-y-2">
                    {record.dischargeDiagnosis.map((diagnosis, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          {index + 1}
                        </span>
                        <span className="text-sm text-gray-900">
                          {diagnosis}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            {record.dischargeMedications &&
              record.dischargeMedications.length > 0 && (
                <div className="bg-green-50 rounded-xl p-4">
                  <h4 className="text-md font-semibold text-gray-900 mb-3">
                    Discharge Medications
                  </h4>
                  <div className="space-y-2">
                    {record.dischargeMedications.map((medication, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <PillIcon className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-gray-900">
                          {medication}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        );

      case "Clinical Notes":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Reason for Visit
              </h4>
              <p className="text-sm text-gray-900">{record.reasonForVisit}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <h4 className="text-md font-semibold text-gray-900 mb-3">
                Assessment
              </h4>
              <p className="text-sm text-gray-900">{record.assessment}</p>
            </div>
            {record.recommendedStudies && (
              <div className="bg-purple-50 rounded-xl p-4">
                <h4 className="text-md font-semibold text-gray-900 mb-3">
                  Recommended Studies
                </h4>
                <p className="text-sm text-gray-900">
                  {record.recommendedStudies}
                </p>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="text-md font-semibold text-gray-900 mb-3">
              Record Content
            </h4>
            <p className="text-sm text-gray-900">
              Record details would be displayed here.
            </p>
          </div>
        );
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
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl shadow-lg">
              <IconComponent className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {record.title}
              </h2>
              <p className="text-sm text-gray-600">
                {record.patientName} • MRN: {record.patientMRN}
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
            {/* Header Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Record Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Date & Time
                  </label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {new Date(record.date).toLocaleDateString()} at{" "}
                      {record.time}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Provider
                  </label>
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-emerald-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {record.providerName}
                      </p>
                      <p className="text-xs text-gray-600">
                        {record.providerSpecialty}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Record Type
                  </label>
                  <span
                    className={`px-3 py-1 rounded-lg text-sm font-medium border ${getRecordTypeColor(
                      record.recordType
                    )}`}
                  >
                    {record.recordType}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Status & Priority
                  </label>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {record.status}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                        record.priority
                      )}`}
                    >
                      {record.priority}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Record Content */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Clinical Details
              </h3>
              {renderRecordContent()}
            </div>

            {/* Metadata */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Record Metadata
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Last Modified
                  </label>
                  <p className="text-sm text-gray-900">
                    {new Date(record.lastModified).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Review Status
                  </label>
                  <div className="flex items-center gap-2">
                    {record.reviewStatus === "reviewed" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                    )}
                    <span className="text-sm text-gray-900 capitalize">
                      {record.reviewStatus}
                    </span>
                  </div>
                </div>
                {record.signature && (
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Electronic Signature
                    </label>
                    <div className="flex items-center gap-2 bg-green-50 p-3 rounded-lg">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-900">
                        {record.signature}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors font-medium">
                <Download className="h-5 w-5" />
                Download
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium">
                <Share className="h-5 w-5" />
                Share
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors font-medium">
                <Edit className="h-5 w-5" />
                Edit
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

export default ViewRecords;
