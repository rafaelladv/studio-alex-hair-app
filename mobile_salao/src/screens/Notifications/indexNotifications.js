import { View, Text, Button } from 'react-native';
import React from 'react';
import * as Notifications from 'expo-notifications';

export default function NotificationsScreen() {
    let name = 'Rafaella';
    const handleNotificationLocal = async () => {
        await Notifications.scheduleNotificationAsync({
            content:{
            title:'Notificação Local',
            body: `Parabens, ${name}`,
                data: []
            },
            trigger: {
                seconds: 2
            },
        });
    }     

    return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>    
        <Text>Notificações Locais</Text>
        <Button title='Enviar Notificação' onPress={handleNotificationLocal}></Button>
    </View>
  );
}