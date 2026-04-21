import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { ButtonStyle } from "./style";
import { Colors } from "@/types/colors";

interface Props extends TouchableOpacityProps {
  title: string;
  type?: "primary" | "secondary" | "delete";
  // expecting a React element so we can clone and add props
  icon?: React.ReactElement<any>;
  onClick?: () => void;
}

export function Button({
  title,
  type = "primary",
  icon,
  onClick,
  ...rest
}: Props) {
  return (
    <TouchableOpacity
      style={[
        ButtonStyle.container,
        type === "primary"
          ? ButtonStyle.primary
          : ButtonStyle.secondaryAndDanger,
      ]}
      activeOpacity={0.8}
      onPress={onClick}
      {...rest}
    >
      {icon &&
        React.isValidElement(icon) &&
        React.cloneElement(icon as any, {
          color:
            type === "primary"
              ? "#fff"
              : type === "secondary"
                ? Colors.PURPLE_BASE
                : Colors.DANGER_BASE,
          style: [ButtonStyle.buttonIcon, (icon as any).props.style],
        })}
      {title && (
        <Text
          style={[
            ButtonStyle.buttonText,
            type === "primary"
              ? { color: "#fff" }
              : type === "secondary"
                ? { color: Colors.PURPLE_BASE }
                : { color: Colors.DANGER_BASE },
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}
