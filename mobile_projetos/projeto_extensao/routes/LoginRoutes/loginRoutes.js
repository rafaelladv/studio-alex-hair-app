import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../../src/views/Login';
import HomeScreen from '../../src/views/Home';
import RegisterScreen from '../../src/views/Register';


const Stack = createNativeStackNavigator();

export default function LoginRoutes() {
  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen name='Login' component={LoginScreen} options={{
              title:"Login"
            }}/>
            <Stack.Screen name='Register' component={RegisterScreen} options={{
              title:"Cadrastro"
            }}/>
            <Stack.Screen name='Home' component={HomeScreen} />
        </Stack.Navigator>
    </NavigationContainer>
  )
}