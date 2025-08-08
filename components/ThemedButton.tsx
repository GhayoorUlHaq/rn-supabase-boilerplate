import { TouchableOpacity, type TouchableOpacityProps, StyleSheet } from 'react-native';
import { ThemedText } from './ThemedText';
import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedButtonProps = TouchableOpacityProps & {
  title: string;
  lightColor?: string;
  darkColor?: string;
  variant?: 'primary' | 'secondary';
};

export function ThemedButton({
  title,
  style,
  lightColor,
  darkColor,
  variant = 'primary',
  disabled,
  ...rest
}: ThemedButtonProps) {
  const tintColor = useThemeColor({}, 'tint');
  const backgroundColor = variant === 'primary' 
    ? useThemeColor({ light: lightColor, dark: darkColor }, 'tint')
    : 'transparent';
  
  const textColor = variant === 'primary' 
    ? '#fff' 
    : useThemeColor({}, 'tint');

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { 
          backgroundColor: disabled ? '#ccc' : backgroundColor,
          borderColor: variant === 'secondary' ? tintColor : 'transparent',
          borderWidth: variant === 'secondary' ? 1 : 0,
        },
        style,
      ]}
      disabled={disabled}
      {...rest}
    >
      <ThemedText 
        style={[
          styles.buttonText, 
          { color: disabled ? '#666' : textColor }
        ]}
        type="defaultSemiBold"
      >
        {title}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    fontSize: 16,
  },
});
