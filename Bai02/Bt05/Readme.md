# AnimateApp · MusicPractice

- **Tên bài nộp:** `AnimateApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/animateapp

---

## 1. Tổng quan giao diện và các trạng thái chuyển đổi

**AnimateApp** (**MusicPractice**) là ứng dụng theo dõi buổi tập nhạc cụ (mục tiêu `30 phút/ngày` với `3` chặng, mỗi chặng `10` phút) hỗ trợ chuyển đổi giữa **Guitar Acoustic** (`#7C3AED`) và **Piano** (`#0284C7`), kết hợp hiệu ứng chuyển động (`Animated.Value`, `Animated.timing`, `Animated.spring`, `Animated.parallel`, `interpolate`) trên 3 component trong `components/`.

| Ban đầu (`0%` · `0/30 phút`) | Đang tập (`33%` · `1/3` chặng) | Hoàn thành (`100%` · `30/30 phút`) | Chuyển sang Piano (`67%` · `#0284C7`) |
| :---: | :---: | :---: | :---: |
| ![Ban đầu 0%](./images/animateapp_initial.png) | ![Đang tập 33%](./images/animateapp_progress.png) | ![Hoàn thành 100%](./images/animateapp_completed.png) | ![Piano 67%](./images/animateapp_piano.png) |

| Tập tin / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `App.js` | Khung `SafeAreaView` + `ScrollView`, bộ chuyển nhạc cụ `switchRow` đổi màu chủ đạo (`#7C3AED` / `#0284C7`), thẻ lộ trình `stepsCard` đổi `⏳ → ✅`, và điều phối state `completedCount`, `showMsg`, `triggerKey`. |
| `components/ProgressCard.js` | Thẻ tiến độ đổi màu badge, % và thanh progress theo `accentColor`, dùng `Animated.timing` + `interpolate` chạy mượt `0% → 100%`. |
| `components/ActionButton.js` | Nút bấm dùng `Animated.spring` thu nhỏ `0.94` khi nhấn, nhận prop `color` theo nhạc cụ, hỗ trợ `variant="secondary"` và `disabled`. |
| `components/AnimatedMessage.js` | Thẻ thông báo chạy đồng thời `opacity`, `scale`, `translateY` (`Animated.parallel`) và chuyển từ màu tím `#F5F3FF` (`🎶`) sang xanh lá `#ECFDF5` (`🏆`) khi `isCompleted = true`. |

---

## 2. Code và thay đổi giao diện các thành phần trong `App.js`

- **Chuyển đổi nhạc cụ (`switchRow`, `switchBtn`):** Khi chọn `Guitar Acoustic` hoặc `Piano`, nút đang chọn tô nền theo `item.color` (`#7C3AED` hoặc `#0284C7`), chữ trắng `#FFFFFF`, đồng thời đặt lại `completedCount = 0` và cập nhật toàn bộ màu của `ProgressCard` và `ActionButton`.
- **Thẻ lộ trình buổi tập (`stepsCard`, `stepRow`):** Mỗi dòng hiển thị `⏳` khi chưa tập và tự động đổi sang `✅` kèm style `stepTitleDone` (`color: '#10B981'`, `fontWeight: '700'`) khi `idx < completedCount`.
- **Thay đổi nút hành động theo tiến độ:**
  - `completedCount === 0`: hiện 1 nút `▶ Bắt đầu tập ... (+10 phút)`.
  - `0 < completedCount < 3`: nút chính đổi thành `▶ Hoàn thành chặng X/3 (+10 phút)`, xuất hiện thêm nút `↺ Tập lại từ đầu` (`variant="secondary"`) và `AnimatedMessage`.
  - `completedCount >= 3`: nút chính đổi thành `🎉 Đã hoàn thành 30/30 phút`.

```jsx
const INSTRUMENTS = {
  guitar: {
    name: 'Guitar Acoustic',
    icon: '🎸',
    color: '#7C3AED',
    steps: [
      { id: 1, title: 'Chạy ngón & Khởi động cổ tay', duration: 10 },
      { id: 2, title: 'Luyện chuyển hợp âm C - G - Am - F', duration: 10 },
      { id: 3, title: 'Đệm hát hoàn chỉnh 1 bài mẫu', duration: 10 },
    ],
  },
  piano: {
    name: 'Piano',
    icon: '🎹',
    color: '#0284C7',
    steps: [
      { id: 1, title: 'Luyện ngón Hanon giữ nhịp', duration: 10 },
      { id: 2, title: 'Rải hợp âm Arpeggio tay trái', duration: 10 },
      { id: 3, title: 'Ghép 2 tay giai điệu hoàn chỉnh', duration: 10 },
    ],
  },
};
```
```jsx
<View style={styles.switchRow}>
  {Object.keys(INSTRUMENTS).map((key) => {
    const item = INSTRUMENTS[key];
    const active = instrumentKey === key;
    return (
      <Pressable
        key={key}
        onPress={() => handleSelectInstrument(key)}
        style={[
          styles.switchBtn,
          active && { backgroundColor: item.color, borderColor: item.color },
        ]}
      >
        <Text style={[styles.switchText, active && { color: '#FFFFFF' }]}>
          {item.icon} {item.name}
        </Text>
      </Pressable>
    );
  })}
</View>

<ProgressCard
  instrumentName={current.name}
  instrumentIcon={current.icon}
  minutesDone={minutesDone}
  targetMinutes={targetMinutes}
  completedSteps={completedCount}
  totalSteps={totalSteps}
  accentColor={current.color}
/>

<View style={styles.stepsCard}>
  <Text style={styles.stepsHeading}>Lộ trình buổi tập hôm nay</Text>
  {current.steps.map((step, idx) => {
    const done = idx < completedCount;
    return (
      <View key={step.id} style={styles.stepRow}>
        <Text style={styles.stepIcon}>{done ? '✅' : '⏳'}</Text>
        <Text style={[styles.stepTitle, done && styles.stepTitleDone]}>
          {step.title}
        </Text>
        <Text style={styles.stepTime}>{step.duration}p</Text>
      </View>
    );
  })}
</View>

<ActionButton
  label={
    completedCount === 0
      ? `▶ Bắt đầu tập ${current.name} (+10 phút)`
      : isCompleted
      ? '🎉 Đã hoàn thành 30/30 phút'
      : `▶ Hoàn thành chặng ${completedCount + 1}/${totalSteps} (+10 phút)`
  }
  color={current.color}
  onPress={handlePracticeStep}
/>

{completedCount > 0 && (
  <ActionButton label="↺ Tập lại từ đầu" variant="secondary" onPress={handleReset} />
)}

<AnimatedMessage
  visible={showMsg}
  isCompleted={isCompleted}
  title={msgTitle}
  message={msgBody}
  triggerKey={triggerKey}
/>
```
```jsx
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { padding: 16, paddingBottom: 32 },
  switchRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  switchBtn: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  stepsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    gap: 8,
  },
  stepTitleDone: { color: '#10B981', fontWeight: '700' },
});
```

---

## 3. Code và thay đổi giao diện từng component (`components/`)

### 3.1. `components/ProgressCard.js` — Thanh tiến độ theo phút & màu nhạc cụ

- **Thay đổi giao diện động theo prop `accentColor`:** Nhãn nhạc cụ dùng nền trong suốt nhẹ `` `${accentColor}18` ``, chữ nhãn, phần trăm `%` và thanh `fill` cùng dùng `accentColor` (`#7C3AED` cho Guitar, `#0284C7` cho Piano).
- **Hiệu ứng chuyển động (`Animated.timing` + `interpolate`):** Thanh tiến độ giãn mượt trong `450ms` khi `minutesDone` tăng từng bước `0 → 10 → 20 → 30 phút`.

```jsx
export default function ProgressCard({
  instrumentName,
  instrumentIcon,
  minutesDone,
  targetMinutes,
  completedSteps,
  totalSteps,
  accentColor = '#7C3AED',
}) {
  const percent =
    targetMinutes > 0
      ? Math.min(100, Math.round((minutesDone / targetMinutes) * 100))
      : 0;

  const progressAnim = useRef(new Animated.Value(percent)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: percent,
      duration: 450,
      useNativeDriver: false,
    }).start();
  }, [percent, progressAnim]);

  const barWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.badge, { backgroundColor: `${accentColor}18` }]}>
          <Text style={[styles.badgeText, { color: accentColor }]}>
            {instrumentIcon} {instrumentName.toUpperCase()}
          </Text>
        </View>
        <Text style={[styles.percent, { color: accentColor }]}>{percent}%</Text>
      </View>

      <Text style={styles.minutesText}>
        {minutesDone} <Text style={styles.targetText}>/ {targetMinutes} phút hôm nay</Text>
      </Text>
      <Text style={styles.stepText}>
        Tiến độ chặng: {completedSteps}/{totalSteps} bài luyện tập
      </Text>

      <View style={styles.track}>
        <Animated.View
          style={[styles.fill, { width: barWidth, backgroundColor: accentColor }]}
        />
      </View>
    </View>
  );
}
```
```jsx
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  percent: { fontSize: 22, fontWeight: '800' },
  minutesText: { fontSize: 26, fontWeight: '800', color: '#0F172A' },
  targetText: { fontSize: 15, fontWeight: '600', color: '#64748B' },
  track: { height: 11, backgroundColor: '#F1F5F9', borderRadius: 999, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 999 },
});
```

### 3.2. `components/ActionButton.js` — Nút bấm đàn hồi theo màu chủ đạo

- **Hiệu ứng nhấn (`Animated.spring`):** Thu nhỏ tỷ lệ nút `scaleAnim` về `0.94` khi chạm (`onPressIn`) và nảy lại `1` với `friction: 4` khi thả (`onPressOut`).
- **Tùy biến giao diện:** Nút `primary` lấy màu nền động qua prop `color` (`#7C3AED` / `#0284C7`), nút `secondary` dùng nền xám `#E2E8F0` với chữ `#334155`, và hỗ trợ trạng thái `disabled` giảm độ mờ (`opacity: 0.6`).

```jsx
export default function ActionButton({
  label,
  onPress,
  variant = 'primary',
  color = '#7C3AED',
  disabled = false,
}) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.spring(scaleAnim, { toValue: 0.94, useNativeDriver: false }).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: false }).start();
  };

  const isSecondary = variant === 'secondary';

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          styles.button,
          !isSecondary && { backgroundColor: color },
          isSecondary && styles.secondaryButton,
          disabled && styles.disabledButton,
        ]}
      >
        <Text style={[styles.text, isSecondary && styles.secondaryText]}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}
```
```jsx
const styles = StyleSheet.create({
  button: { paddingVertical: 15, borderRadius: 14, alignItems: 'center', marginBottom: 10 },
  secondaryButton: { backgroundColor: '#E2E8F0' },
  disabledButton: { opacity: 0.6 },
  text: { color: '#FFFFFF', fontSize: 15.5, fontWeight: '700' },
  secondaryText: { color: '#334155' },
});
```

### 3.3. `components/AnimatedMessage.js` — Thông báo `title` + `message` chuyển động

- **Hiệu ứng `Animated.parallel`:** Kết hợp `opacity` (`0 → 1`), `scale` (`0.6 → 1` dạng lò xo `friction: 5, tension: 75`) và `translateY` (`28 → 0`) mỗi khi `triggerKey` tăng.
- **Thay đổi giao diện theo trạng thái `isCompleted`:**
  - Khi đang tập (`isCompleted = false`): icon `🎶`, khung tím nhạt (`#F5F3FF`, viền `#DDD6FE`), tiêu đề `#5B21B6`, nội dung `#6D28D9`.
  - Khi hoàn thành `30/30 phút` (`isCompleted = true`): icon `🏆`, áp dụng `boxCompleted` (nền xanh lá `#ECFDF5`, viền `#86EFAC`), `titleCompleted` (`#166534`) và `messageCompleted` (`#15803D`).

```jsx
export default function AnimatedMessage({
  visible,
  isCompleted,
  title,
  message,
  triggerKey,
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.6)).current;
  const translateY = useRef(new Animated.Value(28)).current;

  useEffect(() => {
    if (visible) {
      opacity.setValue(0);
      scale.setValue(0.6);
      translateY.setValue(28);

      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 320, useNativeDriver: false }),
        Animated.spring(scale, { toValue: 1, friction: 5, tension: 75, useNativeDriver: false }),
        Animated.timing(translateY, { toValue: 0, duration: 320, useNativeDriver: false }),
      ]).start();
    } else {
      opacity.setValue(0);
    }
  }, [visible, triggerKey, opacity, scale, translateY]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.box,
        isCompleted && styles.boxCompleted,
        { opacity, transform: [{ scale }, { translateY }] },
      ]}
    >
      <Text style={styles.icon}>{isCompleted ? '🏆' : '🎶'}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, isCompleted && styles.titleCompleted]}>{title}</Text>
        <Text style={[styles.message, isCompleted && styles.messageCompleted]}>{message}</Text>
      </View>
    </Animated.View>
  );
}
```
```jsx
const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F3FF',
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 16,
    padding: 15,
    marginTop: 8,
    gap: 12,
  },
  boxCompleted: { backgroundColor: '#ECFDF5', borderColor: '#86EFAC' },
  icon: { fontSize: 26 },
  title: { fontSize: 14.5, fontWeight: '800', color: '#5B21B6' },
  titleCompleted: { color: '#166534' },
  message: { fontSize: 13.5, color: '#6D28D9', marginTop: 2, lineHeight: 19 },
  messageCompleted: { color: '#15803D' },
});
```
