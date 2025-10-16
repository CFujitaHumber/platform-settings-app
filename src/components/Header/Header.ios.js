import { StyleSheet, View, Text } from 'react-native';
import { getCurrentPlatformColors, isIOS } from '../../utils/platform';
const IOSHeader = ({ darkMode = false }) => {
	const colors = getCurrentPlatformColors(darkMode);
	return (
		<View
			style={[
				styles.header,
				{ backgroundColor: isIOS ? colors.background : colors.primary },
			]}
		>
			<Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
			<Text style={[styles.headerSubtitle, { color: colors.text }]}>
				{'iOS Style'}
			</Text>
		</View>
	);
};
const styles = StyleSheet.create({
	header: {
		paddingVertical: 20,
		paddingHorizontal: 16,
		paddingTop: 60,
		borderBottomWidth: StyleSheet.hairlineWidth,
		borderBottomColor: '#c6c6c8',
	},
	headerTitle: {
		fontSize: 34,
		fontWeight: 'bold',
	},
	headerSubtitle: {
		fontSize: 14,
		marginTop: 4,
		opacity: 0.7,
	},
})
export default IOSHeader;
