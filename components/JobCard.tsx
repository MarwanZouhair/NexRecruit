import { Pressable, Text, View } from "react-native";

import TagList from "@/components/TagList";
import { Job } from "@/constants/mockData";
import { lapizzaTheme } from "@/constants/theme";

type JobCardProps = {
  job: Job;
  onPress: () => void;
  isActive?: boolean;
};

export default function JobCard({
  job,
  onPress,
  isActive = false,
}: JobCardProps) {
  const workMode = job.workMode ?? "Remote";
  const tagsWithWorkMode = job.tags.includes(workMode)
    ? job.tags
    : [...job.tags, workMode];

  return (
    <Pressable
      onPress={onPress}
      className="mb-4 overflow-hidden p-4"
      style={{
        backgroundColor: lapizzaTheme.colors.white,
        borderRadius: 20,
        borderLeftWidth: 4,
        borderLeftColor: isActive
          ? lapizzaTheme.colors.hotPink
          : lapizzaTheme.colors.white,
        borderWidth: 1,
        borderColor: lapizzaTheme.colors.blushDark,
      }}
      android_ripple={{ color: lapizzaTheme.colors.blushDark }}
    >
      <View className="mb-2 flex-row items-center justify-between">
        <Text
          className="mr-2 flex-1 text-base"
          style={{
            color: lapizzaTheme.colors.crimson,
            fontWeight: "700",
          }}
        >
          {job.title}
        </Text>
        <Text
          className="rounded-md px-2 py-1 text-xs font-medium"
          style={{
            backgroundColor: lapizzaTheme.colors.blush,
            color: lapizzaTheme.colors.crimson,
          }}
        >
          {job.type}
        </Text>
      </View>

      <Text
        className="text-sm"
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontWeight: "300",
        }}
      >
        {job.company}
      </Text>
      <Text
        className="mt-1 text-sm"
        style={{
          color: lapizzaTheme.colors.textMuted,
          fontWeight: "300",
        }}
      >
        {job.location} • {workMode}
      </Text>
      <Text
        className="mt-2 text-sm"
        style={{
          color: lapizzaTheme.colors.hotPink,
          fontWeight: "700",
        }}
      >
        {job.salary}
      </Text>

      <View className="mt-3">
        <TagList tags={tagsWithWorkMode} variant="horizontal" />
      </View>
    </Pressable>
  );
}
