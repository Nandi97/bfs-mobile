import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const authBaseURL = process.env.EXPO_PUBLIC_AUTH_URL;

if (!authBaseURL) {
  throw new Error("EXPO_PUBLIC_AUTH_URL is not set");
}

const appSchemeConfig = Constants.expoConfig?.scheme;
const appScheme = Array.isArray(appSchemeConfig)
  ? appSchemeConfig[0]
  : appSchemeConfig ?? "mobile";

export const authClient = createAuthClient({
  baseURL: authBaseURL,
  plugins: [
    expoClient({
      scheme: appScheme,
      storagePrefix: "bfs",
      storage: SecureStore,
    }),
  ],
});

export { authBaseURL };
