export interface ApproveQuotationPayload {
  quotation_id: string;
  approver_id: string;
  remarks: string;
}

export interface RejectQuotationPayload {
  quotation_id: string;
  approver_id: string;
  remarks: string;
}

export interface ApprovalHistoryPayload {
  quotation_id: string;
}