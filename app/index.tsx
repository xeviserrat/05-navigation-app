import { Redirect, type Href } from "expo-router";
import React from "react";

const App = () => {
  return <Redirect href={"/drawer" as Href} />;
  // return (
  //   <SafeAreaView>
  //     <View className="mt-6 mx-2.5">
  //       <Text className="text-4xl font-montserrat-black text-primary">
  //         Hello World
  //       </Text>
  //       <Text className="text-3xl font-montserrat-regular text-secondary">
  //         Hello World
  //       </Text>
  //       <Text className="text-3xl font-montserrat-regular text-secondary-100">
  //         Hello World
  //       </Text>
  //       <Text className="text-2xl font-montserrat-light text-secondary-200">
  //         Hello World
  //       </Text>
  //       <Text className="text-2xl font-montserrat-light text-tertiary">
  //         Hello World
  //       </Text>
  //       <Link href="/products/index">Products</Link>
  //     </View>
  //   </SafeAreaView>
  // );
};

export default App;
