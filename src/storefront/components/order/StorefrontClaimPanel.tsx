import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import {
  type StorefrontClaimApi,
  type StorefrontClaimAttachment,
  type StorefrontClaimMessage,
  type StorefrontClaimType,
} from "../../api/publicInsuranceTypes";
import type { PublicOrderHistory } from "../../types/publicOrderTypes";
import { createOrdersStyles } from "../../styles/orders.styles";

type ClaimShipment = NonNullable<PublicOrderHistory["shipments"]>[number];
type OrdersStyles = ReturnType<typeof createOrdersStyles>;

type StorefrontClaimPanelProps = {
  order: PublicOrderHistory;
  api: StorefrontClaimApi;
  token: string;
  styles: OrdersStyles;
  onClose: () => void;
  onClaimOpened: (shipmentId: number, claimStatus?: string) => void;
};

type ClaimItemOption = {
  key: string;
  label: string;
};

const CLAIM_TYPES: Array<{
  key: StorefrontClaimType;
  label: string;
  icon: string;
}> = [
  { key: "damaged", label: "Damaged", icon: "💥" },
  { key: "lost", label: "Lost", icon: "🔍" },
  { key: "theft", label: "Theft", icon: "🚨" },
];

const textValue = (value: unknown): string =>
  typeof value === "string" ? value.trim() : "";

const objectValue = (value: unknown): Record<string, unknown> | null =>
  typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;

const arraysFromPayload = (payload: unknown): unknown[] => {
  if (Array.isArray(payload)) return payload;
  const object = objectValue(payload);
  if (!object) return [];
  for (const key of [
    "messages",
    "claimMessages",
    "claim_messages",
    "items",
    "claimItems",
    "claim_items",
    "results",
    "data",
  ]) {
    const nested = object[key];
    if (Array.isArray(nested)) return nested;
    if (nested && nested !== payload) {
      const nestedArray = arraysFromPayload(nested);
      if (nestedArray.length > 0) return nestedArray;
    }
  }
  return [];
};

const normalizeClaimItems = (payload: unknown): ClaimItemOption[] => {
  const items = arraysFromPayload(payload)
    .map((value) => objectValue(value))
    .filter((value): value is Record<string, unknown> => value !== null);
  return items
    .map((item, index) => {
      const key = textValue(
        item.itemTypeKey ?? item.item_type_key ?? item.key ?? item.id,
      );
      const label = textValue(
        item.itemTypeLabel ?? item.item_type_label ?? item.label ?? item.name,
      );
      return {
        key: key || `evidence-${index + 1}`,
        label: label || key || `Evidence ${index + 1}`,
      };
    })
    .filter((item) => item.key);
};

const normalizeClaimMessages = (payload: unknown): StorefrontClaimMessage[] =>
  arraysFromPayload(payload).reduce<StorefrontClaimMessage[]>(
    (messages, value, index) => {
      const item = objectValue(value);
      if (!item) return messages;
      const message = textValue(
        item.message ?? item.text ?? item.body ?? item.content,
      );
      if (!message) return messages;
      const fromUser = Boolean(
        item.fromUser ??
        item.from_user ??
        item.isUser ??
        item.is_user ??
        String(item.senderType ?? item.sender_type ?? item.authorRole ?? "")
          .toUpperCase()
          .includes("CUSTOMER"),
      );
      messages.push({
        id:
          textValue(item.id ?? item.messageId ?? item.message_id) ||
          `claim-message-${index}`,
        message,
        author:
          textValue(item.author ?? item.sender ?? item.createdUser) ||
          undefined,
        createdAt: textValue(item.createdAt ?? item.created_at) || undefined,
        fromUser,
      });
      return messages;
    },
    [],
  );

const formatClaimDate = (value?: string): string => {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      });
};

const shipmentLabel = (shipment: ClaimShipment, index: number): string =>
  `Shipment ${index + 1}${shipment.carrier ? ` · ${shipment.carrier}` : ""}`;

/**
 * Unified storefront claim flow. Evidence upload and claim messages intentionally live here so
 * the order card exposes only one claim action.
 */
export const StorefrontClaimPanel = ({
  order,
  api,
  token,
  styles,
  onClose,
  onClaimOpened,
}: StorefrontClaimPanelProps): React.JSX.Element => {
  const insuredShipments = useMemo(
    () =>
      (order.shipments ?? []).filter(
        (shipment) =>
          shipment.insurancePurchased === true ||
          Number(shipment.insuranceFee ?? 0) > 0,
      ),
    [order.shipments],
  );
  const [selectedShipmentId, setSelectedShipmentId] = useState<number | null>(
    insuredShipments[0]?.shipmentId ?? null,
  );
  const selectedShipment = insuredShipments.find(
    (shipment) => shipment.shipmentId === selectedShipmentId,
  );
  const selectedShipmentIndex = Math.max(
    0,
    insuredShipments.findIndex(
      (shipment) => shipment.shipmentId === selectedShipmentId,
    ),
  );
  const [claimType, setClaimType] = useState<StorefrontClaimType>("damaged");
  const [claimOpened, setClaimOpened] = useState(
    Boolean(selectedShipment?.claimOpened),
  );
  const [claimItems, setClaimItems] = useState<ClaimItemOption[]>([]);
  const [selectedItemType, setSelectedItemType] = useState("");
  const [attachments, setAttachments] = useState<StorefrontClaimAttachment[]>(
    [],
  );
  const [messages, setMessages] = useState<StorefrontClaimMessage[]>([]);
  const [messageDraft, setMessageDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionBusy, setActionBusy] = useState(false);
  const [error, setError] = useState("");

  const loadClaimData = useCallback(
    async (shipment: ClaimShipment, isClaimOpen: boolean): Promise<void> => {
      if (!shipment.shipmentId) return;
      setLoading(true);
      setError("");
      try {
        const [itemsPayload, attachmentPayload] = await Promise.all([
          api
            .getClaimItems(shipment.shipmentId, token)
            .catch(() => null),
          api.getClaimAttachments(shipment.shipmentId, token),
        ]);
        const nextItems = normalizeClaimItems(itemsPayload);
        setClaimItems(nextItems);
        setSelectedItemType(
          (current) => current || nextItems[0]?.key || "shipment",
        );
        setAttachments(
          Array.isArray(attachmentPayload) ? attachmentPayload : [],
        );
        if (isClaimOpen) {
          const messagePayload = await api.getClaimMessages(
            shipment.shipmentId,
            token,
          );
          setMessages(normalizeClaimMessages(messagePayload));
        } else {
          setMessages([]);
        }
      } catch (requestError: unknown) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "We could not load the claim details.",
        );
      } finally {
        setLoading(false);
      }
    },
    [api, token],
  );

  useEffect(() => {
    const nextShipment = insuredShipments.find(
      (shipment) => shipment.shipmentId === selectedShipmentId,
    );
    const nextClaimOpened = Boolean(nextShipment?.claimOpened);
    setClaimOpened(nextClaimOpened);
    setClaimItems([]);
    setSelectedItemType("");
    setAttachments([]);
    setMessages([]);
    if (nextShipment) void loadClaimData(nextShipment, nextClaimOpened);
  }, [insuredShipments, loadClaimData, selectedShipmentId]);

  const openClaim = async (): Promise<void> => {
    if (!selectedShipment?.shipmentId) return;
    setActionBusy(true);
    setError("");
    try {
      const response = await api.openClaim(
        selectedShipment.shipmentId,
        claimType,
        token,
      );
      const responseObject = objectValue(response);
      const nextStatus = textValue(
        responseObject?.claimStatus ?? responseObject?.status,
      );
      setClaimOpened(true);
      onClaimOpened(selectedShipment.shipmentId, nextStatus || "OPEN");
      await loadClaimData(selectedShipment, true);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not open the insurance claim.",
      );
    } finally {
      setActionBusy(false);
    }
  };

  const uploadFiles = async (files: File[]): Promise<void> => {
    if (!selectedShipment?.shipmentId || files.length === 0) return;
    setActionBusy(true);
    setError("");
    try {
      await api.uploadClaimAttachments(
        selectedShipment.shipmentId,
        selectedItemType || claimItems[0]?.key || "shipment",
        files,
        token,
      );
      const nextAttachments = await api.getClaimAttachments(
        selectedShipment.shipmentId,
        token,
      );
      setAttachments(Array.isArray(nextAttachments) ? nextAttachments : []);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not upload the claim evidence.",
      );
    } finally {
      setActionBusy(false);
    }
  };

  const chooseFiles = (): void => {
    if (Platform.OS !== "web" || typeof document === "undefined") {
      setError(
        "Photo selection is available from the storefront web picker right now.",
      );
      return;
    }
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = true;
    input.onchange = () => {
      const files = Array.from(input.files ?? []);
      void uploadFiles(files);
    };
    input.click();
  };

  const deleteAttachment = async (attachmentId: number): Promise<void> => {
    if (!selectedShipment?.shipmentId) return;
    setActionBusy(true);
    setError("");
    try {
      await api.deleteClaimAttachment(
        selectedShipment.shipmentId,
        attachmentId,
        token,
      );
      setAttachments((current) =>
        current.filter(
          (attachment) =>
            attachment.insuranceClaimAttachmentId !== attachmentId,
        ),
      );
    } catch (requestError: unknown) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not remove that evidence.",
      );
    } finally {
      setActionBusy(false);
    }
  };

  const sendMessage = async (): Promise<void> => {
    if (!selectedShipment?.shipmentId || !messageDraft.trim() || !claimOpened)
      return;
    const message = messageDraft.trim();
    const optimisticMessage: StorefrontClaimMessage = {
      id: `local-${Date.now()}`,
      message,
      author: "You",
      createdAt: new Date().toISOString(),
      fromUser: true,
    };
    setMessages((current) => [...current, optimisticMessage]);
    setMessageDraft("");
    setActionBusy(true);
    setError("");
    try {
      await api.sendClaimMessage(
        selectedShipment.shipmentId,
        message,
        token,
      );
      const response = await api.getClaimMessages(
        selectedShipment.shipmentId,
        token,
      );
      const serverMessages = normalizeClaimMessages(response);
      setMessages(
        serverMessages.length > 0 ? serverMessages : [optimisticMessage],
      );
    } catch (requestError: unknown) {
      setMessages((current) =>
        current.filter((item) => item.id !== optimisticMessage.id),
      );
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not send your claim message.",
      );
    } finally {
      setActionBusy(false);
    }
  };

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.actionModalBackdrop}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.actionModalKeyboard}
        >
          <StorefrontCard style={styles.claimModalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.claimTitleGroup}>
                <Text style={styles.modalTitle}>🛡️ File a claim</Text>
                <Text style={styles.claimSubtitle}>
                  Choose the shipment, add evidence, and message the claims team
                  in one place.
                </Text>
              </View>
              <Pressable
                iconButton
                onPress={onClose}
                accessibilityLabel="Close claim panel"
              >
                <Text style={styles.modalClose}>✕</Text>
              </Pressable>
            </View>

            <ScrollView
              style={styles.claimScroll}
              contentContainerStyle={styles.claimScrollContent}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.claimOrderReference}>
                Order #{order.storefrontOrderId}
              </Text>
              <Text style={styles.claimSectionLabel}>
                Select the insured shipment
              </Text>
              <View style={styles.claimShipmentList}>
                {insuredShipments.map((shipment, index) => {
                  const isSelected = shipment.shipmentId === selectedShipmentId;
                  return (
                    <Pressable
                      key={shipment.shipmentId ?? index}
                      style={[
                        styles.claimShipmentOption,
                        isSelected && styles.claimShipmentOptionSelected,
                      ]}
                      onPress={() =>
                        setSelectedShipmentId(shipment.shipmentId ?? null)
                      }
                      accessibilityRole="button"
                      accessibilityLabel={`Select ${shipmentLabel(shipment, index)}`}
                    >
                      <View style={styles.claimShipmentOptionText}>
                        <Text style={styles.claimShipmentOptionTitle}>
                          {shipmentLabel(shipment, index)}
                        </Text>
                        <Text style={styles.claimShipmentOptionMeta}>
                          {shipment.claimOpened
                            ? `Claim ${shipment.claimStatus || "opened"}`
                            : "No claim opened"}
                        </Text>
                      </View>
                      <Text style={styles.claimShipmentOptionMark}>
                        {isSelected ? "✓" : "○"}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {selectedShipment ? (
                <>
                  <StorefrontCard style={styles.claimSelectedShipmentCard}>
                    <Text style={styles.claimSelectedShipmentTitle}>
                      📦 Shipment {selectedShipmentIndex + 1} ·{" "}
                      {selectedShipment.carrier || "Carrier"}
                    </Text>
                    <Text style={styles.claimSelectedShipmentMeta}>
                      {selectedShipment.trackingNumber ||
                        "Tracking not available yet"}
                    </Text>
                  </StorefrontCard>

                  <Text style={styles.claimSectionLabel}>What happened?</Text>
                  <View style={styles.claimTypeRow}>
                    {CLAIM_TYPES.map((type) => {
                      const active = claimType === type.key;
                      return (
                        <Pressable
                          key={type.key}
                          style={[
                            styles.claimTypeButton,
                            active && styles.claimTypeButtonActive,
                          ]}
                          onPress={() => setClaimType(type.key)}
                          accessibilityRole="button"
                        >
                          <Text style={styles.claimTypeIcon}>{type.icon}</Text>
                          <Text
                            style={[
                              styles.claimTypeText,
                              active && styles.claimTypeTextActive,
                            ]}
                          >
                            {type.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {!claimOpened ? (
                    <StorefrontCard style={styles.claimOpenCard}>
                      <Text style={styles.claimOpenTitle}>
                        Start your {claimType} claim
                      </Text>
                      <Text style={styles.claimOpenText}>
                        You can add evidence now. Opening the claim enables the
                        conversation with the claims team.
                      </Text>
                      <Pressable
                        style={styles.claimPrimaryButton}
                        onPress={() => void openClaim()}
                        disabled={actionBusy}
                      >
                        {actionBusy ? (
                          <ActivityIndicator color="#ffffff" size="small" />
                        ) : null}
                        <Text style={styles.claimPrimaryButtonText}>
                          {actionBusy ? "Opening claim…" : "Open claim"}
                        </Text>
                      </Pressable>
                    </StorefrontCard>
                  ) : null}

                  <View style={styles.claimSectionHeaderRow}>
                    <Text style={styles.claimSectionLabel}>📷 Evidence</Text>
                    <Pressable
                      style={styles.claimSecondaryButton}
                      onPress={chooseFiles}
                      disabled={actionBusy}
                      accessibilityLabel="Add claim photos"
                    >
                      <Text style={styles.claimSecondaryButtonText}>
                        ＋ Add photos
                      </Text>
                    </Pressable>
                  </View>
                  {claimItems.length > 0 ? (
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.claimItemRow}
                    >
                      {claimItems.map((item) => {
                        const active =
                          (selectedItemType || claimItems[0]?.key) === item.key;
                        return (
                          <Pressable
                            key={item.key}
                            style={[
                              styles.claimItemButton,
                              active && styles.claimItemButtonActive,
                            ]}
                            onPress={() => setSelectedItemType(item.key)}
                          >
                            <Text
                              style={[
                                styles.claimItemButtonText,
                                active && styles.claimItemButtonTextActive,
                              ]}
                            >
                              {item.label}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </ScrollView>
                  ) : null}
                  {attachments.length > 0 ? (
                    <View style={styles.claimAttachmentList}>
                      {attachments.map((attachment) => (
                        <View
                          key={attachment.insuranceClaimAttachmentId}
                          style={styles.claimAttachmentRow}
                        >
                          <Text
                            style={styles.claimAttachmentText}
                            numberOfLines={1}
                          >
                            📎{" "}
                            {attachment.fileName ||
                              attachment.itemTypeLabel ||
                              "Claim evidence"}
                          </Text>
                          <Pressable
                            onPress={() =>
                              void deleteAttachment(
                                attachment.insuranceClaimAttachmentId,
                              )
                            }
                            disabled={actionBusy}
                            accessibilityLabel={`Remove ${attachment.fileName || "claim evidence"}`}
                          >
                            <Text style={styles.claimAttachmentDelete}>
                              Remove
                            </Text>
                          </Pressable>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <Text style={styles.claimHint}>
                      Add clear photos of the product or packaging to support
                      your claim.
                    </Text>
                  )}

                  <View style={styles.claimSectionHeaderRow}>
                    <Text style={styles.claimSectionLabel}>
                      💬 Claim messages
                    </Text>
                    {!claimOpened ? (
                      <Text style={styles.claimLockedLabel}>
                        Open claim to chat
                      </Text>
                    ) : null}
                  </View>
                  {claimOpened ? (
                    <>
                      <View style={styles.claimMessagesBox}>
                        {messages.length === 0 ? (
                          <Text style={styles.claimHint}>
                            No messages yet. Send a note to the claims team.
                          </Text>
                        ) : (
                          messages.map((message) => (
                            <View
                              key={message.id}
                              style={[
                                styles.claimMessageBubble,
                                message.fromUser
                                  ? styles.claimMessageBubbleUser
                                  : styles.claimMessageBubbleTeam,
                              ]}
                            >
                              <Text style={styles.claimMessageAuthor}>
                                {message.fromUser
                                  ? "You"
                                  : message.author || "Claims team"}
                              </Text>
                              <Text style={styles.claimMessageText}>
                                {message.message}
                              </Text>
                              {message.createdAt ? (
                                <Text style={styles.claimMessageDate}>
                                  {formatClaimDate(message.createdAt)}
                                </Text>
                              ) : null}
                            </View>
                          ))
                        )}
                      </View>
                      <View style={styles.claimMessageComposer}>
                        <TextInput
                          style={styles.claimMessageInput}
                          value={messageDraft}
                          onChangeText={setMessageDraft}
                          placeholder="Write a message…"
                          placeholderTextColor="#94a3a0"
                          multiline
                          maxLength={2000}
                        />
                        <Pressable
                          style={[
                            styles.claimSendButton,
                            (!messageDraft.trim() || actionBusy) &&
                              styles.actionButtonDisabled,
                          ]}
                          onPress={() => void sendMessage()}
                          disabled={!messageDraft.trim() || actionBusy}
                        >
                          <Text style={styles.claimSendButtonText}>Send</Text>
                        </Pressable>
                      </View>
                    </>
                  ) : null}
                </>
              ) : (
                <Text style={styles.claimHint}>
                  No insured shipment is available for this order.
                </Text>
              )}
              {loading ? <ActivityIndicator color="#127c78" /> : null}
              {error ? <Text style={styles.claimError}>{error}</Text> : null}
            </ScrollView>
          </StorefrontCard>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};
