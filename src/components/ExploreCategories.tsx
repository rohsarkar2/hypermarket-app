import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors from "../configs/Colors";
import Constant from "../configs/Constant";

const { width } = Dimensions.get("window");

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  bgColor: string;
  iconColor: string;
}

interface ExploreCategoriesProps {
  onCategoryPress?: (categorySlug: string) => void;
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

export const ExploreCategories: React.FC<ExploreCategoriesProps> = ({
  onCategoryPress,
}) => {
  const handleCategoryPress = (categorySlug: string) => {
    const redirectSlug =
      categorySlug === "ai"
        ? "bots"
        : categorySlug === "development"
        ? "saas-apps"
        : categorySlug;

    if (onCategoryPress) {
      onCategoryPress(redirectSlug);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Categories</Text>

      <View style={styles.grid}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={styles.categoryItem}
            onPress={() => handleCategoryPress(category.slug)}
            activeOpacity={0.7}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: category.bgColor },
              ]}
            >
              <Icon name={category.icon} size={32} color={category.iconColor} />
            </View>
            <Text style={styles.categoryName} numberOfLines={2}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingHorizontal: 10,
    paddingVertical: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primaryFont,
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    width: "100%",
  },
  categoryItem: {
    width: "25%", // Exactly 1/3 of the width for 3 columns
    alignItems: "center",
    marginBottom: 20,
    paddingHorizontal: 8,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    shadowColor: Colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: "500",
    color: Colors.primaryFont,
    textAlign: "center",
    lineHeight: 16,
  },
});

export default ExploreCategories;
