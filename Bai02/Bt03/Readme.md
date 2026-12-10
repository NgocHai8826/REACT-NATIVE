# ProductApp · KeyGear Store

- **Tên bài nộp:** `ProductApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/productapp

---

## 1. Tổng quan giao diện và cấu trúc ứng dụng

**ProductApp** (**KeyGear Store**) là ứng dụng cửa hàng phụ kiện bàn phím và gaming gear được thiết kế theo phong cách **Dark Tech** (`#090D16`, thẻ `#111827`, điểm nhấn Cyan `#06B6D4` và xanh ngọc `#34D399`). Ứng dụng hỗ trợ tìm kiếm theo từ khóa, lọc theo danh mục sản phẩm (`Tất cả`, `Bàn phím`, `Tai nghe`, `Phụ kiện`), thêm vào giỏ hàng cập nhật số lượng lẫn tổng tiền theo thời gian thực và thanh toán đơn hàng.

| Giao diện chính (`KeyGear Store`) | Lọc `Bàn phím` & Thêm giỏ (`1 món · 1.890.000 ₫`) |
| :---: | :---: |
| ![Giao diện chính KeyGear Store](./images/productapp_home.png) | ![Lọc danh mục và thêm vào giỏ hàng](./images/productapp_search_cart.png) |

| Tập tin / Component | Vai trò chính |
| :--- | :--- |
| `App.js` | Khung `SafeAreaView` (`#090D16`), `StatusBar` (`light-content`), tiêu đề `header` kèm huy hiệu `6 SP`, ô tìm kiếm `searchInput`, thanh chip lọc danh mục `ScrollView horizontal`, danh sách `FlatList` và thanh giỏ hàng `cartBar` ở cạnh dưới. |
| `components/ProductCard.js` | Thẻ sản phẩm nền tối `#111827` bố cục ngang (`flexDirection: 'row'`), ảnh `94x94`, nhãn danh mục `#22D3EE`, nhãn kết nối `connTag` (`#2E1065` / `#A78BFA`), mô tả 2 dòng, giá `#34D399` và nút `+ Thêm giỏ` (`#06B6D4`). |

---

## 2. Code và thay đổi giao diện các thành phần trong `App.js`

- **Thanh tiêu đề `header` & huy hiệu số lượng `badge`:** Nền `#111827`, viền dưới `#1E293B`, tên thương hiệu `⌨️ KeyGear Store` bên trái và huy hiệu `{GEAR_PRODUCTS.length} SP` (`backgroundColor: '#083344'`, viền `#164E63`, chữ `#22D3EE`) bên phải.
- **Ô tìm kiếm `searchInput` & dãy chip lọc danh mục `chipRow`:**
  - `searchInput` dùng nền tối `#111827`, viền `#1E293B`, chữ sáng `#F8FAFC`.
  - `ScrollView horizontal` hiển thị các chip `CATEGORIES`; khi chọn danh mục (ví dụ `Bàn phím`), chip chuyển sang style `chipActive` (`backgroundColor: '#06B6D4'`) và `chipTextActive` (`color: '#090D16'`).
- **Thanh giỏ hàng & thanh toán (`cartBar`):** Cố định phía dưới màn hình, hiển thị động `cart.count` (`🛒 Giỏ hàng (X món)`) và tổng tiền `cart.total.toLocaleString('vi-VN') + ' ₫'` màu `#34D399`, kèm nút `Thanh toán` (`checkoutBtn`).

```jsx
export default function App() {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('Tất cả');
  const [cart, setCart] = useState({ count: 0, total: 0 });

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GEAR_PRODUCTS.filter((item) => {
      const matchCat = selectedCat === 'Tất cả' || item.category === selectedCat;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, selectedCat]);

  const handleAdd = (product) => {
    setCart((prev) => ({
      count: prev.count + 1,
      total: prev.total + product.price,
    }));
  };

  const handleCheckout = () => {
    const msg =
      cart.count === 0
        ? 'Giỏ hàng đang trống. Hãy chọn ít nhất 1 sản phẩm!'
        : `Đặt thành công ${cart.count} sản phẩm • Tổng: ${cart.total.toLocaleString('vi-VN')} ₫`;
    if (Platform.OS === 'web') window.alert(msg);
    else Alert.alert('KeyGear Checkout', msg);
    if (cart.count > 0) setCart({ count: 0, total: 0 });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>⌨️ KeyGear Store</Text>
          <Text style={styles.subtitle}>Phụ kiện Bàn phím & Gaming Gear</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{GEAR_PRODUCTS.length} SP</Text>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm bàn phím, tai nghe, phụ kiện..."
          placeholderTextColor="#64748B"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setSelectedCat(cat)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{cat}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        ListEmptyComponent={<Text style={styles.emptyText}>Không tìm thấy sản phẩm phù hợp.</Text>}
      />

      <View style={styles.cartBar}>
        <View>
          <Text style={styles.cartCount}>🛒 Giỏ hàng ({cart.count} món)</Text>
          <Text style={styles.cartTotal}>{cart.total.toLocaleString('vi-VN')} ₫</Text>
        </View>
        <Pressable style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Thanh toán</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
```
```jsx
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#090D16' },
  header: {
    backgroundColor: '#111827',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#083344',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#164E63',
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#22D3EE' },
  chipActive: { backgroundColor: '#06B6D4', borderColor: '#06B6D4' },
  chipTextActive: { color: '#090D16', fontWeight: '700' },
  cartBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#111827',
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  cartTotal: { color: '#34D399', fontSize: 17, fontWeight: '800', marginTop: 2 },
  checkoutBtn: { backgroundColor: '#06B6D4', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10 },
});
```

---

## 3. Code và hình ảnh giao diện component `components/ProductCard.js`

- **Thẻ tối (`styles.card`):** Nền `#111827`, bo góc `16`, viền `#1E293B`, bố cục ngang (`flexDirection: 'row'`, `gap: 12`, `padding: 12`).
- **Ảnh & thông tin chi tiết:**
  - `Image` kích thước `94x94`, bo góc `12`, `resizeMode: 'cover'`.
  - Hàng đầu `topRow` hiển thị danh mục (`#22D3EE`) bên trái và nhãn chuẩn kết nối `connTag` (`Tri-Mode`, `USB-C / BT`, `Bluetooth` — nền tím `#2E1065`, chữ `#A78BFA`) bên phải.
  - Phần `footer` đặt giá tiền (`#34D399`, `fontWeight: '800'`) đối xứng với nút `Pressable` `+ Thêm giỏ` (`#06B6D4`, giảm độ mờ `opacity: 0.8` khi nhấn).

| Chi tiết component `ProductCard` |
| :---: |
| ![Component ProductCard trong KeyGear Store](./images/productapp_card.png) |

```jsx
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product, onAdd }) {
  const formatPrice = (price) => Number(price).toLocaleString('vi-VN') + ' ₫';

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.connTag}>{product.connection}</Text>
        </View>

        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          <Pressable
            onPress={() => onAdd && onAdd(product)}
            style={({ pressed }) => [styles.addBtn, pressed && { opacity: 0.8 }]}
          >
            <Text style={styles.addText}>+ Thêm giỏ</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111827',
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    flexDirection: 'row',
    padding: 12,
    gap: 12,
    alignItems: 'center',
  },
  image: {
    width: 94,
    height: 94,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    resizeMode: 'cover',
    flexShrink: 0,
  },
  body: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 11, fontWeight: '700', color: '#22D3EE', textTransform: 'uppercase', letterSpacing: 0.5 },
  connTag: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#A78BFA',
    backgroundColor: '#2E1065',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 999,
  },
  name: { fontSize: 15.5, fontWeight: '700', color: '#F8FAFC', marginTop: 4 },
  description: { fontSize: 12.5, color: '#94A3B8', marginTop: 4, lineHeight: 18 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  price: { fontSize: 15, fontWeight: '800', color: '#34D399' },
  addBtn: { backgroundColor: '#06B6D4', paddingHorizontal: 12, paddingVertical: 7, borderRadius: 8 },
  addText: { color: '#090D16', fontSize: 12, fontWeight: '800' },
});
```
