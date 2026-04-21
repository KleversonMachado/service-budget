import { Pressable, StyleProp, View, ViewStyle } from "react-native";
import { RadioStyle } from "./style";

interface Props {
  selected: boolean;
  children?: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export function RadioButton({ selected, children, onPress, style }: Props) {
  return (
    <Pressable style={[RadioStyle.wrapper, style]} onPress={onPress}>
      <View
        style={[RadioStyle.container, selected && RadioStyle.selectedBorder]}
      >
        {selected && <View style={RadioStyle.radioInner} />}
      </View>
      {children}
    </Pressable>
  );
}
