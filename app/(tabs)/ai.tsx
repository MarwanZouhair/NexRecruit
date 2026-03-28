import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

import AIInsightBadge from "@/components/AIInsightBadge";
import MatchRing from "@/components/MatchRing";
import ScreenContainer from "@/components/ScreenContainer";
import SectionCard from "@/components/SectionCard";
import CompletionMeter from "@/components/ai/CompletionMeter";
import WeeklyActionItem from "@/components/ai/WeeklyActionItem";
import { mockJobs } from "@/constants/mockData";
import { lapizzaTheme } from "@/constants/theme";

type WeeklyAction = {
  id: string;
  title: string;
  subtitle: string;
  impact: "High" | "Medium";
};

const WEEKLY_ACTIONS: WeeklyAction[] = [
  {
    id: "apply-top-match",
    title: "Apply to 2 high-match roles",
    subtitle:
      "Prioritize opportunities with AI score above 85 to maximize response probability.",
    impact: "High",
  },
  {
    id: "tailor-cv",
    title: "Tailor CV for your top role",
    subtitle:
      "Use the Profile tab CV Improvement button and align your summary with the job tags.",
    impact: "High",
  },
  {
    id: "practice-interview",
    title: "Practice 3 interview questions",
    subtitle:
      "Cover one system design prompt, one technical deep-dive, and one behavioral story.",
    impact: "Medium",
  },
];

export default function AIScreen() {
  const [doneById, setDoneById] = useState<Record<string, boolean>>({});

  const topMatches = useMemo(() => {
    return [...mockJobs]
      .sort((a, b) => (b.aiMatchScore ?? 0) - (a.aiMatchScore ?? 0))
      .slice(0, 3);
  }, []);

  const averageTopMatch = useMemo(() => {
    if (!topMatches.length) return 0;
    const total = topMatches.reduce(
      (sum, job) => sum + (job.aiMatchScore ?? 0),
      0,
    );

    return Math.round(total / topMatches.length);
  }, [topMatches]);

  const completedCount = WEEKLY_ACTIONS.filter(
    (action) => doneById[action.id],
  ).length;

  const toggleAction = (id: string) => {
    setDoneById((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <ScreenContainer>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 16,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <SectionCard>
          <Text
            style={{
              color: lapizzaTheme.colors.crimson,
              fontSize: 26,
              fontWeight: "800",
              marginBottom: 10,
            }}
          >
            Career Weekly Plan
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <MatchRing score={averageTopMatch} size={72} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text
                style={{
                  color: lapizzaTheme.colors.crimson,
                  fontSize: 14,
                  fontWeight: "700",
                  marginBottom: 4,
                }}
              >
                Current momentum: {averageTopMatch}%
              </Text>
              <AIInsightBadge
                text="No chat needed: this tab gives mock-driven actions you can complete today."
                size="sm"
              />
            </View>
          </View>

          <CompletionMeter
            completed={completedCount}
            total={WEEKLY_ACTIONS.length}
          />
        </SectionCard>

        <View style={{ marginTop: 12 }}>
          <SectionCard title="✦ Weekly Career Actions">
            {WEEKLY_ACTIONS.map((action) => (
              <WeeklyActionItem
                key={action.id}
                title={action.title}
                subtitle={action.subtitle}
                impact={action.impact}
                done={Boolean(doneById[action.id])}
                onToggle={() => toggleAction(action.id)}
              />
            ))}
          </SectionCard>
        </View>

        <View style={{ marginTop: 12 }}>
          <SectionCard title="✦ Top Matches This Week">
            {topMatches.map((job) => (
              <View
                key={job.id}
                style={{
                  borderWidth: 1,
                  borderColor: lapizzaTheme.colors.blushDark,
                  borderRadius: 14,
                  padding: 12,
                  marginBottom: 10,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <Text
                    style={{
                      color: lapizzaTheme.colors.crimson,
                      fontSize: 14,
                      fontWeight: "700",
                      flex: 1,
                      marginRight: 8,
                    }}
                  >
                    {job.title}
                  </Text>
                  <Text
                    style={{
                      color: lapizzaTheme.colors.hotPink,
                      fontWeight: "800",
                    }}
                  >
                    {job.aiMatchScore ?? 0}%
                  </Text>
                </View>

                <Text
                  style={{
                    color: lapizzaTheme.colors.textMuted,
                    fontSize: 12,
                    marginBottom: 6,
                  }}
                >
                  {job.company} • {job.workMode ?? "Remote"}
                </Text>

                <Text
                  style={{
                    color: lapizzaTheme.colors.hotPink,
                    fontSize: 12,
                    fontStyle: "italic",
                    lineHeight: 18,
                  }}
                >
                  {job.aiMatchDescription ??
                    "High skill overlap in key responsibilities."}
                </Text>
              </View>
            ))}

            <Pressable
              style={{
                marginTop: 2,
                alignSelf: "flex-start",
                borderRadius: 999,
                borderWidth: 1,
                borderColor: lapizzaTheme.colors.hotPink,
                paddingHorizontal: 12,
                paddingVertical: 6,
                backgroundColor: lapizzaTheme.colors.blush,
              }}
            >
              <Text
                style={{
                  color: lapizzaTheme.colors.hotPink,
                  fontWeight: "700",
                  fontSize: 12,
                }}
              >
                Based on mock AI scoring
              </Text>
            </Pressable>
          </SectionCard>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
