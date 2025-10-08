import React, { useState, useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar, useColorScheme, View, StyleSheet } from "react-native";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";
import * as SplashScreen from "expo-splash-screen";
import { PrivyProvider } from "@privy-io/expo";
import Navigation from "./src/navigation/Navigation";
import SplashScreenComponent from "./src/components/SplashScreen";
import Colors from "./src/configs/Colors";

import "react-native-gesture-handler";
import { WalletProvider } from "./src/contexts/WalletContext";
import { QueryProvider } from "./src/contexts/QueryProvider";
import { Configs } from "./src/configs/Configs";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

function App() {
  const isDarkMode = useColorScheme() === "dark";
  const [isSplashVisible, setIsSplashVisible] = useState(true);

  const handleSplashFinish = () => {
    setIsSplashVisible(false);
  };

  if (isSplashVisible) {
    return <SplashScreenComponent onFinish={handleSplashFinish} />;
  }

  return (
    <PrivyProvider
      appId={Configs.PRIVY_APP_ID}
      clientId={Configs.PRIVY_CLIENT_ID}
    >
      <QueryProvider>
        <WalletProvider>
          <SafeAreaProvider
            initialMetrics={initialWindowMetrics}
            style={styles.safeAreaProvider}
          >
            <StatusBar
              barStyle="light-content"
              backgroundColor={Colors.statusBar2}
              translucent={false}
            />
            <View style={styles.navigationContainer}>
              <NavigationContainer>
                <Navigation />
              </NavigationContainer>
            </View>
          </SafeAreaProvider>
        </WalletProvider>
      </QueryProvider>
    </PrivyProvider>
  );
}

const styles = StyleSheet.create({
  safeAreaProvider: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  navigationContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
});

export default App;
