export const lapizzaTheme = {
  colors: {
    // Light, playful palette
    blush: "#FDE8F0", // page/screen background
    blushDark: "#F9CEDE", // subtle surface, input backgrounds
    crimson: "#C0134E", // primary text, icons, borders
    crimsonDark: "#8B0D38", // pressed states, deep accents
    hotPink: "#F72585", // CTAs, highlights, active states
    hotPinkLight: "#FF79B0", // secondary accents, tags
    white: "#FFFFFF", // card backgrounds
    textPrimary: "#1A0810", // body text (near-black warm)
    textMuted: "#8B4F6A", // secondary text, placeholders
  },
  typography: {
    // Playful, bold headlines
    headline: {
      fontWeight: "800",
      fontStyle: "italic",
    },
    // Regular body text
    body: {
      fontWeight: "400",
    },
    // Labels and tags
    label: {
      fontWeight: "600",
      letterSpacing: 0.06,
      textTransform: "uppercase",
    },
    // Score text - bold
    score: {
      fontWeight: "800",
    },
  },
} as const;
