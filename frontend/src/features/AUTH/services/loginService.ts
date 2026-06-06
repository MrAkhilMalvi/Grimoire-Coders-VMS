import { ILogin, IOtp, IResendOTP } from "@/features/AUTH/types/login";
import { AUTH_ENDPOINTS } from "@/providers/api/api-config";
import axios from "@/providers/axios/axiosInstance";
import { ISendEmailRequest, ISignupRequest, IVerifyEmailOtpRequest } from "../types/singup";

export const login = async (credentials: ILogin) => {
  try {
    const response = await axios.post(AUTH_ENDPOINTS.auth.login, credentials);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const verifyOTP = async (credentials: IOtp) => {
  try {
    const response = await axios.post(
      AUTH_ENDPOINTS.auth.verifyOTP,
      credentials
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const resendOTP = async (mobile_no: string) => {
  try {
    const response = await axios.post(AUTH_ENDPOINTS.auth.resendOTP, {
      mobile_no,
    });
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};


export const signup = async (data: ISignupRequest) => {
  try {
    const response = await axios.post(AUTH_ENDPOINTS.auth.signup, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Send Email OTP Service
export const sendEmail = async (data: ISendEmailRequest) => {
  try {
    const response = await axios.post(AUTH_ENDPOINTS.auth.sendEmail, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Verify Email OTP Service
export const verifyEmailOtp = async (data: IVerifyEmailOtpRequest) => {
  try {
    const response = await axios.post(AUTH_ENDPOINTS.auth.verifyOTP, data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};
