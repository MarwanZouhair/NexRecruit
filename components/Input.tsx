import { lapizzaTheme } from "@/constants/theme";
import { Text, TextInput, View } from "react-native";

type InputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  keyboardType?:
    | "default"
    | "email-address"
    | "number-pad"
    | "decimal-pad"
    | "phone-pad"
    | "url";
};

export default function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  autoCapitalize = "none",
  keyboardType = "default",
}: InputProps) {
  return (
    <View className="gap-2">
      <Text
        style={{
          fontSize: 14,
          fontWeight: "600",
          color: lapizzaTheme.colors.crimson,
          letterSpacing: 0.06,
          textTransform: "uppercase",
        }}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        style={{
          height: 48,
          borderRadius: 12,
          borderWidth: 1.5,
          borderColor: error
            ? lapizzaTheme.colors.hotPink
            : lapizzaTheme.colors.crimson,
          backgroundColor: lapizzaTheme.colors.white,
          paddingHorizontal: 16,
          color: lapizzaTheme.colors.textPrimary,
          fontWeight: "400",
        }}
        placeholderTextColor={lapizzaTheme.colors.textMuted}
      />
      {error ? (
        <Text
          style={{
            color: lapizzaTheme.colors.crimsonDark,
            fontSize: 12,
            fontWeight: "400",
          }}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}
