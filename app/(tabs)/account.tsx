import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AccountScreen() {
  const menuItems = [
    {
      icon: "lock-closed-outline",
      iconType: "Ionicons",
      label: "Change password",
      color: "#10b981",
      onPress: () => console.log("Change password pressed"),
    },
    {
      icon: "crown-outline",
      iconType: "MaterialCommunityIcons",
      label: "Go premium",
      color: "#f43f5e",
      onPress: () => console.log("Go premium pressed"),
    },
    {
      icon: "star",
      iconType: "Feather",
      label: "Rating",
      color: "#f59e0b",
      onPress: () => console.log("Rating pressed"),
    },
    {
      icon: "message-circle",
      iconType: "Feather",
      label: "Feedback",
      color: "#3b82f6",
      onPress: () => console.log("Feedback pressed"),
    },
    {
      icon: "help-circle-outline",
      iconType: "Ionicons",
      label: "Help",
      color: "#ef4444",
      onPress: () => console.log("Help pressed"),
    },
    {
      icon: "log-out-outline",
      iconType: "Ionicons",
      label: "Logout",
      color: "#ef4444",
      onPress: () => console.log("Logout pressed"),
    },
  ];

  const renderIcon = (item: any) => {
    const iconProps = {
      name: item.icon,
      size: 24,
      color: item.color,
    };

    switch (item.iconType) {
      case "Ionicons":
        return <Ionicons {...iconProps} />;
      case "MaterialCommunityIcons":
        return <MaterialCommunityIcons {...iconProps} />;
      case "Feather":
        return <Feather {...iconProps} />;
      default:
        return <Ionicons {...iconProps} />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView className="">
        {/* Profile Info */}
        <View className="items-center py-8 bg-white mb-4 mx-4 rounded-xl overflow-hidden mt-4">
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
            }}
            className="w-24 h-24 rounded-full mb-4"
          />
          <Text className="text-2xl font-semibold text-gray-800 mb-1">
            Jane Cooper
          </Text>
          <Text className="text-sm text-gray-500">janeyoung567@gmail.com</Text>
        </View>

        {/* Menu Items */}
        <View className="bg-white mx-4 rounded-xl overflow-hidden">
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              className={`flex-row items-center justify-between px-4 py-4 ${
                index !== menuItems.length - 1 ? "border-b border-gray-100" : ""
              }`}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View className="flex-row items-center gap-4">
                {renderIcon(item)}
                <Text className="text-base font-medium text-gray-800">
                  {item.label}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
