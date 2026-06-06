export const ENDPOINTS = {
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

  vendor: {
    vendorAdd: `/vendor/add`,
    vendorGet: `/vendor/list`,
    vendorUpdate: `/vendor/update`,
    vendorById: `/vendor/get/id`,
    vendorStatus: `/vendor/change/status`,
    categoryList: `/vendor/category/list`,
  },

  rfq: {
    add: "rfq/add",
    update: "rfq/update",
    assignVendor: "rfq/assign/vendor",
    list: "rfq/list",
    details: "rfq/details",
  },

  approvals: {
    approve: "/approvals/approve",
    reject: "/approvals/reject",
    history: "/approvals/history",
  },

  quotation: {
  submit: "/quotations/submit",
  update: "/quotations/update",
  vendorList: "/quotations/vendor/list",
  compare: "/quotations/compare",
},
};
