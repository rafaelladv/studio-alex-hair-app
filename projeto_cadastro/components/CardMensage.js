import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function CardMensage (props){

    const {descricao} = props;

    return (
        <View style={styles.CardMensage}>
          <Text style={styles.tituloMensage}>Post: User 1</Text>
          <Text style={styles.mensage}> {descricao} </Text>
          
        </View>
      );
}

const styles = StyleSheet.create({
    CardMensage: {
        borderRadius: 10,
        borderWidth: 1,
        padding: 4,
        margin: 2,
        borderColor: 'gray',
        width: 320,
        height: 80,
        display: 'flex',
        justifyContent: 'center',
        backgroundColor: 'gray',
    },
    tituloMensage: {
        fontSize: 16,
        textAlign: 'center',
    },
    mensage: {
        fontSize: 12,
        fontWeight: 'normal',
        textAlign: 'center'
    }
  });
  