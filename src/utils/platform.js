import { Platform } from 'react-native';
export const isIOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const PLATFORM_COLORS_LIGHT = {
	ios: {
		primary: '#007AFF',
		background: '#f2f2f7',
		text: '#000000',
	},
	android: {
		primary: '#2196F3',
		background: '#f5f5f5',
		text: '#212121',
	},
};
export const PLATFORM_COLORS_DARK = {
	ios: {
		primary: '#003D7A',
		background: '#001E3D',
		text: '#f2f2f7',
	},
	android: {
		primary: '#064374',
		background: '#212121',
		text: '#f5f5f5',
	},
};
export const getCurrentPlatformColors = (darkMode) => {
	if (darkMode) {
		return PLATFORM_COLORS_DARK[Platform.OS] || PLATFORM_COLORS_DARK.android
	}
	return PLATFORM_COLORS_LIGHT[Platform.OS] || PLATFORM_COLORS_LIGHT.android;
};
