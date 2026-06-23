// src/navigation/EventsStack.js
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import EventosScreen from '../screens/events/EventosScreen';
import CadastroEventoScreen from '../screens/events/CadastroEventoScreen';
import DetalhesEventoScreen from '../screens/events/DetalhesEventoScreen';
import EdicaoEventoScreen from '../screens/events/EdicaoEventoScreen';

const Stack = createNativeStackNavigator();

export default function EventsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ListaEventos" component={EventosScreen} />
      <Stack.Screen name="CadastroEvento" component={CadastroEventoScreen} />
      <Stack.Screen name="DetalhesEvento" component={DetalhesEventoScreen} />
      <Stack.Screen name="EdicaoEvento" component={EdicaoEventoScreen} />
    </Stack.Navigator>
  );
}