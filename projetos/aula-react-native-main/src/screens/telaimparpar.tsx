import { useState } from "react";

export function TelaParImpar() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');

    function TelaParImpar() {
        const num = Number(numero);
        const resultado = String('');

        if (isNaN(num)) {
            setNumero('Insira um número válido.');
        } else if (num % 2 === 0) {
            setResultado('O número é Par.');
        } else {
            setResultado('O número é Impar.');
        }
    }
}