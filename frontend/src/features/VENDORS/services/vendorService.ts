
import { ENDPOINTS } from "@/providers/api/api-config";
import axios from "@/providers/axios/axiosInstance";
import { IAddVendor, IChangeVendorStatus, IGetVendorById, IUpdateVendor } from "../types/vendor.types";


export const addVendor = async (payload: IAddVendor) => {
  try {
    const response = await axios.post(
      ENDPOINTS.vendor.vendorAdd,
      payload
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Update Vendor
export const updateVendor = async (payload: IUpdateVendor) => {
  try {
    const response = await axios.post(
      ENDPOINTS.vendor.vendorUpdate,
      payload
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Get Vendor By Id
export const getVendorById = async (
  vendor_id: string
) => {
  try {
    const response = await axios.post(
      ENDPOINTS.vendor.vendorById,
      { vendor_id }
    );

    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Change Vendor Status
export const changeVendorStatus = async (
  payload: IChangeVendorStatus
) => {
  try {
    const response = await axios.post(
      ENDPOINTS.vendor.vendorStatus,
      payload
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

// Vendor List
export const getVendors = async () => {
  try {
    const response = await axios.get(
      ENDPOINTS.vendor.vendorGet
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};

export const getCategories = async () => {
  try {
    const response = await axios.get(
      ENDPOINTS.vendor.categoryList
    );
    return response.data;
  } catch (error: any) {
    throw error.response?.data || error.message;
  }
};