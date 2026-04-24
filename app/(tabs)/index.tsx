import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, View } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { authBaseURL, authClient } from "@/lib/auth-client";

type SessionSnapshot = {
  sessionId: string | null;
  userEmail: string | null;
};

export default function HomeScreen() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<SessionSnapshot | null>(null);

  const refreshSession = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await authClient.getSession();

      setSession({
        sessionId: result.data?.session?.id ?? null,
        userEmail: result.data?.user?.email ?? null,
      });
    } catch (sessionError) {
      setError(
        sessionError instanceof Error
          ? sessionError.message
          : "Unable to reach the Better Auth server.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshSession();
  }, []);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#E8F0E8", dark: "#18251C" }}
      headerImage={
        <View style={styles.headerImage}>
          <ThemedText type="subtitle">Shared Auth</ThemedText>
        </View>
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">BFS Mobile Baseline</ThemedText>
        <ThemedText>
          One mobile client, one shared auth server, one database source of
          truth.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Platform contract</ThemedText>
        <ThemedText>
          The web app owns Prisma, migrations, and the Better Auth server.
        </ThemedText>
        <ThemedText>
          Mobile now connects to that backend instead of trying to host its own
          auth API or schema.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Auth server</ThemedText>
        <ThemedText type="defaultSemiBold">{authBaseURL}</ThemedText>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Session check</ThemedText>

        {loading ? <ActivityIndicator /> : null}
        {!loading && error ? <ThemedText>{error}</ThemedText> : null}
        {!loading && !error && session?.userEmail ? (
          <ThemedText>
            Signed in as{" "}
            <ThemedText type="defaultSemiBold">{session.userEmail}</ThemedText>
          </ThemedText>
        ) : null}
        {!loading && !error && !session?.userEmail ? (
          <ThemedText>
            No active session yet. This is the expected starting state before
            sign-in is added.
          </ThemedText>
        ) : null}
        {!loading && !error && session?.sessionId ? (
          <ThemedText>Session id: {session.sessionId}</ThemedText>
        ) : null}

        <Pressable onPress={() => void refreshSession()} style={styles.button}>
          <ThemedText type="defaultSemiBold" style={styles.buttonText}>
            Refresh session
          </ThemedText>
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    gap: 12,
  },
  section: {
    gap: 10,
    marginBottom: 12,
  },
  headerImage: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  button: {
    alignItems: "center",
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    width: 180,
  },
  buttonText: {
    lineHeight: 20,
  },
});
