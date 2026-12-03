import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState('');

  const save = () => {
    if (text.trim()) setSaved(text.trim());
  };

  const clear = () => {
    setText('');
    setSaved('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.box}
        placeholder="Nhập nội dung cần ghi nhớ..."
        value={text}
        onChangeText={setText}
      />

      <View style={styles.row}>
        <Pressable style={[styles.box, styles.btn]} onPress={save}>
          <Text>Lưu</Text>
        </Pressable>
        <Pressable style={[styles.box, styles.btn]} onPress={clear}>
          <Text>Xóa</Text>
        </Pressable>
      </View>

      <Text style={styles.box}>
        {saved ? `Nội dung đã lưu: ${saved}` : 'Chưa lưu nội dung'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  row: { flexDirection: 'row', gap: 12 },
  box: { borderWidth: 1, padding: 12 },
  btn: { flex: 1, alignItems: 'center' },
});