import { Status } from "@/types/status";
import { View, ViewProps } from "react-native";
import { TextLabel } from "../TextLabel";
import { StatusBadgeStyle } from "./style";
import { Colors } from "@/types/colors";

interface Props extends ViewProps {
  status: Status;
  style?: ViewProps["style"];
}

export function StatusBadge({ status, style, ...rest }: Props) {
  const statusColorBG = () => {
    switch (status) {
      case Status.SENT:
        return Colors.INFO_LIGHT;
      case Status.DRAFT:
        return Colors.GRAY_300;
      case Status.APPROVED:
        return Colors.SUCCESS_LIGHT;
      case Status.DENIED:
        return Colors.DANGER_LIGHT;
    }
  };

  const statusColorPointer = () => {
    switch (status) {
      case Status.SENT:
        return Colors.INFO_BASE;
      case Status.DRAFT:
        return Colors.GRAY_400;
      case Status.APPROVED:
        return Colors.SUCCESS_BASE;
      case Status.DENIED:
        return Colors.DANGER_BASE;
    }
  };

  const statusColorText = () => {
    switch (status) {
      case Status.SENT:
        return Colors.INFO_DARK;
      case Status.DRAFT:
        return Colors.GRAY_500;
      case Status.APPROVED:
        return Colors.SUCCESS_DARK;
      case Status.DENIED:
        return Colors.DANGER_DARK;
    }
  };

  return (
    <View
      style={[
        StatusBadgeStyle.container,
        {
          backgroundColor: statusColorBG(),
        },
        style,
      ]}
      {...rest}
    >
      <View
        style={[
          StatusBadgeStyle.pointer,
          {
            backgroundColor: statusColorPointer(),
          },
        ]}
      />
      <TextLabel type="titleXs" color={statusColorText()}>
        {status}
      </TextLabel>
    </View>
  );
}
