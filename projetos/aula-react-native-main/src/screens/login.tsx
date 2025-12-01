import { ButtonCustomizado } from "@/components/botaoCustomizado";
import { InputCustomizado } from "@/components/inputCustomizado";
import { Text, View } from "react-native";

export function LoginScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-yellow-200">
      <View className="w-full p-5 gap-5 items-center">
        <Text className="texto-3xl">Nosso app</Text>
        <InputCustomizado
          placeholder={"Login"}
        />
        <InputCustomizado
          placeholder="Senha"
        />
        <ButtonCustomizado title="Entrar" />
        <Text className="text-red-500">
          Esqueceu a Senha?
        </Text>
      </View>
    </View>
  )
}