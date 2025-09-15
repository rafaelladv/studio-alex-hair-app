import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

import CardMensage from '../../components/CardMensage';
import api from '../../services/Api';

export default function Lista({ navigation }) {

  //para atualizar os produtos (listagem)
  const [produtos, setProd] = useState({});
  //para quando o produto for alterado
  useEffect(() => {
    const subs = navigation.addListener('focus', () => {
      api.get('List').then(({ data }) => {
        setProd(data)
      });
    })
  }, []);
  

  return (
    <View style={styles.container}>
      <Button 
        style={styles.btnProduto}
        title="Cadastrar novo produto"
        onPress={() => navigation.navigate("Cadastro")}
      />

      <Text style={styles.titulo}>Meu primeiro app!</Text>

      {/*chamar api*/}
      {produtos.map(item => 
      (
        <CardMensage key={item.Codigo} descricao={item.Descricao} />
      ))};

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  btnProduto: {
    borderRadius: 100,
  },
});
