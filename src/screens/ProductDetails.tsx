import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import Container from "../components/Container";
import WhiteContainer from "../components/WhiteContainer";
import Header from "../components/Header";
import { RootStackParamList } from "../navigation/NaviagtionTypes";

type ProductDetailsScreenRouteProp = RouteProp<
  RootStackParamList,
  "ProductDetails"
>;
type ProductDetailsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "ProductDetails"
>;

interface Props {
  route: ProductDetailsScreenRouteProp;
  navigation: ProductDetailsScreenNavigationProp;
}

const ProductDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { productSlug } = route.params;

  return (
    <Container>
      <Header title="Product Details" />
      <WhiteContainer>
        <View style={styles.container}>
          <Text style={styles.title}>Product: {productSlug}</Text>
          <Text style={styles.subtitle}>
            This screen will show details for the product: {productSlug}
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

export default ProductDetailsScreen;
