import { ThemedView } from "@/components/themed-view";
import { colors } from "@/constants/colors";
import { Image, StyleSheet } from "react-native";
import { SwaperLogo } from "@/components/swaper-animated";

export default function SplashScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.hero}>
        <SwaperLogo />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    backgroundColor: colors.royalAzure,
    width: "100%",
    height: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  splashIcon: {
    width: 50,
    height: 50,
    alignSelf: "center",
  },
});
