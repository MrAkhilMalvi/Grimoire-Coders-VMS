export interface QuotationItem {
  item_name: string;
  quantity: number;
  unit_price: number;
}

export interface SubmitQuotationPayload {
  rfq_id: string;
  vendor_id: string;
  delivery_days: number;
  notes: string;
  items: QuotationItem[];
}

export interface UpdateQuotationPayload {
  quotation_id: string;
  vendor_id: string;
  delivery_days: number;
  notes: string;
  items: QuotationItem[];
}

export interface VendorQuotationListPayload {
  vendor_id: string;
}

export interface CompareQuotationPayload {
  rfq_id: string;
}