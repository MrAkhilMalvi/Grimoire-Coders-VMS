
import axiosInstance from "@/providers/axios/axiosInstance";
import {
  SubmitQuotationPayload,
  UpdateQuotationPayload,
  VendorQuotationListPayload,
  CompareQuotationPayload,
} from "../types/quotation.types";
import { ENDPOINTS } from "@/providers/api/api-config";

export const submitQuotation = async (
  payload: SubmitQuotationPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.quotation.submit,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const updateQuotation = async (
  payload: UpdateQuotationPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.quotation.update,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getVendorQuotationList = async (
  payload: VendorQuotationListPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.quotation.vendorList,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const compareQuotations = async (
  payload: CompareQuotationPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.quotation.compare,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};