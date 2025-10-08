import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { DrawerParamList } from "../navigation/NaviagtionTypes";
import Container from "../components/Container";
import WhiteContainer from "../components/WhiteContainer";
import Header from "../components/Header";

type AccountScreenNavigationProp = DrawerNavigationProp<
  DrawerParamList,
  "Account"
>;

interface Props {
  navigation: AccountScreenNavigationProp;
}

const AccountScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <Container>
      <Header title="Account" />
      <WhiteContainer>
        <View style={styles.content}>
          <View style={styles.profileSection}>
            <Text style={styles.profileName}>John Doe</Text>
            <Text style={styles.profileEmail}>john.doe@example.com</Text>
          </View>

          <View style={styles.menuSection}>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>Profile Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>Order History</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>Payment Methods</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>Notifications</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>Help & Support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.menuItem, styles.logoutButton]}>
              <Text style={[styles.menuItemText, styles.logoutText]}>
                Logout
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </WhiteContainer>
    </Container>
  );
};

export default AccountScreen;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingVertical: 16,
  },
  profileSection: {
    alignItems: "center",
    paddingVertical: 32,
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
    // marginBottom: 24,
  },
  profileName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  profileEmail: {
    fontSize: 16,
    color: "#666",
  },
  menuSection: {
    flex: 1,
  },
  menuItem: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f3f4",
  },
  menuItemText: {
    fontSize: 16,
    color: "#333",
  },
  logoutButton: {
    marginTop: 32,
    backgroundColor: "#fff5f5",
    borderWidth: 1,
    borderColor: "#feb2b2",
    borderRadius: 8,
  },
  logoutText: {
    color: "#e53e3e",
    fontWeight: "600",
  },
});
