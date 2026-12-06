import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './navigation/TabNavigator';
import DetayScreen from './screens/DetayScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
    headerStyle: { backgroundColor: '#2563eb' },
    headerTintColor: '#fff',
  }}>
        <Stack.Screen
          name="Sekmeler"
          component={TabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Detay" component={DetayScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}