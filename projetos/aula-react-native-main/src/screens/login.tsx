import { ButtonCustomizado } from "@/components/botaoCustomizado";
import { InputCustomizado } from "@/components/inputCustomizado";
import { useState } from "react";
import { Text, View } from "react-native";

export function LoginScreen() {
  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");

  console.log( login); 
  console.log( senha);
 
  return (
    <View className="flex-1 items-center justify-center bg-yellow-100">
      <View className="w-full p-5 gap-5 items-center">
        <Text className="texto-3xl">Nosso app</Text>
        <InputCustomizado
          placeholder={"Login"}
          onChangeText={(text) => {setLogin(text)}}
        />
        <InputCustomizado
          placeholder="Senha"
          secureTextEntry={true}
          onChangeText={(text) => setSenha(text) }
        />
        <ButtonCustomizado title="Entrar" 
         onPress={() => console.log("login", login, "senha", senha)}/>
        <Text className="text-red-500">
          Esqueceu a Senha?
        </Text>
      </View>
    </View>
  )
}