# LearningApp

- **Tên bài nộp:** `LearningApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/learningapp

---

## 1. Tổng quan giao diện và cấu trúc ứng dụng

**LearningApp** là ứng dụng hỗ trợ sinh viên theo dõi thông tin cá nhân, thống kê học kỳ và tiến độ các môn học, được thiết kế với bố cục thẻ sáng (`#F8FAFC` kết hợp thẻ `#FFFFFF` và banner `#1E293B`), sử dụng các thành phần cơ bản của React Native (`SafeAreaView`, `StatusBar`, `ScrollView`, `View`, `Text`, `Pressable`, `StyleSheet`, `Alert`, `Platform`) và tách thành 4 component trong thư mục `components/`.

| Giao diện tổng thể `LearningApp` |
| :---: |
| ![Giao diện tổng thể LearningApp](./images/learningapp_full.png) |

| Tập tin / Component | Vai trò chính |
| :--- | :--- |
| `App.js` | Khung màn hình chính (`SafeAreaView`, `StatusBar`, `ScrollView`), quản lý dữ liệu sinh viên/môn học, state `activeTab` và kết hợp các component con. |
| `components/Header.js` | Banner thông tin sinh viên nền tối `#1E293B`, avatar tròn và thanh `MSSV • Ngành`. |
| `components/StatCard.js` | Thẻ thống kê nhỏ có viền nhấn màu phía trên (`accentColor`) hiển thị icon, giá trị và nhãn. |
| `components/CourseCard.js` | Thẻ môn học tương tác (`Pressable`) hiển thị mã môn, tín chỉ, giảng viên, lịch học và thanh tiến độ `%`. |
| `components/BottomMenu.js` | Thanh menu điều hướng 4 mục ở cạnh dưới màn hình, đổi màu mục đang chọn (`activeKey`). |

---

## 2. Code và thay đổi giao diện các thành phần trong `App.js`

### 2.1. Khung màn hình `SafeAreaView`, `StatusBar` và `ScrollView`

- Dùng `SafeAreaView` (`flex: 1`, `backgroundColor: '#F8FAFC'`) và `StatusBar` (`barStyle="dark-content"`) để đồng bộ nền sáng toàn màn hình và tránh vùng tai thỏ.
- Dùng `ScrollView` (`contentContainerStyle={styles.content}`) để cuộn mượt các khối nội dung trong khi vẫn giữ cố định `BottomMenu` ở phía dưới.

```jsx
export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const totalCredits = COURSES.reduce((sum, c) => sum + c.credits, 0);
  const avgProgress = Math.round(
    COURSES.reduce((sum, c) => sum + c.progress, 0) / COURSES.length
  );

  const handleCoursePress = (course) => {
    const msg = `${course.code} - ${course.title}\nGiảng viên: ${course.lecturer}`;
    if (Platform.OS === 'web') window.alert(msg);
    else Alert.alert('Thông tin môn học', msg);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <Header
          greeting={STUDENT.greeting}
          studentName={STUDENT.name}
          studentId={STUDENT.id}
          major={STUDENT.major}
        />

        <Text style={styles.sectionTitle}>Thống kê học kỳ</Text>
        <View style={styles.statsRow}>
          <StatCard icon="📘" label="Môn đang học" value={COURSES.length} accentColor="#2563EB" />
          <StatCard icon="🎯" label="Tổng tín chỉ" value={totalCredits} accentColor="#0EA5E9" />
          <StatCard icon="📈" label="Tiến độ TB" value={`${avgProgress}%`} accentColor="#10B981" />
        </View>

        <Text style={styles.sectionTitle}>Danh sách môn học</Text>
        {COURSES.map((course) => (
          <CourseCard key={course.id} course={course} onPress={handleCoursePress} />
        ))}
      </ScrollView>

      <BottomMenu activeKey={activeTab} onSelect={setActiveTab} />
    </SafeAreaView>
  );
}
```
```jsx
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
});
```

---

## 3. Code và hình ảnh giao diện từng component (`components/`)

### 3.1. `components/Header.js` và `components/StatCard.js`

- **`Header`:** Tạo khối thẻ bo góc (`borderRadius: 18`) nền `#1E293B`. Phần trên (`topRow`) bố trí ngang gồm lời chào (`#94A3B8`), tên sinh viên (`#F8FAFC`, `fontWeight: '800'`) và vòng tròn `avatar` (`46x46`, `borderRadius: 23`, nền `#38BDF8`) lấy ký tự cuối của tên. Phần dưới (`infoBox`) tách bằng đường kẻ ngang `borderTopColor: '#334155'` hiển thị `MSSV` và ngành học.
- **`StatCard`:** Dùng `flex: 1` để chia đều 3 cột trong `statsRow`, nền trắng `#FFFFFF`, bo góc `14`, viền mỏng `#E2E8F0` kết hợp đường nhấn trên đỉnh thẻ `borderTopWidth: 3` nhận màu động qua prop `accentColor` (`#2563EB`, `#0EA5E9`, `#10B981`).

| Giao diện `Header` và 3 thẻ `StatCard` |
| :---: |
| ![Header và StatCard trong LearningApp](./images/learningapp_header_stats.png) |

#### Mã nguồn `components/Header.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header({ greeting, studentName, studentId, major }) {
  const initial = studentName ? studentName.trim().slice(-1).toUpperCase() : 'H';

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.greeting}>{greeting}</Text>
          <Text style={styles.name}>{studentName}</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>🎓 MSSV: {studentId}</Text>
        <Text style={styles.infoDot}>•</Text>
        <Text style={styles.infoText}>{major}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  greeting: { fontSize: 13, color: '#94A3B8', fontWeight: '600' },
  name: { fontSize: 21, fontWeight: '800', color: '#F8FAFC', marginTop: 2 },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#38BDF8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#334155',
    gap: 8,
  },
  infoText: { fontSize: 13, color: '#CBD5E1', fontWeight: '500' },
  infoDot: { color: '#64748B' },
});
```

#### Mã nguồn `components/StatCard.js`

```jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function StatCard({ icon, label, value, accentColor = '#2563EB' }) {
  return (
    <View style={[styles.card, { borderTopColor: accentColor }]}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderTopWidth: 3,
    alignItems: 'flex-start',
  },
  icon: { fontSize: 18, marginBottom: 6 },
  value: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  label: { fontSize: 12, color: '#64748B', marginTop: 2, fontWeight: '600' },
});
```

---

### 3.2. `components/CourseCard.js` — Thẻ môn học và thanh tiến độ

- Bao bọc bằng `Pressable` để phản hồi độ mờ khi nhấn (`pressed && { opacity: 0.85 }`) và gọi `onPress(course)` hiển thị hộp thoại thông tin giảng viên.
- Thiết kế nhãn mã môn `codeBadge` (`backgroundColor: '#EFF6FF'`, `color: '#2563EB'`), hiển thị số tín chỉ bên phải, tên môn học, giảng viên/lịch học và thanh tiến độ `progressTrack` + `progressFill` co giãn theo `width: \`${course.progress}%\``.

| Danh sách `CourseCard` (`75%`, `60%`, `45%`) |
| :---: |
| ![Danh sách CourseCard trong LearningApp](./images/learningapp_courses.png) |

#### Mã nguồn `components/CourseCard.js`

```jsx
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CourseCard({ course, onPress }) {
  return (
    <Pressable
      onPress={() => onPress && onPress(course)}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
    >
      <View style={styles.topRow}>
        <View style={styles.codeBadge}>
          <Text style={styles.codeText}>{course.code}</Text>
        </View>
        <Text style={styles.credits}>{course.credits} tín chỉ</Text>
      </View>

      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.meta}>
        👨‍🏫 {course.lecturer} • 🕒 {course.schedule}
      </Text>

      <View style={styles.progressWrap}>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${course.progress}%` }]} />
        </View>
        <Text style={styles.progressText}>{course.progress}%</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  codeBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  codeText: { fontSize: 12, fontWeight: '700', color: '#2563EB' },
  credits: { fontSize: 12, fontWeight: '600', color: '#64748B' },
  title: { fontSize: 16, fontWeight: '700', color: '#0F172A' },
  meta: { fontSize: 13, color: '#475569', marginTop: 4 },
  progressWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  progressTrack: {
    flex: 1,
    height: 7,
    backgroundColor: '#F1F5F9',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0EA5E9',
    borderRadius: 999,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0284C7',
    width: 36,
    textAlign: 'right',
  },
});
```

---

### 3.3. `components/BottomMenu.js` — Thanh điều hướng và thay đổi trạng thái chọn tab

- Bố trí 4 nút điều hướng nằm ngang (`flexDirection: 'row'`, `flex: 1` mỗi mục), nền `#FFFFFF`, viền trên `#E2E8F0`.
- Khi chạm vào một mục, `onSelect(item.key)` cập nhật state `activeTab` ở `App.js`, giúp mục đang chọn đổi sang style `labelActive` (`color: '#2563EB'`, `fontWeight: '700'`) thay cho màu xám mặc định `#64748B`.

| `BottomMenu` khi chuyển sang mục **Môn học** (`activeKey = 'courses'`) |
| :---: |
| ![BottomMenu khi chọn tab Môn học](./images/learningapp_bottom_menu.png) |

#### Mã nguồn `components/BottomMenu.js`

```jsx
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const MENU_ITEMS = [
  { key: 'home', icon: '🏠', label: 'Trang chủ' },
  { key: 'courses', icon: '📚', label: 'Môn học' },
  { key: 'schedule', icon: '📅', label: 'Lịch học' },
  { key: 'profile', icon: '👤', label: 'Cá nhân' },
];

export default function BottomMenu({ activeKey = 'home', onSelect }) {
  return (
    <View style={styles.bar}>
      {MENU_ITEMS.map((item) => {
        const active = item.key === activeKey;
        return (
          <Pressable
            key={item.key}
            style={styles.item}
            onPress={() => onSelect && onSelect(item.key)}
          >
            <Text style={styles.icon}>{item.icon}</Text>
            <Text style={[styles.label, active && styles.labelActive]}>
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
    paddingBottom: 10,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  icon: { fontSize: 18 },
  label: { fontSize: 11, fontWeight: '600', color: '#64748B' },
  labelActive: { color: '#2563EB', fontWeight: '700' },
});
```
