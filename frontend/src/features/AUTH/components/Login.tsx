import { useEffect, useState } from "react";
import { useAuth } from "@/features/AUTH/context/AuthContext";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import {
  Loader2,
  Moon,
  Sun,
  Building2,
  Handshake,
  Lock,
  Users,
  BarChart3,
  ArrowRight,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import OTPVerification from "@/features/AUTH/components/OTPVerification";
import { login, verifyOTP } from "@/features/AUTH/services/loginService";
import { resendOTP as resendForgotPasswordOTP } from "@/features/AUTH/services/forgotPassService";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useTheme } from "@/shared/context/ThemeContext";
import { StatCard } from "@/shared/components/ui/StatsCard";

const Login = () => {
  const {
    mobile,
    setMobile,
    password,
    setPassword,
    isLoading,
    setIsLoading,
    error,
    showOTP,
    setShowOTP,
    currentMobile,
    setUser,
    setIsAuthenticated,
    projectTitle,
  } = useAuth();

  const navigate = useNavigate();
  const [devOtp, setDevOtp] = useState("");
  const [blockMessage, setBlockMessage] = useState<string | null>(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [identifier, setIdentifier] = useState("");
  const [fieldType, setFieldType] = useState<"mobile" | "email">("mobile");

  useEffect(() => {
    const redirectMessage = sessionStorage.getItem("authRedirectMessage");
    if (redirectMessage) {
      toast.error("Authorization Error");
      sessionStorage.removeItem("authRedirectMessage");
    }
    return () => {
      setMobile("");
      setPassword("");
    };
  }, []);

  const detectType = (value: string) => {
    if (/^\d{10}$/.test(value)) return "mobile"; // Exact 10 digits
    if (/^\S+@\S+\.\S+$/.test(value)) return "email"; // Email format
    return "mobile"; // Default → mobile
  };

  const handleIdentifierChange = (e: any) => {
    const value = e.target.value.trim();
    setIdentifier(value);
    setFieldType(detectType(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      const payload = {
        email: identifier,
        password,
      };

      const res = await login(payload);

      if (res?.status) {
        localStorage.setItem("token", res.token);

        localStorage.setItem(
          "auth",
          JSON.stringify({
            isAuthenticated: true,
            user: res.data,
          }),
        );

        setIsAuthenticated(true);
        setUser(res.data);

        toast.success("Login Successful");

        navigate("/", {
          replace: true,
        });
      } else {
        toast.error(res?.message || "Login Failed");
      }
    } catch (error: any) {
      toast.error(error?.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (otp: number): Promise<boolean> => {
    if (!currentMobile) return false;

    const isEmail = /\S+@\S+\.\S+/.test(currentMobile);
    const isMobile = /^\d{10}$/.test(currentMobile);

    const payload: any = { otp };

    if (isEmail) payload.email = currentMobile;
    if (isMobile) payload.mobile_no = currentMobile;

    try {
      const res = await verifyOTP(payload);

      if (res.status) {
        localStorage.setItem("token", res.token);

        localStorage.setItem(
          "auth",
          JSON.stringify({
            isAuthenticated: true,
            user: res.data,
          }),
        );

        setIsAuthenticated(true);
        setUser(res.data);

        toast.success("Login Successful");

        navigate("/", {
          replace: true,
        });
      } else {
        toast.error(res?.message || "Invalid OTP");
        return false;
      }
    } catch (err: any) {
      toast.error(err?.message || "OTP verification failed");
      return false;
    }
  };

  const handleBackToLogin = () => {
    setShowOTP(false);
    setMobile("");
    setPassword("");
  };

  const handleResendOTP = async (m: string) => {
    try {
      const res = await resendForgotPasswordOTP(m);
      res?.success
        ? toast.success("OTP Resent")
        : toast.error("Failed to resend OTP");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-50 dark:bg-[#0f1117] transition-colors duration-500 flex items-center justify-center p-4">
      {/* --- Animated Background Shapes --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            rotate: [0, 45, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[700px] h-[700px] rounded-full bg-indigo-500/10 blur-[100px] dark:bg-indigo-950/20"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, 30, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-violet-400/10 blur-[80px] dark:bg-violet-900/10"
        />
      </div>

      {/* --- Theme Toggle --- */}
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

      {/* --- Main Bento Container --- */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-5xl h-auto min-h-[600px] bg-white dark:bg-[#1a1d2d] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/20 dark:border-white/5"
      >
        {/* --- LEFT SIDE: Visual/Brand (Vendor Bridge) --- */}
        <div className="hidden md:flex md:w-[45%] relative bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-10 flex-col justify-between overflow-hidden border-r border-white/10">
          {/* Texture Overlay */}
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

          {/* Centered Glowing Logo Showcase */}
          <div className="relative z-10 flex flex-col items-center justify-center my-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 100 }}
              className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 shadow-2xl shadow-indigo-500/30 flex items-center justify-center"
            >
              {/* Outer Pulsing Glow */}
              <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-xl animate-pulse"></div>
              {/* Inner Circle Logo */}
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
              Streamline Procurement. <br />
              <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                Connect &amp; Deliver.
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="text-zinc-400 text-xs text-center mt-3 max-w-[240px] leading-relaxed"
            >
              Optimize supply chains, manage trade relationships, and secure
              transactions in a unified platform.
            </motion.p>
          </div>

          {/* Floating Bento Grid Visuals (Vendor Metrics) */}
          <div className="relative z-10 grid grid-cols-2 gap-3 mt-4">
            <StatCard
              icon={Users}
              label="Active Vendors"
              value="2,480+"
              delay={0.6}
            />
            <StatCard
              icon={TrendingUp}
              label="Completed Trades"
              value="184K"
              delay={0.7}
            />
            <div className="col-span-2">
              <StatCard
                icon={CheckCircle2}
                label="Fulfillment SLA Rate"
                value="98.4%"
                delay={0.8}
              />
            </div>
          </div>

          {/* Ambient Lighting Decorators */}
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-24 w-48 h-48 bg-violet-500/10 rounded-full blur-3xl"></div>
        </div>

        {/* --- RIGHT SIDE: Form Section --- */}
        <div className="w-full md:w-[55%] p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white/50 dark:bg-[#1a1d2d] backdrop-blur-sm relative">
          <div className="max-w-md w-full mx-auto">
            {/* Mobile Header (Only visible on small screens) */}
            <div className="md:hidden flex flex-col items-center gap-3 mb-8 justify-center">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 p-0.5 flex items-center justify-center">
                <div className="w-full h-full rounded-[14px] bg-zinc-950 flex items-center justify-center">
                  <Handshake className="w-6 h-6 text-white" />
                </div>
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {projectTitle || "Vendor Bridge"}
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {showOTP && currentMobile ? (
                // --- OTP FORM ---
                <motion.div
                  key="otp-form"
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <OTPVerification
                    title="Two-Factor Authentication"
                    description={`We sent a code to ${currentMobile}`}
                    mobile={currentMobile}
                    onVerifyOTP={handleVerifyOTP}
                    onBack={handleBackToLogin}
                    onResendOTP={handleResendOTP}
                    autoFillOTP={devOtp}
                  />
                </motion.div>
              ) : (
                // --- LOGIN FORM ---
                <motion.div
                  key="login-form"
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 50, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mb-10">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      Welcome Back
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400">
                      Please enter your details to sign in.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label
                          htmlFor="identifier"
                          className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider"
                        >
                          Email
                        </Label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                            <Users className="h-5 w-5" />
                          </div>
                          <Input
                            placeholder="Enter your email"
                            value={identifier}
                            onChange={handleIdentifierChange}
                            className="pl-10 h-12 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Label
                            htmlFor="password"
                            className="text-gray-700 dark:text-gray-300 font-medium text-xs uppercase tracking-wider"
                          >
                            Password
                          </Label>
                          <Link
                            to="/forgot-password"
                            className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 transition-colors"
                          >
                            Forgot Password?
                          </Link>
                        </div>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                            <Lock className="h-5 w-5" />
                          </div>
                          <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10 h-12 bg-gray-50 dark:bg-[#121420] border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all rounded-xl"
                          />
                        </div>
                      </div>
                    </div>

                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 text-sm"
                      >
                        {error}
                      </motion.div>
                    )}

                    {blockMessage && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-300 text-sm"
                      >
                        {blockMessage}
                      </motion.div>
                    )}

                    <Button
                      type="submit"
                      className="w-full h-12 text-base font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all duration-300"
                      disabled={isLoading || isBlocked}
                    >
                      {isLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      ) : isBlocked ? (
                        "Account Blocked"
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Sign In <ArrowRight size={18} />
                        </span>
                      )}
                    </Button>
                  </form>

                  <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Don't have an account?{" "}
                      <Link
                        to="/signup"
                        className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        Create Account
                      </Link>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
