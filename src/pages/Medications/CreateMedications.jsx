import {
  X,
  Pill,
  User,
  Shield,
  AlertTriangle,
  CheckCircle,
  AlertCircle,
  Stethoscope,
  Calendar,
  Clock,
} from "lucide-react";

const CreateMedications = ({ onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 z-40 transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Slide-out Panel */}
      <div
        className="fixed top-0 right-0 h-full w-full max-w-4xl bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out"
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
                Prescribe New Medication
              </h2>
              <p className="text-sm text-gray-600">
                Add a new prescription for patient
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
          <div className="p-6 pb-32">
            <form className="space-y-6">
              {/* Patient Selection */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <User className="h-5 w-5 text-emerald-500" />
                  Patient Information
                </h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Patient *
                  </label>
                  <select
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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

              {/* Drug Information */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Pill className="h-5 w-5 text-emerald-500" />
                  Medication Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Drug Name (Generic) *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="e.g., Metformin, Lisinopril"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Brand Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="e.g., Glucophage, Prinivil"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dosage Strength *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="e.g., 500mg, 10ml, 25mcg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dosage Form *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select form</option>
                      <option value="tablet">Tablet</option>
                      <option value="capsule">Capsule</option>
                      <option value="liquid">Liquid</option>
                      <option value="injection">Injection</option>
                      <option value="inhaler">Inhaler</option>
                      <option value="patch">Patch</option>
                      <option value="cream">Cream/Ointment</option>
                      <option value="drops">Drops</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Dosing Instructions */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-emerald-500" />
                  Dosing Instructions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Frequency *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select frequency</option>
                      <option value="Once Daily">Once Daily (QD)</option>
                      <option value="Twice Daily">Twice Daily (BID)</option>
                      <option value="Three Times Daily">
                        Three Times Daily (TID)
                      </option>
                      <option value="Four Times Daily">
                        Four Times Daily (QID)
                      </option>
                      <option value="Every 4 hours">Every 4 hours (Q4H)</option>
                      <option value="Every 6 hours">Every 6 hours (Q6H)</option>
                      <option value="Every 8 hours">Every 8 hours (Q8H)</option>
                      <option value="Every 12 hours">
                        Every 12 hours (Q12H)
                      </option>
                      <option value="As Needed">As Needed (PRN)</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Route of Administration *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select route</option>
                      <option value="Oral">Oral (PO)</option>
                      <option value="Intravenous">Intravenous (IV)</option>
                      <option value="Intramuscular">Intramuscular (IM)</option>
                      <option value="Subcutaneous">Subcutaneous (SubQ)</option>
                      <option value="Topical">Topical</option>
                      <option value="Inhalation">Inhalation</option>
                      <option value="Rectal">Rectal (PR)</option>
                      <option value="Ophthalmic">Ophthalmic</option>
                      <option value="Otic">Otic (Ear)</option>
                      <option value="Nasal">Nasal</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity to Dispense *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="e.g., 30 tablets, 1 inhaler, 100ml"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Refills *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select refills</option>
                      <option value="0">0 (No refills)</option>
                      <option value="1">1 refill</option>
                      <option value="2">2 refills</option>
                      <option value="3">3 refills</option>
                      <option value="4">4 refills</option>
                      <option value="5">5 refills</option>
                      <option value="6">6 refills</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Clinical Information */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Stethoscope className="h-5 w-5 text-emerald-500" />
                  Clinical Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Indication/Diagnosis *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Condition being treated"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Priority Level *
                    </label>
                    <select
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    >
                      <option value="">Select priority</option>
                      <option value="routine">Routine</option>
                      <option value="high">High Priority</option>
                      <option value="critical">Critical</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration of Treatment
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          defaultValue={new Date().toISOString().split("T")[0]}
                        />
                        <label className="text-xs text-gray-500 mt-1">
                          Start Date
                        </label>
                      </div>
                      <div>
                        <input
                          type="date"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        />
                        <label className="text-xs text-gray-500 mt-1">
                          End Date (Optional)
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Patient Instructions */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Patient Instructions
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Detailed Instructions for Patient *
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Provide detailed instructions on how to take the medication, timing, food interactions, etc."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Notes
                    </label>
                    <textarea
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                      placeholder="Any additional notes or special considerations"
                    />
                  </div>
                </div>
              </div>

              {/* Safety Checks */}
              <div className="bg-yellow-50 rounded-xl p-5 border border-yellow-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Safety Alerts & Checks
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Allergy Check
                      </p>
                      <p className="text-xs text-gray-600">
                        No known allergies to this medication
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Drug Interaction Check
                      </p>
                      <p className="text-xs text-gray-600">
                        Checking for potential interactions with current
                        medications
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Dosage Verification
                      </p>
                      <p className="text-xs text-gray-600">
                        Dosage is within recommended range for patient
                        age/weight
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                    <Shield className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Insurance Coverage
                      </p>
                      <p className="text-xs text-gray-600">
                        Checking formulary coverage and prior authorization
                        requirements
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pharmacy Information */}
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Pharmacy Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Pharmacy
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                      <option value="">Select pharmacy or use default</option>
                      <option value="cvs">CVS Pharmacy</option>
                      <option value="walgreens">Walgreens</option>
                      <option value="rite-aid">Rite Aid</option>
                      <option value="walmart">Walmart Pharmacy</option>
                      <option value="costco">Costco Pharmacy</option>
                      <option value="other">Other/Specialty Pharmacy</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Generic Substitution
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                      <option value="allowed">
                        Generic substitution allowed
                      </option>
                      <option value="not-allowed">
                        Dispense as written (DAW)
                      </option>
                    </select>
                  </div>
                </div>
              </div>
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
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg font-medium"
                >
                  Prescribe Medication
                </button>
              </div>
            </form>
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

export default CreateMedications;
