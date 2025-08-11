import { useState } from "react";
import {
  Search,
  Plus,
  DollarSign,
  CreditCard,
  Shield,
  FileText,
  Eye,
  Download,
  Send,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  X,
  SortAsc,
  SortDesc,
  Receipt,
  RefreshCw,
  Phone,
  Mail,
} from "lucide-react";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import ViewBilling from "./ViewBilling";
import ProcessPayment from "./ProcessPayment";

const Billing = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [showProcessPayment, setShowProcessPayment] = useState(false);
  const [selectedBilling, setSelectedBilling] = useState(null);

  // Mock billing data based on PDF requirements
  const [billingRecords] = useState([
    {
      id: 1,
      patientId: 1,
      patientName: "Sarah Johnson",
      patientMRN: "MRN001234",
      patientPhone: "+1 (555) 123-4567",
      patientEmail: "sarah.johnson@email.com",
      accountNumber: "ACC001234",
      serviceDate: "2025-08-01",
      invoiceDate: "2025-08-02",
      dueDate: "2025-09-01",
      totalAmount: 450.0,
      insurancePaid: 360.0,
      patientResponsibility: 90.0,
      amountPaid: 50.0,
      outstandingBalance: 40.0,
      status: "partial_payment",
      priority: "normal",
      services: [
        {
          code: "99214",
          description: "Office Visit - Level 4",
          amount: 250.0,
          covered: true,
        },
        {
          code: "80053",
          description: "Comprehensive Metabolic Panel",
          amount: 120.0,
          covered: true,
        },
        {
          code: "85025",
          description: "Complete Blood Count",
          amount: 80.0,
          covered: true,
        },
      ],
      insurance: {
        primary: {
          name: "Blue Cross Premium",
          memberId: "BC123456789",
          groupNumber: "GRP001",
          claimStatus: "paid",
          claimNumber: "CLM789456",
          processedDate: "2025-08-05",
          allowedAmount: 400.0,
          deductible: 25.0,
          copay: 15.0,
        },
      },
      paymentHistory: [
        {
          date: "2025-08-05",
          amount: 360.0,
          method: "Insurance",
          reference: "CLM789456",
          status: "completed",
        },
        {
          date: "2025-08-07",
          amount: 50.0,
          method: "Credit Card",
          reference: "CC****1234",
          status: "completed",
        },
      ],
      paymentPlan: null,
      lastStatement: "2025-08-02",
      nextStatement: "2025-09-02",
    },
    {
      id: 2,
      patientId: 2,
      patientName: "Michael Chen",
      patientMRN: "MRN001235",
      patientPhone: "+1 (555) 234-5678",
      patientEmail: "michael.chen@email.com",
      accountNumber: "ACC001235",
      serviceDate: "2025-07-28",
      invoiceDate: "2025-07-29",
      dueDate: "2025-08-28",
      totalAmount: 1250.0,
      insurancePaid: 875.0,
      patientResponsibility: 375.0,
      amountPaid: 0.0,
      outstandingBalance: 375.0,
      status: "outstanding",
      priority: "high",
      services: [
        {
          code: "99205",
          description: "New Patient Visit - Level 5",
          amount: 350.0,
          covered: true,
        },
        {
          code: "93306",
          description: "Echocardiogram",
          amount: 650.0,
          covered: true,
        },
        {
          code: "80061",
          description: "Lipid Panel",
          amount: 95.0,
          covered: true,
        },
        { code: "12345", description: "EKG", amount: 155.0, covered: true },
      ],
      insurance: {
        primary: {
          name: "Aetna Health Plus",
          memberId: "AET987654321",
          groupNumber: "GRP002",
          claimStatus: "paid",
          claimNumber: "CLM456789",
          processedDate: "2025-08-02",
          allowedAmount: 1100.0,
          deductible: 125.0,
          copay: 50.0,
        },
      },
      paymentHistory: [
        {
          date: "2025-08-02",
          amount: 875.0,
          method: "Insurance",
          reference: "CLM456789",
          status: "completed",
        },
      ],
      paymentPlan: {
        totalAmount: 375.0,
        monthlyAmount: 125.0,
        remainingPayments: 3,
        nextDueDate: "2025-08-28",
      },
      lastStatement: "2025-07-29",
      nextStatement: "2025-08-29",
    },
    {
      id: 3,
      patientId: 3,
      patientName: "Emma Rodriguez",
      patientMRN: "MRN001236",
      patientPhone: "+1 (555) 345-6789",
      patientEmail: "emma.rodriguez@email.com",
      accountNumber: "ACC001236",
      serviceDate: "2025-08-03",
      invoiceDate: "2025-08-04",
      dueDate: "2025-09-03",
      totalAmount: 320.0,
      insurancePaid: 256.0,
      patientResponsibility: 64.0,
      amountPaid: 64.0,
      outstandingBalance: 0.0,
      status: "paid",
      priority: "normal",
      services: [
        {
          code: "99213",
          description: "Office Visit - Level 3",
          amount: 180.0,
          covered: true,
        },
        {
          code: "76805",
          description: "Prenatal Ultrasound",
          amount: 140.0,
          covered: true,
        },
      ],
      insurance: {
        primary: {
          name: "Kaiser Permanente",
          memberId: "KP555666777",
          groupNumber: "GRP003",
          claimStatus: "paid",
          claimNumber: "CLM654321",
          processedDate: "2025-08-06",
          allowedAmount: 320.0,
          deductible: 0.0,
          copay: 20.0,
        },
      },
      paymentHistory: [
        {
          date: "2025-08-06",
          amount: 256.0,
          method: "Insurance",
          reference: "CLM654321",
          status: "completed",
        },
        {
          date: "2025-08-06",
          amount: 64.0,
          method: "Credit Card",
          reference: "CC****5678",
          status: "completed",
        },
      ],
      paymentPlan: null,
      lastStatement: "2025-08-04",
      nextStatement: null,
    },
    {
      id: 4,
      patientId: 4,
      patientName: "Robert Thompson",
      patientMRN: "MRN001237",
      patientPhone: "+1 (555) 456-7890",
      patientEmail: "robert.thompson@email.com",
      accountNumber: "ACC001237",
      serviceDate: "2025-07-25",
      invoiceDate: "2025-07-26",
      dueDate: "2025-08-25",
      totalAmount: 890.0,
      insurancePaid: 623.0,
      patientResponsibility: 267.0,
      amountPaid: 100.0,
      outstandingBalance: 167.0,
      status: "overdue",
      priority: "high",
      services: [
        {
          code: "99214",
          description: "Office Visit - Level 4",
          amount: 250.0,
          covered: true,
        },
        {
          code: "94010",
          description: "Pulmonary Function Test",
          amount: 340.0,
          covered: true,
        },
        {
          code: "71046",
          description: "Chest X-Ray",
          amount: 180.0,
          covered: true,
        },
        {
          code: "80053",
          description: "Basic Metabolic Panel",
          amount: 120.0,
          covered: true,
        },
      ],
      insurance: {
        primary: {
          name: "Medicare",
          memberId: "MC111222333A",
          groupNumber: "MEDICARE",
          claimStatus: "paid",
          claimNumber: "CLM321654",
          processedDate: "2025-08-01",
          allowedAmount: 756.0,
          deductible: 83.0,
          copay: 50.0,
        },
      },
      paymentHistory: [
        {
          date: "2025-08-01",
          amount: 623.0,
          method: "Insurance",
          reference: "CLM321654",
          status: "completed",
        },
        {
          date: "2025-08-10",
          amount: 100.0,
          method: "Check",
          reference: "CHK001",
          status: "completed",
        },
      ],
      paymentPlan: null,
      lastStatement: "2025-07-26",
      nextStatement: "2025-08-26",
    },
    {
      id: 5,
      patientId: 5,
      patientName: "Jessica Wilson",
      patientMRN: "MRN001238",
      patientPhone: "+1 (555) 567-8901",
      patientEmail: "jessica.wilson@email.com",
      accountNumber: "ACC001238",
      serviceDate: "2025-08-05",
      invoiceDate: "2025-08-06",
      dueDate: "2025-09-05",
      totalAmount: 180.0,
      insurancePaid: 0.0,
      patientResponsibility: 180.0,
      amountPaid: 0.0,
      outstandingBalance: 180.0,
      status: "pending_insurance",
      priority: "normal",
      services: [
        {
          code: "99212",
          description: "Office Visit - Level 2",
          amount: 120.0,
          covered: false,
        },
        {
          code: "90834",
          description: "Therapy Session",
          amount: 60.0,
          covered: false,
        },
      ],
      insurance: {
        primary: {
          name: "Cigna Select",
          memberId: "CIG888999000",
          groupNumber: "GRP005",
          claimStatus: "submitted",
          claimNumber: "CLM987654",
          processedDate: null,
          allowedAmount: null,
          deductible: null,
          copay: 25.0,
        },
      },
      paymentHistory: [],
      paymentPlan: null,
      lastStatement: null,
      nextStatement: "2025-09-06",
    },
  ]);

  // Filter and search logic
  const filteredBilling = billingRecords.filter((record) => {
    const matchesSearch =
      record.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.patientMRN.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.patientPhone.includes(searchQuery) ||
      record.patientEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      activeFilter === "all" ||
      (activeFilter === "outstanding" && record.outstandingBalance > 0) ||
      (activeFilter === "overdue" && record.status === "overdue") ||
      (activeFilter === "paid" && record.status === "paid") ||
      (activeFilter === "pending" && record.status === "pending_insurance") ||
      (activeFilter === "payment_plans" && record.paymentPlan !== null);

    return matchesSearch && matchesFilter;
  });

  // Sort logic
  const sortedBilling = [...filteredBilling].sort((a, b) => {
    let aValue, bValue;

    switch (sortBy) {
      case "date":
        aValue = new Date(a.serviceDate);
        bValue = new Date(b.serviceDate);
        break;
      case "patient":
        aValue = a.patientName;
        bValue = b.patientName;
        break;
      case "amount":
        aValue = a.outstandingBalance;
        bValue = b.outstandingBalance;
        break;
      case "dueDate":
        aValue = new Date(a.dueDate);
        bValue = new Date(b.dueDate);
        break;
      default:
        aValue = new Date(a.serviceDate);
        bValue = new Date(b.serviceDate);
    }

    if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
    if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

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

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-700";
      case "normal":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const quickFilters = [
    { id: "all", label: "All Accounts", count: billingRecords.length },
    {
      id: "outstanding",
      label: "Outstanding",
      count: billingRecords.filter((r) => r.outstandingBalance > 0).length,
    },
    {
      id: "overdue",
      label: "Overdue",
      count: billingRecords.filter((r) => r.status === "overdue").length,
    },
    {
      id: "pending",
      label: "Pending Insurance",
      count: billingRecords.filter((r) => r.status === "pending_insurance")
        .length,
    },
    {
      id: "payment_plans",
      label: "Payment Plans",
      count: billingRecords.filter((r) => r.paymentPlan !== null).length,
    },
  ];

  // Summary calculations
  const totalOutstanding = billingRecords.reduce(
    (sum, record) => sum + record.outstandingBalance,
    0
  );
  const totalOverdue = billingRecords
    .filter((record) => record.status === "overdue")
    .reduce((sum, record) => sum + record.outstandingBalance, 0);
  const totalCollected = billingRecords.reduce(
    (sum, record) => sum + record.amountPaid,
    0
  );

  // Table Header Component
  const BillingTableHeader = () => (
    <div className="glassmorphism rounded-2xl overflow-hidden mb-4 hidden lg:block">
      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-4">
        <div className="grid grid-cols-12 gap-4 text-white font-semibold text-sm">
          <div className="col-span-3">Patient & Account</div>
          <div className="col-span-2">Service Details</div>
          <div className="col-span-2">Financial Summary</div>
          <div className="col-span-2">Insurance Status</div>
          <div className="col-span-2">Payment Status</div>
          <div className="col-span-1">Actions</div>
        </div>
      </div>
    </div>
  );

  // Table Row Component
  const BillingTableRow = ({ record }) => {
    const isOverdue =
      new Date(record.dueDate) < new Date() && record.outstandingBalance > 0;

    return (
      <div className="glassmorphism rounded-xl mb-2 hover:scale-[1.01] transition-all duration-300 group">
        <div className="px-4 lg:px-6 py-4">
          {/* Desktop Table Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-4 items-center">
            {/* Patient & Account - 3 columns */}
            <div className="col-span-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg flex-shrink-0">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors truncate">
                    {record.patientName}
                  </h3>
                  <p className="text-xs text-gray-600">
                    MRN: {record.patientMRN}
                  </p>
                  <p className="text-xs text-gray-500">
                    Account: {record.accountNumber}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(
                        record.priority
                      )}`}
                    >
                      {record.priority.toUpperCase()}
                    </span>
                    {isOverdue && (
                      <AlertTriangle className="h-3 w-3 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Service Details - 2 columns */}
            <div className="col-span-2">
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {new Date(record.serviceDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-gray-600">
                  {record.services.length} services
                </p>
                <p className="text-xs text-gray-500">
                  Due: {new Date(record.dueDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Financial Summary - 2 columns */}
            <div className="col-span-2">
              <div className="space-y-1">
                <div className="text-xs">
                  <span className="text-gray-500">Total:</span>
                  <span className="font-medium text-gray-900 ml-1">
                    ${record.totalAmount.toFixed(2)}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="text-gray-500">Paid:</span>
                  <span className="font-medium text-green-600 ml-1">
                    ${(record.insurancePaid + record.amountPaid).toFixed(2)}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="text-gray-500">Balance:</span>
                  <span
                    className={`font-medium ml-1 ${
                      record.outstandingBalance > 0
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    ${record.outstandingBalance.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Insurance Status - 2 columns */}
            <div className="col-span-2">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-900">
                  {record.insurance.primary.name}
                </p>
                <div className="flex items-center gap-1">
                  {record.insurance.primary.claimStatus === "paid" ? (
                    <CheckCircle className="h-3 w-3 text-green-500" />
                  ) : record.insurance.primary.claimStatus === "submitted" ? (
                    <Clock className="h-3 w-3 text-yellow-500" />
                  ) : (
                    <AlertTriangle className="h-3 w-3 text-red-500" />
                  )}
                  <span className="text-xs text-gray-600 capitalize">
                    {record.insurance.primary.claimStatus.replace("_", " ")}
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  Claim: {record.insurance.primary.claimNumber || "Pending"}
                </p>
              </div>
            </div>

            {/* Payment Status - 2 columns */}
            <div className="col-span-2">
              <div className="space-y-2">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                    record.status
                  )}`}
                >
                  {record.status.replace("_", " ").toUpperCase()}
                </span>
                {record.paymentPlan && (
                  <div className="text-xs text-blue-600">
                    <span>
                      Payment Plan: ${record.paymentPlan.monthlyAmount}/mo
                    </span>
                  </div>
                )}
                <div className="text-xs text-gray-500">
                  Last Payment:{" "}
                  {record.paymentHistory.length > 0
                    ? new Date(
                        record.paymentHistory[
                          record.paymentHistory.length - 1
                        ].date
                      ).toLocaleDateString()
                    : "None"}
                </div>
              </div>
            </div>

            {/* Actions - 1 column */}
            <div className="col-span-1">
              <div className="flex flex-col gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedBilling(record);
                  }}
                  className="flex items-center justify-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors"
                >
                  <Eye className="h-3 w-3" />
                  <span>View</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProcessPayment(true);
                    setSelectedBilling(record);
                  }}
                  className="flex items-center justify-center gap-1 px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors"
                >
                  <CreditCard className="h-3 w-3" />
                  <span>Pay</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Card Layout */}
          <div className="lg:hidden">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 flex items-center justify-center text-white shadow-lg">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {record.patientName}
                  </h3>
                  <p className="text-xs text-gray-600">
                    MRN: {record.patientMRN}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {record.status.replace("_", " ").toUpperCase()}
                    </span>
                    {isOverdue && (
                      <AlertTriangle className="h-3 w-3 text-red-500" />
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">
                  Outstanding Balance
                </div>
                <div
                  className={`text-sm font-bold ${
                    record.outstandingBalance > 0
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  ${record.outstandingBalance.toFixed(2)}
                </div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Service Date</div>
                <div className="text-xs text-gray-900">
                  {new Date(record.serviceDate).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-xs text-gray-600">
                {record.insurance.primary.name}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedBilling(record);
                  }}
                  className="flex items-center gap-1 px-3 py-1 bg-emerald-50 text-emerald-600 rounded text-xs hover:bg-emerald-100 transition-colors"
                >
                  <Eye className="h-3 w-3" />
                  <span>View</span>
                </button>
                {record.outstandingBalance > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowProcessPayment(true);
                      setSelectedBilling(record);
                    }}
                    className="flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded text-xs hover:bg-blue-100 transition-colors"
                  >
                    <CreditCard className="h-3 w-3" />
                    <span>Pay</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage="billing" setIsMobileOpen={setIsMobileOpen} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="glassmorphism p-6 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Outstanding
                  </p>
                  <p className="text-2xl font-bold text-red-600">
                    ${totalOutstanding.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Overdue Amount
                  </p>
                  <p className="text-2xl font-bold text-orange-600">
                    ${totalOverdue.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="glassmorphism p-6 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    Total Collected
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    ${totalCollected.toFixed(2)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>
          </div>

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
                  placeholder="Search by patient name, MRN, account number..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-white/70 backdrop-blur-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowProcessPayment(true)}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-xl hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  <Plus className="h-5 w-5" />
                  <span className="font-medium">Process Payment</span>
                </button>

                <div className="flex items-center gap-2">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-3 bg-white/70 backdrop-blur-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  >
                    <option value="date">Sort by Date</option>
                    <option value="patient">Sort by Patient</option>
                    <option value="amount">Sort by Amount</option>
                    <option value="dueDate">Sort by Due Date</option>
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
              {quickFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-200 ${
                    activeFilter === filter.id
                      ? filter.id === "overdue"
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
                        : filter.id === "overdue"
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

          {/* Billing Table */}
          <div className="space-y-0">
            <BillingTableHeader />
            <div className="space-y-2">
              {sortedBilling.map((record) => (
                <BillingTableRow key={record.id} record={record} />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedBilling.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No billing records found
              </h3>
              <p className="text-gray-600 mb-6">
                {searchQuery || activeFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "No billing records available"}
              </p>
            </div>
          )}

          {/* ViewBilling Slide-out Panel */}
          {selectedBilling && !showProcessPayment && (
            <ViewBilling
              billing={selectedBilling}
              onClose={() => setSelectedBilling(null)}
            />
          )}

          {/* ProcessPayment Slide-out Panel */}
          {showProcessPayment && (
            <ProcessPayment
              billing={selectedBilling}
              onClose={() => {
                setShowProcessPayment(false);
                setSelectedBilling(null);
              }}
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

export default Billing;
