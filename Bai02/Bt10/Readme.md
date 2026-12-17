# ShoppingApp · GunplaStore

- **Tên bài nộp:** `ShoppingApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/shoppingapp

---

## 1. Tổng quan giao diện và luồng Redux Cart

**ShoppingApp** (**GunplaStore**) là ứng dụng bán mô hình Gundam gồm 8 sản phẩm (HG / RG / MG), sử dụng **Redux Toolkit** (`@reduxjs/toolkit` + `react-redux`) để đồng bộ trạng thái giỏ hàng xuyên suốt giữa danh sách sản phẩm (`HomeScreen`), chi tiết sản phẩm (`DetailScreen`), giỏ hàng (`CartScreen`) và màn hình đặt hàng thành công (`CheckoutScreen`).

| HomeScreen (`8 sản phẩm` + Badge `1`) | DetailScreen (`Thêm vào giỏ` → Badge `2`) | CartScreen (`Tăng/giảm/xóa` + Tổng `3 mô hình`) | CheckoutScreen (`Đặt hàng thành công #GP65191`) |
| :---: | :---: | :---: | :---: |
| ![HomeScreen](./images/bt10_home.png) | ![DetailScreen](./images/bt10_detail.png) | ![CartScreen](./images/bt10_cart.png) | ![CheckoutScreen](./images/bt10_checkout.png) |

| Tập tin / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `store/cartSlice.js` & `store/store.js` | Khai báo Redux slice `cart` (`addToCart`, `increaseQuantity`, `decreaseQuantity`, `removeFromCart`, `clearCart`) và các selector tự động tính tổng số lượng (`selectTotalQuantity`) và tổng tiền (`selectTotalPrice`). |
| `components/ProductCard.js` | Hiển thị ảnh, phân loại (`HG`/`RG`/`MG`), tỉ lệ, giá VND và nút `+ Thêm vào giỏ` dispatch thẳng vào Redux store. |
| `components/ProductDetail.js` | Hiển thị ảnh lớn, thông số `Tỉ lệ` & `Độ khó lắp ráp`, mô tả sản phẩm, nút `+ Thêm vào giỏ hàng` và nút `Xem giỏ hàng 🛒`. |
| `components/CartBadge.js` | Nút giỏ hàng trên Header (`HomeScreen` & `DetailScreen`), tự lắng nghe `selectTotalQuantity`; chỉ hiện chấm đỏ đếm số (`1`, `2`, ..., `99+`) khi `totalQuantity > 0`. |
| `components/CartItem.js` & `CartSummary.js` | Điều chỉnh số lượng (`−` / `+`), xóa sản phẩm (`🗑`), hiển thị thành tiền từng món và bảng tổng kết số lượng + tổng thanh toán. |
| `screens/CheckoutScreen.js` | Tự gọi `dispatch(clearCart())` khi đặt hàng xong, chạy animation phóng to thẻ xác nhận mã đơn `#GPxxxxx` và hiển thị tóm tắt các món đã mua. |

---

## 2. Code Redux State & cập nhật Badge xuyên màn hình

### `store/cartSlice.js`
- **Tự động gộp sản phẩm trùng & tính tổng:** Khi gọi `addToCart`, nếu sản phẩm đã tồn tại trong `state.items` thì tăng `quantity += 1`; khi gọi `decreaseQuantity` ở số lượng `1` sẽ tự động loại bỏ khỏi giỏ. Hai selector `selectTotalQuantity` và `selectTotalPrice` tự động tính lại ngay mỗi khi store thay đổi.

```js
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ product, quantity: 1 });
      }
    },
    increaseQuantity: (state, action) => {
      const existing = state.items.find((item) => item.product.id === action.payload);
      if (existing) existing.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existing = state.items.find((item) => item.product.id === id);
      if (existing) {
        if (existing.quantity > 1) existing.quantity -= 1;
        else state.items = state.items.filter((item) => item.product.id !== id);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.product.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const selectTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectTotalPrice = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
```

### `components/CartBadge.js`
- **Ẩn/hiện badge đỏ động theo Redux (`totalQuantity > 0`):** Khi thêm `HG 1/144 RX-78-2 Gundam` ở `HomeScreen`, badge hiện số `1`; sang `DetailScreen` nhấn `+ Thêm vào giỏ hàng` cho `RG 1/144 Unicorn Gundam`, badge ở cả header `DetailScreen` và `HomeScreen` tự động tăng lên `2`.

```jsx
export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectTotalQuantity);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.icon}>🛒</Text>
      {totalQuantity > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {totalQuantity > 99 ? '99+' : totalQuantity}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}
```

---

## 3. Code và thay đổi giao diện `CartItem`, `CartSummary` & `CheckoutScreen`

### `components/CartItem.js` & `components/CartSummary.js`
- **Cập nhật tức thì số lượng & thành tiền:** Nhấn `+` / `−` hoặc `🗑` trên `CartItem` sẽ dispatch `increaseQuantity` / `decreaseQuantity` / `removeFromCart`, làm giá tạm tính (`formatVND(product.price * quantity)`) của từng dòng và bảng `CartSummary` (`totalQuantity`, `totalPrice`) cập nhật ngay lập tức.

```jsx
<View style={styles.bottomRow}>
  <View style={styles.qtyBox}>
    <Pressable onPress={onDecrease} style={styles.qtyBtn}>
      <Text style={styles.qtyBtnText}>−</Text>
    </Pressable>
    <Text style={styles.qtyValue}>{quantity}</Text>
    <Pressable onPress={onIncrease} style={styles.qtyBtn}>
      <Text style={styles.qtyBtnText}>+</Text>
    </Pressable>
  </View>

  <Text style={styles.subtotal}>
    {formatVND(product.price * quantity)}
  </Text>
</View>
```

### `screens/CheckoutScreen.js`
- **Thanh toán giả lập & làm rỗng giỏ hàng:** Khi vào `CheckoutScreen`, `useEffect` gọi `dispatch(clearCart())` để đặt lại giỏ hàng về `0`, đồng thời chạy `Animated.spring` phóng to thẻ xác nhận đơn hàng `#GPxxxxx` kèm danh sách sản phẩm đã đặt.

```jsx
useEffect(() => {
  dispatch(clearCart());
  Animated.spring(scaleAnim, {
    toValue: 1,
    friction: 5,
    tension: 40,
    useNativeDriver: false,
  }).start();
}, [dispatch, scaleAnim]);
```
