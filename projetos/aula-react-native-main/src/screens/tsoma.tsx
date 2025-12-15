import { ButtonCustomizado } from '@/components/botaoCustomizado';
import { InputCustomizado } from '@/components/inputCustomizado';
import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

export function TsomaScreen() {
  const [valor1, setvalor1] = useState('');
  const [valor2, setValor2] = useState('');
  const [valor3, setValor3] = useState('');
  const [resultado, setResultado] = useState(0);

  function Somar() {
    const soma = Number(valor1) + Number(valor2) + Number(valor3);
    setResultado(soma);
  };
  useEffect(() => {
    setResultado(0);
  }, [valor1, valor2, valor3]);

  return (
    <View className="flex-1 items-center justify-center">
      <View className="w-full items-center gap-5 p-5">
        <InputCustomizado
          placeholder="valor1"
          keyboardType="numeric"
          onChangeText={(text) => {
            setvalor1(text);
          }}
        />
        <InputCustomizado
          placeholder="valor2"
          keyboardType="numeric"
          onChangeText={(text) => {
            setValor2(text);
          }}
        />
        <InputCustomizado
          placeholder="valor3"
          keyboardType="numeric"
          onChangeText={(text) => {
            setValor3(text);
          }}
        />
        <ButtonCustomizado title="Calcular" onPress={Somar} />
        <Text className="text-2xl">Resultado:{resultado}</Text>
      </View>
    </View>
  );
};



