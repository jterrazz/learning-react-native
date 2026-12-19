.PHONY: check
check:
	cd react-native-authentication/functions && yarn install --frozen-lockfile
	cd react-native-authentication/functions && yarn lint
	cd react-native-authentication/functions && yarn build
