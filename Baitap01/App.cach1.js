import React, { Component } from 'react';
import { Platform, StatusBar, StyleSheet, Text, View } from 'react-native';

/**
 * Cách 1 (theo hướng dẫn Huong dan Bai01_TH01.pdf):
 * Tạo tất cả các component Header, Footer, Main, Home trong cùng một tập tin App.js.
 * Để chạy cách này, copy nội dung tập tin này đè vào App.js.
 */
const Header = () => (
  <View>
    <Text>HEADER</Text>
  </View>
);

const Footer = () => (
  <View>
    <Text>Footer</Text>
  </View>
);

const Main = () => (
  <View>
    <Text> Main </Text>
  </View>
);

class Home extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Header />
        <Main />
        <Footer />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 44,
    paddingHorizontal: 12,
  },
});

export default Home;
