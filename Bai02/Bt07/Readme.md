# BookingApp · BadmintonHub & PitchBook

- **Tên bài nộp:** `BookingApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/-bookingapp

---

## 1. Tổng quan giao diện và luồng điều hướng 4 màn hình

**BookingApp** (**BadmintonHub & PitchBook**) là ứng dụng đặt sân Cầu lông, Bóng đá mini & Pickleball gồm 4 màn hình kết nối qua **Stack Navigation**, truyền tham số qua `route.params`, nhập liệu bằng `TextInput`, phản hồi chạm `Pressable`, quản lý trạng thái bằng `useState` và tái sử dụng 4 component (`ServiceCard`, `DateSelector`, `TimeSlot`, `BookingSummary`).

| HomeScreen (`Danh sách sân`) | ServiceDetailScreen (`Chi tiết sân`) | BookingScreen (`Đặt lịch sân`) | ConfirmationScreen (`Xác nhận`) |
| :---: | :---: | :---: | :---: |
| ![HomeScreen](./images/bt07_home.png) | ![ServiceDetailScreen](./images/bt07_detail.png) | ![BookingScreen](./images/bt07_booking.png) | ![ConfirmationScreen](./images/bt07_confirm.png) |

| Màn hình / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `screens/HomeScreen.js` + `ServiceCard.js` | Hiển thị lời chào `Hồ Sỹ Ngọc Hải`, banner `GIẢM 15% GIỜ THẤP ĐIỂM` và `FlatList` 6 sân thể thao; nhấn vào sân để chuyển sang `ServiceDetail`. |
| `screens/ServiceDetailScreen.js` | Nhận `service` từ `route.params`, hiển thị ảnh lớn, hạng mục, đánh giá, khu vực phụ trách, danh sách tiện ích và 2 nút `Quay lại` / `Đặt sân ngay →`. |
| `screens/BookingScreen.js` | Chứa `DateSelector`, `TimeSlot`, 2 ô `TextInput` (tên khách hàng & ghi chú), thẻ xem trước `BookingSummary` cập nhật trực tiếp và nút `Xác nhận` tạo mã `#PBxxxx`. |
| `screens/ConfirmationScreen.js` | Hiển thị khung thành công (`🏆 Đặt sân thành công!`), `BookingSummary` kèm mã `#PB9336`, nút `✏️ Thay đổi lịch hẹn` (`goBack()`) và `🏠 Về trang chủ` (`popToTop()`). |

---

## 2. Code và thay đổi giao diện các màn hình (`screens/`)

### `screens/BookingScreen.js` & `screens/ConfirmationScreen.js`
- **Cập nhật xem trước trực tiếp (Live Preview):** Mỗi khi chọn ngày (`DateSelector`), chọn khung giờ (`TimeSlot`) hay nhập tên/ghi chú (`TextInput`), component `BookingSummary` bên dưới tự động cập nhật ngay theo `selectedDate`, `selectedTime`, `customerName`, `note`.
- **Chuyển màn hình kèm tham số (`route.params`):** Nhấn `Xác nhận` sẽ điều hướng sang `Confirmation` với toàn bộ thông tin đặt sân và `bookingCode`; ở `ConfirmationScreen`, nhấn `✏️ Thay đổi lịch hẹn` gọi `navigation.goBack()`, hoặc nhấn `🏠 Về trang chủ` gọi `navigation.popToTop()`.

```jsx
<DateSelector
  dates={AVAILABLE_DATES}
  selectedDate={selectedDate}
  onSelectDate={setSelectedDate}
/>

<TimeSlot
  slots={AVAILABLE_TIMES}
  selectedTime={selectedTime}
  onSelectTime={setSelectedTime}
/>

<View style={styles.inputGroup}>
  <Text style={styles.label}>👤 Tên khách hàng / Tên đội *</Text>
  <TextInput
    style={styles.input}
    placeholder="Nhập họ tên hoặc tên đội bóng..."
    placeholderTextColor="#94A3B8"
    value={customerName}
    onChangeText={setCustomerName}
  />
</View>

<Text style={styles.previewTitle}>Xem trước thông tin đặt sân</Text>
<BookingSummary
  service={service}
  selectedDate={selectedDate}
  selectedTime={selectedTime}
  customerName={customerName.trim()}
  note={note.trim()}
/>
```

```jsx
export default function ConfirmationScreen({ route, navigation }) {
  const {
    service,
    selectedDate,
    selectedTime,
    customerName,
    note,
    bookingCode,
  } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.successBox}>
          <View style={styles.iconCircle}>
            <Text style={styles.iconText}>🏆</Text>
          </View>
          <Text style={styles.successTitle}>Đặt sân thành công!</Text>
          <Text style={styles.successSub}>
            Sân đã được giữ chỗ cho bạn. Vui lòng đến check-in tại quầy trước giờ chơi 10 phút.
          </Text>
        </View>

        <BookingSummary
          service={service}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
          customerName={customerName}
          note={note}
          bookingCode={bookingCode}
        />

        <View style={styles.actions}>
          <Pressable onPress={() => navigation.goBack()} style={styles.editBtn}>
            <Text style={styles.editBtnText}>✏️ Thay đổi lịch hẹn</Text>
          </Pressable>
          <Pressable onPress={() => navigation.popToTop()} style={styles.homeBtn}>
            <Text style={styles.homeBtnText}>🏠 Về trang chủ</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
```

---

## 3. Code và thay đổi giao diện các Component con (`components/`)

### `components/DateSelector.js`
- **Trạng thái ngày được chọn (`dateCardSelected`):** Thẻ ngày đang chọn đổi nền sang xanh lá `#16A34A` và chữ trắng, các ngày còn lại giữ nền trắng viền xám `#E2E8F0`.

```jsx
{dates.map((item) => {
  const isSelected = selectedDate?.id === item.id;
  return (
    <Pressable
      key={item.id}
      onPress={() => onSelectDate(item)}
      style={({ pressed }) => [
        styles.dateCard,
        isSelected && styles.dateCardSelected,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.weekday, isSelected && styles.textSelected]}>
        {item.weekday}
      </Text>
      <Text style={[styles.dayNum, isSelected && styles.textSelected]}>
        {item.dayNum}
      </Text>
    </Pressable>
  );
})}
```

### `components/TimeSlot.js`
- **Phân biệt 3 trạng thái khung giờ:**
  - `isSelected`: nền xanh `#16A34A` (`slotSelected`), chữ trắng.
  - `disabled` (`!slot.available`, ví dụ khung giờ `17:30`): khóa nhấn `disabled={true}`, nền xám nhạt `#F1F5F9` (`slotDisabled`) và nhãn tự động đổi thành `Đã đặt`.
  - Khung giờ trống chưa chọn: nền trắng, hiện buổi `Sáng` / `Chiều` / `Tối`.

```jsx
{slots.map((slot) => {
  const isSelected = selectedTime?.id === slot.id;
  const disabled = !slot.available;
  return (
    <Pressable
      key={slot.id}
      disabled={disabled}
      onPress={() => onSelectTime(slot)}
      style={({ pressed }) => [
        styles.slotBox,
        isSelected && styles.slotSelected,
        disabled && styles.slotDisabled,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text
        style={[
          styles.timeText,
          isSelected && styles.textSelected,
          disabled && styles.textDisabled,
        ]}
      >
        {slot.time}
      </Text>
      <Text
        style={[
          styles.periodText,
          isSelected && styles.textSelected,
          disabled && styles.textDisabled,
        ]}
      >
        {disabled ? 'Đã đặt' : slot.period}
      </Text>
    </Pressable>
  );
})}
```
