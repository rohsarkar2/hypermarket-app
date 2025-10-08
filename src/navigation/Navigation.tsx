import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import {
  CardStyleInterpolators,
  createStackNavigator,
} from "@react-navigation/stack";
import { DrawerParamList, RootStackParamList } from "./NaviagtionTypes";
import HomeScreen from "../screens/Home";
import AccountScreen from "../screens/Account";
import CategoryScreen from "../screens/Category";
import ProductDetailsScreen from "../screens/ProductDetails";
import CustomDrawerContent from "./CustomDrawerContent";
import Colors from "../configs/Colors";

const Drawer = createDrawerNavigator<DrawerParamList>();
const Stack = createStackNavigator<RootStackParamList>();

// Drawer Navigator Component
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: "#fff",
          width: 280,
        },
        drawerActiveTintColor: Colors.primaryBg,
        drawerInactiveTintColor: "#666",
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: "600",
        },
        drawerItemStyle: {
          marginVertical: 4,
        },
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerLabel: "Home",
          drawerIcon: ({ focused, color }) => (
            <Text style={{ color, fontSize: 16 }}>🏠</Text>
          ),
        }}
      />
      <Drawer.Screen
        name="Account"
        component={AccountScreen}
        options={{
          drawerLabel: "Account",
          drawerIcon: ({ focused, color }) => (
            <Text style={{ color, fontSize: 16 }}>👤</Text>
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

// Main Navigation Component
const Navigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="DrawerTab"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
        presentation: "transparentModal",
        detachPreviousScreen: true,
        cardShadowEnabled: false,
        cardOverlayEnabled: false,
        cardStyle: { backgroundColor: "transparent" },
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}
    >
      <Stack.Screen
        name="DrawerTab"
        component={DrawerNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default Navigation;

const styles = StyleSheet.create({});
