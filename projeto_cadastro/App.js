import React, { useEffect, useState } from 'react';
'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import CardMensage from './components/CardMensage';
import api from './services/Api';
import Cadastro from './views/Produtos/Cadastro';
import Lista from './views/Produtos/Lista';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Lista Produtos"
          component={Lista}
          options={{ title: 'Produtos' }}
        />
        <Stack.Screen name="Lista" component={Lista} />
        <Stack.Screen
          name="Cadastro de Produtos"
          component={Cadastro}
          options={{ title: 'Cadastro' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

