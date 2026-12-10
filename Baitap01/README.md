# Bài tập 1: Làm quen React Native

Bài tập thực hành tạo các component `Header`, `Main`, `Footer` và kết hợp chúng trong component `Home` để hiển thị trên ứng dụng React Native (Expo Snack) theo 2 cách.

## Liên kết Expo Snack

- **Cách 1 (viết chung trong `App.js`):** https://snack.expo.dev/@ngochai0808/baitap01-c1
- **Cách 2 (tách riêng từng file trong `components/`):** https://snack.expo.dev/@ngochai0808/baitap01-c2

---

## Cách 1: Tạo các component `Header`, `Main`, `Footer`, `Home` trong cùng tập tin `App.js`

- **Link thực hành:** https://snack.expo.dev/@ngochai0808/baitap01-c1
- Toàn bộ các component `Header`, `Main`, `Footer`, `Home` và `App` được viết trong một tệp `App.js`.

### Hình ảnh minh họa

![Bài tập 1 - Cách 1](./images/anhbaitapc1.png)

### Mã nguồn `App.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>Xin chào!</Text>
    </View>
  );
}

function Main() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Giới thiệu bản thân</Text>
      <Text style={styles.text}>Họ tên: Hồ Sỹ Ngọc Hải</Text>
      <Text style={styles.text}>Vai trò: Sinh viên</Text>
      <Text style={styles.text}>Đang làm quen với React Native và Expo.</Text>
    </View>
  );
}

function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Bài 1: Làm quen React Native</Text>
    </View>
  );
}

function Home() {
  return (
    <View style={styles.container}>
      <Header />
      <Main />
      <Footer />
    </View>
  );
}

export default function App() {
  return <Home />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#1E293B',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  main: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0F172A',
  },
  text: {
    fontSize: 15,
    marginBottom: 6,
    color: '#334155',
  },
  footer: {
    backgroundColor: '#E2E8F0',
    padding: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#475569',
  },
});
```

---

## Cách 2: Tách các component thành các tập tin JS riêng và kết hợp trong `App.js`

- **Link thực hành:** https://snack.expo.dev/@ngochai0808/baitap01-c2
- Các component được tách riêng vào thư mục `components/`:
  - `components/Header.js`
  - `components/Main.js`
  - `components/Footer.js`
  - `components/Home.js`
  - `App.js`

### Hình ảnh minh họa

![Bài tập 1 - Cách 2](./images/anhbaitapc2.png)

### Mã nguồn các tập tin

#### `App.js`

```jsx
import React from 'react';
import Home from './components/Home';

export default function App() {
  return <Home />;
}
```

#### `components/Home.js`

```jsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Header from './Header';
import Main from './Main';
import Footer from './Footer';

export default function Home() {
  return (
    <View style={styles.container}>
      <Header />
      <Main />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
```

#### `components/Header.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>Xin chào!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1E293B',
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
```

#### `components/Main.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Main() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Giới thiệu bản thân</Text>
      <Text style={styles.text}>Họ tên: Hồ Sỹ Ngọc Hải</Text>
      <Text style={styles.text}>Vai trò: Sinh viên</Text>
      <Text style={styles.text}>Đang làm quen với React Native và Expo.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0F172A',
  },
  text: {
    fontSize: 15,
    marginBottom: 6,
    color: '#334155',
  },
});
```

#### `components/Footer.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerText}>Bài 1: Làm quen React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#E2E8F0',
    padding: 12,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#475569',
  },
});
```
