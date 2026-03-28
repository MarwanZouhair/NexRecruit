import { ScrollView, View } from "react-native";

import TagPill from "@/components/TagPill";

type TagListProps = {
  tags: readonly string[];
  variant?: "horizontal" | "wrap";
};

export default function TagList({ tags, variant = "wrap" }: TagListProps) {
  if (variant === "horizontal") {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <View style={{ flexDirection: "row", gap: 8 }}>
          {tags.map((tag) => (
            <TagPill key={tag} label={tag} />
          ))}
        </View>
      </ScrollView>
    );
  }

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
      {tags.map((tag) => (
        <TagPill key={tag} label={tag} />
      ))}
    </View>
  );
}
