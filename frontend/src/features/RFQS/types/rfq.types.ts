export interface RFQLineItem {
  id: string;
  item: string;
  qty: number;
  unit: string;
}

export interface RFQ {
  id: string;
  title: string;
  category: string;
  deadline: string;
  description: string;
  lineItems: RFQLineItem[];
  assignedVendors: string[];
  status: "Draft" | "Published";
  createdAt: string;
}