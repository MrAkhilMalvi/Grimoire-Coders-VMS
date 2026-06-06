
import axiosInstance from "@/providers/axios/axiosInstance";
import {
  AddRFQPayload,
  UpdateRFQPayload,
  AssignVendorPayload,
  RFQDetailsPayload,
} from "../types/rfq.types";
import { ENDPOINTS } from "@/providers/api/api-config";

export const addRFQ = async (
  payload: AddRFQPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.rfq.add,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const updateRFQ = async (
  payload: UpdateRFQPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.rfq.update,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const assignVendorToRFQ = async (
  payload: AssignVendorPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.rfq.assignVendor,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getRFQList = async () => {
  try {
    const response = await axiosInstance.get(
      ENDPOINTS.rfq.list
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getRFQDetails = async (
  payload: RFQDetailsPayload
) => {
  try {
    const response = await axiosInstance.post(
      ENDPOINTS.rfq.details,
      payload
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};