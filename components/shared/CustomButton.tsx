import React from "react";
import { Pressable, PressableProps, Text } from "react-native";
interface Props extends PressableProps {
  children: string;
  color?: "primary" | "secondary" | "tertiary";
  variant?: "contained" | "outlined" | "text";
  className?: string;
}
const CustomButton = ({
  children,
  color = "primary",
  variant = "contained",
  onPress,
  onLongPress,
  className,
  ...rest
}: Props) => {
  const btnColor = {
    primary: "bg-primary",
    secondary: "bg-secondary",
    tertiary: "bg-tertiary",
  }[color];

  const textColor = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
  }[color];

  if (variant === "text") {
    return (
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        className={`p-3 mt-3 ${className}`}
        {...rest}
      >
        <Text className={`text-center ${textColor} font-montserrat-regular`}>
          {children}
        </Text>
      </Pressable>
    );
  }
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      className={`p-3 rounded-md ${btnColor} active:opacity-90 mt-3 ${className}`}
      {...rest}
    >
      <Text className={`text-white text-center font-montserrat-regular`}>
        {children}
      </Text>
    </Pressable>
  );
};

export default CustomButton;
