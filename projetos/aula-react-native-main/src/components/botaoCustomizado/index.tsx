import { Button, ButtonProps, View } from 'react-native';

export function ButtonCustomizado({ ...rest }: ButtonProps) {
  return (
    <View className="w-full bg-blue-500 rounded-2xl">
      <Button {...rest}  color={"white"} />
    </View>
  );
}
