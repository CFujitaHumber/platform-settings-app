import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { getCurrentPlatformColors } from '../../utils/platform';
import Icon from '@react-native-vector-icons/material-icons';
const AndroidHeader = ({ nav, title, darkMode = false }) => {
	const colors = getCurrentPlatformColors(darkMode);

	const onMenuPress = () => {
		nav.navigate("back");
	}
	return (
		<View style={[styles.header, { backgroundColor: colors.primary }]}>
			<TouchableOpacity
				style={[styles.actionButton, styles.favoriteButton]}
				onPress={() => onMenuPress()}
				accessible={true}
				accessibilityRole="button"
				accessibilityLabel="Open Menu"
			>
				<Icon
					name={'menu'}
					size={24}
					color={colors.secondary}
				/>
			</TouchableOpacity>
			<Icon style={styles.icon} size={24} color={colors.secondary} />
			<Text style={[styles.headerTitle, { color: colors.text }]}>{title}</Text>
		</View>
	);
};
const styles = StyleSheet.create({
	icon: {},
	header: {
		paddingVertical: 20,
		paddingHorizontal: 16,
		paddingTop: 40,
		elevation: 4,
	},
	headerTitle: {
		fontSize: 24,
		fontWeight: 'bold',
	},
	headerSubtitle: {
		fontSize: 14,
		marginTop: 4,
		opacity: 0.7,
	},
});

export default AndroidHeader;
