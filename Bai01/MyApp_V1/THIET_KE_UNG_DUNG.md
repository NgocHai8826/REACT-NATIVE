# Thiết kế ứng dụng: DeviceCare (MyApp_V1)

> **Chủ đề:** Quản lý sửa chữa thiết bị điện tử cá nhân

---

## 1. Ý tưởng ứng dụng

**DeviceCare** là ứng dụng di động hỗ trợ người dùng quản lý việc sửa chữa và bảo hành các thiết bị điện tử cá nhân (điện thoại, laptop, máy tính bảng, thiết bị âm thanh, đồng hồ thông minh...) một cách có hệ thống, thay thế cho việc ghi chép thủ công hoặc lưu rời rạc.

Ứng dụng giúp người dùng theo dõi xuyên suốt vòng đời một lần sửa chữa: từ lúc gửi máy (**Chờ kiểm tra**, **Đang sửa**), đến khi hoàn tất (**Hoàn thành**, **Đã nhận máy**), kiểm soát chi phí sửa chữa theo từng loại thiết bị và theo dõi số ngày bảo hành còn lại.

---

## 2. Chức năng chính

1. **Quản lý danh sách, tìm kiếm & lọc phiếu sửa chữa:**
   - Hiển thị danh sách các phiếu sửa chữa dưới dạng thẻ trực quan.
   - Tìm kiếm nhanh theo từ khóa: tên thiết bị, hãng, mô tả lỗi hoặc tên cửa hàng sửa chữa.
   - Lọc phiếu theo trạng thái xử lý (`Tất cả`, `Chờ kiểm tra`, `Đang sửa`, `Hoàn thành`, `Đã nhận máy`).
2. **Thao tác CRUD & cập nhật trạng thái phiếu (Thêm / Xem / Sửa / Xóa):**
   - **Thêm mới phiếu:** Nhập đầy đủ thông tin thiết bị, hãng, Serial/IMEI, loại thiết bị, mô tả lỗi, cửa hàng, SĐT cửa hàng, chi phí, số tháng bảo hành, ngày gửi, ngày hẹn trả, trạng thái, link ảnh (URL) và ghi chú.
   - **Xem chi tiết & cập nhật nhanh:** Xem toàn bộ thông tin phiếu, đổi nhanh trạng thái trực tiếp trên màn hình chi tiết, chuyển sang chỉnh sửa hoặc xóa phiếu (có hộp thoại xác nhận).
3. **Thống kê & theo dõi bảo hành (`StatsView`):**
   - Tóm tắt nhanh trên màn hình chính: số máy đang xử lý (`Chờ kiểm tra` + `Đang sửa`), tổng số phiếu và tổng chi phí.
   - Màn hình **Thống kê & Bảo hành**: hiển thị tổng chi phí đã ghi nhận, phân tích chi phí và số lần sửa theo từng loại thiết bị, cùng danh sách thiết bị đang còn thời hạn bảo hành (tính số ngày còn lại).
4. **Cài đặt & quản lý dữ liệu cục bộ:**
   - Nạp 3 phiếu dữ liệu mẫu để thử nghiệm nhanh hoặc xóa toàn bộ dữ liệu (có hộp thoại xác nhận trước khi xóa).
   - Lưu trữ tạm trên trình duyệt (`localStorage` khi chạy bản Web) để giữ dữ liệu khi thao tác.

---

## 3. Component và Chức năng từng Component

### a) Component & API cơ bản của React Native (và Expo)

| Thành phần | Vai trò & Chức năng trong ứng dụng |
| :--- | :--- |
| `SafeAreaView` | Bao bọc toàn bộ màn hình chính, tránh vùng tai thỏ / thanh trạng thái hệ thống. |
| `StatusBar` | Tùy chỉnh giao diện thanh trạng thái hệ thống (`barStyle="dark-content"`). |
| `View` | Chia bố cục các khối giao diện (Header, thẻ thống kê tóm tắt, ô tìm kiếm, thanh tab dưới, các khung nội dung). |
| `Text` | Hiển thị tiêu đề, nhãn, số liệu thống kê, tên thiết bị, chi phí và nội dung mô tả. |
| `TextInput` | Ô nhập từ khóa tìm kiếm thiết bị/lỗi/cửa hàng và các ô nhập liệu trong biểu mẫu thêm/sửa phiếu. |
| `Pressable` | Xử lý các thao tác chạm (chọn bộ lọc, nút `+` thêm phiếu, mở chi tiết thẻ, chuyển tab, thao tác trong modal/cài đặt). |
| `ScrollView` | Tạo thanh lọc trạng thái cuộn ngang ở màn hình chính và cho phép cuộn nội dung dài ở các màn hình/modal chi tiết, biểu mẫu, thống kê. |
| `FlatList` | Hiển thị danh sách phiếu sửa chữa tối ưu hiệu năng kèm trạng thái rỗng (`ListEmptyComponent`). |
| `Modal` | Tạo cửa sổ bật lên cho biểu mẫu thêm/sửa (`RepairFormModal`) và màn hình chi tiết phiếu (`RepairDetailModal`). |
| `Image` | Hiển thị ảnh thu nhỏ thiết bị trên thẻ (`RepairCard`), ảnh xem trước trong biểu mẫu và ảnh lớn trong chi tiết. |
| `Alert` / `Platform` | Hiển thị hộp thoại xác nhận khi xóa phiếu / xóa toàn bộ dữ liệu hoặc cảnh báo thiếu trường bắt buộc (phân biệt `Platform.OS === 'web'` với mobile). |
| `StyleSheet` | Định nghĩa màu sắc, kích thước, bo góc, đường viền và bố cục Flexbox cho toàn bộ giao diện. |
| `Ionicons` (`@expo/vector-icons`) | Hiển thị các biểu tượng trực quan (tìm kiếm, thêm `+`, đóng `close`, loại thiết bị, lịch, thanh tab). |

### b) Component tự tạo và module hỗ trợ (thư mục `components/`)

| Tệp / Component | Loại | Chức năng cụ thể |
| :--- | :--- | :--- |
| `RepairCard.js` (`RepairCard`) | Component UI | Thẻ hiển thị tóm tắt từng phiếu sửa chữa gồm: ảnh thiết bị (hoặc icon theo loại), tên thiết bị, hãng, cửa hàng, `StatusBadge`, mô tả lỗi, ngày gửi và chi phí. |
| `RepairFormModal.js` (`RepairFormModal`) | Component Modal | Cửa sổ biểu mẫu dùng chung cho **Thêm mới** và **Chỉnh sửa** phiếu sửa chữa; kiểm tra các trường bắt buộc (tên thiết bị, mô tả lỗi, cửa hàng) trước khi lưu. |
| `RepairDetailModal.js` (`RepairDetailModal`) | Component Modal | Cửa sổ xem chi tiết đầy đủ thông tin một phiếu, cho phép cập nhật nhanh trạng thái (`Chờ kiểm tra` / `Đang sửa` / `Hoàn thành` / `Đã nhận máy`), mở form sửa hoặc xác nhận xóa phiếu. |
| `StatsView.js` (`StatsView`) | Component màn hình | Màn hình tab **Thống kê & Bảo hành**: tính tổng chi phí sửa chữa, thống kê chi phí theo từng nhóm thiết bị và liệt kê các thiết bị còn hạn bảo hành kèm số ngày còn lại. |
| `StatusBadge.js` (`StatusBadge`) | Component UI | Nhãn hiển thị màu sắc và tên trạng thái của phiếu thiết bị dựa theo cấu hình `STATUS_CONFIG`. |
| `theme.js` | Module cấu hình & tiện ích | Lưu bảng màu (`COLORS`), nhãn/icon loại thiết bị (`CATEGORY_LABELS`, `CATEGORY_ICONS`), cấu hình trạng thái (`STATUS_CONFIG`) và các hàm định dạng tiền tệ (`formatCurrency`), ngày (`formatDateVN`), tính ngày bảo hành (`getWarrantyRemainingDays`). |
| `sampleData.js` | Module dữ liệu | Chứa 3 phiếu dữ liệu mẫu (`SAMPLE_REPAIRS`: MacBook Air M2, iPhone 15 Pro, Sony WH-1000XM5) và hàm đọc/lưu dữ liệu (`loadInitialRepairs`, `persistRepairs`). |

---

## 4. Tổ chức điều hướng & luồng sử dụng chính

- **Thanh điều hướng 3 tab dưới cùng (`TabButton` trong `App.js`):**
  1. **Thiết bị (`home`):** Thống kê nhanh → Tìm kiếm → Lọc trạng thái → Danh sách `FlatList` (`RepairCard`) → Nút nổi `+` mở `RepairFormModal`, chạm vào thẻ mở `RepairDetailModal`.
  2. **Thống kê (`stats`):** Hiển thị component `StatsView`.
  3. **Cài đặt (`settings`):** Hiển thị thông tin ứng dụng, số lượng phiếu đang lưu, nút nạp dữ liệu mẫu và nút xóa toàn bộ dữ liệu.
