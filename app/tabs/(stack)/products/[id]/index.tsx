import { productsStore } from "@/store/products.store";
import { Redirect, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const ProductScreen = () => {
  const params = useLocalSearchParams();
  const { id } = params;
  const product = productsStore.find((product) => product.id === id);

  if (!product) {
    return <Redirect href="/tabs/(stack)/products" />;
  }
  return (
    <View className="px-5 mt-2">
      <Text className="text-2xl font-montserrat-black">{product?.title}</Text>
      <Text className="text-sm text-gray-600">{product?.description}</Text>
      <Text className="text-2xl font-montserrat-black">{product?.price}</Text>
    </View>
  );
};

export default ProductScreen;
