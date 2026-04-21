import { Modal, View, TouchableOpacity, Pressable } from "react-native";
import { CustomBottomSheetStyle } from "./style";
import { TextLabel } from "../TextLabel";
import { Colors } from "@/types/colors";
import { X } from "lucide-react-native";

interface Props {
  isVisible: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function CustomBottomSheet({
  isVisible,
  title,
  onClose,
  children,
}: Props) {
  return (
    <Modal
      visible={isVisible}
      transparent
      style={{ flex: 1, maxHeight: "80%", minHeight: 300 }}
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        style={CustomBottomSheetStyle.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <Pressable style={CustomBottomSheetStyle.content}>
          <View style={CustomBottomSheetStyle.header}>
            <TextLabel type="titleSm" color={Colors.GRAY_700}>
              {title}
            </TextLabel>
            <X size={24} color={Colors.GRAY_600} onPress={onClose} />
          </View>
          <View style={CustomBottomSheetStyle.line}></View>
          {children}
        </Pressable>
      </TouchableOpacity>
    </Modal>
  );
}
