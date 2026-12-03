# PRE-TEST E1 — REACT NATIVE (E1-A): Ứng dụng Ghi nhớ nhanh

- **Mã sinh viên:** `CDCNTT18B10`
- **Mã lớp:** `CDCNTT18B`
- **Ngày thực hiện:** `2026-12-03`
- **Môi trường:** Expo / Expo Snack 
- **Link chạy trực tiếp (Expo Snack):** https://snack.expo.dev/@ngochai08/app

---

## 1. Cấu trúc dữ liệu trong thư mục

```text
react-native-pretest/
├── App.js                  # Mã nguồn ứng dụng Ghi nhớ nhanh
├── TRA_LOI.md              # Bài làm phân tích, sửa lỗi và kiểm thử (T1–T4)
├── README.md               # Mô tả câu lệnh chính, cách chạy và kết quả cuối cùng
└── evidence/
    ├── Ketqua_Luu.png      # Ảnh kết quả khi bấm Lưu ("Bài kiểm tra")
    └── KetQua_Xoa.png      # Ảnh kết quả khi bấm Xóa ("Chưa lưu nội dung")
```

---

## 2. Mô tả các câu lệnh thực hiện chính (`App.js` & `TRA_LOI.md`)

### 2.1. Khai báo hook và thành phần giao diện gốc

```javascript
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
```

- Sử dụng `useState` từ `react` để quản lý trạng thái và các component có sẵn của `react-native` (`View`, `Text`, `TextInput`, `Pressable`, `StyleSheet`).

### 2.2. Khởi tạo state quản lý dữ liệu

```javascript
const [text, setText] = useState('');
const [saved, setSaved] = useState('');
```

- `text`: Lưu nội dung người dùng đang nhập trong ô `TextInput`.
- `saved`: Lưu nội dung đã được xác nhận lưu để hiển thị ở khung kết quả.

### 2.3. Câu lệnh xử lý sự kiện Lưu và Xóa

```javascript
const save = () => {
  if (text.trim()) setSaved(text.trim());
};

const clear = () => {
  setText('');
  setSaved('');
};
```

- **`save`**: Dùng `text.trim()` loại bỏ khoảng trắng đầu/cuối; nếu còn ký tự hợp lệ thì cập nhật `saved = text.trim()`. Trường hợp ô nhập rỗng hoặc chỉ toàn khoảng trắng sẽ bỏ qua, giữ nguyên kết quả đã lưu trước đó.
- **`clear`**: Đặt cả `text` và `saved` về chuỗi rỗng `''` để đưa ứng dụng về trạng thái ban đầu.

### 2.4. Câu lệnh dựng giao diện và hiển thị kết quả có điều kiện

```jsx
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
```

- `TextInput` liên kết hai chiều qua `value={text}` và `onChangeText={setText}`.
- Hai nút `Pressable` (**Lưu** và **Xóa**) gắn tham chiếu hàm `onPress={save}` và `onPress={clear}`.
- Toán tử điều kiện `{saved ? ... : ...}` hiển thị `Nội dung đã lưu: ${saved}` khi đã lưu, hoặc `'Chưa lưu nội dung'` khi `saved` rỗng.

### 2.5. Câu lệnh định dạng bố cục (`StyleSheet.create`)

```javascript
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, gap: 12 },
  title: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  row: { flexDirection: 'row', gap: 12 },
  box: { borderWidth: 1, padding: 12 },
  btn: { flex: 1, alignItems: 'center' },
});
```

- Căn giữa màn hình (`container`), xếp hai nút nằm ngang chia đều chiều rộng (`row`, `btn`), tạo khung viền và khoảng đệm đồng nhất (`box`).

### 2.6. Câu lệnh sửa lỗi ở Phần 3 (`TRA_LOI.md`)

- **Lỗi:** Truyền `increase()` thay vì truyền hàm vào `onPress`, làm hàm tự chạy ngay khi render gây lặp vô tận và mất tác dụng nút nhấn.
- **Câu lệnh sửa:**

```jsx
<Button title="Tăng" onPress={increase} />
```

---

## 3. Cách chạy ứng dụng

1. **Chạy trực tiếp trên Expo Snack:**
   - Truy cập https://snack.expo.dev/@ngochai08/app
   - Chọn **Web** (xem trực tiếp trên trình duyệt), **My Device** (quét QR bằng ứng dụng **Expo Go**), hoặc **iOS / Android** (trình giả lập trực tuyến).
2. **Chạy từ tệp `App.js`:**
   - Mở https://snack.expo.dev/, dán hoặc import nội dung [`App.js`](./App.js) vào trình soạn thảo rồi chạy xem trước.
   - *(Nếu chạy trên máy cục bộ bằng dự án Expo có sẵn, thay thế nội dung `App.js` của dự án đó bằng tệp `App.js` này và chạy `npx expo start`.)*

---

## 4. Kết quả cuối cùng

### 4.1. Tổng hợp kết quả kiểm thử (theo `TRA_LOI.md`)

| Mã test | Kịch bản kiểm thử | Kết quả quan sát | Kết luận |
| :---: | :--- | :--- | :---: |
| **T1** | Nhập `"Bài kiểm tra"` → nhấn **Lưu** | Cập nhật thành `"Nội dung đã lưu: Bài kiểm tra"`, không dư khoảng trắng đầu/cuối | Đạt — đã kiểm chứng |
| **T2** | Để trống ô nhập → nhấn **Lưu** | Giữ nguyên `"Nội dung đã lưu: Bài kiểm tra"`, không bị ghi đè | Đạt — đã kiểm chứng |
| **T3** | Nhập 5 dấu cách `"     "` → nhấn **Lưu** | Không thay đổi vùng kết quả, vẫn giữ `"Nội dung đã lưu: Bài kiểm tra"` | Đạt — đã kiểm chứng |
| **T4** | Nhập `"Hoàn thành"` khi đang lưu `"Bài kiểm tra"` → nhấn **Xóa** | Ô nhập trở về trống, vùng kết quả hiển thị `"Chưa lưu nội dung"` | Đạt — đã kiểm chứng |

### 4.2. Hình ảnh minh họa (`evidence/`)

| Trạng thái sau khi Lưu (`Ketqua_Luu.png`) | Trạng thái sau khi Xóa (`KetQua_Xoa.png`) |
| :---: | :---: |
| ![Kết quả khi lưu nội dung](./evidence/Ketqua_Luu.png) | ![Kết quả khi xóa nội dung](./evidence/KetQua_Xoa.png) |
| Nhập `"Bài kiểm tra"` và bấm **Lưu** → hiển thị `"Nội dung đã lưu: Bài kiểm tra"` | Bấm **Xóa** → ô nhập về gợi ý `"Nhập nội dung cần ghi nhớ..."` và hiển thị `"Chưa lưu nội dung"` |
