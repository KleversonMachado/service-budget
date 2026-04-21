import { Colors } from "@/types/colors";
import { Text, TextProps } from "react-native";
import { TextLabelStyle } from "./style";

interface TextLabelProps extends TextProps {
  children: React.ReactNode;
  type:
    | "titleLg"
    | "titleMd"
    | "titleSm"
    | "titleXs"
    | "textMd"
    | "textSm"
    | "textXs";
  color?: Colors;
  striked?: boolean;
  shrinked?: boolean;
}

export function TextLabel({
  children,
  type,
  color = Colors.GRAY_400,
  striked = false,
  shrinked = false,
  ...rest
}: TextLabelProps) {
  return (
    <Text
      style={[
        TextLabelStyle.textGlobal,
        TextLabelStyle[type],
        { color },
        striked ? { textDecorationLine: "line-through" } : undefined,
        shrinked ? { flexShrink: 1 } : undefined,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
