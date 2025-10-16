import { Platform } from 'react-native';
const PlatformHeader = Platform.select({
	ios: () => require('./Header.ios').default,
	android: () => require('./Header.android').default,
})();

export default PlatformHeader;
