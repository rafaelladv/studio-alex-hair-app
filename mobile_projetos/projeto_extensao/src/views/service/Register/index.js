import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function RegisterService() {
  // Definindo os estados para os campos do formulário
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [duracao, setDuracao] = useState('');
  const [valor, setValor] = useState('');

  const navigation = useNavigation();

  // Função para cadastrar o serviço
  const cadastrarServico = () => {
    // Verifica se os campos estão preenchidos
    if (nome === '' || descricao === '' || duracao === '' || valor === '') {
      // Exibe um alerta de erro se algum campo estiver vazio
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    // Exemplo de chamada de API usando fetch:
    fetch('https://api.example.com/CadastroServicos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ nome, descricao, duracao, valor }),
    })
      .then(response => {
        // Verifica se a requisição foi bem sucedida
        if (response.ok) {
          // Serviço cadastrado com sucesso
          Alert.alert('Sucesso', 'Serviço cadastrado com sucesso');
          navigation.navigate('ListService'); // Navega para a página de serviço
          setNome('');
          setDescricao('');
          setDuracao('');
          setValor('');
        } else {
          // Exibe uma mensagem de erro se a requisição falhar
          Alert.alert('Erro', 'Falha ao cadastrar o serviço');
        }
      })
      .catch(error => {
        // Trata erros de requisição
        console.log(error);
        Alert.alert('Erro', 'Ocorreu um erro ao cadastrar o serviço');
      });
  };
    
  return (
    <View>

      {/* Campo de texto para o nome do serviço */}
      <TextInput
        placeholder="Nome do serviço"
        value={nome}
        onChangeText={text => setNome(text)}
      />

      {/* Campo de texto para a descrição do serviço */}
      <TextInput
        placeholder="Descrição do serviço"
        value={descricao}
        onChangeText={text => setDescricao(text)}
      />

      <TextInput
        placeholder="Duração do serviço"
        value={duracao}
        onChangeText={text => setDuracao(text)}
      />

      <TextInput
        placeholder="Valor do serviço"
        value={valor}
        onChangeText={text => setValor(text)}
      />

      {/* Botão para cadastrar o serviço */}
      <Button title="Cadastrar" onPress={cadastrarServico} />

    </View>
  );
}