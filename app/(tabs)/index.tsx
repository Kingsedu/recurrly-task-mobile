import { Link } from "expo-router";
import { Text, View } from "react-native";
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onboarding"
        className="mt-4 rounded bg-primary text-white inline-block p-4"
      >
        go to onboarding
      </Link>
      <Link
        href="/(auth)/signin"
        className="mt-4 rounded bg-primary text-white inline-block p-4"
      >
        sign-in
      </Link>
      <Link
        href="/(auth)/signup"
        className="mt-4 rounded bg-primary text-white inline-block p-4"
      >
        sign-up
      </Link>
      <Link
        href={{
          pathname: "/(tabs)/subscriptions/[id]",
          params: { id: "claude" },
        }}
        className="mt-4 rounded bg-primary text-white inline-block p-4"
      >
        {" "}
        Claude Max Subscription
      </Link>
    </View>
  );
}
