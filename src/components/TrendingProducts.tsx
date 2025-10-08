import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import Colors from "../configs/Colors";
import { ProductInterface } from "../utils/models";
import Card from "./Card";
import Constant from "../configs/Constant";
import IonIcon from "react-native-vector-icons/Ionicons";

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
  view_count?: number;
  category?: {
    name: string;
    slug: string;
    background_color?: string;
    text_color?: string;
  };
}

interface TrendingProductsProps {
  products?: Product[];
  title?: string;

  onProductPress?: (productSlug: string) => void;
}

export const TrendingProducts: React.FC<TrendingProductsProps> = ({
  products = [],
  title = "Trending Products",
  onProductPress,
}) => {
  console.log("TrendingProducts products:", products);

  const renderProduct = ({ item }: { item: Product }) => (
    <Card style={styles.itemContainer}>
      <>
        <View style={[styles.bannerImageBox, { position: "relative" }]}>
          <Image
            source={require("../assets/images/image-2.png")}
            style={{
              height: "100%",
              width: "100%",
              borderRadius: 4,
            }}
            resizeMode="cover"
          />
          {item.category && (
            <View
              style={{
                position: "absolute",
                top: 8,
                left: 8,
                backgroundColor:
                  item.category?.background_color || Colors.secondary,
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 12,
              }}
            >
              <Text
                style={{
                  color: item.category?.text_color || "#fff",
                  fontSize: 12,
                  fontWeight: "600",
                }}
              >
                {item.category?.name}
              </Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          activeOpacity={1}
          style={{ flexDirection: "row", justifyContent: "space-between" }}
          onPress={() => onProductPress?.(item.slug)}
        >
          <>
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={styles.sellerName} numberOfLines={1}>
                {item.seller?.username || "Unknown Seller"}
              </Text>
            </View>
            <IonIcon
              name="chevron-forward"
              size={22}
              color={Colors.primaryBtn}
              style={{ alignSelf: "center" }}
            />
          </>
        </TouchableOpacity>
      </>
    </Card>
  );

  if (!products.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No products available</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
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
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  separator: {
    width: 12,
  },
  productInfo: {
    paddingVertical: 12,
    paddingHorizontal: 2,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.primaryFont,
    marginBottom: 4,
  },
  sellerName: {
    fontSize: 14,
    color: Colors.primaryFont,
    opacity: 0.9,
    marginBottom: 4,
  },

  emptyState: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 16,
    backgroundColor: Colors.lightGrey,
    borderRadius: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.lightFont,
  },
  itemContainer: {
    padding: 10,
    borderRadius: 14,
    alignSelf: "center",
    width: Constant.WINDOW_WIDTH * 0.7,
    marginVertical: 7,
  },
  bannerImageBox: {
    width: "100%",
    height: 150,
    alignItems: "center",
    justifyContent: "center",
    // backgroundColor: Colors.lightGrey,
    borderRadius: 10,
    marginRight: 10,
  },
});

export default TrendingProducts;
