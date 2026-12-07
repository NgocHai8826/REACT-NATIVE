import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Footer = () => (
  <View style={styles.container}>
    <Text style={styles.text}>Footer</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#f5f5f5',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  text: {
    fontSize: 14,
    color: '#616161',
  },
});

export default Footer;
