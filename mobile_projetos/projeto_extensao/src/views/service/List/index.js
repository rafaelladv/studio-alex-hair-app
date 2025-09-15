import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, Button } from 'react-native';


export default function ListService() {

    const [services, setServices] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [error, setError] = useState(null);

    
    useEffect(() => {
        // Função para buscar os serviços cadastrados
        fetchServices();

        // Exemplo de serviços estáticos para testar a listagem
    const servicosData = [
      { 
        id: 1, 
        nome: 'Corte de Cabelo', descricao: 'Corte de cabelo masculino ou feminino' 
      },
      { 
        id: 2, 
        nome: 'Manicure', 
        descricao: 'Manicure e pedicure' },
      { 
        id: 3, 
        nome: 'Maquiagem', 
        descricao: 'Maquiagem para festas e eventos' },
      ];
      setServices(servicosData);

    }, []);

    const fetchServices = async () => {
        try {
          // Realizar a chamada à API 
          const response = await fetch('URL_DA_API_PARA_LISTAR_SERVIÇOS');

          if (!response.ok) {
            throw new Error('Falha ao buscar os serviços');
          }

          const data = await response.json();
          
          // Atualizar o estado com os clientes retornados
          setServices(data);
          setError(null);
        } catch (error) {
            setError(error.message);
        }
      };

      const handleSearch = async () => {
        try {
          // Realizar a chamada à API para buscar os serviços pelo nome
          const response = await fetch(`URL_DA_API_PARA_BUSCAR_SERVICOS?nome=${searchText}`);

          if (!response.ok) {
            throw new Error('Falha ao buscar os serviços');
          }

          const data = await response.json();
    
          // Atualizar o estado com os serviços filtrados pelo nome
          setServices(data);
          setError(null);
        } catch (error) {
            setError(error.message);
        }
      };

      const renderServicesItem = ({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>{item.descricao}</Text>
          <Text>{item.duracao}</Text>
          <Text>{item.valor}</Text>
        </View>
      );
    

  return (
    <View>
      <Text>Listagem de Serviços</Text>

      <TextInput
        placeholder="Buscar por nome"
        value={searchText}
        onChangeText={setSearchText}
      />

      <Button title="Buscar" onPress={handleSearch} />

      {/*{error && <Text style={{ color: 'red' }}>{error}</Text>}*/}

      <FlatList
        data={services}
        renderItem={renderServicesItem}
        keyExtractor={(item) => item.id.toString()}
      />

    </View>
  )
}