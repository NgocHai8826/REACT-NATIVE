# MyApp_V2 · DeviceCare OS

- **Tên bài nộp:** `MyApp_V2`
- **Link ứng dụng trên Expo Snack (`MyApp_V2`):** https://snack.expo.dev/@ngochai0808/myapp_v2
- **Link phiên bản nền chưa thiết kế giao diện (`MyApp_V1`):** https://snack.expo.dev/@ngochai0808/myapp_v1

---

## 1. Tổng quan sự thay đổi giao diện (`MyApp_V1` → `MyApp_V2`)

Ở phiên bản **MyApp_V1**, toàn bộ ứng dụng nằm trong một `ScrollView` duy nhất với các `Text`, `TextInput`, `Button` mặc định, chưa có `StyleSheet` hay phân tách component giao diện. Sang **MyApp_V2**, ứng dụng được tái cấu trúc theo phong cách **Dark Tech** (`#090D16`, `#111827`, điểm nhấn Cyan `#06B6D4`), tách nhỏ thành các component UI riêng biệt trong thư mục `components/` và tổ chức điều hướng 3 tab + 2 Modal.

| MyApp_V1 (Chưa thiết kế giao diện) | MyApp_V2 (Đã thiết kế giao diện Dark Tech) |
| :---: | :---: |
| ![Giao diện MyApp_V1](./images/v1_home.png) | ![Giao diện chính MyApp_V2](./images/v2_home.png) |

### Bảng nâng cấp thành phần React Native & cấu trúc component

| Thành phần | MyApp_V1 | MyApp_V2 |
| :--- | :--- | :--- |
| Khung màn hình | `ScrollView` (`style={{ padding: 16 }}`) | `SafeAreaView` + `StatusBar` (`barStyle="light-content"`) + `TabBar` 3 tab dưới cùng |
| Nút bấm & thao tác | `Button` mặc định của hệ điều hành | `Pressable` tùy biến màu nền, bo góc, trạng thái `pressed` |
| Nhập liệu & bộ lọc | `TextInput` không viền, nhóm `Button` xếp dọc | `searchBox` bo góc có icon `🔍`, `ScrollView horizontal` chứa `filterChip` bo tròn |
| Danh sách phiếu | `filtered.map(...)` render trực tiếp trong `ScrollView` | `FlatList` tối ưu hiệu năng kèm `ListEmptyComponent` và nút nổi `fab` (`＋`) |
| Thẻ phiếu & trạng thái | Khối `View` + nhiều dòng `Text` thô | Component `RepairCard` + `StatusBadge` bo tròn theo `STATUS_CONFIG` |
| Thêm / Sửa & Chi tiết | Nằm chung trên màn hình chính | Tách thành 2 `Modal` riêng: `RepairFormModal` và `RepairDetailModal` |
| Thống kê & Cài đặt | Hiển thị bằng các dòng `Text` ở đầu/cuối trang | Tách thành tab **Thống kê** (`StatsView`) và tab **Cài đặt** (`settingsBox`) |

---

## 2. Sự thay đổi các thành phần trong component `App.js`

### 2.1. Khung màn hình, `SafeAreaView`, `StatusBar` và `Header`

- **MyApp_V1 (`App.js`):** Chỉ dùng `<ScrollView>` và `<Text>` tiêu đề thô.
```jsx
<ScrollView style={{ padding: 16 }}>
  <Text>DeviceCare - Đầy đủ chức năng (Chưa thiết kế giao diện)</Text>
```

- **MyApp_V2 (`App.js`):** Bọc ngoài bằng `SafeAreaView` nền tối `#090D16`, đặt `StatusBar`, tạo khối `header` có badge `● DEVICECARE OS` và tiêu đề thay đổi theo `activeTab`.
```jsx
<SafeAreaView style={styles.safeArea}>
  <StatusBar barStyle="light-content" />

  <View style={styles.header}>
    <View>
      <Text style={styles.headerBadge}>● DEVICECARE OS</Text>
      <Text style={styles.headerTitle}>
        {activeTab === 'home'
          ? 'Quản lý Thiết bị'
          : activeTab === 'stats'
          ? 'Thống kê & Bảo hành'
          : 'Cài đặt Hệ thống'}
      </Text>
    </View>
  </View>
```
```jsx
safeArea: { flex: 1, backgroundColor: COLORS.background },
header: {
  backgroundColor: COLORS.surface,
  paddingHorizontal: 16,
  paddingVertical: 14,
  borderBottomWidth: 1,
  borderBottomColor: COLORS.border,
},
headerBadge: {
  fontSize: 10,
  fontWeight: '800',
  letterSpacing: 1.2,
  color: COLORS.primaryDark,
  marginBottom: 2,
},
headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.text },
```

### 2.2. Khối thẻ tóm tắt số liệu (`summaryRow`, `summaryCard`)

- **MyApp_V1 (`App.js`):** Hiển thị 3 dòng chữ rời rạc.
```jsx
<Text>Tổng số phiếu: {stats.total}</Text>
<Text>Đang xử lý: {stats.activeCount}</Text>
<Text>Tổng chi phí: {formatCurrency(stats.totalCost)}</Text>
```

- **MyApp_V2 (`App.js`):** Sắp xếp thành 3 thẻ nằm ngang (`flexDirection: 'row'`), bo góc `14` và có đường viền nhấn màu trên đỉnh thẻ (`borderTopWidth: 2`).
```jsx
<View style={styles.summaryRow}>
  <View style={[styles.summaryCard, { borderTopColor: COLORS.accent }]}>
    <Text style={styles.summaryLabel}>ĐANG XỬ LÝ</Text>
    <Text style={styles.summaryValue}>{stats.activeCount}</Text>
  </View>
  <View style={[styles.summaryCard, { borderTopColor: COLORS.success }]}>
    <Text style={styles.summaryLabel}>TỔNG PHIẾU</Text>
    <Text style={styles.summaryValue}>{stats.total}</Text>
  </View>
  <View style={[styles.summaryCard, { flex: 1.5, borderTopColor: COLORS.primary }]}>
    <Text style={styles.summaryLabel}>TỔNG CHI PHÍ</Text>
    <Text style={[styles.summaryValue, { color: COLORS.primaryDark }]} numberOfLines={1}>
      {formatCurrency(stats.totalCost)}
    </Text>
  </View>
</View>
```
```jsx
summaryRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 14 },
summaryCard: {
  flex: 1,
  backgroundColor: COLORS.surface,
  borderRadius: 14,
  padding: 12,
  borderWidth: 1,
  borderColor: COLORS.border,
  borderTopWidth: 2,
},
summaryLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6, color: COLORS.textMuted },
summaryValue: { fontSize: 17, fontWeight: '800', color: COLORS.text, marginTop: 4 },
```

### 2.3. Ô tìm kiếm (`searchBox`) và thanh lọc trạng thái cuộn ngang (`filterRow`, `filterChip`)

- **MyApp_V1 (`App.js`):** `TextInput` không có khung viền và các nút `<Button>` mặc định xuống dòng.
```jsx
<TextInput
  placeholder="Tìm tên thiết bị, lỗi, cửa hàng..."
  value={keyword}
  onChangeText={setKeyword}
/>
<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 6 }}>
  <Button title="Tất cả" onPress={() => setStatusFilter('all')} />
  {STATUSES.map((s) => (
    <Button key={s} title={STATUS_LABELS[s]} onPress={() => setStatusFilter(s)} />
  ))}
</View>
```

- **MyApp_V2 (`App.js`):** Thiết kế `searchBox` có icon tìm kiếm + nút xóa nhanh `✕`, kết hợp `ScrollView horizontal` chứa các `Pressable` dạng chip bo tròn (`borderRadius: 999`), chip đang chọn nổi bật màu Cyan `#06B6D4`.
```jsx
<View style={styles.searchBox}>
  <Text style={styles.searchIcon}>🔍</Text>
  <TextInput
    style={styles.searchInput}
    placeholder="Tìm thiết bị, lỗi, cửa hàng..."
    placeholderTextColor={COLORS.textMuted}
    value={search}
    onChangeText={setSearch}
  />
  {search.length > 0 && (
    <Pressable onPress={() => setSearch('')}>
      <Text style={styles.clearText}>✕</Text>
    </Pressable>
  )}
</View>

<View>
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.filterRow}
  >
    {FILTERS.map((f) => {
      const active = filter === f.key;
      return (
        <Pressable
          key={f.key}
          onPress={() => setFilter(f.key)}
          style={[styles.filterChip, active && styles.filterChipActive]}
        >
          <Text style={[styles.filterText, active && { color: '#090D16', fontWeight: '700' }]}>
            {f.label}
          </Text>
        </Pressable>
      );
    })}
  </ScrollView>
</View>
```

### 2.4. Danh sách `FlatList`, nút nổi `fab`, thanh `TabBar` và Tab Cài đặt

- Chuyển danh sách từ `filtered.map(...)` sang `FlatList` kết hợp `ListEmptyComponent` và nút tròn nổi `fab` (`position: 'absolute'`, `right: 20`, `bottom: 20`, `borderRadius: 28`).
- Bổ sung component `TabButton` ở cuối màn hình với 3 tab (`Thiết bị`, `Thống kê`, `Cài đặt`) và giao diện `settingsBox` (thẻ thông tin `infoBox`, nút nạp dữ liệu mẫu `actionBtn`, nút xóa nổi bật đỏ `dangerBtn`).

| Màn hình chính (`Home` + `FlatList` + `FAB`) | Tab Cài đặt (`settingsBox` + `TabBar`) |
| :---: | :---: |
| ![Màn hình chính MyApp_V2](./images/v2_home.png) | ![Tab Cài đặt MyApp_V2](./images/v2_settings.png) |

```jsx
<FlatList
  data={filteredRepairs}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.listContent}
  renderItem={({ item }) => (
    <RepairCard item={item} onPress={() => setSelectedItem(item)} />
  )}
  ListEmptyComponent={
    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>🛠️</Text>
      <Text style={styles.emptyTitle}>Chưa có phiếu sửa chữa</Text>
      <Text style={styles.emptySubtitle}>
        Nhấn nút + bên dưới để thêm thiết bị mới hoặc nạp dữ liệu mẫu.
      </Text>
    </View>
  }
/>

<Pressable
  style={styles.fab}
  onPress={() => {
    setEditingItem(null);
    setFormVisible(true);
  }}
>
  <Text style={styles.fabText}>＋</Text>
</Pressable>
```

---

## 3. Sự thay đổi và code các component trong thư mục `components/`

### 3.1. `components/theme.js` — Bảng màu Dark Tech & cấu hình trạng thái

Thay vì dùng màu mặc định rời rạc ở V1, `MyApp_V2` chuẩn hóa toàn bộ bảng màu `COLORS` và cấu hình màu sắc từng trạng thái `STATUS_CONFIG` (màu chữ `color` + màu nền `bg`).

```js
export const COLORS = {
  primary: '#06B6D4',       // Electric Cyan
  primaryLight: '#083344',  // Deep Cyan Glow
  primaryDark: '#22D3EE',   // Bright Cyan Text
  accent: '#6366F1',        // Tech Indigo
  background: '#090D16',    // Midnight Obsidian
  surface: '#111827',       // Dark Card Surface
  surfaceAlt: '#1A2234',    // Input & Secondary Surface
  text: '#F8FAFC',          // Crisp White
  textSecondary: '#94A3B8', // Cool Slate
  textMuted: '#64748B',
  border: '#1E293B',
  borderGlow: '#164E63',
  danger: '#F87171',
  dangerLight: '#450A0A',
  success: '#34D399',
  successLight: '#064E3B',
};

export const STATUS_CONFIG = {
  pending: { label: 'Chờ kiểm tra', color: '#FBBF24', bg: '#451A03' },
  in_progress: { label: 'Đang sửa', color: '#38BDF8', bg: '#082F49' },
  completed: { label: 'Hoàn thành', color: '#34D399', bg: '#064E3B' },
  returned: { label: 'Đã nhận máy', color: '#A78BFA', bg: '#2E1065' },
};
```

### 3.2. `components/StatusBadge.js` — Nhãn trạng thái bo tròn

- **Thay đổi giao diện:** Ở V1 chỉ in chuỗi `Trạng thái: ...`. Ở V2 tách thành component `StatusBadge` dạng pill (`borderRadius: 999`) đổi màu theo trạng thái (`Chờ kiểm tra`, `Đang sửa`, `Hoàn thành`, `Đã nhận máy`).

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { STATUS_CONFIG } from './theme';

export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  return (
    <View style={[styles.badge, { backgroundColor: cfg.bg }]}>
      <Text style={[styles.text, { color: cfg.color }]}>{cfg.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
```

### 3.3. `components/RepairCard.js` — Thẻ hiển thị phiếu sửa chữa

- **Thay đổi giao diện:** Ở V1 mỗi phiếu là một khối `<View style={{ marginVertical: 8 }}>` chứa các dòng `<Text>` và 6 nút `<Button>` chen chúc. Ở V2, component `RepairCard` gói gọn thành một thẻ `Pressable` nền `#111827`, bo góc `16`, có hiệu ứng nhấn (`pressed`), ảnh thu nhỏ `52x52` bo góc (hoặc `iconBox` theo loại thiết bị), tên thiết bị, hãng/cửa hàng, `StatusBadge`, mô tả lỗi 2 dòng và `costPill` nổi bật góc dưới phải.

```jsx
export default function RepairCard({ item, onPress }) {
  const emojiIcon = CATEGORY_ICONS[item.category] || '🛠️';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && { borderColor: COLORS.primary, opacity: 0.9 },
      ]}
    >
      <View style={styles.header}>
        {item.imageUri ? (
          <Image source={{ uri: item.imageUri }} style={styles.thumb} />
        ) : (
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>{emojiIcon}</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.deviceName} numberOfLines={1}>
            {item.deviceName}
          </Text>
          <Text style={styles.brand} numberOfLines={1}>
            {item.brand.toUpperCase()} • {item.shopName}
          </Text>
        </View>
        <StatusBadge status={item.status} />
      </View>

      <Text style={styles.issue} numberOfLines={2}>
        {item.issueDescription}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.metaText}>📅 Gửi: {formatDateVN(item.sentDate)}</Text>
        <View style={styles.costPill}>
          <Text style={styles.cost}>{formatCurrency(item.cost)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
```
```jsx
const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    resizeMode: 'cover',
  },
  costPill: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.borderGlow,
  },
  cost: { fontSize: 14, fontWeight: '700', color: COLORS.primaryDark },
});
```

### 3.4. `components/StatsView.js` — Màn hình Thống kê & Bảo hành

- **Thay đổi giao diện:** Ở V1 chỉ liệt kê số liệu bằng chữ ở mục `=== 1. THỐNG KÊ ===`. Ở V2 tách thành component màn hình riêng với `heroCard` viền Cyan (`fontSize: 30`), thanh tiến trình phần trăm theo loại thiết bị (`progressTrack`, `progressFill`) và danh sách bảo hành kèm huy hiệu xanh `Còn Xd` (`daysBadge`).

| Màn hình `StatsView` (`MyApp_V2`) |
| :---: |
| ![Màn hình thống kê StatsView](./images/v2_stats.png) |

```jsx
<ScrollView contentContainerStyle={styles.content}>
  <View style={styles.heroCard}>
    <Text style={styles.heroTag}>ANALYTICS • TỔNG CHI PHÍ</Text>
    <Text style={styles.heroValue}>{formatCurrency(totalSpent)}</Text>
    <Text style={styles.heroSub}>Đồng bộ trên {repairs.length} phiếu thiết bị</Text>
  </View>

  <Text style={styles.sectionTitle}>PHÂN BỔ THEO LOẠI THIẾT BỊ</Text>
  <View style={styles.card}>
    {byCategory.map(([cat, data]) => {
      const pct = totalSpent > 0 ? Math.round((data.cost / totalSpent) * 100) : 0;
      return (
        <View key={cat} style={styles.catBlock}>
          <View style={styles.rowTop}>
            <Text style={styles.rowTitle}>{CATEGORY_LABELS[cat] || cat} ({data.count})</Text>
            <Text style={styles.rowAmount}>{formatCurrency(data.cost)}</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${pct}%` }]} />
          </View>
        </View>
      );
    })}
  </View>

  <Text style={styles.sectionTitle}>BẢO HÀNH ĐANG HOẠT ĐỘNG</Text>
  <View style={styles.card}>
    {activeWarranties.map((item) => (
      <View key={item.id} style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.rowTitle}>{item.deviceName}</Text>
          <Text style={styles.rowSub}>
            {item.shopName} • {formatDateVN(item.sentDate)} ({item.warrantyMonths} tháng)
          </Text>
        </View>
        <View style={styles.daysBadge}>
          <Text style={styles.daysText}>Còn {item.remainingDays}d</Text>
        </View>
      </View>
    ))}
  </View>
</ScrollView>
```

### 3.5. `components/RepairDetailModal.js` — Modal xem chi tiết & cập nhật trạng thái nhanh

- **Thay đổi giao diện:** Khi chạm vào một `RepairCard`, ứng dụng mở `Modal` trượt từ dưới lên (`animationType="slide"`), hiển thị ảnh lớn `heroImage`, thẻ tiêu đề `headerCard` + `StatusBadge` + chi phí cỡ lớn, dãy nút `statusRow` cập nhật trạng thái 1 chạm, bảng `infoCard` (`DetailRow`) và 2 nút hành động `Chỉnh sửa` / `Xóa phiếu`.

| `RepairDetailModal` (`MyApp_V2`) |
| :---: |
| ![Modal chi tiết thiết bị](./images/v2_detail_modal.png) |

```jsx
<Modal visible={!!item} animationType="slide" onRequestClose={onClose}>
  <View style={styles.wrapper}>
    <View style={styles.topBar}>
      <Text style={styles.topTitle}>Chi tiết thiết bị</Text>
      <Pressable onPress={onClose} style={styles.closeBtn}>
        <Text style={styles.closeText}>✕</Text>
      </Pressable>
    </View>

    <ScrollView contentContainerStyle={styles.content}>
      {item.imageUri ? <Image source={{ uri: item.imageUri }} style={styles.heroImage} /> : null}

      <View style={styles.headerCard}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.deviceName}</Text>
            <Text style={styles.subtitle}>
              {item.brand} • {CATEGORY_LABELS[item.category] || 'Khác'}
            </Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
        <Text style={styles.cost}>{formatCurrency(item.cost)}</Text>
      </View>

      <Text style={styles.sectionTitle}>CẬP NHẬT TRẠNG THÁI NHANH</Text>
      <View style={styles.statusRow}>
        {STATUS_ORDER.map((s) => {
          const active = item.status === s;
          return (
            <Pressable
              key={s}
              onPress={() => onChangeStatus(item.id, s)}
              style={[styles.statusBtn, active && styles.statusBtnActive]}
            >
              <Text style={[styles.statusBtnText, active && { color: '#090D16', fontWeight: '700' }]}>
                {STATUS_CONFIG[s].label}
              </Text>
            </Pressable>
          );
        })}
      </View>
```

### 3.6. `components/RepairFormModal.js` — Modal thêm mới & chỉnh sửa phiếu

- **Thay đổi giao diện:** Ở V1 biểu mẫu nằm cố định ở phần `=== 3. THÊM PHIẾU MỚI ===`, các ô nhập xếp dọc không nền và chọn loại/trạng thái bằng `Button`. Ở V2 tách thành `Modal` riêng, chia 2 cột hợp lý (`Hãng` / `Serial`, `Cửa hàng` / `SĐT`, `Chi phí` / `Bảo hành`, `Ngày gửi` / `Ngày hẹn trả`), các ô `TextInput` dùng nền `COLORS.surfaceAlt` bo góc `12`, chọn loại và trạng thái bằng chip `Pressable` (`chipWrap`, `chipActive`), có xem trước ảnh (`previewImage`) và nút lưu `saveBtn`.

| `RepairFormModal` (`MyApp_V2`) |
| :---: |
| ![Modal thêm chỉnh sửa phiếu](./images/v2_form_modal.png) |

```jsx
<View style={styles.row}>
  <View style={{ flex: 1 }}>
    <Text style={styles.label}>HÃNG</Text>
    <TextInput
      style={styles.input}
      placeholder="Apple, Sony..."
      placeholderTextColor={COLORS.textMuted}
      value={brand}
      onChangeText={setBrand}
    />
  </View>
  <View style={{ flex: 1 }}>
    <Text style={styles.label}>SERIAL / IMEI</Text>
    <TextInput
      style={styles.input}
      placeholder="Tùy chọn"
      placeholderTextColor={COLORS.textMuted}
      value={serialNumber}
      onChangeText={setSerialNumber}
    />
  </View>
</View>

<Text style={styles.label}>LOẠI THIẾT BỊ</Text>
<View style={styles.chipWrap}>
  {CATEGORIES.map((c) => {
    const active = category === c;
    return (
      <Pressable
        key={c}
        onPress={() => setCategory(c)}
        style={[styles.chip, active && styles.chipActive]}
      >
        <Text style={[styles.chipText, active && styles.chipTextActive]}>
          {CATEGORY_LABELS[c]}
        </Text>
      </Pressable>
    );
  })}
</View>
```
```jsx
input: {
  backgroundColor: COLORS.surfaceAlt,
  borderWidth: 1,
  borderColor: COLORS.border,
  borderRadius: 12,
  paddingHorizontal: 12,
  paddingVertical: 11,
  fontSize: 15,
  color: COLORS.text,
},
chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
saveBtn: {
  marginTop: 24,
  backgroundColor: COLORS.primary,
  paddingVertical: 15,
  borderRadius: 12,
  alignItems: 'center',
},
```
