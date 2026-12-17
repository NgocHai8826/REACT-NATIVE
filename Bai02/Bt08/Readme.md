# TravellingApp · VietTravel

- **Tên bài nộp:** `TravellingApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/travellingapp

---

## 1. Tổng quan giao diện và cấu trúc Tab + Drawer + Stack Navigation

**TravellingApp** (**VietTravel Explorer**) là ứng dụng khám phá điểm đến du lịch Việt Nam gồm 6 địa điểm nổi bật, kết hợp **Bottom Tab Navigation** (`Trang chủ`, `Yêu thích`, `Cá nhân`), **Stack Navigation** (`MainTabs` → `Detail`) và **Drawer Menu** trượt ngang (`Khám phá du lịch`, `Giới thiệu`, `Cài đặt`, `Liên hệ`) tích hợp đổi giao diện Sáng/Tối qua Context API (`FavoritesContext`, `DrawerContext`).

### Luồng màn hình chính & Drawer Menu
| Tab Trang chủ (`Explore`) | Màn hình Chi tiết (`Detail`) | Tab Yêu thích (`Favorites`) | Tab Cá nhân (`Profile`) | Menu Drawer (`☰`) |
| :---: | :---: | :---: | :---: | :---: |
| ![Trang chủ](./images/bt08_home.png) | ![Chi tiết](./images/bt08_detail.png) | ![Yêu thích](./images/bt08_favorites.png) | ![Cá nhân](./images/bt08_profile.png) | ![Drawer](./images/bt08_drawer.png) |

### Các màn hình Drawer & Chuyển đổi giao diện Sáng / Tối (cập nhật mới)
| Giới thiệu (`Hero & Thống kê`) | Giới thiệu (`Tính năng & Phát triển`) | Liên hệ (`ContactScreen`) | Cài đặt (`Nền sáng`) | Cài đặt (`Nền tối`) | Trang chủ (`Nền tối`) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| ![Giới thiệu 1](./images/bt08_about.png) | ![Giới thiệu 2](./images/bt08_about_info.png) | ![Liên hệ](./images/bt08_contact.png) | ![Cài đặt sáng](./images/bt08_settings.png) | ![Cài đặt tối](./images/bt08_settings_dark.png) | ![Trang chủ tối](./images/bt08_home_dark.png) |

| Tập tin / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `App.js` | Kết hợp `Tab.Navigator` (`HomeTab`, `FavoritesTab`, `ProfileTab`), `Stack.Navigator` (`MainTabs` → `Detail`), panel Drawer trượt bằng `Animated.timing` và lớp phủ backdrop tối khi mở menu. |
| `components/TravelHeader.js` | Nút `☰` mở Drawer, tên ứng dụng `VietTravel` và badge đếm số địa điểm yêu thích (`❤️ 2`) cập nhật theo `FavoritesContext`. |
| `components/CategoryList.js` | Hàng chip lọc ngang (`Tất cả`, `Biển đảo`, `Núi rừng`, `Phố cổ`, `Sinh thái`), chip đang chọn đổi nền `#0284C7` chữ trắng. |
| `components/DestinationCard.js` | Thẻ địa điểm hiển thị ảnh, nút tim góc phải chuyển đổi `❤️` / `🤍`, badge danh mục, điểm đánh giá và giá dự kiến; đồng bộ màu nền/chữ Sáng/Tối từ `DrawerContext`. |
| `components/FavoriteCard.js` & `ProfileInfo.js` | Thẻ ngang trong tab `Yêu thích` (kèm nút bỏ thích) và hồ sơ sinh viên `Hồ Sỹ Ngọc Hải` trong tab `Cá nhân`. |
| `screens/DrawerScreens.js` | Gồm `AboutScreen` (Hero card `VietTravel Explorer`, thống kê `6+` / `4` / `3`, danh sách `FEATURES`, bảng `Thông tin phát triển`), `SettingsScreen` (bật/tắt `Giao diện ban đêm` đổi toàn bộ `colors`) và `ContactScreen` (gửi phản hồi nhanh). |

---

## 2. Code và thay đổi giao diện điều hướng & các màn hình Drawer (`App.js`, `screens/DrawerScreens.js`)

### Kết hợp Stack + Drawer (`App.js`)
- **`ExploreStack` & `AppShell`:** `ExploreStack` quản lý `MainTabs` và `Detail`; khi chọn mục trong Drawer (`Explore`, `About`, `Settings`, `Contact`), `activeDrawer` đổi màn hình hiển thị tương ứng và `Animated.timing` trượt panel Drawer (`-DRAWER_WIDTH` ↔ `0`).

```jsx
<Stack.Navigator>
  <Stack.Screen
    name="MainTabs"
    component={MainTabs}
    options={{ headerShown: false }}
  />
  <Stack.Screen
    name="Detail"
    component={DetailScreen}
    options={{ title: 'Chi tiết địa điểm' }}
  />
</Stack.Navigator>
```

```jsx
useEffect(() => {
  Animated.timing(slideAnim, {
    toValue: drawerOpen ? 0 : -DRAWER_WIDTH,
    duration: 240,
    useNativeDriver: false,
  }).start();
}, [drawerOpen, slideAnim]);
```

### Màn hình `AboutScreen` mới (`screens/DrawerScreens.js`)
- **Hero Card & Thống kê nhanh (`heroCard`, `statsRow`):** Hiển thị banner `🌏 VietTravel Explorer` theo `colors.bannerBg`, theo sau là 3 ô thống kê `6+ Điểm đến`, `4 Danh mục`, `3 Điều hướng` và khối giới thiệu ứng dụng.
- **Tính năng nổi bật (`FEATURES.map`) & Thông tin phát triển:** Render 4 tính năng kèm icon box màu `colors.accentBg`, bảng thông tin tác giả (`Hồ Sỹ Ngọc Hải`, `CDCNTT18B10`, `Công nghệ Thông tin`, `React Native · Expo`, `Đà Nẵng, Việt Nam`) và toàn bộ màu nền/chữ tự động đổi theo `colors` khi bật nền tối.

```jsx
const FEATURES = [
  {
    icon: '🗺️',
    title: 'Khám phá theo danh mục',
    desc: 'Lọc nhanh điểm đến theo Biển đảo, Núi rừng, Phố cổ và Sinh thái.',
  },
  {
    icon: '❤️',
    title: 'Danh sách yêu thích đồng bộ',
    desc: 'Lưu trữ tức thì các địa điểm mơ ước để dễ dàng lên lịch trình.',
  },
  {
    icon: '📋',
    title: 'Thông tin chi tiết, rõ ràng',
    desc: 'Hiển thị chi phí tham khảo, mùa du lịch đẹp nhất và trải nghiệm nên thử.',
  },
  {
    icon: '🌙',
    title: 'Hỗ trợ giao diện Sáng / Tối',
    desc: 'Chuyển đổi linh hoạt chế độ nền tối bảo vệ mắt ở mọi màn hình.',
  },
];
```

```jsx
{/* Hero Card & Thống kê nhanh */}
<View style={[styles.heroCard, { backgroundColor: colors.bannerBg }]}>
  <View style={styles.logoCircle}>
    <Text style={styles.heroEmoji}>🌏</Text>
  </View>
  <Text style={styles.heroTitle}>VietTravel Explorer</Text>
  <Text style={styles.heroTagline}>
    Khám phá trọn vẹn vẻ đẹp Việt Nam trên một ứng dụng
  </Text>
</View>

<View style={styles.statsRow}>
  <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
    <Text style={[styles.statNum, { color: colors.accent }]}>6+</Text>
    <Text style={[styles.statLabel, { color: colors.subText }]}>Điểm đến</Text>
  </View>
  <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
    <Text style={[styles.statNum, { color: colors.accent }]}>4</Text>
    <Text style={[styles.statLabel, { color: colors.subText }]}>Danh mục</Text>
  </View>
  <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
    <Text style={[styles.statNum, { color: colors.accent }]}>3</Text>
    <Text style={[styles.statLabel, { color: colors.subText }]}>Điều hướng</Text>
  </View>
</View>
```

### `SettingsScreen` (Chuyển đổi Sáng / Tối) & `ContactScreen` (`screens/DrawerScreens.js`)
- **Công tắc `Giao diện ban đêm`:** Khi gạt `Switch` gọi `toggleDarkMode()`, `DrawerContext` chuyển `colors` từ `LIGHT_COLORS` (`#F8FAFC` / `#FFFFFF`) sang `DARK_COLORS` (`#0F172A` / `#1E293B`), đổi dòng mô tả thành `Đang bật chế độ nền tối` và cập nhật tức thì toàn bộ màn hình `Cài đặt`, `Trang chủ`, `Giới thiệu`, `Liên hệ`.
- **`ContactScreen`:** Cho phép nhập nội dung vào `TextInput` và nhấn `Gửi liên hệ` để hiển thị thông báo phản hồi (`window.alert` trên web hoặc `Alert.alert` trên mobile).

```jsx
<View style={[styles.switchRow, styles.lastRow]}>
  <View style={styles.switchInfo}>
    <Text style={[styles.switchLabel, { color: colors.text }]}>
      Giao diện ban đêm
    </Text>
    <Text style={[styles.switchDesc, { color: colors.subText }]}>
      {isDarkMode ? 'Đang bật chế độ nền tối' : 'Đang dùng chế độ nền sáng'}
    </Text>
  </View>
  <Switch value={isDarkMode} onValueChange={toggleDarkMode} />
</View>
```

---

## 3. Code và thay đổi giao diện các Component con (`components/`)

### `components/CategoryList.js`
- **Thay đổi trạng thái chip bộ lọc (`chipActive`):** Chip trùng `selectedCategory` đổi nền `#0284C7`, chữ trắng (`chipTextActive`) và tự động lọc danh sách `DESTINATIONS` trên `HomeScreen`.

```jsx
{categories.map((cat) => {
  const active = selectedCategory === cat;
  return (
    <Pressable
      key={cat}
      onPress={() => onSelectCategory(cat)}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {cat}
      </Text>
    </Pressable>
  );
})}
```

### `components/DestinationCard.js`
- **Chuyển trạng thái Yêu thích & chủ đề màu (`isFavorite`, `colors`):** Nút tim ở góc trên bên phải chuyển tức thì giữa `❤️` và `🤍`, đồng thời toàn bộ màu nền thẻ, viền, tiêu đề và giá đều đọc động từ `colors` trong `DrawerContext` (nền sáng `#FFFFFF` hoặc nền tối `#1E293B`).

```jsx
export default function DestinationCard({
  destination,
  isFavorite,
  onPress,
  onToggleFavorite,
}) {
  const { colors } = useContext(DrawerContext);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
        pressed && styles.cardPressed,
      ]}
    >
      <Image
        source={{ uri: destination.image }}
        style={styles.image}
        resizeMode="cover"
      />

      <Pressable
        onPress={onToggleFavorite}
        style={({ pressed }) => [styles.heartBtn, pressed && styles.pressed]}
      >
        <Text style={styles.heartIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
      </Pressable>
      ...
```
