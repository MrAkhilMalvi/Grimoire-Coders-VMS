import { useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import {
  Loader2,
  Building2,
  Handshake,
  Lock,
  Users,
  User,
  Mail,
  Phone,
  Globe,
  UserCheck,
  FileText,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
  Sun,
  Moon,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useTheme } from "@/shared/context/ThemeContext";
import { ISignupRequest } from "../types/singup";
import { signup, sendEmail, verifyEmailOtp } from "../services/loginService";
import OTPVerification from "./OTPVerification";
import { StatCard } from "@/shared/components/ui/StatsCard";



const Signup = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Multi-step form step tracking state
  const [currentStep, setCurrentStep] = useState<"SIGNUP_FORM" | "OTP_VERIFICATION">("SIGNUP_FORM");

  // Input states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("OFFICER"); 
  const [country, setCountry] = useState("India");
  const [password, setPassword] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Phase 1: Sign up and trigger Email OTP
  const handleSubmitSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const payload: ISignupRequest = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      mobile: phoneNumber,
      role: role,
      country: country,
      password: password,
      credential_Type: "EMAIL", 
      additional_info: additionalInfo,
    };

    try {
      // 1. Submit Registration Info
      await signup(payload);

      // 2. Call the Send Email endpoint with email and first_name
      await sendEmail({
        email: email,
        first_name: firstName,
      });

      toast.success("Account created. An OTP has been sent to your email!");
      setCurrentStep("OTP_VERIFICATION");
    } catch (err: any) {
      toast.error(err?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // Phase 2: Verify with OTP and Email payload
  const handleVerifyOTP = async (otpValue: number) => {
    // Call the updated validation handler with verification credentials
    await verifyEmailOtp({
      email: email,
      otp: otpValue,
    });
    
    toast.success("Email Verified Successfully!");
    navigate("/dashboard");
  };

  // Phase 3: Resend Verification Request via Email
  const handleResendOTP = async () => {
    try {
      await sendEmail({
        email: email,
        first_name: firstName,
      });
      toast.success("A new code has been sent to your email!");
    } catch (err: any) {
      toast.error(err?.message || "Failed to resend verification email.");
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-50 dark:bg-[#0f1117] transition-colors duration-500 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], rotate: [0, 45, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[700px] h-[700px] rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-950/20"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-violet-400/10 blur-[80px] dark:bg-violet-900/10"
        />
      </div>

      {/* Theme Toggle Button */}
      <div className="absolute top-6 right-6 z-50">
        <Button
          onClick={toggleTheme}
          variant="ghost"
          size="icon"
          className="rounded-full bg-white/50 dark:bg-black/20 backdrop-blur-md border border-gray-200/50 dark:border-white/10 hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-sm"
        >
          <motion.div
            key={theme}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
          >
            {theme === "dark" ? (
              <Sun size={18} className="text-yellow-400" />
            ) : (
              <Moon size={18} className="text-slate-600" />
            )}
          </motion.div>
        </Button>
      </div>

      {/* Bento Layout Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl h-auto min-h-[600px] bg-white dark:bg-[#1a1d2d] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-white/5"
      >
        {/* LEFT BRAND SECTION */}
        <div className="hidden md:flex md:w-[45%] relative bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-10 flex-col justify-between overflow-hidden border-r border-white/10">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>

          <div className="relative z-10">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2.5 text-white mb-6"
            >
              <div className="p-2 bg-white/10 rounded-xl backdrop-blur-md border border-white/15">
                <Building2 className="w-5 h-5 text-indigo-400" />
              </div>
              <span className="font-semibold tracking-wider uppercase text-xs opacity-90">
                Vendor Bridge
              </span>
            </motion.div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center my-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 100 }}
              className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 shadow-2xl shadow-indigo-500/30 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse"></div>
              <div className="w-full h-full rounded-full bg-zinc-950 flex items-center justify-center border border-white/10">
                <Handshake className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="mt-6 text-2xl font-bold text-center text-white leading-snug"
            >
              Join Vendor Bridge. <br />
              <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Expand Your Network.
              </span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="text-zinc-400 text-xs text-center mt-3 max-w-[240px] leading-relaxed"
            >
              Create your account to showcase products, track procurements, and seamlessly scale your operations.
            </motion.p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-3 mt-4">
            <StatCard icon={Users} label="Active Vendors" value="2,480+" delay={0.6} />
            <StatCard icon={TrendingUp} label="Completed Trades" value="184K" delay={0.7} />
            <div className="col-span-2">
              <StatCard icon={CheckCircle2} label="Fulfillment SLA Rate" value="98.4%" delay={0.8} />
            </div>
          </div>
        </div>

        {/* RIGHT INTERACTION PANEL */}
        <div className="w-full md:w-[55%] p-8 md:p-10 lg:p-12 flex flex-col justify-center bg-white/50 dark:bg-[#1a1d2d] backdrop-blur-sm relative">
          <div className="max-w-xl w-full mx-auto">
            
            {currentStep === "SIGNUP_FORM" ? (
              <motion.div
                key="signup-form"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="md:hidden flex flex-col items-center gap-3 mb-6 justify-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 flex items-center justify-center">
                    <div className="w-full h-full rounded-[14px] bg-zinc-950 flex items-center justify-center">
                      <Handshake className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Vendor Bridge</h2>
                </div>

                <div className="mb-6 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Please enter your details to sign up.</p>
                </div>

                <form onSubmit={handleSubmitSignup} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* First Name */}
                    <div className="space-y-1.5">
                      <Label htmlFor="firstName" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        First Name
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                          <User className="h-4 w-4" />
                        </div>
                        <Input
                          id="firstName"
                          placeholder="Enter first name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="pl-9 h-11 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Last Name */}
                    <div className="space-y-1.5">
                      <Label htmlFor="lastName" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        Last Name
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                          <User className="h-4 w-4" />
                        </div>
                        <Input
                          id="lastName"
                          placeholder="Enter last name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="pl-9 h-11 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Email Address */}
                    <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        Email Address
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                          <Mail className="h-4 w-4" />
                        </div>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-9 h-11 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <Label htmlFor="phoneNumber" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        Phone Number
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                          <Phone className="h-4 w-4" />
                        </div>
                        <Input
                          id="phoneNumber"
                          type="tel"
                          placeholder="Enter phone number"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          className="pl-9 h-11 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Role */}
                    <div className="space-y-1.5">
                      <Label htmlFor="role" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        Role
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors z-10">
                          <UserCheck className="h-4 w-4" />
                        </div>
                        <select
                          id="role"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full pl-9 pr-8 h-11 bg-gray-50 dark:bg-[#121420] border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-gray-900 dark:text-white transition-all rounded-xl focus:outline-none appearance-none cursor-pointer"
                        >
                          <option value="ADMIN">Admin</option>
                          <option value="OFFICER">Officer</option>
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Country */}
                    <div className="space-y-1.5">
                      <Label htmlFor="country" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                        Country
                      </Label>
                      <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors z-10">
                          <Globe className="h-4 w-4" />
                        </div>
                        <select
                          id="country"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full pl-9 pr-8 h-11 bg-gray-50 dark:bg-[#121420] border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-gray-900 dark:text-white transition-all rounded-xl focus:outline-none appearance-none cursor-pointer"
                        >
                          <option value="India">India</option>
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Germany">Germany</option>
                          <option value="Singapore">Singapore</option>
                        </select>
                        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-1.5">
                    <Label htmlFor="password" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                      Password
                    </Label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                        <Lock className="h-4 w-4" />
                      </div>
                      <Input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-9 h-11 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl text-sm"
                        required
                      />
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-1.5">
                    <Label htmlFor="additionalInfo" className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider">
                      Additional Information
                    </Label>
                    <div className="relative group">
                      <div className="absolute top-3 left-3 flex items-start pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                        <FileText className="h-4 w-4" />
                      </div>
                      <textarea
                        id="additionalInfo"
                        placeholder="Provide any additional specifications or details..."
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        rows={3}
                        className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-[#121420] border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm text-gray-900 dark:text-white transition-all rounded-xl focus:outline-none resize-none placeholder-gray-400 dark:placeholder-gray-500"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all duration-300 mt-2"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Register <ArrowRight size={16} />
                      </span>
                    )}
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition-colors"
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="otp-verification"
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Embedded OTP verification stage */}
                <OTPVerification
                  title="Verify Your Email"
                  description="A 6-digit verification code has been sent to your registered email address."
                  mobile={email} // We pass email to the component to mask and display
                  onVerifyOTP={handleVerifyOTP}
                  onBack={() => setCurrentStep("SIGNUP_FORM")}
                  onResendOTP={handleResendOTP}
                />
              </motion.div>
            )}
            
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;