import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { usePrivy, useLoginWithEmail } from "@privy-io/expo";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors from "../configs/Colors";

export const PrivyLoginButton: React.FC = () => {
  const { isReady, user, logout } = usePrivy();
  const { sendCode, loginWithCode } = useLoginWithEmail();

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSendCode = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address");
      return;
    }

    setIsLoading(true);
    try {
      await sendCode({ email });
      setCodeSent(true);
      Alert.alert("Success", "Check your email for the verification code!");
    } catch (error) {
      Alert.alert("Login Error", "Failed to send verification code");
      console.error("Privy send code error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginWithCode = async () => {
    if (!code) {
      Alert.alert("Error", "Please enter the verification code");
      return;
    }

    setIsLoading(true);
    try {
      await loginWithCode({ code, email });
      Alert.alert("Success", "Successfully logged in!");
      // Reset form
      setEmail("");
      setCode("");
      setCodeSent(false);
    } catch (error) {
      Alert.alert("Login Error", "Invalid verification code");
      console.error("Privy login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEmail("");
    setCode("");
    setCodeSent(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      Alert.alert("Logout Error", "Failed to logout");
      console.error("Privy logout error:", error);
    }
  };

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading Privy...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.loginForm}>
        <Text style={styles.loginTitle}>Sign In with Privy</Text>

        <TextInput
          style={styles.textInput}
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          placeholderTextColor={Colors.placeholderTextColor}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!codeSent}
        />

        {codeSent && (
          <TextInput
            style={styles.textInput}
            value={code}
            onChangeText={setCode}
            placeholder="Enter verification code"
            placeholderTextColor={Colors.placeholderTextColor}
            keyboardType="number-pad"
          />
        )}

        <View style={styles.buttonContainer}>
          {!codeSent ? (
            <TouchableOpacity
              style={[styles.loginButton, isLoading && styles.disabledButton]}
              onPress={handleSendCode}
              disabled={isLoading}
            >
              <Icon name="email" size={20} color={Colors.white} />
              <Text style={styles.loginText}>
                {isLoading ? "Sending..." : "Send Code"}
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.codeButtonsContainer}>
              <TouchableOpacity
                style={[styles.loginButton, isLoading && styles.disabledButton]}
                onPress={handleLoginWithCode}
                disabled={isLoading}
              >
                <Icon name="login" size={20} color={Colors.white} />
                <Text style={styles.loginText}>
                  {isLoading ? "Logging in..." : "Login"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resetButton}
                onPress={resetForm}
                disabled={isLoading}
              >
                <Text style={styles.resetText}>Reset</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.authenticatedContainer}>
      <View style={styles.userInfo}>
        <Icon name="check-circle" size={20} color={Colors.success} />
        <Text style={styles.userText}>
          {user?.id?.slice(0, 12) + "..." || "Authenticated"}
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Icon name="logout" size={16} color={Colors.white} />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    padding: 16,
    alignItems: "center",
  },
  loadingText: {
    fontSize: 14,
    color: Colors.lightFont,
  },
  loginForm: {
    padding: 16,
    gap: 16,
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.primaryFont,
    textAlign: "center",
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.lightBorder,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: Colors.primaryFont,
  },
  buttonContainer: {
    marginTop: 8,
  },
  codeButtonsContainer: {
    gap: 12,
  },
  loginButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primaryBg,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
  },
  resetButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  resetText: {
    fontSize: 14,
    color: Colors.primaryBg,
    textDecorationLine: "underline",
  },
  authenticatedContainer: {
    gap: 12,
    padding: 16,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
  },
  userText: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.primaryFont,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.danger,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    gap: 4,
    alignSelf: "flex-start",
  },
  logoutText: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.white,
  },
});

export default PrivyLoginButton;
