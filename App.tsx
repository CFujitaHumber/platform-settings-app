/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
	SafeAreaProvider,
} from 'react-native-safe-area-context';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, SettingsScreen } from './src/screens';

import { NavigationContainer } from '@react-navigation/native';
const Stack = createNativeStackNavigator();

function RootStack() {
	return (
		<Stack.Navigator initialRouteName="Home">
			<Stack.Screen name='Home' component={HomeScreen} />
			<Stack.Screen name='Settings' component={SettingsScreen} />
		</Stack.Navigator>
	)
}
function App() {
	return (
		<NavigationContainer>
			<SafeAreaProvider>
				<RootStack />
			</SafeAreaProvider>
		</NavigationContainer>
	);
}



export default App;
