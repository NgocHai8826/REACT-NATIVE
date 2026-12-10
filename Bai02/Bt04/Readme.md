# MultiScreenApp · FitTrack Workout

- **Tên bài nộp:** `MultiScreenApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/multiscreenapp

---

## 1. Tổng quan cấu trúc điều hướng và giao diện 4 màn hình

**MultiScreenApp** (**FitTrack Workout**) là ứng dụng theo dõi tập luyện đa màn hình sử dụng **React Navigation** (`@react-navigation/native`, `@react-navigation/bottom-tabs`, `@react-navigation/stack`), kết hợp **Bottom Tab Navigation** (`Trang chủ`, `Bài tập`, `Cá nhân`) và **Stack Navigation** lồng trong tab `Bài tập` (`List` → `Detail`).

Ứng dụng đồng bộ state `completedIds` từ `App.js` xuống tất cả các màn hình: khi người dùng đánh dấu hoàn thành một bài tập ở `DetailScreen`, huy hiệu `✓ Đã tập` ở `ListScreen`, số liệu `Hoàn thành` / `Calo (kcal)` ở `HomeScreen` và danh sách + tổng calo ở `ProfileScreen` tự động cập nhật theo.

| Tab `Trang chủ` (`HomeScreen`) | Tab `Bài tập` (`ListScreen`) | Màn hình `Chi tiết` (`DetailScreen`) | Tab `Cá nhân` (`ProfileScreen`) |
| :---: | :---: | :---: | :---: |
| ![HomeScreen](./images/multiscreen_home.png) | ![ListScreen](./images/multiscreen_list.png) | ![DetailScreen](./images/multiscreen_detail.png) | ![ProfileScreen](./images/multiscreen_profile.png) |

| Tập tin / Module | Vai trò chính |
| :--- | :--- |
| `App.js` | Quản lý state `completedIds`, hàm `toggleComplete(id)`, cấu hình `Tab.Navigator` (màu active `#10B981`) và lồng `ListStackNavigator` (`List` → `Detail`). |
| `data/workouts.js` | Dữ liệu `WORKOUTS` gồm 6 bài tập (`id`, `name`, `muscleGroup`, `level`, `setsReps`, `rest`, `calories`, `color`, `icon`, `description`, `steps`). |
| `screens/HomeScreen.js` | Màn hình tổng quan với `heroCard`, 3 thẻ thống kê nhanh (`Bài tập`, `Hoàn thành`, `Calo`), và gợi ý 2 bài tập điều hướng thẳng vào `Detail`. |
| `screens/ListScreen.js` | Màn hình thư viện bài tập có ô tìm kiếm, bộ lọc nhóm cơ cuộn ngang (`MUSCLE_GROUPS`) và danh sách `FlatList` hiển thị huy hiệu `✓ Đã tập`. |
| `screens/DetailScreen.js` | Màn hình chi tiết bài tập nhận `workoutId` qua `route.params`, banner màu theo bài tập, hướng dẫn từng bước và 2 nút đánh dấu hoàn thành / quay lại. |
| `screens/ProfileScreen.js` | Màn hình cá nhân tính tổng năng lượng đã đốt (`totalCalories`) và liệt kê các bài tập đã hoàn thành. |

---

## 2. Code và thay đổi giao diện điều hướng & đồng bộ state trong `App.js`

- **Truyền props xuống các màn hình trong Navigator:** Dùng render callback (`{(props) => <Screen {...props} completedIds={completedIds} ... />}`) để đồng bộ trạng thái hoàn thành bài tập giữa `HomeScreen`, `ListScreen`, `DetailScreen` và `ProfileScreen`.
- **Tùy biến màu điều hướng:** `tabBarActiveTintColor: '#10B981'` (xanh ngọc Fitness), `tabBarInactiveTintColor: '#64748B'`, `ListTab` đặt `headerShown: false` để `Stack.Navigator` tự hiển thị thanh tiêu đề `Thư viện bài tập` / `Chi tiết bài tập` kèm nút quay lại `←`.

```jsx
function ListStackNavigator({ completedIds, onToggleComplete }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#0F172A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="List" options={{ title: 'Thư viện bài tập' }}>
        {(props) => <ListScreen {...props} completedIds={completedIds} />}
      </Stack.Screen>
      <Stack.Screen name="Detail" options={{ title: 'Chi tiết bài tập' }}>
        {(props) => (
          <DetailScreen
            {...props}
            completedIds={completedIds}
            onToggleComplete={onToggleComplete}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function App() {
  const [completedIds, setCompletedIds] = useState(['w1']);

  const toggleComplete = (id) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#10B981',
          tabBarInactiveTintColor: '#64748B',
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTitleStyle: { fontWeight: '700', color: '#0F172A' },
        }}
      >
        <Tab.Screen
          name="HomeTab"
          options={{
            title: 'Trang chủ',
            tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏠</Text>,
          }}
        >
          {(props) => <HomeScreen {...props} completedIds={completedIds} />}
        </Tab.Screen>

        <Tab.Screen
          name="ListTab"
          options={{
            title: 'Bài tập',
            headerShown: false,
            tabBarIcon: () => <Text style={{ fontSize: 18 }}>🏋️</Text>,
          }}
        >
          {() => (
            <ListStackNavigator
              completedIds={completedIds}
              onToggleComplete={toggleComplete}
            />
          )}
        </Tab.Screen>

        <Tab.Screen
          name="ProfileTab"
          options={{
            title: 'Cá nhân',
            tabBarIcon: () => <Text style={{ fontSize: 18 }}>👤</Text>,
          }}
        >
          {() => <ProfileScreen completedIds={completedIds} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
```

---

## 3. Code và hình ảnh giao diện từng màn hình component (`screens/`)

### 3.1. `screens/HomeScreen.js` — Trang chủ & Gợi ý khởi động

- **Giao diện:** Banner tối `#0F172A` (`heroCard`) có nhãn xanh `#34D399` (`FITTRACK • WORKOUT`), nút CTA xanh `#10B981` (`Chọn bài tập ngay →`), hàng 3 thẻ thống kê `statsRow` (`Bài tập`, `Hoàn thành`, `Calo`), và 2 thẻ gợi ý có hộp icon màu riêng (`item.color`) điều hướng lồng sang `Detail` (`navigation.navigate('ListTab', { screen: 'Detail', params: { workoutId: item.id } })`).

| Giao diện `HomeScreen` |
| :---: |
| ![HomeScreen](./images/multiscreen_home.png) |

```jsx
export default function HomeScreen({ navigation, completedIds }) {
  const burnedCalories = WORKOUTS.filter((w) => completedIds.includes(w.id)).reduce(
    (sum, w) => sum + w.calories,
    0
  );
  const suggested = WORKOUTS.slice(0, 2);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.heroCard}>
        <Text style={styles.badge}>FITTRACK • WORKOUT</Text>
        <Text style={styles.greeting}>Xin chào, Hồ Sỹ Ngọc Hải</Text>
        <Text style={styles.subHero}>
          MSSV: CDCNTT18B10 • Duy trì thói quen vận động mỗi ngày để đạt thể trạng tốt nhất.
        </Text>

        <Pressable
          style={({ pressed }) => [styles.heroBtn, pressed && { opacity: 0.85 }]}
          onPress={() => navigation.navigate('ListTab')}
        >
          <Text style={styles.heroBtnText}>Chọn bài tập ngay →</Text>
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNum}>{WORKOUTS.length}</Text>
          <Text style={styles.statLabel}>Bài tập</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNum, { color: '#10B981' }]}>
            {completedIds.length}/{WORKOUTS.length}
          </Text>
          <Text style={styles.statLabel}>Hoàn thành</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statNum, { color: '#F97316' }]}>{burnedCalories}</Text>
          <Text style={styles.statLabel}>Calo (kcal)</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Gợi ý khởi động hôm nay</Text>
      {suggested.map((item) => (
        <Pressable
          key={item.id}
          style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
          onPress={() =>
            navigation.navigate('ListTab', {
              screen: 'Detail',
              params: { workoutId: item.id },
            })
          }
        >
          <View style={[styles.iconBox, { backgroundColor: item.color }]}>
            <Text style={styles.iconText}>{item.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.muscle}>{item.muscleGroup} • {item.level}</Text>
            <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.meta}>{item.setsReps} • 🔥 {item.calories} kcal</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
```
```jsx
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  content: { padding: 16, paddingBottom: 28 },
  heroCard: { backgroundColor: '#0F172A', borderRadius: 20, padding: 20, marginBottom: 16 },
  badge: { fontSize: 11, fontWeight: '800', color: '#34D399', letterSpacing: 1 },
  greeting: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginTop: 6 },
  heroBtn: { backgroundColor: '#10B981', marginTop: 16, paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  heroBtnText: { color: '#062E22', fontSize: 14.5, fontWeight: '800' },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statBox: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statNum: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 3, fontWeight: '600' },
});
```

---

### 3.2. `screens/ListScreen.js` — Thư viện bài tập, tìm kiếm & lọc nhóm cơ

- **Giao diện:** Ô `TextInput` tìm kiếm theo tên/nhóm cơ/cấp độ, dãy chip lọc nhóm cơ cuộn ngang (`Tất cả`, `Ngực`, `Lưng`, `Chân`, `Bụng`, `Cardio` — chip đang chọn chuyển sang nền `#10B981`, chữ trắng), và danh sách `FlatList` hiển thị hộp icon `64x64` theo màu bài tập cùng nhãn `✓ Đã tập` khi `completedIds.includes(item.id)`.

| Giao diện `ListScreen` |
| :---: |
| ![ListScreen](./images/multiscreen_list.png) |

```jsx
const MUSCLE_GROUPS = ['Tất cả', 'Ngực', 'Lưng', 'Chân', 'Bụng', 'Cardio'];

export default function ListScreen({ navigation, completedIds }) {
  const [search, setSearch] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('Tất cả');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return WORKOUTS.filter((item) => {
      const matchGroup = selectedGroup === 'Tất cả' || item.muscleGroup === selectedGroup;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.muscleGroup.toLowerCase().includes(q) ||
        item.level.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [search, selectedGroup]);

  return (
    <View style={styles.container}>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm bài tập, nhóm cơ..."
          placeholderTextColor="#94A3B8"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          {MUSCLE_GROUPS.map((group) => {
            const active = selectedGroup === group;
            return (
              <Pressable
                key={group}
                onPress={() => setSelectedGroup(group)}
                style={[styles.chip, active && styles.chipActive]}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>{group}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => {
          const isDone = completedIds.includes(item.id);
          return (
            <Pressable
              style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
              onPress={() => navigation.navigate('Detail', { workoutId: item.id })}
            >
              <View style={[styles.cover, { backgroundColor: item.color }]}>
                <Text style={styles.coverIcon}>{item.icon}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.topMeta}>
                  <Text style={styles.muscle}>{item.muscleGroup} • {item.level}</Text>
                  {isDone && <Text style={styles.doneBadge}>✓ Đã tập</Text>}
                </View>
                <Text style={styles.title} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.sets}>{item.setsReps}</Text>
                <Text style={styles.cal}>🔥 {item.calories} kcal • Nghỉ {item.rest}</Text>
              </View>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          );
        }}
        ListEmptyComponent={<Text style={styles.emptyText}>Không có bài tập phù hợp.</Text>}
      />
    </View>
  );
}
```
```jsx
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  chipActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
  chipTextActive: { color: '#FFFFFF' },
  cover: { width: 64, height: 64, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  doneBadge: { fontSize: 11, fontWeight: '700', color: '#10B981' },
});
```

---

### 3.3. `screens/DetailScreen.js` — Chi tiết bài tập & Đánh dấu hoàn thành

- **Giao diện:** Banner trên cùng đổi màu động theo `workout.color`, thẻ nội dung hiển thị `Lợi ích bài tập` và `Hướng dẫn thực hiện` từng bước.
- **Thay đổi giao diện nút bấm (`doneBtn` → `doneBtnActive`):** Khi chưa tập nút có nền xanh nhạt `#ECFDF5` (`○ Đánh dấu hoàn thành`); khi nhấn `onToggleComplete(workout.id)`, `isDone = true` làm nút chuyển sang nền xanh đậm `#10B981`, chữ trắng `✓ Đã hoàn thành bài tập này`. Phía dưới là nút `← Quay lại danh sách` (`navigation.goBack()`).

| Giao diện `DetailScreen` (khi đã đánh dấu hoàn thành) |
| :---: |
| ![DetailScreen](./images/multiscreen_detail.png) |

```jsx
export default function DetailScreen({ route, navigation, completedIds, onToggleComplete }) {
  const { workoutId } = route.params;
  const workout = WORKOUTS.find((w) => w.id === workoutId) || WORKOUTS[0];
  const isDone = completedIds.includes(workout.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: workout.color }]}>
        <Text style={styles.bannerIcon}>{workout.icon}</Text>
        <Text style={styles.bannerTag}>{workout.muscleGroup} • {workout.level}</Text>
        <Text style={styles.bannerTitle}>{workout.name}</Text>
        <Text style={styles.bannerSub}>
          {workout.setsReps} • Nghỉ {workout.rest} • 🔥 {workout.calories} kcal
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Lợi ích bài tập</Text>
        <Text style={styles.desc}>{workout.description}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Hướng dẫn thực hiện</Text>
        {workout.steps.map((step, index) => (
          <Text key={index} style={styles.stepLine}>
            {index + 1}. {step}
          </Text>
        ))}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.doneBtn,
          isDone && styles.doneBtnActive,
          pressed && { opacity: 0.85 },
        ]}
        onPress={() => onToggleComplete(workout.id)}
      >
        <Text style={[styles.doneText, isDone && styles.doneTextActive]}>
          {isDone ? '✓ Đã hoàn thành bài tập này' : '○ Đánh dấu hoàn thành'}
        </Text>
      </Pressable>

      <Pressable
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.85 }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Quay lại danh sách</Text>
      </Pressable>
    </ScrollView>
  );
}
```
```jsx
const styles = StyleSheet.create({
  banner: { borderRadius: 18, padding: 20, marginBottom: 16 },
  doneBtn: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  doneBtnActive: { backgroundColor: '#10B981', borderColor: '#10B981' },
  doneText: { color: '#047857', fontSize: 15, fontWeight: '700' },
  doneTextActive: { color: '#FFFFFF' },
  backBtn: { backgroundColor: '#1E293B', paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  backText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
```

---

### 3.4. `screens/ProfileScreen.js` — Hồ sơ & Nhật ký calo đã đốt

- **Giao diện:** Thẻ hồ sơ có avatar tròn `#10B981`, tên sinh viên, MSSV, tổng năng lượng đã đốt (`totalCalories`) và danh sách các bài tập trong `completedList` (tự động cập nhật lên `2` bài tập / `225 kcal` sau khi đánh dấu hoàn thành thêm bài tập Squat ở `DetailScreen`).

| Giao diện `ProfileScreen` (cập nhật 2 bài tập · `225 kcal`) |
| :---: |
| ![ProfileScreen](./images/multiscreen_profile.png) |

```jsx
export default function ProfileScreen({ completedIds }) {
  const completedList = WORKOUTS.filter((w) => completedIds.includes(w.id));
  const totalCalories = completedList.reduce((sum, w) => sum + w.calories, 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>H</Text>
        </View>
        <Text style={styles.name}>Hồ Sỹ Ngọc Hải</Text>
        <Text style={styles.mssv}>MSSV: CDCNTT18B10 • Công nghệ Thông tin</Text>
        <Text style={styles.calSummary}>🔥 Tổng năng lượng đã đốt: {totalCalories} kcal</Text>
      </View>

      <Text style={styles.sectionTitle}>
        Bài tập đã hoàn thành ({completedList.length})
      </Text>
      {completedList.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            Chưa có bài tập nào hoàn thành. Hãy chọn bài tập trong tab Bài tập để bắt đầu!
          </Text>
        </View>
      ) : (
        completedList.map((w) => (
          <View key={w.id} style={styles.row}>
            <Text style={styles.rowIcon}>{w.icon}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>{w.name}</Text>
              <Text style={styles.rowSub}>
                {w.muscleGroup} • {w.setsReps} • {w.calories} kcal
              </Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}
```
```jsx
const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  calSummary: { fontSize: 13.5, fontWeight: '700', color: '#EA580C', marginTop: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 12,
  },
});
```
