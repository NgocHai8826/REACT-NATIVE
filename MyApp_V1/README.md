# MyApp_V1 · DeviceCare

Ứng dụng React Native (**DeviceCare**) hỗ trợ quản lý sửa chữa và bảo hành thiết bị điện tử cá nhân, được xây dựng và chạy trực tuyến trên **Expo Snack**.

## Liên kết ứng dụng Expo Snack

- **Chạy trực tiếp trên Expo Snack:** https://snack.expo.dev/@ngochai0808/myapp_v1

## Tài liệu thiết kế riêng

- Xem mô tả chi tiết về ý tưởng ứng dụng, các chức năng chính, danh sách component React Native và các component tự tạo tại: [THIET_KE_UNG_DUNG.md](./THIET_KE_UNG_DUNG.md)

## Cấu trúc dự án trên Expo Snack

- `App.js`: Màn hình chính quản lý 3 tab (**Thiết bị**, **Thống kê**, **Cài đặt**), tìm kiếm, lọc trạng thái và điều phối modal.
- `components/`:
  - `RepairCard.js`: Thẻ hiển thị tóm tắt phiếu sửa chữa.
  - `RepairFormModal.js`: Modal thêm mới và chỉnh sửa phiếu sửa chữa.
  - `RepairDetailModal.js`: Modal xem chi tiết, đổi trạng thái nhanh và xóa phiếu.
  - `StatsView.js`: Màn hình thống kê chi phí và thời hạn bảo hành còn lại.
  - `StatusBadge.js`: Nhãn hiển thị trạng thái thiết bị.
  - `theme.js`: Bảng màu, cấu hình trạng thái/danh mục và các hàm định dạng.
  - `sampleData.js`: Dữ liệu mẫu và hàm lưu/đọc dữ liệu.

## Hướng dẫn mở và chạy thử

1. Truy cập liên kết Expo Snack: https://snack.expo.dev/@ngochai0808/myapp_v1
2. Chọn khung xem trước **Web**, **Android** hoặc **iOS** ở phía bên phải trình soạn thảo (hoặc quét mã QR bằng ứng dụng **Expo Go** trên điện thoại).
3. Thử nghiệm các thao tác: tìm kiếm, lọc theo trạng thái, nhấn `+` để thêm phiếu, chạm vào một thẻ để xem chi tiết / đổi trạng thái / sửa / xóa, chuyển sang tab **Thống kê** và **Cài đặt**.
