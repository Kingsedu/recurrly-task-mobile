import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SignUp() {
  return (
    <SafeAreaView>
      <Text>signUp</Text>
      <Link href="/(auth)/signin">Login</Link>
      <Link href="/">go back</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
