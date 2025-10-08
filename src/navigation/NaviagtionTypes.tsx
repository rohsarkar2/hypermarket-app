import { DrawerScreenProps } from "@react-navigation/drawer";
import {
  CompositeScreenProps,
  NavigatorScreenParams,
} from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";

export type DrawerParamList = {
  Home: undefined;
  Account: undefined;
};

export type RootStackParamList = {
  DrawerTab: NavigatorScreenParams<DrawerParamList> | undefined;
  Category: { categorySlug: string };
  ProductDetails: { productSlug: string };
};

export type HomeScreenProps = CompositeScreenProps<
  DrawerScreenProps<DrawerParamList, "Home">,
  StackScreenProps<RootStackParamList>
>;

export type AccountScreenProps = CompositeScreenProps<
  DrawerScreenProps<DrawerParamList, "Account">,
  StackScreenProps<RootStackParamList>
>;

export type CategoryScreenProps = StackScreenProps<
  RootStackParamList,
  "Category"
>;

export type ProductDetailsScreenProps = StackScreenProps<
  RootStackParamList,
  "ProductDetails"
>;
