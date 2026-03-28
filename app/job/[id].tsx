import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Button from "@/components/Button";
import MatchRing from "@/components/MatchRing";
import ScreenContainer from "@/components/ScreenContainer";
import SectionCard from "@/components/SectionCard";
import TagList from "@/components/TagList";
import { lapizzaTheme } from "@/constants/theme";
import { useJobDetail } from "@/hooks/useJobDetail";

type SkillBar = {
  label: string;
  value: number;
  color: string;
};

type SkillBarRowProps = {
  bar: SkillBar;
};

function SkillBarRow({ bar }: SkillBarRowProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
      }}
    >
      <Text
        style={{
          width: 80,
          fontSize: 11,
          color: lapizzaTheme.colors.textMuted,
        }}
      >
        {bar.label}
      </Text>
      <View
        style={{
          flex: 1,
          height: 6,
          backgroundColor: lapizzaTheme.colors.blushDark,
          borderRadius: 3,
          overflow: "hidden",
        }}
      >
        <View
          style={{
            width: `${bar.value}%`,
            height: "100%",
            backgroundColor: bar.color,
            borderRadius: 3,
          }}
        />
      </View>
      <Text
        style={{
          width: 32,
          fontSize: 11,
          fontWeight: "700",
          color: lapizzaTheme.colors.crimson,
          marginLeft: 8,
        }}
      >
        {bar.value}%
      </Text>
    </View>
  );
}

function BackButton({ onPress }: { onPress: () => void }) {
  return (
    <View style={{ paddingTop: 16, paddingHorizontal: 16 }}>
      <Pressable
        onPress={onPress}
        style={{ alignSelf: "flex-start", paddingVertical: 4 }}
      >
        <Ionicons
          name="arrow-back"
          size={22}
          color={lapizzaTheme.colors.crimson}
        />
      </Pressable>
    </View>
  );
}

function JobNotFound({ onBack }: { onBack: () => void }) {
  return (
    <ScreenContainer>
      <BackButton onPress={onBack} />
      <View style={{ marginHorizontal: 16, marginTop: 8 }}>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "800",
            color: lapizzaTheme.colors.crimson,
            lineHeight: 26,
          }}
        >
          Job not found
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontWeight: "300",
            color: lapizzaTheme.colors.textMuted,
            marginTop: 6,
          }}
        >
          This role is unavailable in the current dataset.
        </Text>
      </View>
    </ScreenContainer>
  );
}

export default function JobDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const jobId = Array.isArray(params.id) ? params.id[0] : params.id;
  const { job, loading } = useJobDetail(jobId);

  const skillBars = useMemo<SkillBar[]>(() => {
    if (!job) {
      return [];
    }

    return [
      {
        label: job.tags[0] ?? "Skill 1",
        value: 90,
        color: lapizzaTheme.colors.hotPink,
      },
      {
        label: job.tags[1] ?? "Skill 2",
        value: 80,
        color: lapizzaTheme.colors.hotPink,
      },
      {
        label: job.tags[2] ?? "Skill 3",
        value: 55,
        color: lapizzaTheme.colors.hotPinkLight,
      },
    ];
  }, [job]);

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator color={lapizzaTheme.colors.hotPink} />
      </ScreenContainer>
    );
  }

  if (!job) {
    return <JobNotFound onBack={() => router.back()} />;
  }

  const workMode = job.workMode ?? "Remote";
  const aiMatchScore = job.aiMatchScore ?? 87;
  const aiMatchDescription =
    job.aiMatchDescription ??
    "Great alignment with your profile in core skills and day-to-day responsibilities.";
  const tagsWithWorkMode = job.tags.includes(workMode)
    ? job.tags
    : [...job.tags, workMode];

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={{ flex: 1, backgroundColor: lapizzaTheme.colors.blush }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <BackButton onPress={() => router.back()} />

        <View style={{ paddingHorizontal: 16, paddingBottom: 12 }}>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "800",
              color: lapizzaTheme.colors.crimson,
              lineHeight: 26,
              marginBottom: 4,
            }}
          >
            {job.title}
          </Text>
          <Text
            style={{
              fontSize: 13,
              fontWeight: "300",
              color: lapizzaTheme.colors.textMuted,
            }}
          >
            {job.company}
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontWeight: "300",
              color: lapizzaTheme.colors.textMuted,
              marginBottom: 8,
              marginTop: 2,
            }}
          >
            {job.location} • {workMode}
          </Text>
          <Text
            style={{
              fontSize: 15,
              fontWeight: "700",
              color: lapizzaTheme.colors.hotPink,
              marginBottom: 10,
            }}
          >
            {job.salary}
          </Text>

          <View
            style={{
              backgroundColor: lapizzaTheme.colors.hotPink,
              borderRadius: 20,
              paddingHorizontal: 10,
              paddingVertical: 3,
              alignSelf: "flex-start",
            }}
          >
            <Text
              style={{
                color: lapizzaTheme.colors.white,
                fontSize: 11,
                fontWeight: "700",
              }}
            >
              {job.type}
            </Text>
          </View>

          <View style={{ marginTop: 10 }}>
            <TagList tags={tagsWithWorkMode} variant="wrap" />
          </View>
        </View>

        <View style={{ marginHorizontal: 16, marginBottom: 12 }}>
          <SectionCard title="✦ AI MATCH">
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <MatchRing score={aiMatchScore} size={72} />
              <Text
                style={{
                  fontSize: 12,
                  fontStyle: "italic",
                  color: lapizzaTheme.colors.hotPink,
                  flex: 1,
                  marginLeft: 12,
                  lineHeight: 18,
                }}
              >
                {aiMatchDescription}
              </Text>
            </View>

            <View style={{ marginTop: 12 }}>
              {skillBars.map((bar) => (
                <SkillBarRow key={bar.label} bar={bar} />
              ))}
            </View>
          </SectionCard>
        </View>

        <View style={{ marginHorizontal: 16, marginBottom: 12 }}>
          <SectionCard title="✦ ABOUT THE ROLE">
            <Text
              style={{
                fontSize: 13,
                color: lapizzaTheme.colors.textPrimary,
                lineHeight: 22,
                fontWeight: "400",
              }}
              numberOfLines={isDescriptionExpanded ? undefined : 4}
            >
              {job.description}
            </Text>
            <Pressable
              onPress={() => setIsDescriptionExpanded((prev) => !prev)}
              style={{ marginTop: 10, alignSelf: "flex-start" }}
            >
              <Text
                style={{
                  color: lapizzaTheme.colors.hotPink,
                  fontSize: 12,
                  fontWeight: "600",
                }}
              >
                {isDescriptionExpanded ? "Show less" : "Show more"}
              </Text>
            </Pressable>
          </SectionCard>
        </View>
      </ScrollView>

      <View
        style={{
          paddingTop: 10,
          paddingBottom: 12,
          paddingHorizontal: 16,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            columnGap: 10,
            alignItems: "center",
          }}
        >
          <View style={{ flex: 1 }}>
            <Button title="Apply now" onPress={() => {}} />
          </View>

          <Pressable
            onPress={() => setIsSaved((prev) => !prev)}
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: lapizzaTheme.colors.blush,
              borderWidth: 1.5,
              borderColor: lapizzaTheme.colors.crimson,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Ionicons
              name={isSaved ? "heart" : "heart-outline"}
              size={20}
              color={
                isSaved
                  ? lapizzaTheme.colors.hotPink
                  : lapizzaTheme.colors.crimson
              }
            />
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
