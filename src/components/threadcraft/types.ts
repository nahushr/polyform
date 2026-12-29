export type ThreadCraftId = string | number;
export type ThreadCraftVariant = "issue" | "review" | "chat";

export interface ThreadCraftAttachment {
  name: string;
  url?: string;
  dataUrl?: string;
  mimeType?: string;
  size?: number;
}

export type ThreadCraftAttachmentInput = string | ThreadCraftAttachment;

export interface ThreadCraftComment {
  id: ThreadCraftId;
  author: string;
  text?: string;
  body?: string;
  authorAvatarUrl?: string;
  createdAt?: string;
  parentId?: ThreadCraftId | null;
  quotedCommentId?: ThreadCraftId | null;
  quotedText?: string;
  quotedAuthor?: string;
  replies?: ThreadCraftComment[];
  reactions?: Record<string, number>;
  attachments?: ThreadCraftAttachmentInput[];
  rating?: number;
  ratings?: number;
  isCustomer?: boolean;
  isMine?: boolean;
  authorType?: string;
}

export type ThreadCraftReplyAuthorType = "customer" | "business" | "support" | "user";

export interface ThreadCraftIdentityField {
  label: string;
  placeholder?: string;
  value?: string;
  required?: boolean;
  keyboardType?: "default" | "email-address";
}

export interface ThreadCraftIdentityFields {
  authorName?: ThreadCraftIdentityField;
  authorEmail?: ThreadCraftIdentityField;
}

export interface ThreadCraftSubmitPayload {
  text: string;
  parentId?: ThreadCraftId;
  attachments: ThreadCraftAttachment[];
  rating?: number;
  authorName?: string;
  authorEmail?: string;
  authorType?: ThreadCraftReplyAuthorType;
  chatProvider?: string;
  chatModel?: string;
}

export interface ThreadCraftChatModel {
  id: string;
  label?: string;
}

export interface ThreadCraftChatProviderOption {
  id: string;
  label: string;
  apiKey?: string;
  models?: ThreadCraftChatModel[];
}

export interface ThreadCraftLoadChatModelsRequest {
  provider: string;
  apiKey?: string;
}

