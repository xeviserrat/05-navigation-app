import { productsStore } from "@/store/products.store";
import { Link } from "expo-router";
import React from "react";
import { FlatList, Text, View } from "react-native";

const ProductsScreen = () => {
  return (
    <View className={"flex-1 flex px-4"}>
      <FlatList
        data={productsStore}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className={"mt-1 p-4"}>
            <Text className={"text-2xl font-montserrat-black"}>
              {item.title}
            </Text>
            <Text className={"text-sm text-gray-600"}>{item.description}</Text>
            <View className="flex flex-row justify-between">
              <Text className={"font-montserrat-black"}>{item.price}</Text>
              <Link
                href={`/tabs/(stack)/products/${item.id}`}
                className={"text-primary"}
              >
                Details
              </Link>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default ProductsScreen;
