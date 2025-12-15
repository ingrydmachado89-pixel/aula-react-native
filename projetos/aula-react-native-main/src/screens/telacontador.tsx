import { ButtonCustomizado } from "@/components/botaoCustomizado";
import { useState } from "react";
import { Text, View } from "react-native";

export function TelaContadorScreen() {
    const [contador, setContador] = useState(0);


    function adicionarNumero() {
        setContador(contador + 1);
    }

    function diminuirNumero() {
        setContador(contador - 1);
    }


    return (
            <View className="flex-1 items-center justify-center w-full gap-5 p-5">
            <Text className="text-4xl mb-5">Inputs:</Text>

            <ButtonCustomizado
                title="+"
                onPress={adicionarNumero} />

            <ButtonCustomizado 
            title="-" 
            onPress={diminuirNumero } />

            <Text className="Text-2xl">{contador}</Text>
    </View >
 )
}