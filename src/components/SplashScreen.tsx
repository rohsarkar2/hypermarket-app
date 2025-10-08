import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions, StatusBar, Image } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import Colors from "../configs/Colors";

const { width, height } = Dimensions.get("window");

interface SplashScreenComponentProps {
  onFinish: () => void;
}

const SplashScreenComponent: React.FC<SplashScreenComponentProps> = ({
  onFinish,
}) => {
  useEffect(() => {
    // Hide the native splash screen after a delay
    const hideSplash = async () => {
      await SplashScreen.hideAsync();
    };

    // Show our custom splash screen for 2.5 seconds
    const timer = setTimeout(() => {
      hideSplash();
      onFinish();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.white} barStyle="dark-content" />
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: "center",
    alignItems: "center",
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 200,
    height: 200,
  },
});

export default SplashScreenComponent;
