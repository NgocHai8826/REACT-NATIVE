import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Main = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Main</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  text: {
    fontSize: 16,
    color: '#212121',
  },
});

export default Main;
