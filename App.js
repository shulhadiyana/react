import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import Utama from './layar/Utama';
import Detail from './layar/Detail';
const Stack = createNativeStackNavigator();
export default function App() {
 return (
 <NavigationContainer>
 <StatusBar style="dark" />
 <Stack.Navigator initialRouteName="Utama">
 <Stack.Screen name="Utama" component={Utama}
 options={{ title: 'Perpustakaan Mini' }} />
 <Stack.Screen name="Detail" component={Detail}
 options={{ title: 'Detail Buku' }} />
 </Stack.Navigator>
 </NavigationContainer>
 );
}
