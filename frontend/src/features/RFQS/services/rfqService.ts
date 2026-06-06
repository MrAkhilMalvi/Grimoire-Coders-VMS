import { RFQ } from "../types/rfq.types";


const LOCAL_STORAGE_KEY = "vendor_bridge_rfqs";

export const rfqService = {
  getRFQs: (): RFQ[] => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },
  
  saveRFQ: (rfq: RFQ): void => {
    const rfqs = rfqService.getRFQs();
    const index = rfqs.findIndex((r) => r.id === rfq.id);
    
    if (index !== -1) {
      rfqs[index] = rfq;
    } else {
      rfqs.unshift(rfq);
    }
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(rfqs));
  }
};