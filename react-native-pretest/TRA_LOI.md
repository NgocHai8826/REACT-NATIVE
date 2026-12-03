# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B10
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo cục bộ
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Sử dụng TextInput để nhập dữ liệu đầu vào và dùng Button để tạo các nút tương tác cơ bản Lưu, Xóa. Ở vùng hiển thị kết quả thì sẽ có Text để hiển thị kết quả thực hiện 
 Kết quả giao diện sẽ hiển thị ra:
Text hiển thị tiêu đề: Ghi nhớ nhanh
Ô nhập nội dung (TextInput)
Hiển thị 2 nút điều khiển Lưu, Xóa
Vùng hiển thị sẽ đưa ra kết quả: 
Đưa ra kết quả ban đầu hoặc sau khi nhấn nút Xóa là: "Chưa lưu nội dung"
Sau khi bấm Lưu với nội dung hợp lệ (loại khoảng trắng ở đầu/cuối) thì sẽ hiển thị nội dung nhập vào 
Với nội dung nhập vào mà là khoảng trắng hoặc rỗng thì dữ nguyên kết quả đang hiển thị trước đó

### 1.2. Các state và vai trò

inputText: Lưu nội dung nhập vào
saveText: Lưu nội dung sau khi nhấn nút Lưu để hiển thị kết

### 1.3. Luồng nhập / Lưu / Xóa

Người dùng nhập nội dung vào ô TextInput,cập nhật inputText. 
Khi nhấn nút Lưu, hệ thống sẽ kiểm tra lại nội dung nếu hợp lệ thì sẽ lưu nội dung vào saveText và hiển thị ra kết quả. 
Khi nhấn nút Xóa, sẽ xóa nội dung đang nhập và nội dung đã lưu. Hệ thống sẽ đưa ứng dụng về trạng thái ban đầu.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống người dùng nhập dữ liệu đầu vào là khoảng trắng, rồi nhấn nút Lưu. 
Kiểm tra nội dung nhập vào, nếu nội dung nhập vào là khoảng trắng thì sẽ hiển thị yêu cầu người dùng " Nhập vào nội dung ko hợp lệ vui lòng nhập lại nội dung"

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@ngochai08/app

### Ghi chú triển khai

Môi trường: Ứng dụng "Ghi nhớ nhanh" được viết trên môi trường Expo, sử dụng các compoment cơ bản và dùng các useState để quản lý trạng thái text và save. 
Bước chạy: Mở tệp App.js trên môi trường Expo, viết mã giao diện (tiêu đề, TextInput, nút Lưu, nút Xóa, vùng hiển thị kết quả) cùng hai hàm xử lý save và clear rồi chạy bản xem trước. Thực hiện nhập thử nội dung (ví dụ "Bài kiểm tra") và nhấn "Lưu" để kiểm tra hiển thị "Nội dung đã lưu: Bài kiểm tra"; thử nhấn "Lưu" khi ô nhập rỗng hoặc chỉ có khoảng trắng để xác nhận không ghi đè kết quả cũ; nhấn "Xóa" để kiểm tra ô nhập rỗng và kết quả trở về "Chưa lưu nội dung". 
Khó khăn: Cách xử lý khoảng trắng đầu hoặc cuối bằng text.trim() trước khi cập nhật vào save State. Và căn chỉnh khoảng cách giữa các ô trong bài.
Các bước chưa hoàn thiện: Chưa bổ sung hiệu ứng và màu sắc vào style của bài

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Lỗi nằm ở dòng 6

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Vì khi sử dụng hàm increase() thì hàm này sẽ chạy ngay khi mà mình chạy chương trình mà không đợi bấm. Chính điều này sẽ khiến dòng lệnh chạy với vòng lặp vô tận và nút nhấn không còn tác dụng

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô dữ liệu để trống, vùng kết quả hiển thị "Chưa lưu nội dung"

**Hành động:**

Nhập "Bài kiểm tra" vào ô nội dung và nhấn nút Lưu

**Kết quả mong đợi:**

Ô TextInput có nội dung đã gõ, vùng hiển thị kết quả cập nhật thành "Nội dung đã lưu: Bài kiểm tra"

**Kết quả quan sát:**

Sau khi nhấn Lưu, vùng hiển thị kết quả cập nhật thành công "Nội dung đã lưu: Bài kiểm tra", không có khoảng trắng ở đầu hoặc cuối và ứng dụng không bị đứng hay báo lỗi.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Vùng hiển thị kết quả đang hiển thị "Nội dung đã lưu: Bài kiểm tra", xóa hết nội dung ở ô nội dung.

**Hành động:**

Giữ nguyên ô nội dung ở trạng thái trống và nhấn nút Lưu

**Kết quả mong đợi:**

Kết quả sau khi nhấn lưu không bị gì đè, vùng hiển thị kết qua vẫn hiển thị "Nội dung đã lưu: Bài kiểm tra"

**Kết quả quan sát:**

Khi nhấn nút Lưu, kết quả ở vùng hiển thị vẫn giữ nguyên là "Nội dung đã lưu: Bài kiểm tra". Kết quả không bị đổi thành "Chưa lưu nội dung"

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Vùng hiển thị kết quả đang hiển thị "Nội dung đã lưu: Bài kiểm tra", ô nhập nội dung vẫn trống.

**Hành động:**

Nhập 5 dấu cách "     " vào ô nhập nội dung.

**Kết quả mong đợi:**

Vùng hiển thị kết quả không bị thay đổi, kết quả vẫn giữ nguyên "Nội dung đã lưu: Bài kiểm tra".

**Kết quả quan sát:**

Khi nhấn nút Lưu, ô nhập nội dung vẫn hiện các dấu cách vừa nhập và nội dung ở vùng hiển thị kết quả không bị thay đổi vẫn giữ nguyên là "Nội dung đã lưu: Bài kiểm tra", không bị gì đè lên nội dung hiển thị.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập nội dung đang có "Hoàn thành" và vùng kết quả đang hiển thị "Nội dung đã lưu: Bài kiểm tra".

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Ô nhập nội dung trở về trống và vùng kết quả đang hiển thị "Chưa lưu nội dung"

**Kết quả quan sát:**

Khi nhấn nút Xóa, ô nhập nội dung sẽ bị xóa hết nội dung và trả về ô trống. Đồng thời vùng kết quả cũng hiển thị "Chưa lưu nội dung"

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: [Chưa trả lời]
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
