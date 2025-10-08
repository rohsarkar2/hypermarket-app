import React, { useState, useRef } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Modal,
  View,
} from "react-native";
import { WebView } from "react-native-webview";
import Colors from "../configs/Colors";
import { Configs } from "../configs/Configs";

interface WebPrivyLoginButtonProps {
  onLoginSuccess?: (user: any) => void;
  onLoginError?: (error: any) => void;
}

const WebPrivyLoginButton: React.FC<WebPrivyLoginButtonProps> = ({
  onLoginSuccess,
  onLoginError,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [showWebView, setShowWebView] = useState(false);
  const webViewRef = useRef<WebView>(null);

  const privyAppId = Configs.PRIVY_APP_ID; // Replace with your actual Privy app ID

  // HTML page that handles Privy authentication
  const privyAuthHTML = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Privy Login</title>
        <script src="https://auth.privy.io/js/privy-auth.js"></script>
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                padding: 20px;
                margin: 0;
                background-color: #f5f5f5;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
            }
            .container {
                background: white;
                padding: 30px;
                border-radius: 12px;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
                text-align: center;
                max-width: 400px;
                width: 100%;
            }
            .title {
                color: #333;
                margin-bottom: 20px;
                font-size: 24px;
                font-weight: 600;
            }
            .subtitle {
                color: #666;
                margin-bottom: 30px;
                font-size: 16px;
            }
            .login-button {
                background: ${Colors.primary};
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 16px;
                font-weight: 500;
                cursor: pointer;
                width: 100%;
                margin-bottom: 10px;
            }
            .login-button:hover {
                background: ${Colors.darkPrimary};
            }
            .cancel-button {
                background: #f0f0f0;
                color: #333;
                border: none;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 16px;
                cursor: pointer;
                width: 100%;
            }
            .status {
                margin-top: 20px;
                font-size: 14px;
                color: #666;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h1 class="title">Sign In</h1>
            <p class="subtitle">Connect your wallet to continue</p>
            <button id="loginButton" class="login-button">Login with Privy</button>
            <button id="cancelButton" class="cancel-button">Cancel</button>
            <div id="status" class="status"></div>
        </div>

        <script>
            let privyClient = null;
            
            document.addEventListener('DOMContentLoaded', async function() {
                try {
                    // Initialize Privy
                    privyClient = new PrivyAuth('${privyAppId}');
                    
                    document.getElementById('loginButton').addEventListener('click', async function() {
                        try {
                            document.getElementById('status').textContent = 'Connecting...';
                            
                            const result = await privyClient.login();
                            
                            // Send success message back to React Native
                            window.ReactNativeWebView?.postMessage(JSON.stringify({
                                type: 'success',
                                user: result.user,
                                token: result.token
                            }));
                            
                        } catch (error) {
                            console.error('Login error:', error);
                            document.getElementById('status').textContent = 'Login failed: ' + error.message;
                            
                            // Send error message back to React Native
                            window.ReactNativeWebView?.postMessage(JSON.stringify({
                                type: 'error',
                                error: error.message
                            }));
                        }
                    });
                    
                    document.getElementById('cancelButton').addEventListener('click', function() {
                        window.ReactNativeWebView?.postMessage(JSON.stringify({
                            type: 'cancel'
                        }));
                    });
                    
                } catch (error) {
                    console.error('Initialization error:', error);
                    document.getElementById('status').textContent = 'Failed to initialize: ' + error.message;
                }
            });
        </script>
    </body>
    </html>
  `;

  const handleLogin = () => {
    setIsLoading(true);
    setShowWebView(true);
  };

  const handleWebViewMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      switch (data.type) {
        case "success":
          setIsLoading(false);
          setShowWebView(false);
          onLoginSuccess?.(data.user);
          Alert.alert("Success", "Successfully logged in with Privy!");
          break;

        case "error":
          setIsLoading(false);
          setShowWebView(false);
          onLoginError?.(new Error(data.error));
          Alert.alert("Error", `Login failed: ${data.error}`);
          break;

        case "cancel":
          setIsLoading(false);
          setShowWebView(false);
          break;
      }
    } catch (error) {
      console.error("Failed to parse WebView message:", error);
      setIsLoading(false);
      setShowWebView(false);
      onLoginError?.(error);
    }
  };

  const handleWebViewError = (error: any) => {
    console.error("WebView error:", error);
    setIsLoading(false);
    setShowWebView(false);
    Alert.alert("Error", "Failed to load authentication page");
    onLoginError?.(error);
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.button, isLoading && styles.buttonDisabled]}
        onPress={handleLogin}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="white" size="small" />
        ) : (
          <Text style={styles.buttonText}>Login with Privy</Text>
        )}
      </TouchableOpacity>

      <Modal
        visible={showWebView}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => {
          setShowWebView(false);
          setIsLoading(false);
        }}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => {
                setShowWebView(false);
                setIsLoading(false);
              }}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <WebView
            ref={webViewRef}
            source={{ html: privyAuthHTML }}
            style={styles.webview}
            onMessage={handleWebViewMessage}
            onError={handleWebViewError}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
          />
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  modalHeader: {
    height: 60,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
    justifyContent: "center",
  },
  closeButtonText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "bold",
  },
  webview: {
    flex: 1,
  },
});

export default WebPrivyLoginButton;
