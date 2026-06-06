
import axiosInstance from "@/providers/axios/axiosInstance";
import {
  ApproveQuotationPayload,
  RejectQuotationPayload,
  ApprovalHistoryPayload,
} from "../types/approval.types";
import { ENDPOINTS } from "@/providers/api/api-config";

export const approveQuotation = async (
  payload: ApproveQuotationPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.approvals.approve,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const rejectQuotation = async (
  payload: RejectQuotationPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.approvals.reject,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getApprovalHistory = async (
  payload: ApprovalHistoryPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.approvals.history,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};