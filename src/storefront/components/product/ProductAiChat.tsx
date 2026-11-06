import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import {
  type ProductAssistantApi,
  type PublicProductChatMessage,
  type PublicProductChatRequest,
} from "../../api/publicProductTypes";
import type { Metrics } from "../../styles/metrics";
import { createProductAiChatStyles } from "../../styles/productAiChat.styles";
import type {
  Product,
  ProductVariant,
  Session,
} from "../../types/storefront.types";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ProductAiChatProps = {
  domain: string;
  product: Product;
  selectedVariant: ProductVariant | null;
  session: Session | null;
  metrics: Metrics;
  api: ProductAssistantApi;
};

const storageKey = (domain: string, productId: number) =>
  `simplishelf:product-assistant:${domain}:${productId}`;

const getSavedChatId = (key: string): string => {
  try {
    return typeof localStorage !== "undefined"
      ? localStorage.getItem(key) || ""
      : "";
  } catch {
    return "";
  }
};

const saveChatId = (key: string, chatId: string) => {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(key, chatId);
  } catch {
    // Native builds and privacy-restricted browsers can keep the chat in memory only.
  }
};

const welcomeMessage = (title?: string): ChatMessage => ({
  role: "assistant",
  content: `Hi! I can help with **${title || "this product"}**. Ask me about the warranty, returns, available sizes, colors, or the selected option.`,
});

const formatVariantLabel = (variant: ProductVariant | null): string => {
  if (!variant) return "Default option";
  const size = variant.sizeLabel?.trim();
  const color = (variant.colorLabel || variant.color)?.trim();
  return [size, color].filter(Boolean).join(" · ") || "Default option";
};

const MarkdownText = ({
  content,
  styles,
}: {
  content: string;
  styles: ReturnType<typeof createProductAiChatStyles>;
}) => {
  const lines = content.split(/\r?\n/);
  return (
    <View style={styles.markdownContent}>
      {lines.map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed)
          return <View key={`space-${index}`} style={styles.markdownSpacer} />;

        const bulletMatch = trimmed.match(/^([-*]|\d+\.)\s+(.*)$/);
        const headingMatch = trimmed.match(/^#{1,3}\s+(.*)$/);
        const text = bulletMatch?.[2] || headingMatch?.[1] || trimmed;

        const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
        const richText = parts.map((part, partIndex) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <Text key={partIndex} style={styles.markdownStrong}>
                {part.slice(2, -2)}
              </Text>
            );
          }
          if (part.startsWith("`") && part.endsWith("`")) {
            return (
              <Text key={partIndex} style={styles.markdownCode}>
                {part.slice(1, -1)}
              </Text>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return (
              <Text key={partIndex} style={styles.markdownEmphasis}>
                {part.slice(1, -1)}
              </Text>
            );
          }
          return <Text key={partIndex}>{part}</Text>;
        });

        if (bulletMatch) {
          return (
            <View key={`bullet-${index}`} style={styles.markdownBulletRow}>
              <Text style={styles.markdownBullet}>
                {bulletMatch[1].endsWith(".") ? bulletMatch[1] : "•"}
              </Text>
              <Text style={styles.markdownParagraph}>{richText}</Text>
            </View>
          );
        }
        return (
          <Text
            key={`line-${index}`}
            style={
              headingMatch ? styles.markdownHeading : styles.markdownParagraph
            }
          >
            {richText}
          </Text>
        );
      })}
    </View>
  );
};

const toChatMessages = (messages: PublicProductChatMessage[]): ChatMessage[] =>
  messages
    .filter(
      (message) => message.role === "user" || message.role === "assistant",
    )
    .map((message) => ({
      role: message.role as "user" | "assistant",
      content: message.content,
    }));

export const ProductAiChat = ({
  domain,
  product,
  selectedVariant,
  session,
  metrics,
  api,
}: ProductAiChatProps): React.JSX.Element => {
  const chatStyles = useMemo(
    () => createProductAiChatStyles(metrics),
    [metrics],
  );
  const chatStorageKey = useMemo(
    () => storageKey(domain, product.productId),
    [domain, product.productId],
  );
  const [isOpen, setIsOpen] = useState(false);
  const [chatId, setChatId] = useState(() => getSavedChatId(chatStorageKey));
  const [messages, setMessages] = useState<ChatMessage[]>([
    welcomeMessage(product.title),
  ]);
  const [draft, setDraft] = useState("");
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const savedChatId = getSavedChatId(chatStorageKey);
    setChatId(savedChatId);
    setMessages([welcomeMessage(product.title)]);
    setError("");
    if (!savedChatId) return;

    let cancelled = false;
    setLoadingHistory(true);
    api
      .getProductChatHistory(
        domain,
        product.productId,
        savedChatId,
        session?.token,
      )
      .then((history) => {
        if (!cancelled && history.messages.length > 0) {
          setMessages([
            welcomeMessage(product.title),
            ...toChatMessages(history.messages),
          ]);
        }
      })
      .catch(() => {
        if (!cancelled) setError("I couldn't restore the saved product chat.");
      })
      .finally(() => {
        if (!cancelled) setLoadingHistory(false);
      });
    return () => {
      cancelled = true;
    };
  }, [
    chatStorageKey,
    api,
    domain,
    product.productId,
    product.title,
    session?.token,
  ]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(
        () => scrollRef.current?.scrollToEnd({ animated: true }),
        50,
      );
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen, messages.length]);

  const sendQuestion = async () => {
    const question = draft.trim();
    if (!question || sending) return;
    setDraft("");
    setError("");
    setMessages((current) => [...current, { role: "user", content: question }]);
    setSending(true);
    try {
      const response = await api.askProductAssistant(
        domain,
        product.productId,
        ({
          chatId: chatId || undefined,
          variantId: selectedVariant?.productVariantId,
          question,
        } satisfies PublicProductChatRequest),
        session?.token,
      );
      setChatId(response.chatId);
      saveChatId(chatStorageKey, response.chatId);
      setMessages((current) => [
        ...current,
        { role: "assistant", content: response.answer },
      ]);
    } catch (requestError: any) {
      setError(
        requestError?.message ||
          "The product assistant is unavailable right now.",
      );
    } finally {
      setSending(false);
    }
  };

  const optionLabel = formatVariantLabel(selectedVariant);

  return (
    <>
      {isOpen ? (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={chatStyles.panel}
        >
          <View style={chatStyles.header}>
            <View style={chatStyles.headerIdentity}>
              <View style={chatStyles.agentMark}>
                <Text style={chatStyles.agentMarkText}>✦</Text>
              </View>
              <View style={chatStyles.headerCopy}>
                <Text style={chatStyles.headerTitle}>Product guide</Text>
                <Text style={chatStyles.headerSubtitle} numberOfLines={1}>
                  {product.title || "Selected product"}
                </Text>
              </View>
            </View>
            <Pressable
              iconButton
              style={chatStyles.closeButton}
              onPress={() => setIsOpen(false)}
              accessibilityRole="button"
              accessibilityLabel="Close product assistant"
            >
              <Text style={chatStyles.closeButtonText}>×</Text>
            </Pressable>
          </View>

          <View style={chatStyles.contextChip}>
            <Text style={chatStyles.contextChipText}>
              Viewing: {optionLabel}
            </Text>
          </View>

          <ScrollView
            ref={scrollRef}
            style={chatStyles.messagesScroll}
            contentContainerStyle={chatStyles.messagesContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {loadingHistory ? (
              <View style={chatStyles.historyLoading}>
                <ActivityIndicator size="small" color="#127c78" />
                <Text style={chatStyles.historyLoadingText}>
                  Restoring your chat…
                </Text>
              </View>
            ) : null}
            {messages.map((message, index) => (
              <View
                key={`${message.role}-${index}`}
                style={
                  message.role === "user"
                    ? chatStyles.userMessageRow
                    : chatStyles.assistantMessageRow
                }
              >
                {message.role === "assistant" ? (
                  <View style={chatStyles.assistantAvatar}>
                    <Text style={chatStyles.assistantAvatarText}>✦</Text>
                  </View>
                ) : null}
                <View
                  style={
                    message.role === "user"
                      ? chatStyles.userBubble
                      : chatStyles.assistantBubble
                  }
                >
                  {message.role === "assistant" ? (
                    <MarkdownText
                      content={message.content}
                      styles={chatStyles}
                    />
                  ) : (
                    <Text style={chatStyles.userMessageText}>
                      {message.content}
                    </Text>
                  )}
                </View>
              </View>
            ))}
            {sending ? (
              <View style={chatStyles.assistantMessageRow}>
                <View style={chatStyles.assistantAvatar}>
                  <Text style={chatStyles.assistantAvatarText}>✦</Text>
                </View>
                <View
                  style={[chatStyles.assistantBubble, chatStyles.typingBubble]}
                >
                  <ActivityIndicator size="small" color="#127c78" />
                  <Text style={chatStyles.typingText}>
                    Thinking about this product…
                  </Text>
                </View>
              </View>
            ) : null}
          </ScrollView>

          {error ? <Text style={chatStyles.errorText}>{error}</Text> : null}
          <View style={chatStyles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Ask about this product…"
              placeholderTextColor="#8a9995"
              multiline
              maxLength={800}
              editable={!sending}
              style={chatStyles.input}
              onSubmitEditing={sendQuestion}
              accessibilityLabel="Product assistant question"
            />
            <Pressable
              iconButton
              style={[
                chatStyles.sendButton,
                (!draft.trim() || sending) && chatStyles.sendButtonDisabled,
              ]}
              onPress={sendQuestion}
              disabled={!draft.trim() || sending}
              accessibilityRole="button"
              accessibilityLabel="Send product question"
            >
              <Text style={chatStyles.sendButtonText}>↑</Text>
            </Pressable>
          </View>
          <Text style={chatStyles.scopeNote}>
            Answers are based only on this product page.
          </Text>
        </KeyboardAvoidingView>
      ) : null}

      <Pressable
        style={chatStyles.floatingButton}
        onPress={() => setIsOpen((current) => !current)}
        accessibilityRole="button"
        accessibilityLabel={
          isOpen ? "Close product assistant" : "Open product assistant"
        }
      >
        <View style={chatStyles.floatingIcon}>
          <Text style={chatStyles.floatingIconText}>✦</Text>
        </View>
        <View>
          <Text style={chatStyles.floatingTitle}>Ask about this product</Text>
          <Text style={chatStyles.floatingSubtitle}>
            {isOpen ? "Close guide" : "AI product guide"}
          </Text>
        </View>
      </Pressable>
    </>
  );
};
