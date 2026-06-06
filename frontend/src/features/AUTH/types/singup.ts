// ../types/singup.ts

export interface ISignupRequest {
  first_name: string;
  last_name: string;
  role: string;
  country: string;
  email: string;
  mobile: string;
  password: string;
  credential_Type: string;
  additional_info?: string;
}

// Request payload to trigger email OTP
export interface ISendEmailRequest {
  email: string;
  first_name: string;
}

// Request payload to verify email OTP
export interface IVerifyEmailOtpRequest {
  email: string;
  otp: number;
}