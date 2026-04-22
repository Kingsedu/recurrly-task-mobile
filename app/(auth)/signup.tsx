import { Link } from "expo-router";
import { styled } from "nativewind";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
export default function SignUp() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>signUp</Text>
      <Link href="/(auth)/signin">Login</Link>
      <Link href="/">go back</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
