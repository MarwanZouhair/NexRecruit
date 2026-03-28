import * as DocumentPicker from "expo-document-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import Button from "@/components/Button";
import EmptyStateCard from "@/components/EmptyStateCard";
import ScreenContainer from "@/components/ScreenContainer";
import SectionCard from "@/components/SectionCard";
import TagList from "@/components/TagList";
import { lapizzaTheme } from "@/constants/theme";
import { useAuth } from "@/hooks/useAuth";

const DEMO_SKILLS = [
  "React Native",
  "TypeScript",
  ".NET",
  "REST APIs",
  "CI/CD",
  "Git",
] as const;

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [cvName, setCvName] = useState<string | null>(null);
  const [uploadedAt, setUploadedAt] = useState<Date | null>(null);
  const [loadingCv, setLoadingCv] = useState(false);

  const displayName = user?.fullName?.trim() || "Candidate";
  const initials = displayName.replace(/\s+/g, "").slice(0, 2).toUpperCase();
  const email = user?.email ?? "No email";

  const uploadCv = async () => {
    setLoadingCv(true);

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "application/msword"],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets[0]) {
        setCvName(result.assets[0].name);
        setUploadedAt(new Date());
      }
    } finally {
      setLoadingCv(false);
    }
  };

  const uploadedLabel = uploadedAt
    ? `Uploaded ${uploadedAt.toLocaleDateString()}`
    : "Uploaded recently";

  return (
    <ScreenContainer>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainContent}>
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials || "CA"}</Text>
            </View>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.email}>{email}</Text>
            <View style={styles.roleBadge}>
              <Text style={styles.roleBadgeText}>STEM Candidate</Text>
            </View>
          </View>

          <SectionCard title="✦ CV">
            {!cvName ? (
              <EmptyStateCard
                iconName="document-outline"
                title="No CV uploaded yet"
                description="Upload your CV to unlock AI matching"
              />
            ) : (
              <View>
                <Text style={styles.cvFileName}>{cvName}</Text>
                <Text style={styles.cvUploadedText}>{uploadedLabel}</Text>
              </View>
            )}

            <View style={styles.uploadButtonArea}>
              <Button
                title={loadingCv ? "Uploading..." : "Upload CV"}
                onPress={() => {
                  void uploadCv();
                }}
                loading={loadingCv}
              />
            </View>

            <View style={styles.improveButtonArea}>
              <Button
                title={
                  cvName
                    ? "Improve CV with AI"
                    : "Upload CV to unlock AI improvement"
                }
                onPress={() => {
                  router.push("/(tabs)/ai");
                }}
                disabled={!cvName}
                variant="crimson"
              />
            </View>

            {!cvName ? (
              <Text style={styles.cvHintText}>
                Add your CV first, then run AI improvement actions from the AI
                tab.
              </Text>
            ) : null}
          </SectionCard>

          <SectionCard title="✦ Skills">
            <TagList tags={DEMO_SKILLS} variant="wrap" />
          </SectionCard>

          <View style={styles.logoutArea}>
            <Pressable
              onPress={logout}
              style={({ pressed }) => [
                styles.logoutButton,
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.logoutButtonText}>Logout</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: lapizzaTheme.colors.blush,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },
  mainContent: {
    flex: 1,
    rowGap: 16,
  },
  header: {
    alignItems: "center",
    marginBottom: 4,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: lapizzaTheme.colors.hotPink,
    marginBottom: 10,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  name: {
    color: lapizzaTheme.colors.crimson,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 2,
  },
  email: {
    color: lapizzaTheme.colors.textMuted,
    fontSize: 13,
    fontWeight: "300",
    marginBottom: 10,
  },
  roleBadge: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: lapizzaTheme.colors.hotPink,
    backgroundColor: lapizzaTheme.colors.blush,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: "center",
  },
  roleBadgeText: {
    color: lapizzaTheme.colors.crimson,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.06,
  },
  cvFileName: {
    color: lapizzaTheme.colors.crimson,
    fontWeight: "600",
    marginBottom: 3,
  },
  cvUploadedText: {
    color: lapizzaTheme.colors.textMuted,
    fontSize: 11,
  },
  uploadButtonArea: {
    marginTop: 12,
  },
  improveButtonArea: {
    marginTop: 10,
  },
  cvHintText: {
    marginTop: 8,
    color: lapizzaTheme.colors.textMuted,
    fontSize: 11,
  },
  logoutArea: {
    marginTop: "auto",
    paddingTop: 8,
  },
  logoutButton: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: lapizzaTheme.colors.crimson,
    borderRadius: 24,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutButtonText: {
    color: lapizzaTheme.colors.crimson,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.86,
  },
});
