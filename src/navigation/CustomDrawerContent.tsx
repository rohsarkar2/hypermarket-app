import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { useWallet } from "../contexts/WalletContext";
import Colors from "../configs/Colors";
import Icon from "react-native-vector-icons/Ionicons";
import SenditLogo from "../assets/images/sendit.svg";

const CustomDrawerContent: React.FC<DrawerContentComponentProps> = (props) => {
  const { isConnected, connect, disconnect, publicKey } = useWallet();

  const handleWalletAction = () => {
    if (isConnected) {
      disconnect();
    } else {
      connect();
    }
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props} style={styles.scrollView}>
        <View style={styles.drawerHeader}>
          <Image
            source={require("../assets/images/sendit.png")}
            style={{ marginLeft: 8, width: 100, height: 35 }}
            resizeMode="contain"
          />
        </View>

        <View style={styles.drawerItems}>
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>

      <View style={styles.drawerFooter}>
        <TouchableOpacity
          style={[
            styles.walletButton,
            isConnected ? styles.disconnectButton : styles.connectButton,
          ]}
          onPress={handleWalletAction}
        >
          <Icon
            name={isConnected ? "log-out-outline" : "wallet-outline"}
            size={20}
            color={isConnected ? Colors.danger : Colors.white}
          />
          <Text
            style={[
              styles.walletButtonText,
              isConnected ? styles.disconnectText : styles.connectText,
            ]}
          >
            {isConnected ? "Disconnect Wallet" : "Sign In"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    flex: 1,
  },
  drawerHeader: {
    paddingTop: 12,
    // paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    marginBottom: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.primary,
    marginBottom: 10,
  },
  walletInfo: {
    marginTop: 8,
  },
  walletLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
  },
  walletAddress: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primary,
  },
  drawerItems: {
    flex: 1,
  },
  drawerFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  walletButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 10,
  },
  connectButton: {
    backgroundColor: Colors.primary,
  },
  disconnectButton: {
    backgroundColor: "#f8f8f8",
    borderWidth: 1,
    borderColor: Colors.danger,
  },
  walletButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: "600",
  },
  connectText: {
    color: Colors.white,
  },
  disconnectText: {
    color: Colors.danger,
  },
});

export default CustomDrawerContent;
