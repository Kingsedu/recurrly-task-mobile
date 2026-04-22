import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
export default function SignIn() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>signin</Text>
      <Link href="/(auth)/signup">create Account</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
