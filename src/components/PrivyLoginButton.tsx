import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { usePrivy, useLoginWithSiws } from "@privy-io/expo";
import { Buffer } from "buffer";
import Colors from "../configs/Colors";

interface PrivyLoginButtonProps {
  onLoginSuccess?: (user: any, mwaResult?: any) => void;
  onLoginError?: (error: any) => void;
}

// Check if we're running in Expo Go (where MWA won't work)
const isMWAAvailable = () => {
  // Check if we're running in Expo Go environment
  // In Expo Go, Constants.executionEnvironment is 'storeClient'
  // In development builds, it's 'standalone' or undefined
  try {
    const Constants = require("expo-constants");
    const isExpoGo = Constants.executionEnvironment === "storeClient";
    return !isExpoGo;
  } catch (error) {
    // If expo-constants is not available, assume we can try MWA
    return true;
  }
};

const PrivyLoginButton: React.FC<PrivyLoginButtonProps> = ({
  onLoginSuccess,
  onLoginError,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const { user, logout } = usePrivy();
  const { generateMessage, login } = useLoginWithSiws();
  const isLoggedIn = !!user;

  const handleLogin = async () => {
    if (isLoggedIn) {
      handleLogout();
      return;
    }

    setIsLoading(true);

    try {
      if (isMWAAvailable()) {
        // Use MWA + Privy integration when available (development build)
        await handleMWAPrivyLogin();
      } else {
        // Fallback for Expo Go or when MWA is not available
        Alert.alert(
          "MWA Not Available",
          "Mobile Wallet Adapter is not available in Expo Go. Please use a development build for full functionality.",
          [{ text: "OK" }]
        );
      }
    } catch (error: any) {
      console.error("Login error:", error);
      onLoginError?.(error);

      let errorMessage = "Login failed. Please try again.";
      if (error?.message?.includes("User rejected")) {
        errorMessage = "Login cancelled by user.";
      } else if (error?.message?.includes("No wallet found")) {
        errorMessage =
          "No Solana wallet found. Please install a compatible wallet app.";
      }

      Alert.alert("Login Failed", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMWAPrivyLogin = async () => {
    // Dynamic import to avoid loading MWA in Expo Go
    const { transact } = await import(
      "@solana-mobile/mobile-wallet-adapter-protocol-web3js"
    );

    const result = await transact(async (wallet: any) => {
      // 1. Create a MWA session
      const authorizationResult = await wallet.authorize({
        chain: "mainnet-beta",
        identity: {
          name: "Sendit Markets",
          uri: "https://senditmarkets.com",
          icon: "https://senditmarkets.com/icon.png",
        },
      });

      const desiredAccount = authorizationResult.accounts[0];
      console.log("MWA Authorization successful:", desiredAccount.address);

      // 2. Generate a Privy SIWS message for the wallet address
      const siwsMessage = await generateMessage({
        wallet: { address: desiredAccount.address },
        from: {
          domain: "senditmarkets.com",
          uri: "https://senditmarkets.com",
        },
      });

      console.log("SIWS Message generated:", siwsMessage.message);

      // 3. Convert the SIWS message to Uint8Array for signing
      const encodedSiwsMessage = new TextEncoder().encode(siwsMessage.message);

      // 4. Request user to sign the SIWS message with their wallet
      const [signatureBytes] = await wallet.signMessages({
        addresses: [desiredAccount.address],
        payloads: [encodedSiwsMessage],
      });

      const signatureBase64 = Buffer.from(signatureBytes).toString("base64");

      // 5. Authenticate with Privy using the signed message
      const user = await login({
        signature: signatureBase64,
        message: siwsMessage.message,
      });

      console.log("Privy login successful:", user.id);
      return { mwaResult: authorizationResult, user };
    });

    // Success!
    const connectedAddress = result.mwaResult.accounts[0].address;
    Alert.alert(
      "Login Successful!",
      `Connected to wallet: ${connectedAddress.slice(
        0,
        8
      )}...${connectedAddress.slice(-8)}\nPrivy User ID: ${result.user.id}`,
      [{ text: "OK" }]
    );

    onLoginSuccess?.(result.user, result.mwaResult);
  };

  const handleLogout = async () => {
    try {
      await logout();
      Alert.alert("Success", "Logged out successfully!");
    } catch (error) {
      console.error("Logout error:", error);
      Alert.alert("Error", "Failed to logout");
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        isLoggedIn ? styles.logoutButton : styles.loginButton,
      ]}
      onPress={handleLogin}
      disabled={isLoading}
    >
      {isLoading ? (
        <ActivityIndicator color="white" size="small" />
      ) : (
        <>
          <Text style={styles.buttonText}>
            {isLoggedIn ? "Logout from Privy" : "Login with MWA + Privy"}
          </Text>
          {isLoggedIn && user && (
            <Text style={styles.userInfo}>User: {user.id || "Unknown"}</Text>
          )}
          {!isMWAAvailable() && (
            <Text style={styles.warningText}>(MWA requires dev build)</Text>
          )}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
    minHeight: 48,
  },
  loginButton: {
    backgroundColor: Colors.primary,
  },
  logoutButton: {
    backgroundColor: "#ff4444",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  userInfo: {
    color: "white",
    fontSize: 12,
    marginTop: 4,
    opacity: 0.8,
  },
  warningText: {
    color: "white",
    fontSize: 10,
    marginTop: 2,
    opacity: 0.7,
    fontStyle: "italic",
  },
});

export default PrivyLoginButton;
