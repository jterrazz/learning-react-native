import AsyncStorage from "@react-native-async-storage/async-storage";
import { FACEBOOK_LOGIN_SUCCESS, FACEBOOK_LOGIN_FAIL } from "./types";

export const facebookLogin = prompt => async dispatch => {
  try {
    const result = await prompt();
    const token = result.authentication?.accessToken || result.params?.access_token;
    if (result.type === "success" && token) {
      await AsyncStorage.setItem("fb_token", token);
      return dispatch({ type: FACEBOOK_LOGIN_SUCCESS, payload: token });
    }
  } catch {
    // Let the user retry from the sign-in screen.
  }
  dispatch({ type: FACEBOOK_LOGIN_FAIL });
};
