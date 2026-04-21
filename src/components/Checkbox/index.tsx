import { Pressable, View } from "react-native";
import { Check } from "lucide-react-native";
import { CheckboxStyle } from "./style";

interface Props {
  checked: boolean;
  children?: React.ReactNode;
  onPress: () => void;
}

export function Checkbox({ checked, children, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
    >
      <View style={[CheckboxStyle.container, checked && CheckboxStyle.checked]}>
        {checked && <Check size={16} color="#fff" strokeWidth={3} />}
      </View>

      {children}
    </Pressable>
  );
}
