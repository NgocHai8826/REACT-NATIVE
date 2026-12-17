# FlashCardApp · WordFlip Flashcard

- **Tên bài nộp:** `FlashCardApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/flashcardapp

---

## 1. Tổng quan giao diện và các trạng thái học thẻ

**FlashCardApp** (**WordFlip Flashcard**) là ứng dụng học từ vựng tiếng Anh gồm 3 bộ thẻ (`Tiếng Anh CNTT & Lập trình` 10 thẻ, `Giao tiếp hằng ngày` 6 thẻ, `Du lịch & Khám phá` 6 thẻ), sử dụng `Animated.spring` + `interpolate` tạo hiệu ứng lật thẻ 3D mượt mà giữa mặt Tiếng Anh và mặt Tiếng Việt, thanh tiến độ `ProgressBar`, nút đánh dấu `Đã nhớ` / `Cần ôn tập`, và màn hình tổng kết `ResultSummary` kèm nút ôn lại các từ chưa nhớ.

| Chọn bộ từ vựng (`DeckCard`) | Mặt trước Tiếng Anh (`1/10`) | Mặt sau Tiếng Việt (Sau khi lật) | Tổng kết (`ResultSummary`) |
| :---: | :---: | :---: | :---: |
| ![Bộ thẻ](./images/bt09_decks.png) | ![Mặt trước](./images/bt09_front.png) | ![Mặt sau](./images/bt09_back.png) | ![Tổng kết](./images/bt09_summary.png) |

| Tập tin / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `App.js` | Chứa màn hình danh sách bộ thẻ (`DeckCard`), chuyển sang chế độ học thẻ, lưu trạng thái đánh dấu từng thẻ (`remembered` / `review`) và hỗ trợ lọc lại nhóm từ chưa nhớ (`Ôn lại X từ chưa nhớ`). |
| `components/Flashcard.js` | Hiệu ứng lật thẻ 3D (`Animated.spring` 0° → 180°, `rotateY`, `opacity` chuyển đổi giữa `ENGLISH` và `TIẾNG VIỆT` kèm câu ví dụ). |
| `components/ProgressBar.js` | Thanh tiến độ chạy mượt bằng `Animated.timing` + `interpolate`, hiển thị chỉ số `currentIndex + 1 / total` và số thẻ `✅` / `🔁`. |
| `components/StudyControls.js` | Hai nút đánh giá đổi màu nền khi được chọn (`🔁 Cần ôn tập`, `✅ Đã nhớ`) và cặp nút `← Quay lại` / `Tiếp theo →` (tự đổi thành `Hoàn thành 🎉` ở thẻ cuối). |
| `components/ResultSummary.js` | Hiệu ứng xuất hiện `Animated.parallel` (`scale` + `opacity`), thống kê `Đã nhớ`, `Cần ôn tập`, `% Thuộc bài` và các nút hành động. |

---

## 2. Code và thay đổi giao diện Component `Flashcard.js` & `ProgressBar.js`

### `components/Flashcard.js`
- **Hiệu ứng lật thẻ 2 mặt (`Animated.spring` + `interpolate`):** Khi chạm vào thẻ (`onPress={onFlip}`), `isFlipped` đổi giữa `false` và `true`, đưa `flipAnim` từ `0` lên `180`. Mặt trước xoay `0deg → 180deg` và ẩn dần tại mốc `89 → 90`; mặt sau xoay `180deg → 360deg` và hiện lên với nền màu `accentColor` của bộ từ.

```jsx
useEffect(() => {
  Animated.spring(flipAnim, {
    toValue: isFlipped ? 180 : 0,
    friction: 8,
    tension: 12,
    useNativeDriver: false,
  }).start();
}, [isFlipped, flipAnim]);

const frontRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['0deg', '180deg'],
});

const backRotateY = flipAnim.interpolate({
  inputRange: [0, 180],
  outputRange: ['180deg', '360deg'],
});

const frontOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [1, 1, 0, 0],
});

const backOpacity = flipAnim.interpolate({
  inputRange: [0, 89, 90, 180],
  outputRange: [0, 0, 1, 1],
});
```

```jsx
{/* MẶT TRƯỚC: Tiếng Anh */}
<Animated.View
  style={[
    styles.card,
    styles.face,
    {
      borderColor: accentColor,
      opacity: frontOpacity,
      transform: [{ perspective: 1000 }, { rotateY: frontRotateY }],
    },
  ]}
>
  <View style={styles.topBadgeRow}>
    <View style={[styles.sideBadge, { backgroundColor: '#EEF2FF' }]}>
      <Text style={[styles.sideBadgeText, { color: accentColor }]}>ENGLISH</Text>
    </View>
    {status === 'remembered' ? (
      <Text style={styles.statusTagOk}>✅ Đã nhớ</Text>
    ) : status === 'review' ? (
      <Text style={styles.statusTagReview}>🔁 Cần ôn tập</Text>
    ) : null}
  </View>
  <View style={styles.centerContent}>
    <Text style={styles.englishWord}>{card.word}</Text>
    <Text style={styles.phonetic}>{card.phonetic}</Text>
  </View>
</Animated.View>
```

### `components/ProgressBar.js`
- **Thanh tiến độ chạy animation (`Animated.timing`):** Mỗi lần chuyển thẻ (`currentIndex` thay đổi), tỉ lệ `(currentIndex + 1) / total` được nội suy mượt thành chiều rộng `0% → 100%` cùng bộ đếm `✅ rememberedCount` và `🔁 reviewCount`.

```jsx
useEffect(() => {
  const ratio = total > 0 ? (currentIndex + 1) / total : 0;
  Animated.timing(progressAnim, {
    toValue: ratio,
    duration: 280,
    useNativeDriver: false,
  }).start();
}, [currentIndex, total, progressAnim]);

const widthInterpolate = progressAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
});
```

---

## 3. Code và thay đổi giao diện `StudyControls.js` & `ResultSummary.js`

### `components/StudyControls.js`
- **Đổi màu nút đánh giá & nút hoàn thành:** Nút `Cần ôn tập` (`reviewBtnActive`) hoặc `Đã nhớ` (`okBtnActive`) tô đậm nền và chữ trắng khi thẻ hiện tại đã được đánh dấu; ở thẻ đầu tiên (`!canGoBack`), nút `← Quay lại` bị làm mờ; ở thẻ cuối (`isLastCard`), nút `Tiếp theo →` tự đổi thành `Hoàn thành 🎉`.

```jsx
<Pressable
  onPress={onMarkRemembered}
  style={({ pressed }) => [
    styles.rateBtn,
    styles.okBtn,
    status === 'remembered' && styles.okBtnActive,
    pressed && styles.pressed,
  ]}
>
  <Text
    style={[
      styles.rateText,
      { color: status === 'remembered' ? '#FFFFFF' : '#047857' },
    ]}
  >
    ✅ Đã nhớ
  </Text>
</Pressable>

<Pressable onPress={onNext} style={[styles.navBtn, styles.nextBtn]}>
  <Text style={styles.nextText}>
    {isLastCard ? 'Hoàn thành 🎉' : 'Tiếp theo →'}
  </Text>
</Pressable>
```

### `components/ResultSummary.js`
- **Animation tổng kết & nút ôn tập có điều kiện:** Khi hoàn thành bộ thẻ, card tổng kết bật ra bằng `Animated.parallel` (`spring` scale `0.7 → 1` và `timing` opacity `0 → 1`), hiển thị tỉ lệ `Thuộc bài %` và chỉ hiện nút `🔁 Ôn lại X từ chưa nhớ` khi `reviewCount > 0`.

```jsx
useEffect(() => {
  Animated.parallel([
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 40,
      useNativeDriver: false,
    }),
    Animated.timing(opacityAnim, {
      toValue: 1,
      duration: 380,
      useNativeDriver: false,
    }),
  ]).start();
}, [scaleAnim, opacityAnim]);

const accuracy = total > 0 ? Math.round((rememberedCount / total) * 100) : 0;
```
