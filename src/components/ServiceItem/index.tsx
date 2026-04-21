import { TouchableOpacity, View } from "react-native";
import { TextLabel } from "../TextLabel";
import { Colors } from "@/types/colors";
import { formatCurrency } from "@/utils/formatter";
import { PencilLine } from "lucide-react-native";
import { ServiceItemStyle } from "./style";

interface ServiceItemProps {
  title: string;
  description: string;
  value: number;
  quantity: number;
  onEdit?: () => void;
}

export function ServiceItem({
  title,
  description,
  value,
  quantity,
  onEdit,
}: ServiceItemProps) {
  return (
    <View style={ServiceItemStyle.container}>
      <View style={[onEdit ? { width: "50%" } : undefined, { flex: 1 }]}>
        <TextLabel
          type="titleSm"
          color={Colors.GRAY_700}
          numberOfLines={onEdit ? 1 : undefined}
          shrinked
        >
          {title}
        </TextLabel>
        <TextLabel
          type="textXs"
          color={Colors.GRAY_500}
          numberOfLines={onEdit ? 1 : undefined}
          shrinked
        >
          {description}
        </TextLabel>
      </View>
      <View style={ServiceItemStyle.numericInfo}>
        <View style={ServiceItemStyle.priceItem}>
          <TextLabel type="textXs" color={Colors.GRAY_700}>
            R$
          </TextLabel>
          <TextLabel type="titleMd" color={Colors.GRAY_700}>
            {formatCurrency(value)}
          </TextLabel>
        </View>
        <TextLabel type="textXs" color={Colors.GRAY_600}>
          Qt: {quantity}
        </TextLabel>
      </View>
      {onEdit && (
        <TouchableOpacity style={ServiceItemStyle.editButton} onPress={onEdit}>
          <PencilLine size={20} color={Colors.PURPLE_BASE} />
        </TouchableOpacity>
      )}
    </View>
  );
}
