import React, { useState } from "react";
import {
  X,
  CreditCard,
  DollarSign,
  User,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Lock,
  Receipt,
  Clock,
  Plus,
  Minus,
  Calculator,
  FileText,
  Phone,
  Mail,
  Save,
  Send,
} from "lucide-react";

const ProcessPayment = ({ billing, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [paymentAmount, setPaymentAmount] = useState(
    billing?.outstandingBalance?.toFixed(2) || "0.00"
  );
  const [isFullPayment, setIsFullPayment] = useState(true);
  const [setupPaymentPlan, setSetupPaymentPlan] = useState(false);
  const [paymentPlanMonths, setPaymentPlanMonths] = useState(3);

  // Credit Card Form State
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardholderName, setCardholderName] = useState(
    billing?.patientName || ""
  );
  const [billingAddress, setBillingAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
  });

  // Check/Bank Transfer State
  const [checkNumber, setCheckNumber] = useState("");
  const [bankName, setBankName] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  // Payment Processing State
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [processingError, setProcessingError] = useState("");

  // Notes and References
  const [paymentNotes, setPaymentNotes] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");

  if (!billing) return null;

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const calculatePaymentPlan = () => {
    const remainingBalance = parseFloat(paymentAmount);
    const monthlyPayment = remainingBalance / paymentPlanMonths;
    return monthlyPayment.toFixed(2);
  };

  const handlePaymentAmountChange = (value) => {
    const numValue = parseFloat(value);
    if (numValue >= billing.outstandingBalance) {
      setIsFullPayment(true);
      setPaymentAmount(billing.outstandingBalance.toFixed(2));
    } else {
      setIsFullPayment(false);
      setPaymentAmount(value);
    }
  };

  const validatePaymentForm = () => {
    if (!paymentAmount || parseFloat(paymentAmount) <= 0) {
      return "Please enter a valid payment amount";
    }

    if (parseFloat(paymentAmount) > billing.outstandingBalance) {
      return "Payment amount cannot exceed outstanding balance";
    }

    switch (paymentMethod) {
      case "credit_card":
        if (!cardNumber || cardNumber.replace(/\s/g, "").length < 13) {
          return "Please enter a valid card number";
        }
        if (!expiryDate || expiryDate.length < 5) {
          return "Please enter a valid expiry date";
        }
        if (!cvv || cvv.length < 3) {
          return "Please enter a valid CVV";
        }
        if (!cardholderName.trim()) {
          return "Please enter the cardholder name";
        }
        break;
      case "check":
        if (!checkNumber.trim()) {
          return "Please enter the check number";
        }
        break;
      case "bank_transfer":
        if (!routingNumber || routingNumber.length < 9) {
          return "Please enter a valid routing number";
        }
        if (!accountNumber.trim()) {
          return "Please enter the account number";
        }
        break;
    }

    return null;
  };

  const handleProcessPayment = async () => {
    const validationError = validatePaymentForm();
    if (validationError) {
      setProcessingError(validationError);
      return;
    }

    setIsProcessing(true);
    setProcessingError("");

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Simulate success
      setPaymentSuccess(true);

      // Auto close after success
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      setProcessingError("Payment processing failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const renderPaymentMethodForm = () => {
    switch (paymentMethod) {
      case "credit_card":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={cardNumber}
                  onChange={(e) =>
                    setCardNumber(formatCardNumber(e.target.value))
                  }
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={expiryDate}
                  onChange={(e) =>
                    setExpiryDate(formatExpiryDate(e.target.value))
                  }
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={cvv}
                    onChange={(e) =>
                      setCvv(e.target.value.replace(/\D/g, "").substring(0, 4))
                    }
                    placeholder="123"
                    maxLength={4}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                value={cardholderName}
                onChange={(e) => setCardholderName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium text-gray-700">
                Billing Address
              </h4>
              <input
                type="text"
                value={billingAddress.street}
                onChange={(e) =>
                  setBillingAddress({
                    ...billingAddress,
                    street: e.target.value,
                  })
                }
                placeholder="Street Address"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={billingAddress.city}
                  onChange={(e) =>
                    setBillingAddress({
                      ...billingAddress,
                      city: e.target.value,
                    })
                  }
                  placeholder="City"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <input
                  type="text"
                  value={billingAddress.state}
                  onChange={(e) =>
                    setBillingAddress({
                      ...billingAddress,
                      state: e.target.value,
                    })
                  }
                  placeholder="State"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
              <input
                type="text"
                value={billingAddress.zipCode}
                onChange={(e) =>
                  setBillingAddress({
                    ...billingAddress,
                    zipCode: e.target.value,
                  })
                }
                placeholder="ZIP Code"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case "check":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check Number
              </label>
              <input
                type="text"
                value={checkNumber}
                onChange={(e) => setCheckNumber(e.target.value)}
                placeholder="Check #1234"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="First National Bank"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case "bank_transfer":
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Routing Number
              </label>
              <input
                type="text"
                value={routingNumber}
                onChange={(e) =>
                  setRoutingNumber(
                    e.target.value.replace(/\D/g, "").substring(0, 9)
                  )
                }
                placeholder="123456789"
                maxLength={9}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Account Number
              </label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="Account Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bank Name
              </label>
              <input
                type="text"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="Bank Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
          </div>
        );

      case "cash":
        return (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <span className="font-medium text-yellow-800">Cash Payment</span>
            </div>
            <p className="text-sm text-yellow-700">
              Cash payments must be processed at the front desk. This will
              create a record for accounting purposes.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  if (paymentSuccess) {
    return (
      <>
        <div className="fixed inset-0 bg-black/30 z-40" onClick={onClose} />
        <div className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white shadow-2xl z-50 flex items-center justify-center">
          <div className="text-center p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Payment Successful!
            </h2>
            <p className="text-gray-600 mb-6">
              Payment of ${paymentAmount} has been processed successfully.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
            >
              Close
            </button>
          </div>
        </div>
      </>
    );
  }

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
              <CreditCard className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Process Payment
              </h2>
              <p className="text-sm text-gray-600">
                {billing.patientName} • Account: {billing.accountNumber}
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
            {/* Account Summary */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-emerald-500" />
                Account Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Total Charges
                  </label>
                  <p className="text-xl font-bold text-gray-900">
                    ${billing.totalAmount.toFixed(2)}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Amount Paid
                  </label>
                  <p className="text-xl font-bold text-green-600">
                    ${(billing.insurancePaid + billing.amountPaid).toFixed(2)}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <label className="text-sm font-medium text-gray-700 block">
                    Outstanding Balance
                  </label>
                  <p className="text-xl font-bold text-red-600">
                    ${billing.outstandingBalance.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Amount */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-500" />
                Payment Amount
              </h3>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => {
                      setIsFullPayment(true);
                      setPaymentAmount(billing.outstandingBalance.toFixed(2));
                    }}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      isFullPayment
                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Full Payment
                  </button>
                  <button
                    onClick={() => {
                      setIsFullPayment(false);
                      setPaymentAmount("0.00");
                    }}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      !isFullPayment
                        ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    Partial Payment
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Amount
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) =>
                        handlePaymentAmountChange(e.target.value)
                      }
                      step="0.01"
                      min="0"
                      max={billing.outstandingBalance}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg font-semibold"
                    />
                  </div>
                </div>

                {!isFullPayment && parseFloat(paymentAmount) > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-blue-800">
                        Remaining Balance
                      </span>
                      <span className="text-lg font-bold text-blue-600">
                        $
                        {(
                          billing.outstandingBalance - parseFloat(paymentAmount)
                        ).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="setup-payment-plan"
                        checked={setupPaymentPlan}
                        onChange={(e) => setSetupPaymentPlan(e.target.checked)}
                        className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <label
                        htmlFor="setup-payment-plan"
                        className="text-sm text-blue-700"
                      >
                        Setup payment plan for remaining balance
                      </label>
                    </div>
                  </div>
                )}

                {setupPaymentPlan && !isFullPayment && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h4 className="font-medium text-purple-800 mb-3">
                      Payment Plan Details
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-purple-700 mb-1">
                          Number of Months
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setPaymentPlanMonths(
                                Math.max(1, paymentPlanMonths - 1)
                              )
                            }
                            className="p-2 bg-white border border-purple-300 rounded-lg hover:bg-purple-50"
                          >
                            <Minus className="h-4 w-4 text-purple-600" />
                          </button>
                          <span className="px-4 py-2 bg-white border border-purple-300 rounded-lg font-medium text-purple-900 min-w-[60px] text-center">
                            {paymentPlanMonths}
                          </span>
                          <button
                            onClick={() =>
                              setPaymentPlanMonths(paymentPlanMonths + 1)
                            }
                            className="p-2 bg-white border border-purple-300 rounded-lg hover:bg-purple-50"
                          >
                            <Plus className="h-4 w-4 text-purple-600" />
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calculator className="h-4 w-4 text-purple-600" />
                        <span className="text-sm text-purple-700">
                          Monthly Payment:{" "}
                          <strong>${calculatePaymentPlan()}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-emerald-500" />
                Payment Method
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { id: "credit_card", label: "Credit Card", icon: CreditCard },
                  { id: "check", label: "Check", icon: Receipt },
                  {
                    id: "bank_transfer",
                    label: "Bank Transfer",
                    icon: FileText,
                  },
                  { id: "cash", label: "Cash", icon: DollarSign },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                      paymentMethod === method.id
                        ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                        : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <method.icon className="h-6 w-6 mx-auto mb-2" />
                    <span className="text-sm font-medium">{method.label}</span>
                  </button>
                ))}
              </div>

              {renderPaymentMethodForm()}
            </div>

            {/* Additional Information */}
            <div className="bg-gray-50 rounded-xl p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-500" />
                Additional Information
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reference Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="Reference or confirmation number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Notes (Optional)
                  </label>
                  <textarea
                    value={paymentNotes}
                    onChange={(e) => setPaymentNotes(e.target.value)}
                    placeholder="Add any notes about this payment..."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Error Display */}
            {processingError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <span className="font-medium text-red-800">Error</span>
                </div>
                <p className="text-sm text-red-700 mt-1">{processingError}</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons - Fixed at bottom */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              onClick={handleProcessPayment}
              disabled={isProcessing}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
                isProcessing
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:scale-105 shadow-lg"
              }`}
            >
              {isProcessing ? (
                <>
                  <Clock className="h-5 w-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="h-5 w-5" />
                  Process Payment
                </>
              )}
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

export default ProcessPayment;
