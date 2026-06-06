export interface IMobileNo {
  mobile_no: string;
}

export interface IEmail {
  email: string;
}

export interface IOtp {
  mobile_no?: string;
  email: string;
  otp?: number;
}

export interface IPassword {
  user_id: string;
  email: string
  password: string;
}

export type Step = "mobile" | "otp" | "password" | "success" | "email";
