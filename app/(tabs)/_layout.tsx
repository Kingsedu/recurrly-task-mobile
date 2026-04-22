import { tabs } from "@/constants/data";
import { colors, components } from "@/constants/themes";
import clsx from "clsx";
import { Tabs } from "expo-router";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
const TabIcon = ({ focused, icon }: TabIconProps) => {
  return (
    <View className="tabs-icon">
      <View className={clsx("tabs-pill", focused && "tabs-active")}>
        <Image source={icon} className="tabs-glyph" resizeMode="contain" />
      </View>
    </View>
  );
};

const tabBar = components.tabBar;

export default function RootLayoutTabs() {
  const inserts = useSafeAreaInsets();
  console.log(inserts);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          bottom: Math.max(inserts?.bottom, tabBar.horizontalInset),
          height: tabBar.height,
          marginHorizontal: tabBar.horizontalInset,
          borderRadius: tabBar.radius,
          backgroundColor: colors.primary,
        },
        tabBarItemStyle: {
          paddingVertical: tabBar.height / 2 - tabBar.iconFrame / 1.6,
        },
        tabBarIconStyle: {
          width: tabBar.iconFrame,
          height: tabBar.iconFrame,
          alignItems: "center",
        },
      }}
    >
      {tabs.map((properties, index) => (
        <Tabs.Screen
          key={properties.name}
          name={properties.name}
          options={{
            title: properties.title,
            tabBarIcon: ({ focused, color, size }) => (
              <TabIcon focused={focused} icon={properties.icon} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({});

{
  /* <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="insights" options={{ title: "insight" }} />
      <Tabs.Screen name="settings" options={{ title: "settings" }} />
      <Tabs.Screen name="subscription" options={{ title: "subscription" }} />
      <Tabs.Screen
        name="subscriptionDetails"
        options={{ title: "subscriptionDetails" }}
      /> */
}

// import { BlurView } from 'expo-blur';

// <BlurView intensity={50} style={styles.blur}>
//   {/* content */}
// </BlurView>
