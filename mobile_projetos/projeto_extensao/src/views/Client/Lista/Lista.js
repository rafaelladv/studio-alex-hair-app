import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Button } from 'react-native';

export default function ListaClientesScreen() {

    const [clients, setClients] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        // Função para buscar os clientes cadastrados
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
          // Realizar a chamada à API 
          const response = await fetch('URL_DA_API_PARA_LISTAR_CLIENTES');

          if (!response.ok) {
            throw new Error('Falha ao buscar os clientes');
          }

          const data = await response.json();
          
          // Atualizar o estado com os clientes retornados
          setClients(data);
          setError(null);
        } catch (error) {
            setError(error.message);
        }
      };

      const handleSearch = async () => {
        try {
          // Realizar a chamada à API para buscar os clientes pelo nome
          const response = await fetch(`URL_DA_API_PARA_BUSCAR_CLIENTES?nome=${searchText}`);

          if (!response.ok) {
            throw new Error('Falha ao buscar os clientes');
          }

          const data = await response.json();
    
          // Atualizar o estado com os clientes filtrados pelo nome
          setClients(data);
          setError(null);
        } catch (error) {
            setError(error.message);
        }
      };

      const renderClientItem = ({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>{item.cpf}</Text>
          <Text>{item.email}</Text>
          <Text>{item.telefone}</Text>
          <Text>{item.dataNiver}</Text>
        </View>
      );
    

  return (
    <View>
      <Text>Listagem de Clientes</Text>

      <TextInput
        placeholder="Buscar por nome"
        value={searchText}
        onChangeText={setSearchText}
      />

      <Button title="Buscar" onPress={handleSearch} />

      {/*{error && <Text style={{ color: 'red' }}>{error}</Text>}*/}

      <FlatList
        data={clients}
        renderItem={renderClientItem}
        keyExtractor={(item) => item.id.toString()}
      />

    </View>
  )
}