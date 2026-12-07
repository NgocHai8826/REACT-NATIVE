import React from 'react';
import { Platform, StatusBar as RNStatusBar, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Home from './components/Home';

/**
 * Cách 2 (đang dùng mặc định):
 * Tách các component Header, Main, Footer, Home thành các tập tin JS riêng
 * trong thư mục ./components và kết hợp trong App.js.
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Home />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight || 24 : 44,
  },
});
