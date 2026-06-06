export interface IAddVendor {
  category_id: string;
  company_name: string;
  gst_number: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  status:boolean;
}

export interface IUpdateVendor extends IAddVendor {
  vendor_id: number;
}

export interface IGetVendorById {
  vendor_id: string;
}

export interface IChangeVendorStatus {
  vendor_id: number;
  status: boolean;
}