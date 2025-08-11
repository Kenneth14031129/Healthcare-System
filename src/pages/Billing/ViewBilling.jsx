import React from "react";
import {
  X,
  DollarSign,
  User,
  Shield,
  Calendar,
  FileText,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  Clock,
  Download,
  Send,
  Receipt,
  Phone,
  Mail,
  RefreshCw,
  Edit,
} from "lucide-react";

const ViewBilling = ({ billing, onClose }) => {
  if (!billing) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700 border-green-200";
      case "outstanding":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "overdue":
        return "bg-red-100 text-red-700 border-red-200";
      case "partial_payment":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "pending_insurance":
        return "bg-purple-100 text-purple-700 border-purple-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getClaimStatusColor = (status) => {
    switch (status) {
      case "paid":
        return "text-green-600";
      case "submitted":
        return "text-yellow-600";
      case "denied":
        return "text-red-600";
      case "pending":
        return "text-blue-600";
      default:
        return "text-gray-600";
    }
  };

  const isOverdue =
    new Date(billing.dueDate) < new Date() && billing.outstandingBalance > 0;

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
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                {billing.patientName}
              </h2>
              <p className="text-sm text-gray-600">
                Account: {billing.accountNumber} • MRN: {billing.patientMRN}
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
            {isOverdue && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span className="font-semibold text-red-800">
                    ACCOUNT OVERDUE -{" "}
                    {Math.floor(
                      (new Date() - new Date(billing.dueDate)) /
                        (1000 * 60 * 60 * 24)
                    )}{" "}
                    days past due
                  </span>
                </div>
              </div>
            )}

            {/* Account Summary */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-500" />
                Account Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Total Charges
                  </label>
                  <p className="text-2xl font-bold text-gray-900">
                    ${billing.totalAmount.toFixed(2)}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Insurance Paid
                  </label>
                  <p className="text-2xl font-bold text-blue-600">
                    ${billing.insurancePaid.toFixed(2)}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Patient Paid
                  </label>
                  <p className="text-2xl font-bold text-green-600">
                    ${billing.amountPaid.toFixed(2)}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Outstanding Balance
                  </label>
                  <p
                    className={`text-2xl font-bold ${
                      billing.outstandingBalance > 0
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    ${billing.outstandingBalance.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(
                    billing.status
                  )}`}
                >
                  {billing.status.replace("_", " ").toUpperCase()}
                </span>
                <div className="text-sm text-gray-600">
                  Service Date:{" "}
                  {new Date(billing.serviceDate).toLocaleDateString()}
                </div>
                <div className="text-sm text-gray-600">
                  Due Date: {new Date(billing.dueDate).toLocaleDateString()}
                </div>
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
                    {billing.patientName}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    MRN
                  </label>
                  <p className="text-sm text-gray-900">{billing.patientMRN}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Phone
                  </label>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {billing.patientPhone}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Email
                  </label>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-gray-900">
                      {billing.patientEmail}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Services & Charges */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-500" />
                Services & Charges
              </h3>
              <div className="space-y-3">
                {billing.services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white p-4 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">
                            {service.code}
                          </span>
                          {service.covered ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                        <p className="text-sm text-gray-700">
                          {service.description}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-gray-900">
                          ${service.amount.toFixed(2)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {service.covered ? "Covered" : "Not Covered"}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insurance Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="h-5 w-5 text-emerald-500" />
                Insurance Information
              </h3>
              <div className="bg-white p-4 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Insurance Provider
                    </label>
                    <p className="text-lg font-bold text-gray-900">
                      {billing.insurance.primary.name}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Member ID
                    </label>
                    <p className="text-sm text-gray-900">
                      {billing.insurance.primary.memberId}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Claim Status
                    </label>
                    <div className="flex items-center gap-2">
                      {billing.insurance.primary.claimStatus === "paid" ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : billing.insurance.primary.claimStatus ===
                        "submitted" ? (
                        <Clock className="h-4 w-4 text-yellow-500" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                      )}
                      <span
                        className={`text-sm font-medium capitalize ${getClaimStatusColor(
                          billing.insurance.primary.claimStatus
                        )}`}
                      >
                        {billing.insurance.primary.claimStatus}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">
                      Claim Number
                    </label>
                    <p className="text-sm text-gray-900">
                      {billing.insurance.primary.claimNumber || "Pending"}
                    </p>
                  </div>
                  {billing.insurance.primary.allowedAmount && (
                    <>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Allowed Amount
                        </label>
                        <p className="text-sm text-gray-900">
                          ${billing.insurance.primary.allowedAmount.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-1 block">
                          Deductible
                        </label>
                        <p className="text-sm text-gray-900">
                          ${billing.insurance.primary.deductible.toFixed(2)}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-emerald-500" />
                Payment History
              </h3>
              {billing.paymentHistory.length > 0 ? (
                <div className="space-y-3">
                  {billing.paymentHistory.map((payment, index) => (
                    <div
                      key={index}
                      className="bg-white p-4 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              ${payment.amount.toFixed(2)}
                            </p>
                            <p className="text-sm text-gray-600">
                              {payment.method} • {payment.reference}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-900">
                            {new Date(payment.date).toLocaleDateString()}
                          </p>
                          <p className="text-xs text-green-600 capitalize">
                            {payment.status}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
                  <CreditCard className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">No payments recorded</p>
                </div>
              )}
            </div>

            {/* Payment Plan */}
            {billing.paymentPlan && (
              <div className="bg-gray-50 rounded-xl p-5">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-emerald-500" />
                  Payment Plan
                </h3>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Monthly Amount
                      </label>
                      <p className="text-lg font-bold text-blue-600">
                        ${billing.paymentPlan.monthlyAmount.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Remaining Payments
                      </label>
                      <p className="text-lg font-bold text-gray-900">
                        {billing.paymentPlan.remainingPayments}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 block">
                        Next Due Date
                      </label>
                      <p className="text-sm text-gray-900">
                        {new Date(
                          billing.paymentPlan.nextDueDate
                        ).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Statement Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Receipt className="h-5 w-5 text-emerald-500" />
                Statement Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Last Statement
                  </label>
                  <p className="text-sm text-gray-900">
                    {billing.lastStatement
                      ? new Date(billing.lastStatement).toLocaleDateString()
                      : "None sent"}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Next Statement
                  </label>
                  <p className="text-sm text-gray-900">
                    {billing.nextStatement
                      ? new Date(billing.nextStatement).toLocaleDateString()
                      : "Account closed"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons - Fixed at bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
          <div className="grid grid-cols-2 gap-4">
            {billing.outstandingBalance > 0 && (
              <button className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors font-medium">
                <CreditCard className="h-5 w-5" />
                Process Payment
              </button>
            )}
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-100 transition-colors font-medium">
              <Send className="h-5 w-5" />
              Send Statement
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-xl hover:bg-purple-100 transition-colors font-medium">
              <Download className="h-5 w-5" />
              Download
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-orange-50 text-orange-600 rounded-xl hover:bg-orange-100 transition-colors font-medium">
              <Phone className="h-5 w-5" />
              Call Patient
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition-colors font-medium">
              <Edit className="h-5 w-5" />
              Edit Account
            </button>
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

export default ViewBilling;
