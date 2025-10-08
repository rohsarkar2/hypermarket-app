import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors from "../configs/Colors";

const { width } = Dimensions.get("window");

interface Product {
  id: string;
  name: string;
  slug: string;
  thumbnail_url: string;
  seller?: {
    username: string;
  };
  price?: number;
  sales?: number;
  product?: {
    name: string;
    slug: string;
    thumbnail_url: string;
    seller?: {
      username: string;
    };
    category?: {
      name: string;
      slug: string;
      background_color?: string;
      text_color?: string;
    };
  };
}

interface TopSoldProps {
  products?: Product[];
  title?: string;
  onProductPress?: (productSlug: string) => void;
}

export const TopSold: React.FC<TopSoldProps> = ({
  products = [],
  title = "Top Sold",
  onProductPress,
}) => {
  const renderProduct = ({ item, index }: { item: Product; index: number }) => {
    // Handle both direct product and analytics product structure
    const product = item.product || item;
    const sales = item.sales || 0;

    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => onProductPress?.(product.slug)}
        activeOpacity={0.8}
      >
        <View style={styles.rankBadge}>
          <Text style={styles.rankText}>#{index + 1}</Text>
        </View>

        <Image
          source={require("../assets/images/image-2.png")}
          style={styles.productImage}
          resizeMode="cover"
        />

        <View style={styles.productInfo}>
          <Text style={styles.productName} numberOfLines={1}>
            {product.name}
          </Text>
          <Text style={styles.sellerName} numberOfLines={1}>
            {product.seller?.username || "Unknown Seller"}
          </Text>

          <View style={styles.statsContainer}>
            <Icon name="trending-up" size={16} color={Colors.success} />
            <Text style={styles.salesText}>{sales} sales</Text>
          </View>
        </View>

        <Icon
          name="chevron-right"
          size={24}
          color={Colors.lightFont}
          style={styles.chevron}
        />
      </TouchableOpacity>
    );
  };

  if (!products.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No top sold products available</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <FlatList
        data={products.slice(0, 4)} // Show top 4 products
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.primaryFont,
    marginBottom: 6,
    paddingHorizontal: 10,
  },
  separator: {
    height: 12,
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingVertical: 12,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: Colors.white,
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
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  rankText: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.white,
  },
  productImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    color: Colors.primaryFont,
    marginBottom: 4,
    lineHeight: 18,
  },
  sellerName: {
    fontSize: 12,
    color: Colors.lightFont,
    marginBottom: 6,
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  salesText: {
    fontSize: 12,
    color: Colors.success,
    fontWeight: "500",
    marginLeft: 4,
  },
  chevron: {
    marginLeft: 8,
  },
  emptyState: {
    height: 150,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.lightGrey,
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.lightFont,
  },
});

export default TopSold;
