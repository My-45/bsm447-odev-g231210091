import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ListeScreen from '../screens/ListeScreen';
import KaydedilenlerScreen from '../screens/KaydedilenlerScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#2563eb',
        tabBarIcon: ({ color, size, focused }) => {
          let ad;
          if (route.name === 'Liste') {
            ad = focused ? 'list' : 'list-outline';
          } else {
            ad = focused ? 'bookmark' : 'bookmark-outline';
          }
          return <Ionicons name={ad} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Liste" component={ListeScreen} options={{ title: 'Tarihte Bugün' }} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerScreen} />
    </Tab.Navigator>
  );
}