import { View, Text, FlatList } from 'react-native';
import React from 'react';

import { styles } from './styleFlatList';

const DATA = [
    {
        id: '1',
        task: 'Fazer compras',
        done: false
    },
    {
        id: '2',
        task: 'Ir ao shopping',
        done: true
    },
    {
        id: '3',
        task: 'Passear com o cachorro',
        done: false
    },
    {
        id: '4',
        task: 'Fazer uma ligação',
        done: true
    },
    
];

export default function FlatListScreen() {
  return (
    <View style={{
        flex: 1, 
        paddingVertical: 60,
        paddingLeft: 10
    }}>
      <FlatList 
        data={DATA}
        renderItem={({ item }) => (
            <View style={{
                width: '80%',
                height: 40,
                borderWidth: 1,
                borderColor: item.done ? 'gray' : 'red', 
                marginVertical: 10,
            }}>
                <Text> { item.task } </Text>
            </View>
        )}
        keyExtractor={ (item) => item.id }
      />
    </View>
  )
}