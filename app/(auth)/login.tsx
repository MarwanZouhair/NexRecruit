import { Link } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import AuthShell from "@/components/AuthShell";
import Button from "@/components/Button";
import DemoModeBanner from "@/components/DemoModeBanner";
import Input from "@/components/Input";
import { lapizzaTheme } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";
import { validateEmail, validatePasswordLength } from "@/utils/authValidation";

export default function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error && error.message.trim()) {
      return error.message;
    }

    return "Login failed. Please try again.";
  };

  const handleLogin = async () => {
    const trimmedEmail = email.trim();
    let hasError = false;

    setFormError(null);

    if (!trimmedEmail) {
      setEmailError("Enter your email address.");
      hasError = true;
    } else if (!validateEmail(trimmedEmail)) {
      setEmailError("Use a valid email format.");
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError("Enter your password.");
      hasError = true;
    } else if (!validatePasswordLength(password)) {
      setPasswordError("Use at least 8 characters.");
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (hasError) {
      return;
    }

    setLoading(true);

    try {
      await login({ email: trimmedEmail, password });
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell subtitle="Welcome back to opportunities">
      <DemoModeBanner />

      <View className="mt-4 gap-4">
        <Input
          label="Email"
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            if (emailError) {
              setEmailError(null);
            }
            if (formError) {
              setFormError(null);
            }
          }}
          placeholder="you@company.com"
          keyboardType="email-address"
          error={emailError ?? undefined}
        />
        <Input
          label="Password"
          value={password}
          onChangeText={(value) => {
            setPassword(value);
            if (passwordError) {
              setPasswordError(null);
            }
            if (formError) {
              setFormError(null);
            }
          }}
          placeholder="Your password"
          secureTextEntry
          error={passwordError ?? undefined}
        />
        {formError ? (
          <Text
            style={{
              color: lapizzaTheme.colors.crimsonDark,
              fontSize: 13,
              fontWeight: "400",
            }}
          >
            {formError}
          </Text>
        ) : null}
        <Button title="Login" onPress={handleLogin} loading={loading} />
      </View>

      <Text
        className="mt-6 text-center"
        style={{ color: lapizzaTheme.colors.textMuted, fontWeight: "400" }}
      >
        No account yet?{" "}
        <Link
          href={"/(auth)/register" as never}
          style={{ fontWeight: "600", color: lapizzaTheme.colors.hotPink }}
        >
          Create one
        </Link>
      </Text>
    </AuthShell>
  );
}
