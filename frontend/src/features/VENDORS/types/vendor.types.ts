export interface Vendor {
  id: string;
  name: string;
  category: string;
  gst: string;
  contact: string;
  email: string;
  address: string;
  status: "Active" | "Pending" | "Blocked";
}