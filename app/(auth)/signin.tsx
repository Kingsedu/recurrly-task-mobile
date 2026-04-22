import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SignIn() {
  return (
    <SafeAreaView>
      <Text>signin</Text>
      <Link href="/(auth)/signup">create Account</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
