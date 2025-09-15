import { View, Text } from 'react-native';
import React from 'react';
import { AntDesign } from '@expo/vector-icons';

export default function IconsScreen() {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Icons Screen</Text>
      <View style={{
        width: 60,
        height: 60,
        borderRadius: 10,
        backgroundColor: '#880E4F',
        alignItems: 'center',
        justifyContent: 'center'
        }}>
          <AntDesign name="search1" size={24} color="black" />
          <Text style={{ color: '#000' }}>Lupa</Text>
      </View>
      
    </View>
  )
}