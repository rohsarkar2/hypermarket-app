import React, { useContext } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Image,
  ViewStyle,
  Alert,
} from "react-native";
import { CompositeNavigationProp } from "@react-navigation/native";
import { useNavigation, useRoute } from "@react-navigation/native";
import Icon from "react-native-vector-icons/Ionicons";
import AntIcon from "react-native-vector-icons/AntDesign";
import Colors from "../configs/Colors";
import SenditWhiteLogo from "../assets/images/sendit-white.svg";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import {
  DrawerParamList,
  RootStackParamList,
} from "../navigation/NaviagtionTypes";
import { StackNavigationProp } from "@react-navigation/stack";
import { useWallet } from "../contexts/WalletContext";

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    height: 50,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: Colors.primaryBg,
  },
  headerLeft: {
    width: "12%",
    height: "100%",
    alignItems: "flex-start",
    justifyContent: "flex-end",
  },
  headerMiddle: {
    width: "58%",
    height: "100%",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  headerRight: {
    width: "30%",
    height: "100%",
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  homeHeaderMiddle: {
    flex: 1,
    height: "100%",
    alignItems: "flex-start",
    justifyContent: "center",
  },
  titleContainer: {
    flex: 1,
    height: "100%",
    alignItems: "flex-start",
    justifyContent: "center",
    marginLeft: 8,
  },
  title: {
    fontFamily: "Roboto-Regular",
    fontWeight: "400",
    fontSize: 20,
    color: Colors.white,
    lineHeight: 24,
    marginBottom: 3,
  },
  badge: {
    position: "absolute",
    top: -2,
    right: 0,
    height: 16,
    width: 16,
    padding: 2,
    backgroundColor: "red",
    borderRadius: 100,
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: "Roboto-Medium",
    fontWeight: "500",
    fontSize: 9,
    color: Colors.white,
    textAlign: "center",
  },
  wishlistBadge: {
    position: "absolute",
    bottom: -2,
    right: 0,
    height: 16,
    width: 16,
    padding: 2,
    backgroundColor: "red",
    borderRadius: 100,
    justifyContent: "center",
  },
  signInButton: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
  },
  signInText: {
    color: Colors.primaryBg,
    fontSize: 14,
    fontWeight: "600",
  },
  logo: {
    width: 100,
    height: 35,
  },
});

type Props = {
  title?: string;
  style?: ViewStyle;
  onBackAction?: () => void;
};

const Header: React.FC<Props> = (props) => {
  const navigation: CompositeNavigationProp<
    StackNavigationProp<RootStackParamList>,
    DrawerNavigationProp<DrawerParamList>
  > = useNavigation();
  const route = useRoute();
  const { isConnected, connect } = useWallet();

  const canGoBack: boolean = !["Home", "Account"].includes(route.name);

  const gotoBack = () => (canGoBack ? navigation.goBack() : undefined);

  const handleSignIn = () => {
    connect();
  };

  return (
    <View style={[styles.container, props.style]}>
      <TouchableOpacity
        activeOpacity={0.5}
        style={[
          styles.headerLeft,
          { paddingLeft: 5, justifyContent: "center" },
        ]}
        onPress={
          canGoBack
            ? props.onBackAction
              ? props.onBackAction
              : gotoBack
            : () => navigation.openDrawer()
        }
      >
        {canGoBack ? (
          <Icon name="chevron-back" size={24} color={Colors.white} />
        ) : (
          <Icon name="menu" size={24} color={Colors.white} />
        )}
      </TouchableOpacity>

      {route.name === "Home" ? (
        <View style={styles.homeHeaderMiddle}>
          {/* <SenditWhiteLogo
            width={100}
            height={35}
            style={{
              marginLeft: 8,
            }}
          /> */}
          <Image
            source={require("../assets/images/sendit-white.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
      ) : (
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
            {props.title || route.name}
          </Text>
        </View>
      )}

      <View
        style={[
          styles.headerRight,
          { alignItems: "center", justifyContent: "flex-end" },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.5}
          style={{ padding: 6, marginHorizontal: 2 }}
        >
          <Icon name="search" size={24} color={Colors.white} />
        </TouchableOpacity>

        {!isConnected ? (
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.signInButton}
            onPress={handleSignIn}
          >
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
        ) : route.name !== "Cart" ? (
          <>
            <TouchableOpacity
              activeOpacity={0.5}
              style={{ padding: 6, marginHorizontal: 2 }}
            >
              <AntIcon name="shoppingcart" size={24} color={Colors.white} />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.5}
              style={{ padding: 6, marginHorizontal: 2 }}
            >
              <Icon name="notifications" size={24} color={Colors.white} />
            </TouchableOpacity>
          </>
        ) : null}
      </View>
    </View>
  );
};

export default Header;
