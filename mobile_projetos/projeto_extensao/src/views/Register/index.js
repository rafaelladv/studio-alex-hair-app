import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const navigation = useNavigation();

    const handleRegister = async () => {
        try {
          // Chamar a API para registrar o proprietário do salão
          const response = await fetch('https://api.example.com/register', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
          });
    
          const data = await response.json();

          if (response.ok) {
            // Registro bem-sucedido, exibir mensagem de sucesso
            Alert.alert('Registro bem-sucedido', 'Você foi registrado como proprietário do salão.');
            navigation.navigate('Main'); // Navega para a página de login
          } else {
            // Registro falhou, exibir mensagem de erro
            Alert.alert('Erro de registro', data.message);
          }
        } catch (error) {
          // Erro ao chamar a API
          Alert.alert('Erro', 'Ocorreu um erro ao processar o registro. Por favor, tente novamente mais tarde.');
        }
      };

  return (
    <View>

      <TextInput
        placeholder="Nome de usuário"
        value={username}
        onChangeText={text => setUsername(text)}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={text => setPassword(text)}
      />

      <Button title="Registrar" onPress={handleRegister} />

    </View>
  );
}