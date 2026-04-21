import { View, ViewStyle, TextInput, TextInputProps, Text } from "react-native";
import { Percent } from "lucide-react-native";
import { TextInputStyle } from "@/components/TextInputComponent/style";
import { Colors } from "@/types/colors";
import { cloneElement, isValidElement, useState } from "react";
import { TextLabel } from "../TextLabel";

interface Props extends TextInputProps {
  icon?: React.ReactElement<any>;
  fullSize?: boolean;
  percent?: boolean;
  money?: boolean;
  style?: ViewStyle;
  containerStyle?: ViewStyle;
}

export function TextInputComponent({
  icon,
  fullSize = false,
  containerStyle,
  percent,
  money,
  style,
  ...rest
}: Props) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  return (
    <View
      style={[
        TextInputStyle.container,
        containerStyle,
        fullSize ? { flex: 1 } : undefined,
      ]}
    >
      <TextInput
        style={[
          TextInputStyle.input,
          isFocused ? { borderColor: Colors.PURPLE_BASE } : undefined,
          icon || money ? { paddingLeft: 44 } : undefined,
          percent ? { paddingRight: 44 } : undefined,
          style,
        ]}
        placeholderTextColor={Colors.GRAY_500}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...rest}
      />

      {/* Ícone à esquerda */}
      {icon &&
        isValidElement(icon) &&
        cloneElement(icon as any, {
          color: isFocused ? Colors.PURPLE_BASE : Colors.GRAY_500,
          style: TextInputStyle.icon,
          size: 20,
        })}

      {/* R$ à esquerda */}
      {!icon && money && (
        <TextLabel
          type="textMd"
          style={[
            TextInputStyle.icon,
            {
              color: isFocused ? Colors.PURPLE_BASE : Colors.GRAY_600,
            },
          ]}
        >
          R$
        </TextLabel>
      )}

      {/* Percentual à direita */}
      {percent && (
        <Percent
          size={20}
          color={isFocused ? Colors.PURPLE_BASE : Colors.GRAY_500}
          style={[TextInputStyle.icon, { left: undefined, right: 16 }]}
        />
      )}
    </View>
  );
}
