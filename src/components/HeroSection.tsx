import React from "react";
import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import HeroSvg from "../assets/images/hero.svg";
import Colors from "../configs/Colors";
import Constant from "../configs/Constant";

const { width } = Dimensions.get("window");

interface HeroSectionProps {
  products?: any[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ products = [] }) => {
  return (
    <View style={styles.container}>
      <View style={styles.backgroundContainer}>
        {/* <HeroSvg width={width - 32} height={300} style={styles.backgroundSvg} /> */}
        <Image
          source={require("../../assets/icon.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.welcomeText}>Welcome to the</Text>
            <View style={styles.brandContainer}>
              <Text style={styles.brandText}>Internet's </Text>
              <Text style={styles.brandHighlight}>Digital Mall.</Text>
            </View>
          </View>

          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>
              Shop 1000+ tools, content, communities
            </Text>
            <Text style={styles.descriptionText}>and many more things!</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 300,
    borderRadius: 20,
    overflow: "hidden",
    // marginHorizontal: 16,
  },
  backgroundContainer: {
    flex: 1,
    position: "relative",
  },
  backgroundSvg: {
    position: "absolute",
    top: 0,
    left: 0,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(242, 248, 245, 0.9)",
    width: "100%",
    position: "absolute",
    height: "100%",
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "600",
    color: Colors.primaryFont,
    textAlign: "center",
    marginBottom: 8,
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  brandText: {
    fontSize: 28,
    fontWeight: "600",
    color: Colors.primaryFont,
  },
  brandHighlight: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.primaryBg,
  },
  descriptionContainer: {
    alignItems: "center",
  },
  descriptionText: {
    fontSize: 16,
    color: Colors.lightFont,
    fontFamily: "Roboto-Regular",
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 24,
  },
  logo: {
    width: Constant.WINDOW_WIDTH - 32,
    height: 300,
  },
});

export default HeroSection;
