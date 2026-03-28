import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";

import AuthShell from "@/components/AuthShell";
import Button from "@/components/Button";
import DemoModeBanner from "@/components/DemoModeBanner";
import Input from "@/components/Input";
import { lapizzaTheme } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";
import { validateEmail, validatePasswordLength } from "@/utils/authValidation";

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [fullNameError, setFullNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error && error.message.trim()) {
      return error.message;
    }

    return "Registration failed. Please try again.";
  };

  const handleRegister = async () => {
    const trimmedFullName = fullName.trim();
    const trimmedEmail = email.trim();
    let hasError = false;

    setFormError(null);

    if (!trimmedFullName) {
      setFullNameError("Enter your full name.");
      hasError = true;
    } else {
      setFullNameError(null);
    }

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
      setPasswordError("Enter a password.");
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
      await register({
        fullName: trimmedFullName,
        email: trimmedEmail,
        password,
      });
      router.replace("/(auth)/login" as never);
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell subtitle="Join thousands of STEM talents">
      <DemoModeBanner />

      <View className="mt-4 gap-4">
        <Input
          label="Full name"
          value={fullName}
          onChangeText={(value) => {
            setFullName(value);
            if (fullNameError) {
              setFullNameError(null);
            }
            if (formError) {
              setFormError(null);
            }
          }}
          placeholder="Ada Lovelace"
          autoCapitalize="words"
          error={fullNameError ?? undefined}
        />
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
          placeholder="you@domain.com"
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
          placeholder="At least 8 characters"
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
        <Button title="Register" onPress={handleRegister} loading={loading} />
      </View>

      <Text
        className="mt-6 text-center"
        style={{ color: lapizzaTheme.colors.textMuted, fontWeight: "400" }}
      >
        Already registered?{" "}
        <Link
          href={"/(auth)/login" as never}
          style={{ fontWeight: "600", color: lapizzaTheme.colors.hotPink }}
        >
          Login here
        </Link>
      </Text>
    </AuthShell>
  );
}
