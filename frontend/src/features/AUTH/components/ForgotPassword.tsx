import { useEffect, useState } from "react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Loader2,
  CheckCircle,
  ShieldCheck,
  LockKeyhole,
  HelpCircle,
  ArrowRight,
  Mail,
} from "lucide-react";
import OTPVerification from "@/features/AUTH/components/OTPVerification";
import PasswordReset from "@/features/AUTH/components/PasswordReset";
import {
  forgotPassword, // Added back to imports
  verifyOTP as verifyForgotPasswordOTP,
  setPassword as resetPassword,
  resendOTP as resendForgotPasswordOTP,
} from "@/features/AUTH/services/forgotPassService";
import { useAuth } from "@/features/AUTH/context/AuthContext";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { sendEmail } from "../services/loginService";
import { StatCard } from "@/shared/components/ui/StatsCard";

const ForgotPassword = () => {
  const { isLoading, setIsLoading, error, currentStep, setCurrentStep } =
    useAuth();
  const [blockMessage, setBlockMessage] = useState<string | null>(null);
  const [isBlocked, setIsBlocked] = useState(false);
  const [devOtp, setDevOtp] = useState("");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  useEffect(() => {
    setCurrentStep("email");
    setIsLoading(false);
    return () => setEmail("");
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = email.trim();

    if (!emailRegex.test(trimmedEmail)) {
      toast.error("Please enter a valid email address");
      return setIsLoading(false);
    }

    try {
      // 1. Call forgotPassword to retrieve user details
      const forgotResponse = await forgotPassword({ email: trimmedEmail });

      if (forgotResponse.success) {
        const user = forgotResponse.result;

        setUserId(user.user_id);

        const firstName = user.first_name;

        const emailResponse = await sendEmail({
          email: user.email,
          first_name: firstName,
        });

        if (emailResponse.success) {
          setCurrentStep("otp");

          if (process.env.NODE_ENV !== "production" && emailResponse?.otp) {
            setDevOtp(String(emailResponse.otp));
          }

          toast.success("OTP Sent Successfully");
        } else {
          toast.error("Failed to send verification code. Please try again.");
        }
      } else {
        toast.error(forgotResponse.message || "Invalid Email address");
      }
    } catch (err: any) {
      if (err?.blockTime) {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          dateStyle: "medium",
          timeStyle: "medium",
        }).format(new Date(err.blockTime));

        setBlockMessage(`Blocked until ${formatted}`);
        setIsBlocked(true);
      } else {
        toast.error(err.message || "Request failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    try {
      const res = await verifyForgotPasswordOTP({
        email,
        otp: Number(otp),
      });

      if (res.success) {
        setCurrentStep("password");
        toast.success("Identity Verified");
        return true;
      }

      toast.error(res.message || "Invalid OTP");
      return false;
    } catch (err: any) {
      if (err?.blockTime) {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          dateStyle: "medium",
          timeStyle: "medium",
        }).format(new Date(err.blockTime));

        setBlockMessage(`Blocked until ${formatted}`);
        setIsBlocked(true);
        setEmail("");
        setCurrentStep("email");
        return;
      }

      toast.error(err?.message || "Invalid OTP. Please try again.");
    }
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

  const handleResetPassword = async (pass: string) => {
    if (!email) {
      toast.error("Missing email address");
      return false;
    }

    const payload = {
      user_id: userId,
      email,
      password: pass,
    };

    try {
      const res = await resetPassword(payload);

      if (res?.success) {
        setCurrentStep("success");
        toast.success("Password Updated");
        return true;
      }

      return false;
    } catch (err: any) {
      toast.error(err.message || "Failed to reset password");
      return false;
    }
  };

  const handleBackToEmail = () => {
    setCurrentStep("email");
    setEmail("");
    navigate("/forgot-password");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gray-50 dark:bg-[#0f1117] transition-colors duration-500 flex items-center justify-center p-4">
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[700px] h-[700px] rounded-full bg-indigo-500/10 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-fuchsia-400/10 blur-[80px]"
        />
      </div>

      {/* MAIN CONTAINER */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-5xl min-h-[600px] bg-white dark:bg-[#1a1d2d] rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white/20"
      >
        {/* LEFT SIDE (Brand Section) */}
        <div className="hidden md:flex w-[45%] relative bg-gradient-to-br from-slate-800 via-indigo-900 to-slate-900 p-10 flex-col justify-between overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

          <div className="relative z-10">
            <Link
              to="/login"
              className="inline-flex items-center text-indigo-200 hover:text-white mb-8 text-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
            </Link>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl font-bold text-white leading-tight mb-4"
            >
              Account <br />
              <span className="text-indigo-400">Recovery.</span>
            </motion.h1>

            <p className="text-slate-300 text-sm max-w-xs leading-relaxed">
              Securely reset your password using 2-factor authentication.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-4 mt-8">
            <StatCard
              icon={ShieldCheck}
              label="Security"
              value="Encrypted"
              delay={0.4}
            />
            <StatCard
              icon={HelpCircle}
              label="Support"
              value="24/7"
              delay={0.5}
            />
          </div>
        </div>

        {/* RIGHT SIDE (Forms) */}
        <div className="w-full md:w-[55%] p-8 md:p-12 lg:p-16 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {/* SUCCESS */}
            {currentStep === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6"
              >
                <div className="mx-auto h-24 w-24 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle className="h-12 w-12 text-green-600" />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  Password Reset!
                </h2>
                <p className="text-gray-500">Your account has been secured.</p>

                <Link to="/login">
                  <Button className="w-full h-12 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl shadow-lg">
                    Proceed to Login
                  </Button>
                </Link>
              </motion.div>
            )}

            {/* PASSWORD */}
            {currentStep === "password" && (
              <motion.div
                key="password"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
              >
                <PasswordReset
                  onResetPassword={handleResetPassword}
                  onBack={handleBackToEmail}
                />
              </motion.div>
            )}

            {/* OTP */}
            {currentStep === "otp" && email && (
              <motion.div
                key="otp"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
              >
                <OTPVerification
                  title="Verify Identity"
                  description="Enter the code sent to your email"
                  email={email}
                  onVerifyOTP={handleVerifyOTP}
                  onResendOTP={() => handleResendOTP(email)}
                  onBack={handleBackToEmail}
                  autoFillOTP={devOtp}
                />
              </motion.div>
            )}

            {/* EMAIL FORM */}
            {currentStep === "email" && (
              <motion.div
                key="email"
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
              >
                <div className="mb-10">
                  <Link
                    to="/login"
                    className="md:hidden inline-flex items-center text-gray-500 mb-6 text-sm"
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                  </Link>

                  <div className="w-12 h-12 bg-violet-100 dark:bg-violet-900/30 rounded-xl flex items-center justify-center mb-4 text-violet-600">
                    <LockKeyhole size={24} />
                  </div>

                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Forgot Password?
                  </h2>
                  <p className="text-gray-500">
                    Enter your registered email address.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                        <Mail className="h-5 w-5" />
                      </div>

                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12 rounded-xl"
                      />
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                      {error}
                    </div>
                  )}

                  {blockMessage && (
                    <div className="p-3 rounded-lg bg-orange-50 border border-orange-200 text-orange-600 text-sm">
                      {blockMessage}
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                  >
                    {isLoading ? (
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : isBlocked ? (
                      "Blocked"
                    ) : (
                      <span className="flex items-center gap-2">
                        Send Email <ArrowRight size={18} />
                      </span>
                    )}
                  </Button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
