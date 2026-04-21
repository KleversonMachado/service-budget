import React from "react";

import { View, ViewStyle } from "react-native";
import { TextLabel } from "../TextLabel";
import { Colors } from "@/types/colors";
import { TableStyle } from "./style";

interface TableProps {
  children: React.ReactNode;
  title: string;
  icon: React.ReactNode;
  card?: boolean;
  style?: ViewStyle;
}

export function Table({
  children,
  title,
  icon,
  style,
  card = false,
}: TableProps) {
  return (
    <View
      style={[
        TableStyle.container,
        card ? { backgroundColor: Colors.GRAY_100 } : undefined,
        style,
      ]}
    >
      <View style={[TableStyle.header, card ? { gap: 12 } : undefined]}>
        <View
          style={
            card
              ? {
                  backgroundColor: Colors.PURPLE_LIGHT,
                  padding: 8,
                  borderRadius: 8,
                }
              : {}
          }
        >
          {React.isValidElement(icon)
            ? React.cloneElement(icon as React.ReactElement<any>, {
                color: Colors.PURPLE_BASE,
                size: 16,
              })
            : icon}
        </View>
        <TextLabel
          type={card ? "titleLg" : "textXs"}
          color={Colors.GRAY_700}
          shrinked
        >
          {title}
        </TextLabel>
      </View>
      <View style={TableStyle.content}>{children}</View>
    </View>
  );
}
