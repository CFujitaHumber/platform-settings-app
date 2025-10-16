import { StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PlatformHeader } from '../../components';

const HomeScreen = () => {
	const navigation = useNavigation();

	return (
		<SafeAreaView style={styles.container} >
			<PlatformHeader title="Home" nav={navigation} />
		</SafeAreaView >
	)
};
const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
});
export default HomeScreen;
