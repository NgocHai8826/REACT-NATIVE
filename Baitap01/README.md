# Bài tập 1: Làm quen React Native

Dự án được tạo theo yêu cầu bài tập tại:
`https://hoctructuyencntt.github.io/ReactNative/Baitap01.html`

## Cấu trúc dự án (đáp ứng cả 2 cách)

- **Cách 2 (đang cấu hình chạy mặc định trong `App.js`)**: Tách mỗi component thành 1 tập tin JS riêng và kết hợp trong `App.js`:
  - `components/Header.js` — Component `Header`
  - `components/Main.js` — Component `Main`
  - `components/Footer.js` — Component `Footer`
  - `components/Home.js` — Component `Home` kết hợp `<Header />`, `<Main />`, `<Footer />`
  - `App.js` — Nhúng và hiển thị `<Home />`
- **Cách 1 (lưu tham khảo tại `App.cach1.js`)**: Tạo tất cả các component `Header`, `Footer`, `Main`, `Home` trong cùng 1 tập tin `App.js` theo đúng hướng dẫn PDF `Huong dan Bai01_TH01.pdf`. Nếu muốn chạy thử Cách 1, chỉ cần copy nội dung `App.cach1.js` sang `App.js`.

## Cách mở và chạy bằng VS Code

1. Mở thư mục `D:\React Native\Baitap01` trong VS Code (`File` -> `Open Folder...`).
2. Mở Terminal tích hợp trong VS Code (`Ctrl + ~`).
3. Chạy ứng dụng:
   - Chạy Expo server (quét QR bằng app **Expo Go** trên điện thoại):
     ```bash
     npm start
     ```
   - Chạy trên trình duyệt Web:
     ```bash
     npm run web
     ```
   - Chạy trên Android Emulator (nếu đã cài Android Studio):
     ```bash
     npm run android
     ```
