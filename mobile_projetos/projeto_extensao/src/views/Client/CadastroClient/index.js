import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function CadastroCliente() {

    const [nome, setNome] = useState('');
    const [cpf, setCpf] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [dataNiver, setDataNiver] = useState('');

    const cadastrarCliente = () => {
        //Realizar validações de formulário
        if (!nome || !cpf || !email || !telefone || !dataNiver) {
          Alert.alert('Erro', 'Por favor, preencha todos os campos.');
        } else {
          // enviar requisição para cadastrar o cliente
          try {
            const response = await fetch('https://api.example.com/cadastro', {
            method: 'POST',
            headers: {
                'Content-Type': 'aplication/json',
            },
            body: JSON.stringify({ nome, cpf, telefone, email }),
            })
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Falha ao cadastrar o cliente');
                        }
                    return response.json();
            })
            .then((data) => {
                Alert.alert('Sucesso', 'Cliente cadastrado com sucesso');
                })
            } catch (error) {
                Alert.alert('Erro', 'Ocorreu um erro ao cadastrar o cliente')
            }
        }
    };
      
    
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>index</Text>
    </View>
  );
}