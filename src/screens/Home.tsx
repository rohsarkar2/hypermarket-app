import { StyleSheet, ScrollView, View, Alert } from "react-native";
import React, { useEffect, useState } from "react";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { CompositeNavigationProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import {
  DrawerParamList,
  RootStackParamList,
} from "../navigation/NaviagtionTypes";
import Container from "../components/Container";
import WhiteContainer from "../components/WhiteContainer";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ExploreCategories from "../components/ExploreCategories";
import TrendingProducts from "../components/TrendingProducts";
import NewArrivals from "../components/NewArrivals";
import TopSold from "../components/TopSold";
import Testimonials from "../components/Testimonials";
import PromoCards from "../components/PromoCards";
import WebPrivyLoginButton from "../components/WebPrivyLoginButton";

type HomeScreenNavigationProp = CompositeNavigationProp<
  DrawerNavigationProp<DrawerParamList, "Home">,
  StackNavigationProp<RootStackParamList>
>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

// Mock data for testing - in a real app, this would come from an API
const mockProducts = [
  {
    id: "1",
    name: "AI Content Generator Pro",
    slug: "ai-content-generator-pro",
    thumbnail_url: "https://via.placeholder.com/300x200",
    seller: { username: "TechCorp" },
    price: 49.99,
    view_count: 1250,
    category: {
      name: "AI Tools",
      slug: "ai-tools",
      background_color: "#3559e9",
      text_color: "#ffffff",
    },
  },
  {
    id: "2",
    name: "E-commerce Template Bundle",
    slug: "ecommerce-template-bundle",
    thumbnail_url: "https://via.placeholder.com/300x200",
    seller: { username: "DesignStudio" },
    price: 29.99,
    view_count: 950,
    category: {
      name: "Templates",
      slug: "templates",
      background_color: "#dcd5ff",
      text_color: "#693ee0",
    },
  },
  {
    id: "3",
    name: "Trading Bot Strategy",
    slug: "trading-bot-strategy",
    thumbnail_url: "https://via.placeholder.com/300x200",
    seller: { username: "TradeMax" },
    price: 199.99,
    view_count: 2100,
    sales: 85,
    category: {
      name: "Trading",
      slug: "trading",
      background_color: "#d0fbe9",
      text_color: "#1a7544",
    },
  },
  {
    id: "4",
    name: "Social Media Marketing Guide",
    slug: "social-media-marketing-guide",
    thumbnail_url: "https://via.placeholder.com/300x200",
    seller: { username: "MarketingPro" },
    price: 19.99,
    sales: 120,
    category: {
      name: "Marketing",
      slug: "marketing",
      background_color: "#a897ff",
      text_color: "#ffffff",
    },
  },
  {
    id: "5",
    name: "Trading Bot Strategy 2",
    slug: "trading-bot-strategy-2",
    thumbnail_url: "https://via.placeholder.com/300x200",
    seller: { username: "TradeMax" },
    price: 199.99,
    view_count: 2100,
    sales: 85,
    category: {
      name: "Trading",
      slug: "trading",
      background_color: "#d0fbe9",
      text_color: "#1a7544",
    },
  },
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [trendingProducts, setTrendingProducts] = useState(mockProducts);
  const [newArrivals, setNewArrivals] = useState(mockProducts);
  const [topSoldProducts, setTopSoldProducts] = useState(mockProducts);

  const handleCategoryPress = (categorySlug: string) => {
    navigation.navigate("Category", { categorySlug });
  };

  const handleProductPress = (productSlug: string) => {
    navigation.navigate("ProductDetails", { productSlug });
  };

  return (
    <Container>
      <Header title="Hypermarket" />
      <WhiteContainer>
        <ScrollView
          style={styles.container}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.testSection}>
            {/* Web-based Privy Authentication - No util.promisify issues */}
            <WebPrivyLoginButton
              onLoginSuccess={(user: any) => {
                console.log("Privy login success:", user);
              }}
              onLoginError={(error: any) => {
                console.error("Privy login error:", error);
              }}
            />
          </View>
          <HeroSection products={newArrivals} />
          <ExploreCategories onCategoryPress={handleCategoryPress} />
          <TrendingProducts
            products={trendingProducts}
            title="Trending Products"
            onProductPress={handleProductPress}
          />
          <NewArrivals
            products={newArrivals}
            title="New Arrivals"
            onProductPress={handleProductPress}
          />
          <TopSold
            products={topSoldProducts}
            title="Top Sold Products"
            onProductPress={handleProductPress}
          />
          {/* </WhiteContainer> */}

          <Testimonials />
          <PromoCards />

          {/* <WhiteContainer> */}
          <NewArrivals
            products={mockProducts.filter(
              (p) => p.category?.slug === "trading"
            )}
            title="Trending in Trading"
            onProductPress={handleProductPress}
          />
          <View style={styles.bottomSpacing} />
        </ScrollView>
      </WhiteContainer>
    </Container>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  testSection: {
    padding: 20,
    backgroundColor: "#f8f9fa",
    marginBottom: 15,
    borderRadius: 8,
  },
  bottomSpacing: {
    height: 40,
  },
});
