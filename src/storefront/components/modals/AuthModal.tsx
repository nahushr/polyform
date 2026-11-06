import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import type { AuthMode, AuthModel } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import { StorefrontPhoneInput } from "./StorefrontPhoneInput";
import { TurnstileWidget } from "./TurnstileWidget";

type AuthModalProps = {
  styles: StorefrontStyles;
  model: AuthModel;
};

type GoogleIconStyle = { width?: number; height?: number };
type GoogleCodeResponse = { error?: string; code?: string };
type GoogleOAuthClient = {
  requestCode: () => void;
};
type GoogleAccounts = {
  oauth2?: {
    initCodeClient: (options: {
      client_id: string;
      scope: string;
      ux_mode: "popup";
      callback: (response: GoogleCodeResponse) => void | Promise<void>;
      error_callback?: (error: unknown) => void;
    }) => GoogleOAuthClient;
  };
};
type GoogleWindow = Window & { google?: { accounts?: GoogleAccounts } };

const GOOGLE_ICON =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIj48cGF0aCBmaWxsPSIjNDI4NUY0IiBkPSJNMjIuNTYgMTIuMjVjMC0uNzgtLjA3LTEuNTMtLjItMi4yNUgxMnY0LjI2aDUuOTJjLS4yNiAxLjM3LTEuMDQgMi41My0yLjIxIDMuMzF2Mi43N2gzLjU3YzIuMDgtMS45MiAzLjI4LTQuNzQgMy4yOC04LjA5eiIvPjxwYXRoIGZpbGw9IiMzNEE4NTMiIGQ9Ik0xMiAyM2MyLjk3IDAgNS40Ni0uOTggNy4yOC0yLjY2bC0zLjU3LTIuNzdjLS45OC42Ni0yLjIzIDEuMDYtMy43MSAxLjA2LTIuODYgMC01LjI5LTEuOTMtNi4xNi00LjUzSDIuMTh2Mi44NEMzLjk5IDIwLjUzIDcuNyAyMyAxMiAyM3oiLz48cGF0aCBmaWxsPSIjRkJCQzA1IiBkPSJNNS44NCAxNC4wOWMtLjIyLS42Ni0uMzUtMS4zNi0uMzUtMi4wOXMuMTMtMS40My4zNS0yLjA5VjcuMDZIMi4xOEMxLjQzIDguNTUgMSAxMC4yMiAxIDEycy40MyAzLjQ1IDEuMTggNC45NGwyLjg1LTIuMjIuODEtLjYzeiIvPjxwYXRoIGZpbGw9IiNFQTQzMzUiIGQ9Ik0xMiA1LjM4YzEuNjIgMCAzLjA2LjU2IDQuMjEgMS42NGwzLjE1LTMuMTVDMTcuNDUgMi4wOSAxNC45NyAxIDEyIDEgNy43IDEgMy45OSAzLjQ3IDIuMTggNy4wNmwzLjY2IDIuODRjLjg3LTIuNiAzLjMtNC41MiA2LjE2LTQuNTJ6Ii8+PC9zdmc+";

const GoogleSymbol = ({
  style,
}: {
  style?: GoogleIconStyle;
}): React.JSX.Element => {
  if (Platform.OS === "web") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        style={{ width: 18, height: 18, flexShrink: 0 }}
      >
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
        />
      </svg>
    );
  }
  return (
    <Image
      source={{ uri: GOOGLE_ICON }}
      style={style || { width: 18, height: 18 }}
      resizeMode="contain"
    />
  );
};

const EyeIcon = (): React.JSX.Element => {
  if (Platform.OS === "web") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#61706e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: "block" }}
      >
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  return <Text style={{ fontSize: 16 }}>👁</Text>;
};

const EyeOffIcon = (): React.JSX.Element => {
  if (Platform.OS === "web") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#61706e"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: "block" }}
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return <Text style={{ fontSize: 16 }}>🙈</Text>;
};

const loadGsiScript = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      resolve();
      return;
    }
    if ((window as GoogleWindow).google?.accounts?.oauth2) {
      resolve();
      return;
    }
    const existing = document.getElementById("google-gsi-client");
    if (existing) {
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () =>
        reject(new Error("Google Identity Services failed to load.")),
      );
      return;
    }
    const script = document.createElement("script");
    script.id = "google-gsi-client";
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error("Google Identity Services failed to load."));
    document.head.appendChild(script);
  });
};

export const AuthModal = ({
  styles,
  model,
}: AuthModalProps): React.JSX.Element => {
  const isLogin = model.authMode === "login";
  const isTwoFactorChallenge = model.authMode === "2fa_challenge";
  const [forgotMode, setForgotMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  let title = "Create an account";
  let submitLabel = "Register";
  if (isLogin) {
    title = "Welcome back";
    submitLabel = "Sign in";
  }
  if (isTwoFactorChallenge) {
    title = "Verify your sign-in";
    submitLabel = "Verify code";
  }
  if (forgotMode) {
    title = "Reset your password";
    submitLabel = "Send temporary password";
  }

  useEffect(() => {
    if (!model.authOpen) {
      setGoogleLoading(false);
      setShowPassword(false);
      setShowConfirmPassword(false);
    }
    if (!model.authOpen || !isLogin) setForgotMode(false);
  }, [isLogin, model.authOpen]);

  const handleGoogleSignIn = async (): Promise<void> => {
    if (!model.onGoogleSignIn) return;
    setGoogleLoading(true);
    try {
      const googleClientId = model.googleClientId?.trim();
      if (!googleClientId) {
        throw new Error(
          "Google sign-in is not configured for this storefront.",
        );
      }
      await loadGsiScript();
      const google =
        typeof window !== "undefined" ? (window as GoogleWindow).google : null;
      if (!google?.accounts?.oauth2) {
        throw new Error("Google Identity Services is not available.");
      }

      const client = google.accounts.oauth2.initCodeClient({
        client_id: googleClientId,
        scope:
          "openid email profile https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/user.birthday.read",
        ux_mode: "popup",
        callback: async (codeResponse: GoogleCodeResponse) => {
          if (!codeResponse || codeResponse.error || !codeResponse.code) {
            setGoogleLoading(false);
            return;
          }
          try {
            await model.onGoogleSignIn?.({
              authorizationCode: codeResponse.code,
              oauthRedirectUri:
                typeof window === "undefined" ? "" : window.location.origin,
            });
          } catch (err: unknown) {
            setGoogleLoading(false);
            model.setAuthError(
              err instanceof Error ? err.message : "Google sign-in failed.",
            );
          } finally {
            setGoogleLoading(false);
          }
        },
        error_callback: () => {
          setGoogleLoading(false);
          model.setAuthError(
            "Google sign-in was cancelled or could not be opened.",
          );
        },
      });

      if (typeof window !== "undefined") {
        const handleWindowFocus = () => {
          setTimeout(() => {
            setGoogleLoading(false);
            window.removeEventListener("focus", handleWindowFocus);
          }, 800);
        };
        window.addEventListener("focus", handleWindowFocus, { once: true });
      }

      client.requestCode();
    } catch (err: unknown) {
      setGoogleLoading(false);
      const message =
        err instanceof Error ? err.message : "Google sign-in failed.";
      model.setAuthError(message);
    }
  };

  const todayIso = new Date().toISOString().split("T")[0];

  return (
    <Modal
      visible={model.authOpen}
      transparent
      animationType="fade"
      onRequestClose={model.onClose}
    >
      <View style={styles.modalBackdrop}>
        <StorefrontCard style={styles.modalCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Pressable
              iconButton
              onPress={model.onClose}
              accessibilityLabel="Close auth modal"
            >
              <Text style={styles.modalClose}>✕</Text>
            </Pressable>
          </View>
          {!forgotMode && !isTwoFactorChallenge && (
            <View style={styles.authTabs}>
              {(["login", "signup"] as AuthMode[]).map((mode) => {
                const selected = model.authMode === mode;
                return (
                  <Pressable
                    key={mode}
                    style={[styles.authTab, selected && styles.authTabActive]}
                    onPress={() => {
                      model.onModeChange(mode);
                      setShowPassword(false);
                      setShowConfirmPassword(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.authTabText,
                        selected && styles.authTabTextActive,
                      ]}
                    >
                      {mode === "login" ? "Log in" : "Sign up"}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
          <ScrollView keyboardShouldPersistTaps="handled">
            {isTwoFactorChallenge && (
              <View style={styles.formField}>
                <Text style={styles.authHelpText}>
                  Enter the six-digit code from your authenticator app. You can
                  also enter one of your unused backup codes.
                </Text>
                <Text style={styles.formLabel}>
                  Authenticator or backup code
                </Text>
                <TextInput
                  value={model.twoFactorCode}
                  onChangeText={model.setTwoFactorCode}
                  autoCapitalize="none"
                  keyboardType="default"
                  style={styles.formInput}
                  placeholder="123456"
                  placeholderTextColor="#8a94a6"
                  maxLength={16}
                  autoFocus
                  accessibilityLabel="Authenticator or backup code"
                  testID="storefront-two-factor-code-input"
                />
              </View>
            )}
            {!forgotMode && !isTwoFactorChallenge && (
              <>
                {model.onGoogleSignIn && (
                  <>
                    <View style={[styles.googleButtonWrapper]}>
                      <Pressable
                        style={({ pressed }) => [
                          styles.googleButton,
                          pressed && styles.googleButtonPressed,
                        ]}
                        onPress={handleGoogleSignIn}
                        disabled={model.authBusy || googleLoading}
                        accessibilityRole="button"
                        accessibilityLabel={
                          isLogin
                            ? "Sign in with Google"
                            : "Sign up with Google"
                        }
                      >
                        {googleLoading ? (
                          <ActivityIndicator size="small" color="#1f1f1f" />
                        ) : (
                          <>
                            {React.createElement(GoogleSymbol, {
                              style: styles.googleIcon,
                            })}
                            <Text style={styles.googleButtonText}>
                              {isLogin
                                ? "Sign in with Google"
                                : "Sign up with Google"}
                            </Text>
                          </>
                        )}
                      </Pressable>
                    </View>
                    <View style={styles.authDivider}>
                      <View style={styles.authDividerLine} />
                      <Text style={styles.authDividerText}>
                        or continue with email
                      </Text>
                      <View style={styles.authDividerLine} />
                    </View>
                  </>
                )}
              </>
            )}
            {forgotMode && !isTwoFactorChallenge && (
              <Text style={styles.authHelpText}>
                Enter the email address on your customer account. We&apos;ll
                email you a temporary password.
              </Text>
            )}

            {/* Email Field - Required */}
            {!isTwoFactorChallenge && (
              <View style={styles.formField}>
                <Text style={styles.formLabel}>
                  Email <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <TextInput
                  value={model.email}
                  onChangeText={model.setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  style={styles.formInput}
                  placeholder="you@example.com"
                  placeholderTextColor="#8a94a6"
                />
              </View>
            )}

            {/* Signup Only Fields */}
            {!isLogin && !forgotMode && !isTwoFactorChallenge && (
              <>
                <View style={styles.formRow}>
                  <View style={{ flex: 1 }}>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>
                        First name{" "}
                        <Text style={styles.requiredAsterisk}>*</Text>
                      </Text>
                      <TextInput
                        value={model.firstName}
                        onChangeText={model.setFirstName}
                        style={styles.formInput}
                        placeholder="Alex"
                        placeholderTextColor="#8a94a6"
                      />
                    </View>
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={styles.formField}>
                      <Text style={styles.formLabel}>
                        Last name <Text style={styles.requiredAsterisk}>*</Text>
                      </Text>
                      <TextInput
                        value={model.lastName}
                        onChangeText={model.setLastName}
                        style={styles.formInput}
                        placeholder="Johnson"
                        placeholderTextColor="#8a94a6"
                      />
                    </View>
                  </View>
                </View>

                {/* Phone Number with International Country Code and Flag */}
                <View style={styles.formField}>
                  <Text style={styles.formLabel}>
                    Phone <Text style={styles.optionalLabel}>(optional)</Text>
                  </Text>
                  <StorefrontPhoneInput
                    value={model.phone}
                    onChangeText={model.setPhone}
                    disabled={model.authBusy}
                    placeholder="(555) 000-0000"
                  />
                </View>

                {/* Date of Birth with Native HTML5 Date Picker */}
                <View style={styles.formField}>
                  <Text style={styles.formLabel}>
                    Date of birth{" "}
                    <Text style={styles.optionalLabel}>(optional)</Text>
                  </Text>
                  <TextInput
                    value={model.dob}
                    onChangeText={model.setDob}
                    style={styles.formInput}
                    placeholder="YYYY-MM-DD"
                    placeholderTextColor="#8a94a6"
                    {...Platform.select({
                      web: {
                        type: "date",
                        max: todayIso,
                      } as any,
                    })}
                  />
                </View>
              </>
            )}

            {/* Password Field - Required */}
            {!forgotMode && !isTwoFactorChallenge && (
              <View style={styles.formField}>
                <Text style={styles.formLabel}>
                  Password <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    value={model.password}
                    onChangeText={model.setPassword}
                    secureTextEntry={!showPassword}
                    style={styles.passwordInput}
                    placeholder="At least 8 characters"
                    placeholderTextColor="#8a94a6"
                  />
                  <Pressable
                    iconButton
                    style={styles.passwordToggleBtn}
                    onPress={() => setShowPassword((prev) => !prev)}
                    accessibilityLabel={
                      showPassword ? "Hide password" : "Show password"
                    }
                    accessibilityRole="button"
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </Pressable>
                </View>
              </View>
            )}

            {/* Confirm Password Field (Sign up only) - Required */}
            {!isLogin && !forgotMode && !isTwoFactorChallenge && (
              <View style={styles.formField}>
                <Text style={styles.formLabel}>
                  Confirm password{" "}
                  <Text style={styles.requiredAsterisk}>*</Text>
                </Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    value={model.confirmPassword}
                    onChangeText={model.setConfirmPassword}
                    secureTextEntry={!showConfirmPassword}
                    style={styles.passwordInput}
                    placeholder="Re-enter your password"
                    placeholderTextColor="#8a94a6"
                  />
                  <Pressable
                    iconButton
                    style={styles.passwordToggleBtn}
                    onPress={() => setShowConfirmPassword((prev) => !prev)}
                    accessibilityLabel={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    accessibilityRole="button"
                  >
                    {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </Pressable>
                </View>
              </View>
            )}

            {/* Remember Me Checkbox and Forgot Password Link */}
            {!forgotMode && !isTwoFactorChallenge && (
              <View
                style={isLogin ? styles.authOptionsRow : styles.rememberMeRow}
              >
                <Pressable
                  style={styles.rememberMeRow}
                  onPress={() => model.setRememberMe(!model.rememberMe)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: model.rememberMe }}
                  accessibilityLabel="Remember me on this device"
                >
                  <View
                    style={[
                      styles.checkboxBase,
                      model.rememberMe && styles.checkboxChecked,
                    ]}
                  >
                    {model.rememberMe && (
                      <Text style={styles.checkboxCheckmark}>✓</Text>
                    )}
                  </View>
                  <Text style={styles.rememberMeText}>Remember me</Text>
                </Pressable>

                {isLogin && (
                  <Pressable
                    onPress={() => {
                      setForgotMode(true);
                      model.setPassword("");
                      model.setConfirmPassword("");
                      model.onModeChange("login");
                    }}
                    disabled={model.authBusy}
                  >
                    <Text style={styles.forgotLink}>Forgot password?</Text>
                  </Pressable>
                )}
              </View>
            )}

            {!forgotMode && !isTwoFactorChallenge && (
              <TurnstileWidget
                styles={styles}
                onToken={model.setTurnstileToken}
              />
            )}

            {Boolean(model.authError) && (
              <Text style={styles.modalError}>{model.authError}</Text>
            )}

            <Pressable
              style={styles.submitButton}
              onPress={
                isTwoFactorChallenge
                  ? model.onTwoFactorSubmit
                  : forgotMode
                    ? model.onForgotPassword
                    : model.onSubmit
              }
              disabled={
                model.authBusy ||
                (isTwoFactorChallenge && !model.twoFactorCode.trim())
              }
            >
              {model.authBusy ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitText}>{submitLabel}</Text>
              )}
            </Pressable>

            {forgotMode && (
              <Pressable
                onPress={() => {
                  setForgotMode(false);
                  model.setPassword("");
                  model.setConfirmPassword("");
                  model.onModeChange("login");
                }}
                disabled={model.authBusy}
              >
                <Text style={styles.authBackLink}>Back to sign in</Text>
              </Pressable>
            )}
          </ScrollView>
        </StorefrontCard>
      </View>
    </Modal>
  );
};
