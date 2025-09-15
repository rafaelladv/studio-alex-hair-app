import * as Notifications from 'expo-notifications';
import HomeScreen from './src/screens/Home/indexHome';
import FlatListScreen from './src/screens/Listas/indexFlatList';
import NotificationsScreen from './src/screens/Notifications/indexNotifications';
import IconsScreen from './src/screens/icons/indexIcon';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldShowAlert: true,
    shouldSetBadge: true,
  }),
});

export default function App() {
  return (
   <>
   <NotificationsScreen/>
   </>
  );
}


