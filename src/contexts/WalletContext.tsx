import React, { createContext, useContext, ReactNode } from "react";
import { Alert } from "react-native";
import { Buffer } from "buffer";
import { useMobileWallet } from "../hooks/useMobileWallet";
import { useAuthorization } from "../hooks/useAuthorization";

interface WalletAccount {
  address: string;
  displayName: string;
  publicKey?: string;
}

interface WalletContextType {
  isConnected: boolean;
  publicKey: string | null;
  walletAccount: WalletAccount | null;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  signMessage: (message: string) => Promise<string | null>;
  isLoading: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const { selectedAccount, isLoading } = useAuthorization();
  const {
    connect: mwaConnect,
    disconnect: mwaDisconnect,
    signMessage: mwaSignMessage,
  } = useMobileWallet();

  const isConnected = selectedAccount !== null;
  const publicKey = selectedAccount?.publicKey.toString() || null;
  const walletAccount: WalletAccount | null = selectedAccount
    ? {
        address: selectedAccount.address,
        displayName: selectedAccount.label || "Phantom Wallet",
        publicKey: selectedAccount.publicKey.toString(),
      }
    : null;

  const connect = async () => {
    try {
      const account = await mwaConnect();

      Alert.alert(
        "Success!",
        `Connected to ${
          account.label || "Phantom Wallet"
        }\n${account.address.slice(0, 8)}...${account.address.slice(-8)}`,
        [{ text: "OK" }]
      );
    } catch (error: any) {
      console.error("Failed to connect wallet:", error);

      const errorMessage = error?.message || "";

      if (
        errorMessage.includes("No wallet found") ||
        errorMessage.includes("APP_NOT_INSTALLED") ||
        errorMessage.includes("Wallet app could not be found")
      ) {
        Alert.alert(
          "Phantom Wallet Not Found",
          "Please install the Phantom wallet app from the App Store or Google Play Store.",
          [{ text: "OK" }]
        );
      } else if (
        errorMessage.includes("USER_DECLINED") ||
        errorMessage.includes("User declined")
      ) {
        Alert.alert(
          "Connection Cancelled",
          "You cancelled the wallet connection.",
          [{ text: "OK" }]
        );
      } else {
        Alert.alert(
          "Connection Error",
          `Could not connect to Phantom wallet.\n\nError: ${errorMessage}`,
          [{ text: "OK" }]
        );
      }
    }
  };

  const disconnect = async () => {
    try {
      await mwaDisconnect();
      console.log("Wallet disconnected");

      Alert.alert(
        "Disconnected",
        "Wallet has been disconnected successfully.",
        [{ text: "OK" }]
      );
    } catch (error) {
      console.error("Error disconnecting wallet:", error);
    }
  };

  const signMessage = async (message: string): Promise<string | null> => {
    if (!selectedAccount || !isConnected) {
      Alert.alert("Error", "No wallet connected");
      return null;
    }

    try {
      console.log("Attempting to sign message...");

      const encodedMessage = new Uint8Array(Buffer.from(message, "utf-8"));
      const signature = await mwaSignMessage(encodedMessage);

      const signatureBase64 = Buffer.from(signature).toString("base64");

      Alert.alert("Success!", "Message signed successfully.", [{ text: "OK" }]);

      return signatureBase64;
    } catch (error: any) {
      console.error("Message signing error:", error);

      const errorMessage = error?.message || "";

      if (
        errorMessage.includes("USER_DECLINED") ||
        errorMessage.includes("User declined")
      ) {
        Alert.alert("Signing Cancelled", "You cancelled the message signing.", [
          { text: "OK" },
        ]);
      } else {
        Alert.alert(
          "Signing Failed",
          `Failed to sign message: ${errorMessage}`,
          [{ text: "OK" }]
        );
      }

      return null;
    }
  };

  return (
    <WalletContext.Provider
      value={{
        isConnected,
        publicKey,
        walletAccount,
        connect,
        disconnect,
        signMessage,
        isLoading,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = (): WalletContextType => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
