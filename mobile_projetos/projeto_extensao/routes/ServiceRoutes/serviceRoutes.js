import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RegisterService from '../../src/views/service/Register';
import ListService from '../../src/views/service/List';


const Stack = createNativeStackNavigator();

export default function ServiceRoutes() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name='List' component={ListService} options={{
              title:"Lista de Serviços"
            }}/>
          <Stack.Screen name='Register' component={RegisterService} options={{
              title:"Cadastro"
            }}/>
        </Stack.Navigator>
    </NavigationContainer>
  )
}