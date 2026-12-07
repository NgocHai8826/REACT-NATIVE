import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Header = () => (
  <View style={styles.container}>
    <Text style={styles.text}>HEADER</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#e3f2fd',
    borderBottomWidth: 1,
    borderBottomColor: '#90caf9',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0d47a1',
  },
});

export default Header;
