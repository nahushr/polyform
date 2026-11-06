export type StorefrontClaimType = "damaged" | "lost" | "theft";

export type StorefrontClaimAttachment = {
  insuranceClaimAttachmentId: number;
  itemTypeKey?: string;
  itemTypeLabel?: string;
  fileName?: string;
  contentType?: string;
  fileSize?: number;
  url?: string;
  cloudinaryUrl?: string;
  createdAt?: string;
};

export type StorefrontClaimMessage = {
  id: string;
  message: string;
  author?: string;
  createdAt?: string;
  fromUser: boolean;
};

export type StorefrontClaimApi = {
  getClaimItems: (shipmentId: number, token: string) => Promise<unknown>;
  getClaimAttachments: (shipmentId: number, token: string) => Promise<StorefrontClaimAttachment[]>;
  openClaim: (shipmentId: number, claimType: StorefrontClaimType, token: string) => Promise<unknown>;
  uploadClaimAttachments: (shipmentId: number, itemTypeKey: string, files: File[], token: string) => Promise<unknown>;
  deleteClaimAttachment: (shipmentId: number, attachmentId: number, token: string) => Promise<unknown>;
  getClaimMessages: (shipmentId: number, token: string) => Promise<unknown>;
  sendClaimMessage: (shipmentId: number, message: string, token: string) => Promise<unknown>;
};
