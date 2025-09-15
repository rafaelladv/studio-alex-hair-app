import { StatusBar } from 'expo-status-bar';

import LoginRoutes from './routes/LoginRoutes/loginRoutes';
import ListaClientesScreen from './src/views/Client/Lista/Lista';
import ListService from './src/views/service/List';
import RegisterService from './src/views/service/Register';


export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <RegisterService/>
    </>
  );
}


