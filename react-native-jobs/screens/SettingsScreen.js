import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { Component } from "react";
import { View, Text, StyleSheet } from "react-native";
import { connect } from "react-redux";
import { clearLikedJobs } from "../actions";
import { Button } from "@rneui/themed";

class SettingsScreen extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Button
          title="Reset liked jobs"
          icon={<MaterialIcons name="delete-forever" size={22} color="white" />}
          buttonStyle={{ backgroundColor: "#333" }}
          onPress={this.props.clearLikedJobs}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  }
});

export default connect(
  null,
  { clearLikedJobs }
)(SettingsScreen);
