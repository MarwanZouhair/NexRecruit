import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

import Button from "@/components/Button";
import JobCard from "@/components/JobCard";
import ScreenContainer from "@/components/ScreenContainer";
import SectionCard from "@/components/SectionCard";
import { DEMO_MODE_LABEL } from "@/constants/demo";
import { Job } from "@/constants/mockData";
import { lapizzaTheme } from "@/constants/theme";
import { getJobs } from "@/services/jobs";

export default function JobsScreen() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const data = await getJobs();
      setJobs(data);
    } catch {
      setJobs([]);
      setErrorMessage("Could not load opportunities. Please retry.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  if (loading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator color={lapizzaTheme.colors.hotPink} />
      </ScreenContainer>
    );
  }

  if (errorMessage) {
    return (
      <ScreenContainer className="justify-center px-6">
        <SectionCard>
          <Text
            style={{
              color: lapizzaTheme.colors.crimson,
              fontSize: 18,
              fontWeight: "700",
              textAlign: "center",
            }}
          >
            Feed unavailable
          </Text>
          <Text
            style={{
              color: lapizzaTheme.colors.textMuted,
              fontSize: 14,
              marginTop: 8,
              textAlign: "center",
            }}
          >
            {errorMessage}
          </Text>
          <View style={{ marginTop: 16, width: "100%" }}>
            <Button title="Retry" onPress={loadJobs} />
          </View>
        </SectionCard>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="px-4 pt-4">
      <Text
        className="mb-4 text-2xl font-bold"
        style={{ color: lapizzaTheme.colors.crimson, fontWeight: "800" }}
      >
        ✦ Job Opportunities
      </Text>
      <Text
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontSize: 12,
          fontWeight: "600",
          letterSpacing: 0.06,
          textTransform: "uppercase",
          marginBottom: 14,
        }}
      >
        {DEMO_MODE_LABEL}
      </Text>
      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <JobCard
            job={item}
            onPress={() =>
              router.push({
                pathname: "/job/[id]" as never,
                params: { id: item.id },
              })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </ScreenContainer>
  );
}
