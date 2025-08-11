import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Activity,
  Brain,
  Heart,
  Users,
  Menu,
  X,
} from "lucide-react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showMobileFeatures, setShowMobileFeatures] = useState(false);
  const [formData, setFormData] = useState({
    email: "demo@aihealthcare.com",
    password: "demo123",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log("Login attempted with:", formData);
      // Add actual authentication logic here

      // For demo purposes, simulate successful login
      if (
        formData.email === "demo@aihealthcare.com" &&
        formData.password === "demo123"
      ) {
        localStorage.setItem("ai-healthcare-token", "demo-token");
        window.location.href = "/dashboard";
      }
    }, 2000);
  };

  const stats = [
    { icon: Users, label: "Active Patients", value: "12,483" },
    { icon: Brain, label: "AI Predictions", value: "98.7%" },
    { icon: Heart, label: "Lives Saved", value: "1,247" },
    { icon: Activity, label: "Health Insights", value: "24/7" },
  ];

  const features = [
    {
      icon: Brain,
      title: "Predictive Health Analytics",
      description: "AI-powered risk assessment and early disease detection",
    },
    {
      icon: Activity,
      title: "Real-time Patient Monitoring",
      description: "Continuous health tracking with instant alerts",
    },
    {
      icon: Heart,
      title: "AI-Assisted Diagnosis",
      description: "Machine learning enhanced diagnostic accuracy",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Mobile Features Toggle Button */}
      <div className="lg:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setShowMobileFeatures(!showMobileFeatures)}
          className="bg-emerald-600 text-white p-3 rounded-full shadow-lg hover:bg-emerald-700 transition-colors"
        >
          {showMobileFeatures ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Features Overlay */}
      {showMobileFeatures && (
        <div className="lg:hidden fixed inset-0 bg-gradient-to-br from-emerald-600 via-emerald-600 to-emerald-700 z-40 overflow-y-auto">
          <div className="flex flex-col justify-center min-h-screen px-6 py-20 text-white">
            {/* Mobile Header */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-white/20 p-3 rounded-2xl">
                  <Activity className="h-8 w-8 text-white" />
                </div>
              </div>
              <h1 className="text-3xl font-bold mb-4 leading-tight">
                AI-Powered Healthcare Analytics
              </h1>
              <p className="text-lg text-blue-100 leading-relaxed">
                Revolutionize patient care with advanced machine learning
                predictions
              </p>
            </div>

            {/* Mobile Features List */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
                >
                  <div className="flex items-start space-x-4">
                    <div className="bg-white/20 p-3 rounded-lg flex-shrink-0">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-blue-100 text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                >
                  <div className="flex items-center space-x-2 mb-1">
                    <stat.icon className="h-4 w-4 text-blue-200" />
                    <span className="text-xs text-blue-200 font-medium">
                      {stat.label}
                    </span>
                  </div>
                  <div className="text-lg font-bold text-white">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Testimonial */}
            <div className="text-center">
              <blockquote className="text-sm italic text-emerald-100 mb-2">
                "AI-Healthcare has transformed our patient care delivery"
              </blockquote>
              <p className="text-xs text-emerald-200">
                - Dr. Sarah Mitchell, CMO
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Left Side - Login Form */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-md w-full space-y-6 sm:space-y-8">
            {/* Header */}
            <div className="text-center">
              <div className="flex justify-center mb-4 sm:mb-6">
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-600 p-3 rounded-2xl">
                  <Activity className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Welcome to AI-Healthcare
              </h2>
              <p className="text-sm sm:text-base text-gray-600 px-2">
                Advanced AI-powered healthcare management system
              </p>
            </div>

            {/* Login Form */}
            <div className="space-y-4 sm:space-y-6">
              <div className="space-y-4">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-9 sm:pl-10 pr-4 py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="doctor@hospital.com"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className="w-full pl-9 sm:pl-10 pr-10 sm:pr-12 py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all duration-200 bg-gray-50 focus:bg-white"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-600" />
                      ) : (
                        <Eye className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="remember-me"
                    className="ml-2 block text-sm text-gray-700"
                  >
                    Remember me
                  </label>
                </div>
                <div>
                  <a
                    href="#"
                    className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isLoading}
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-emerald-600 to-emerald-600 hover:from-emerald-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white mr-2"></div>
                    <span className="text-sm sm:text-base">Signing in...</span>
                  </div>
                ) : (
                  <span className="text-sm sm:text-base">
                    Sign in to Dashboard
                  </span>
                )}
              </button>

              {/* Mobile Quick Stats */}
              <div className="lg:hidden">
                <div className="grid grid-cols-2 gap-3">
                  {stats.slice(0, 2).map((stat, index) => (
                    <div
                      key={index}
                      className="bg-gradient-to-r from-emerald-50 to-emerald-50 rounded-lg p-3 border border-emerald-100"
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <stat.icon className="h-4 w-4 text-emerald-600" />
                        <span className="text-xs text-emerald-600 font-medium">
                          {stat.label}
                        </span>
                      </div>
                      <div className="text-lg font-bold text-emerald-900">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-600">
                Don't have an account?{" "}
                <a
                  href="#"
                  className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                >
                  Contact Administrator
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Feature Showcase (Desktop Only) */}
        <div className="hidden lg:flex flex-1 bg-gradient-to-br from-emerald-600 via-emerald-600 to-emerald-700">
          <div className="flex-1 flex flex-col justify-center px-8 xl:px-12 text-white">
            {/* Main Feature */}
            <div className="mb-12">
              <h1 className="text-3xl xl:text-4xl font-bold mb-6 leading-tight">
                AI-Powered Healthcare Analytics
              </h1>
              <p className="text-lg xl:text-xl text-emerald-100 mb-8 leading-relaxed">
                Revolutionize patient care with advanced machine learning
                predictions, real-time health insights, and intelligent
                diagnostic assistance.
              </p>

              {/* Feature Highlights */}
              <div className="space-y-4 mb-12">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <feature.icon className="h-5 w-5" />
                    </div>
                    <span className="text-lg">{feature.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 xl:gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl p-4 xl:p-6 border border-white/20"
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <stat.icon className="h-5 w-5 xl:h-6 xl:w-6 text-emerald-200" />
                    <span className="text-sm text-emerald-200 font-medium">
                      {stat.label}
                    </span>
                  </div>
                  <div className="text-xl xl:text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
