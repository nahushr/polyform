export type PublicOrderHistory = {
  storefrontOrderId: number;
  shipments?: Array<{
    shipmentId?: number;
    status?: string;
    insurancePurchased?: boolean;
    claimOpened?: boolean;
    claimStatus?: string;
    carrier?: string;
    trackingNumber?: string;
    insuranceFee?: number | string;
  }>;
};
