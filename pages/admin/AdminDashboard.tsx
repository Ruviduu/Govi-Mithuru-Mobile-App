import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import { Platform, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

// Import your screens
import AddFoodView from "./adminPage/AddFoodView";
import AdminHome from "./adminPage/AdminHome";
import AdminMessageView from "./adminPage/AdminMessageView";
import AdminProfile from "./adminPage/AdminProfile";

const Tab = createBottomTabNavigator();

export default function AdminDashboard() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        
        headerShown: false, // no header
        tabBarShowLabel: true, // hide text labels
        tabBarActiveTintColor: "#27ae60",
        tabBarInactiveTintColor: "#888",
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = "home-outline";

          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "Product":
              iconName = focused ? "pricetag" : "pricetag-outline";
              break;
            case "Messages":
              iconName = focused ? "mail" : "mail-outline";
              break;
            case "Settings":
              iconName = focused ? "settings" : "settings-outline";
              break;
          }

          return <Icon name={iconName} size={28} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={AdminHome} />
      <Tab.Screen name="Product" component={AddFoodView} />
      <Tab.Screen name="Messages" component={AdminMessageView} />
      <Tab.Screen name="Settings" component={AdminProfile} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 15,
    left: 15,
    right: 15,
    height: 65,
    borderRadius: 25,
     backgroundColor: "#AAFF99",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: Platform.OS === "ios" ? 20 : 0, // safe padding for iOS
  },
});
