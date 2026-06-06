import { Vendor } from "../types/vendor.types";


const LOCAL_STORAGE_KEY = "vendor_bridge_vendors";

const initialVendors: Vendor[] = [
  { 
    id: "v-1", 
    name: "Infra Supplying Pvt Ltd", 
    category: "Constructions", 
    gst: "29ABCDE1234F1Z0", 
    contact: "+91 98765 43210", 
    email: "info@infrasupply.com", 
    address: "456 Industrial Estate, Surat, Gujarat", 
    status: "Active" 
  },
  { 
    id: "v-2", 
    name: "Tech Core LTD", 
    category: "IT Infrastructure", 
    gst: "27ABCDE9876A2Z2", 
    contact: "+91 95554 12345", 
    email: "contact@techcore.co", 
    address: "Tech Hub Tower, Bandra, Mumbai", 
    status: "Active" 
  },
  { 
    id: "v-3", 
    name: "FastLog Transport Co.", 
    category: "Logistics", 
    gst: "24ABCDE5555A3Z3", 
    contact: "+91 91112 33445", 
    email: "dispatch@fastlog.in", 
    address: "Logistic Yard Plaza, Pune, Maharashtra", 
    status: "Blocked" 
  },
  { 
    id: "v-4", 
    name: "Global Woodworks", 
    category: "Furniture", 
    gst: "07ABCDE8888Z1Z9", 
    contact: "+91 88887 77665", 
    email: "orders@globalwood.com", 
    address: "Woodcraft Warehouse, Okhla, Delhi NCR", 
    status: "Pending" 
  },
];

export const vendorService = {
  getVendors: (): Vendor[] => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!stored) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialVendors));
      return initialVendors;
    }
    return JSON.parse(stored);
  },
  
  saveVendors: (vendors: Vendor[]): void => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(vendors));
  }
};