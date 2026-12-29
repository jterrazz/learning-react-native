import React from "react";
import { Alert, Button } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import * as Notifications from "expo-notifications";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import registerForNotifications from "./services/push_notifications";
import configureStore from "./store";
import AuthScreen from "./screens/AuthScreen";
import WelcomeScreen from "./screens/WelcomeScreen";
import DeckScreen from "./screens/DeckScreen";
import MapScreen from "./screens/MapScreen";
import SettingsScreen from "./screens/SettingsScreen";
import ReviewScreen from "./screens/ReviewScreen";

const { persistor, store } = configureStore();
const Root = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const Review = createNativeStackNavigator();

function ReviewStack() {
  return (
    <Review.Navigator>
      <Review.Screen
        name="liked"
        component={ReviewScreen}
        options={({ navigation }) => ({
          title: "Review jobs",
          headerRight: () => (
            <Button title="Settings" onPress={() => navigation.navigate("settings")} />
          )
        })}
      />
      <Review.Screen name="settings" component={SettingsScreen} options={{ title: "Settings" }} />
    </Review.Navigator>
  );
}

function tab(title, name) {
  return {
    title,
    tabBarIcon: ({ color, size }) => <MaterialIcons name={name} color={color} size={size} />
  };
}

function MainTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="map" component={MapScreen} options={tab("Map", "my-location")} />
      <Tabs.Screen name="deck" component={DeckScreen} options={tab("Jobs", "description")} />
      <Tabs.Screen name="review" component={ReviewStack} options={tab("Review jobs", "favorite")} />
    </Tabs.Navigator>
  );
}

export default function App() {
  React.useEffect(() => {
    registerForNotifications().catch(() => Alert.alert("Unable to register for notifications"));
    const subscription = Notifications.addNotificationReceivedListener(notification => {
      const { data, body } = notification.request.content;
      const text = data.text || body;
      if (typeof text === "string" && text) Alert.alert("New push notification", text);
    });
    return () => subscription.remove();
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <Root.Navigator screenOptions={{ headerShown: false }}>
            <Root.Screen name="welcome" component={WelcomeScreen} />
            <Root.Screen name="auth" component={AuthScreen} />
            <Root.Screen name="main" component={MainTabs} />
          </Root.Navigator>
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}
