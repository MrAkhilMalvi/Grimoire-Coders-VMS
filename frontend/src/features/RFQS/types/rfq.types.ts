export interface RFQItem {
  item_name: string;
  quantity: number;
  unit?: string;
  description?: string;
}

export interface AddRFQPayload {
  title: string;
  description: string;
  deadline: string;
  attachment_url?: string;
  items: RFQItem[];
}

export interface UpdateRFQPayload {
  title: string;
  description: string;
  deadline: string;
  attachment_url?: string;
  items: RFQItem[];
}

export interface AssignVendorPayload {
  rfq_id: string;
  vendor_id: string[];
}

export interface RFQDetailsPayload {
  rfq_id: string;
}