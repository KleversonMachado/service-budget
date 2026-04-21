import { Text, TouchableOpacity, View } from "react-native";
import { ItemStyle } from "./style";
import { TextLabel } from "../TextLabel";
import { Colors } from "@/types/colors";
import { Status } from "@/types/status";
import { StatusBadge } from "../StatusBadge";
import { formatCurrency } from "@/utils/formatter";

interface Props {
  title: string;
  description?: string;
  value: number;
  status: Status;
  onPress?: () => void;
}

export function Item({ title, description, value, status, onPress }: Props) {
  return (
    <TouchableOpacity style={ItemStyle.container} onPress={onPress}>
      <View style={ItemStyle.labelSide}>
        <TextLabel type="titleMd" color={Colors.GRAY_700}>
          {title}
        </TextLabel>
        <TextLabel type="textSm" color={Colors.GRAY_600}>
          {description}
        </TextLabel>
      </View>
      <View style={ItemStyle.infoSide}>
        <StatusBadge status={status} style={ItemStyle.badgePosition} />
        <View style={ItemStyle.valueContainer}>
          <TextLabel type="textXs" color={Colors.GRAY_700}>
            R$
          </TextLabel>
          <TextLabel type="titleMd" color={Colors.GRAY_700}>
            {formatCurrency(value)}
          </TextLabel>
        </View>
      </View>
    </TouchableOpacity>
  );
}
