import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigation = useNavigation();

  const handleHomeRedirect = () => {
    navigation.navigate('Home'); // Navega para a tela de cadastro
  };

  const handleRegisterRedirect = () => {
    navigation.navigate('Register'); // Navega para a tela de cadastro
  };

  const handleLogin = async () => {
    try {
      // Chamar a API para verificar as credenciais do proprietário do salão
      const response = await fetch('https://api.example.com/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const isValidCredentials = await response(username, password);

      if (response.ok) {
        // Credenciais corretas, redirecionar para a página principal do proprietário
        Alert.alert('Login bem-sucedido');
        setIsLoggedIn(true);
        navigation.navigate('Home'); // Navega para a página principal do proprietário
      } else {
        // Credenciais incorretas, exibir mensagem de erro
        Alert.alert('Erro de login', isValidCredentials.message);
      }
    } catch (error) {
      // Erro ao chamar a API
      Alert.alert('Erro', 'Ocorreu um erro ao processar o login. Por favor, tente novamente mais tarde.');
    }
  };

  const checkAuthentication = () => {
    // Verifique se o usuário está autenticado com base no status do login
    if (isLoggedIn) {
      navigation.navigate('Home');// O usuário está autenticado, permita o acesso à página desejada
      // ...
    } else {
      navigation.navigate('Login');// O usuário não está autenticado, redirecione para a tela de login
      //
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

      <Button title="Login" onPress={handleHomeRedirect} />

      <Button title="Registrar" onPress={handleRegisterRedirect} />

    </View>
  )
}
