import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import BecomeSellerSvg from "../assets/images/promo-cards/become-seller.svg";
import BecomeAffiliateSvg from "../assets/images/promo-cards/become-affiliate.svg";
import Colors from "../configs/Colors";

export const PromoCards: React.FC = () => {
  const handleBecomeSellerPress = () => {
    Alert.alert("Become a Seller", "Ready to start selling on our platform?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Learn More",
        onPress: () => {
          // In a real app, this would open the seller dashboard URL
          // Linking.openURL('https://seller-dashboard-url.com');
          Alert.alert("Info", "This would open the seller registration page");
        },
      },
    ]);
  };

  const handleAffiliatePress = () => {
    Alert.alert(
      "Become an Affiliate",
      "Earn commissions by referring customers!",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Join Now",
          onPress: () => {
            // In a real app, this would navigate to affiliate page
            Alert.alert("Info", "This would open the affiliate program page");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Become a Seller Card */}
      <View
        style={styles.promoCard}
        // onPress={handleBecomeSellerPress}
        // activeOpacity={0.8}
      >
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Become a Seller</Text>
            <Text style={styles.cardDescription}>
              Sell goods, services,{"\n"}memberships and more
            </Text>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={handleBecomeSellerPress}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Sell on Sendit</Text>
              <Icon name="arrow-forward" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
          {/* <BecomeSellerSvg width={80} height={80} style={styles.cardImage} /> */}
        </View>
      </View>

      {/* Become an Affiliate Card */}
      <View
        style={styles.promoCard}
        // onPress={handleAffiliatePress}
        // activeOpacity={0.8}
      >
        <View style={styles.cardContent}>
          <View style={styles.textContainer}>
            <Text style={styles.cardTitle}>Become an Affiliate</Text>
            <Text style={styles.cardDescription}>
              Earn commissions for{"\n"}product referrals
            </Text>
            <TouchableOpacity
              style={styles.buttonContainer}
              onPress={handleAffiliatePress}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Earn as Affiliate</Text>
              <Icon name="arrow-forward" size={16} color={Colors.white} />
            </TouchableOpacity>
          </View>
          {/* <BecomeAffiliateSvg width={80} height={80} style={styles.cardImage} /> */}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 24,
    backgroundColor: Colors.white,
    gap: 16,
  },
  promoCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    ...Platform.select({
      android: {
        elevation: 3,
      },
      ios: {
        shadowColor: Colors.shadowColor,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 1,
        shadowRadius: 2,
      },
    }),
    marginBottom: 16,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  textContainer: {
    flex: 1,
    paddingRight: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.primaryFont,
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.lightFont,
    lineHeight: 20,
    marginBottom: 16,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primaryBg,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.white,
    marginRight: 8,
  },
  cardImage: {
    width: 80,
    height: 80,
  },
});

export default PromoCards;
