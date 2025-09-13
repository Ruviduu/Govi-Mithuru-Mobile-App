import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import ChatScreen from "./CustomePage/ChatScreen";
import CustomerHome from "./CustomePage/CustomerHome";
import CustomerProfile from "./CustomePage/CustomerProfile";
import PricePrediction from "./CustomePage/PricePrediction";

export default function CustomerDash() {
    const Tab = createBottomTabNavigator();

    function HomeScreen() {
        return <CustomerHome />;
    }

    function PredictionScreen() {
        return <PricePrediction />;
    }

    function ProfileScreen() {
        return <CustomerProfile />;
    }

    function MailScreen() {
        return <ChatScreen />;
    }

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarShowLabel: true, // ✅ Always show labels
                tabBarIcon: ({ color, size }) => {
                    let iconName = "home-outline";

                    if (route.name === "Home") iconName = "home-outline";
                    else if (route.name === "Predict") iconName = "analytics-outline";
                    else if (route.name === "Messages") iconName = "mail-outline";
                    else if (route.name === "Profile") iconName = "person-outline";

                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: "#000", // ✅ Dark text for visibility
                tabBarInactiveTintColor: "#555",
                tabBarLabelStyle: {
                    marginBottom: 5,
                    fontSize: 13,
                    fontWeight: "600",
                },
                tabBarStyle: {
                    backgroundColor: "#AAFF99",
                    borderRadius: 20,
                    height: 70,
                    marginHorizontal: 20,
                    marginBottom: 10,
                    paddingBottom: 10, // ✅ Space for labels
                    shadowColor: "#000",
                    shadowOpacity: 0.1,
                    shadowRadius: 10,
                    elevation: 5,
                    position: "absolute",
                    bottom: 10,
                    left: 10,
                    right: 10,
                },
                headerShown: false, // ✅ Hide header
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Predict" component={PredictionScreen} />
            <Tab.Screen name="Messages" component={MailScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
}
