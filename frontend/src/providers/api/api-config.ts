export const AUTH_ENDPOINTS = {
  auth: {
    signup: `/auth/signup`,
    login: `/auth/login`,
    sendEmail: `/otp/SendEmail`,
    verifyOTP: `/auth/verifyOTP`,
    resendOTP: `/auth/resendOTP`,
  },
  forgotPassword: {
    forgotPassword: `/forgot-password/verify/email`,
    verifyOTP: `/forgot-password/verifyOTP`,
    resendOTP: `/forgot-password/resendOTP`,
    setPassword: `/forgot-password/update/password`,
  },

  dashboard: {
    dashboard: `/dashboard`,
  },

};






