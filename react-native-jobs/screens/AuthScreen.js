import React from "react";
import { ActivityIndicator, Button, StyleSheet, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import * as Facebook from "expo-auth-session/providers/facebook";
import * as WebBrowser from "expo-web-browser";
import { expo } from "../app.json";
import { facebookLogin } from "../actions";

WebBrowser.maybeCompleteAuthSession();

export default function AuthScreen({ navigation }) {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);
  const [request, , prompt] = Facebook.useAuthRequest({
    clientId: expo.scheme.slice(2),
    scopes: ["public_profile"]
  });

  React.useEffect(() => {
    if (token) navigation.replace("main");
  }, [navigation, token]);

  return (
    <View style={styles.container}>
      {request ? (
        <Button title="Sign in with Facebook" onPress={() => dispatch(facebookLogin(prompt))} />
      ) : (
        <ActivityIndicator />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" }
});
