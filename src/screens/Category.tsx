import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Container from "../components/Container";
import WhiteContainer from "../components/WhiteContainer";
import Header from "../components/Header";
import { RootStackParamList } from "../navigation/NaviagtionTypes";
import { Category } from "../components/ExploreCategories";

type CategoryScreenRouteProp = RouteProp<RootStackParamList, "Category">;
type CategoryScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Category"
>;

interface Props {
  route: CategoryScreenRouteProp;
  navigation: CategoryScreenNavigationProp;
}

const categories: Category[] = [
  {
    id: "1",
    name: "Marketing Tools",
    slug: "marketing-tools",
    icon: "campaign",
    bgColor: "#E0F2FE",
    iconColor: "#0EA5E9",
  },
  {
    id: "2",
    name: "Bots",
    slug: "bots",
    icon: "smart-toy",
    bgColor: "#DBEAFE",
    iconColor: "#3B82F6",
  },
  {
    id: "3",
    name: "Game Assets",
    slug: "game-assets",
    icon: "sports-esports",
    bgColor: "#FCE7F3",
    iconColor: "#EC4899",
  },
  {
    id: "4",
    name: "Design Templates",
    slug: "design-templates",
    icon: "brush",
    bgColor: "#F0FDFA",
    iconColor: "#14B8A6",
  },
  {
    id: "5",
    name: "How to Guides",
    slug: "how-to-guides",
    icon: "menu-book",
    bgColor: "#FFF7ED",
    iconColor: "#FB923C",
  },
  {
    id: "6",
    name: "Trading",
    slug: "trading",
    icon: "trending-up",
    bgColor: "#FEF2F2",
    iconColor: "#F87171",
  },
  {
    id: "7",
    name: "AI",
    slug: "ai",
    icon: "auto-awesome",
    bgColor: "#FEFCE8",
    iconColor: "#FACC15",
  },
  {
    id: "8",
    name: "Development",
    slug: "development",
    icon: "code",
    bgColor: "#F0FDF4",
    iconColor: "#22C55E",
  },
];

const CategoryScreen: React.FC<Props> = ({ route, navigation }) => {
  const { categorySlug } = route.params;

  return (
    <Container>
      <Header
        title={`${categories.find((cat) => cat.slug === categorySlug)?.name}`}
      />
      <WhiteContainer>
        <View style={styles.container}>
          <Text style={styles.title}>Category: {categorySlug}</Text>
          <Text style={styles.subtitle}>
            This screen will show products in the {categorySlug} category
          </Text>
        </View>
      </WhiteContainer>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});

export default CategoryScreen;
