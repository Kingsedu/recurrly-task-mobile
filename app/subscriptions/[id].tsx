import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function SubscriptionsDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <SafeAreaView>
      <Text>Subscription Details: {id} </Text>
      <Link href="/">Go back</Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({});
