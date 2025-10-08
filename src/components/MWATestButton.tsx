import React from "react";
import { TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { useWallet } from "../contexts/WalletContext";
import Colors from "../configs/Colors";

interface MWATestButtonProps {
  onPress?: () => void;
}

const MWATestButton: React.FC<MWATestButtonProps> = ({ onPress }) => {
  const { isConnected, publicKey, connect, disconnect, signMessage } =
    useWallet();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else if (isConnected) {
      handleSignTest();
    } else {
      connect();
    }
  };

  const handleSignTest = async () => {
    if (!isConnected || !publicKey) {
      Alert.alert("Error", "Wallet not connected");
      return;
    }

    Alert.alert(
      "Test Message Signing",
      "Would you like to sign a test message?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign",
          onPress: async () => {
            const testMessage = `Hello from Sendit Markets! Time: ${new Date().toISOString()}`;
            const signature = await signMessage(testMessage);

            if (signature) {
              Alert.alert(
                "Message Signed Successfully!",
                `Message: ${testMessage}\n\nSignature: ${signature.slice(
                  0,
                  20
                )}...`,
                [{ text: "OK" }]
              );
            }
          },
        },
      ]
    );
  };

  const handleDisconnect = () => {
    Alert.alert(
      "Disconnect Wallet",
      "Are you sure you want to disconnect your wallet?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Disconnect", onPress: disconnect, style: "destructive" },
      ]
    );
  };

  return (
    <>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>
          {isConnected ? "Test Sign Message" : "Connect MWA Wallet"}
        </Text>
      </TouchableOpacity>

      {isConnected && publicKey && (
        <>
          <Text style={styles.walletInfo}>
            Connected: {publicKey.slice(0, 8)}...{publicKey.slice(-8)}
          </Text>
          <TouchableOpacity
            style={styles.disconnectButton}
            onPress={handleDisconnect}
          >
            <Text style={styles.disconnectText}>Disconnect Wallet</Text>
          </TouchableOpacity>
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primaryBg,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  walletInfo: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 5,
  },
  disconnectButton: {
    backgroundColor: "#ff6b6b",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginTop: 5,
  },
  disconnectText: {
    color: "white",
    fontSize: 14,
    textAlign: "center",
  },
});

export default MWATestButton;
