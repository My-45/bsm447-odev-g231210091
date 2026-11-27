import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ListeScreen from '../screens/ListeScreen';
import KaydedilenlerScreen from '../screens/KaydedilenlerScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Liste" component={ListeScreen} />
      <Tab.Screen name="Kaydedilenler" component={KaydedilenlerScreen} />
    </Tab.Navigator>
  );
}