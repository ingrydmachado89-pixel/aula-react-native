import { ButtonCustomizado } from "@/components/botaoCustomizado";
import { InputCustomizado } from "@/components/inputCustomizado";
import { useState } from "react";
import { Text, View } from "react-native";

export function TelaImparParScreen() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');

    function VerificarParImpar() {
        const num = Number(numero);

        if (isNaN(num)) {
            setNumero('Insira um número válido.');
        } else if (num % 2 === 0) {
            setResultado('O número é Par.');
        } else {
            setResultado('O número é Impar.');
        }
    }
    return (
        <View className="flex-1 items-center justify-center w-full items-cente gap-5 p-5">

            <Text className="text-4xl mb-5">Par ou Impar</Text>

            <InputCustomizado
                placeholder="DIGITE UM NÚMERO"
                value={numero}
                onChangeText={setNumero} />

            <ButtonCustomizado
                title="Par ou Impar"
                onPress={VerificarParImpar} />

            <Text className="text-2xl">{resultado}</Text>

        </View >
    );
}