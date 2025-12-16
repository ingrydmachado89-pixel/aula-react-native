import { useState } from "react";

export function TelaImparParScreen() {
    const [numero, setNumero] = useState('');
    const [resultado, setResultado] = useState('');

function VerificarImparPar() {
    const num = Number(numero);
    if (isNaN(num)) {
        setResultado('P')
    }
}