import React, { Component } from "react";
import { View, Text, StyleSheet, Platform, ScrollView, Linking } from "react-native";
import { Button, Card } from "@rneui/themed";
import { connect } from "react-redux";
import MapView from "react-native-maps";

class ReviewScreen extends Component {
  renderLikedJobs() {
    return this.props.likedJobs.map(job => {
      const { company, formattedRelativeTime, url, jobId, jobtitle } = job;
      const initialRegion = {
        longitude: job.longitude,
        latitude: job.latitude,
        latitudeDelta: 0.045,
        longitudeDelta: 0.02
      };

      return (
        <Card key={jobId}>
          <Card.Title>{jobtitle}</Card.Title>
          <View style={{ height: 200 }}>
            <MapView scrollEnabled={false} style={{ flex: 1 }} cacheEnabled={true} initialRegion={initialRegion} />
            <View style={styles.detailWrapper}>
              <Text style={styles.italics}>{company}</Text>
              <Text style={styles.italics}>{formattedRelativeTime}</Text>
            </View>
            <Button title="Apply now !" buttonStyle={{ backgroundColor: "#7741fa" }} onPress={() => Linking.openURL(url)} />
          </View>
        </Card>
      );
    });
  }

  render() {
    return <ScrollView>{this.renderLikedJobs()}</ScrollView>;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  detailWrapper: {
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-around"
  },
  italics: {
    fontStyle: "italic"
  }
});

function mapStateToProps(state) {
  return { likedJobs: state.likedJobs };
}

export default connect(mapStateToProps)(ReviewScreen);
