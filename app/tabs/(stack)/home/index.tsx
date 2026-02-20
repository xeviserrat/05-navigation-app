import CustomButton from "@/components/shared/CustomButton";
import { Link, router } from "expo-router";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className={"px-10"}>
        <Link asChild href={"/tabs/(stack)/products"}>
          <CustomButton color="primary">Products</CustomButton>
        </Link>
        <CustomButton
          color="secondary"
          onPress={() => router.push("/tabs/profile")}
        >
          Profile
        </CustomButton>
        <CustomButton
          color="tertiary"
          onPress={() => router.push("/tabs/settings")}
        >
          Settings
        </CustomButton>
        {/* <CustomButton
          variant="text"
          onPress={() => router.push("/tabs/(stack)/settings")}
        >
          Settings
        </CustomButton> */}
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
