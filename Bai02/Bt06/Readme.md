# ScheduleApp · TimeTable

- **Tên bài nộp:** `ScheduleApp`
- **Link ứng dụng trên Expo Snack:** https://snack.expo.dev/@ngochai0808/scheduleapp

---

## 1. Tổng quan giao diện và các trạng thái chuyển đổi

**ScheduleApp** (**TimeTable**) là ứng dụng xem thời khóa biểu theo tuần dành cho sinh viên **Hồ Sỹ Ngọc Hải • CDCNTT18B10**, gồm thanh chọn 7 ngày trong tuần theo chiều ngang (`DaySelector`), bảng tóm tắt số môn học theo ngày, danh sách thẻ môn học (`FlatList` + `ScheduleCard`) phân biệt màu sắc từng môn và màn hình thông báo trống (`ListEmptyComponent`) khi chọn ngày cuối tuần không có lịch học.

| Thứ 2 (2 môn học · Màu `#2563EB` & `#E11D48`) | Thứ 3 (1 môn học · Màu `#D97706`) | Thứ 7 (Không có lịch học · Trống) |
| :---: | :---: | :---: |
| ![Thứ 2](./images/bt06_mon.png) | ![Thứ 3](./images/bt06_tue.png) | ![Thứ 7 trống](./images/bt06_empty.png) |

| Tập tin / Component | Vai trò & Thay đổi giao diện chính |
| :--- | :--- |
| `App.js` | Chứa header tên app `📅 TimeTable`, thông tin sinh viên `Hồ Sỹ Ngọc Hải • CDCNTT18B10`, nút `Hôm nay`, điều phối state `weekOffset` & `selectedDayIndex`, thanh đếm `countBadge` (`X môn` / `Trống`) và `FlatList` + `ListEmptyComponent`. |
| `components/DaySelector.js` | Thanh điều hướng tuần (`‹ Tuần trước`, `monthLabel`, `Tuần sau ›`) và hàng 7 ngày `T2 → CN`; đổi style nền xanh `#2563EB` (`dayBtnActive`), khung hôm nay (`dayBtnToday`), và dấu chấm báo có tiết học (`dotHasClass`, `dotActive`, `dotEmpty`). |
| `components/ScheduleCard.js` | Thẻ hiển thị 1 tiết học với viền trái `5px` và màu giờ bắt đầu/badge buổi theo `item.color`, kèm phòng học, tên môn và giảng viên. |

---

## 2. Code và thay đổi giao diện các thành phần trong `App.js`

- **Header & nút quay về hôm nay (`handleGoToday`):** Hiển thị tên ứng dụng `📅 TimeTable`, thông tin sinh viên và nút `Hôm nay` giúp đặt lại `weekOffset = 0` và đưa lựa chọn về đúng thứ hiện tại.
- **Thanh tóm tắt ngày (`daySummary`, `countBadge`):** Khi ngày được chọn có môn học, badge hiển thị số lượng môn (`2 môn`, `1 môn`); khi chọn Thứ 7 hoặc Chủ nhật (`daySchedule.length === 0`), badge chuyển sang style `countBadgeEmpty` với chữ `Trống` và `FlatList` tự động hiển thị `ListEmptyComponent` (`emptyBox`).

```jsx
const currentDay = weekDays[selectedDayIndex] || weekDays[0];
const daySchedule = SCHEDULE_BY_WEEKDAY[currentDay.weekdayKey] || [];

const handleGoToday = () => {
  setWeekOffset(0);
  const jsDay = new Date().getDay();
  setSelectedDayIndex(jsDay === 0 ? 6 : jsDay - 1);
};
```

```jsx
<View style={styles.daySummary}>
  <View>
    <Text style={styles.dayTitle}>
      {currentDay.fullName}, {currentDay.fullDateLabel}
    </Text>
    <Text style={styles.daySub}>
      {currentDay.isToday ? 'Lịch học hôm nay' : 'Lịch học trong ngày'}
    </Text>
  </View>
  <View
    style={[
      styles.countBadge,
      daySchedule.length === 0 && styles.countBadgeEmpty,
    ]}
  >
    <Text
      style={[
        styles.countText,
        daySchedule.length === 0 && styles.countTextEmpty,
      ]}
    >
      {daySchedule.length > 0 ? `${daySchedule.length} môn` : 'Trống'}
    </Text>
  </View>
</View>

<FlatList
  data={daySchedule}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.listContent}
  renderItem={({ item }) => <ScheduleCard item={item} />}
  ListEmptyComponent={
    <View style={styles.emptyBox}>
      <Text style={styles.emptyIcon}>🎉</Text>
      <Text style={styles.emptyTitle}>
        Không có lịch học vào {currentDay.fullName} ({currentDay.fullDateLabel})
      </Text>
      <Text style={styles.emptySubtitle}>
        Ngày này bạn không có tiết học nào. Hãy nghỉ ngơi hoặc ôn tập lại kiến thức nhé!
      </Text>
    </View>
  }
/>
```

---

## 3. Code và thay đổi giao diện các Component con

### `components/DaySelector.js`
- **Chuyển trạng thái ngày đang chọn (`dayBtnActive` / `dayBtnToday`):** Nút ngày trùng với `selectedDateKey` được tô nền `#2563EB` (`dayBtnActive`) và chữ trắng `#FFFFFF` (`textActive`); riêng ngày hôm nay chưa được chọn hiển thị nền `#EFF6FF` (`dayBtnToday`).
- **Chấm chỉ báo có lịch học (`dot`):** Ngày có tiết học hiển thị chấm màu (`dotHasClass` hoặc trắng `dotActive` khi đang chọn), ngày nghỉ (`T7`, `CN`) dùng `dotEmpty`.

```jsx
<View style={styles.daysRow}>
  {weekDays.map((day) => {
    const active = day.dateKey === selectedDateKey;
    const hasClass = (scheduleByWeekday[day.weekdayKey] || []).length > 0;

    return (
      <Pressable
        key={day.dateKey}
        onPress={() => onSelectDay(day)}
        style={[
          styles.dayBtn,
          day.isToday && !active && styles.dayBtnToday,
          active && styles.dayBtnActive,
        ]}
      >
        <Text style={[styles.shortText, active && styles.textActive]}>
          {day.short}
        </Text>
        <Text style={[styles.dateText, active && styles.textActive]}>
          {day.dayNumber}
        </Text>
        <View
          style={[
            styles.dot,
            hasClass
              ? active
                ? styles.dotActive
                : styles.dotHasClass
              : styles.dotEmpty,
          ]}
        />
      </Pressable>
    );
  })}
</View>
```

### `components/ScheduleCard.js`
- **Màu sắc phân biệt theo từng môn (`item.color`):** Viền trái `borderLeftColor: item.color`, chữ giờ bắt đầu (`startTime`) và nền nhãn buổi học (`sessionBadge` dùng `${item.color}15`) tự động đổi màu theo dữ liệu từng môn (`#2563EB`, `#E11D48`, `#D97706`, `#7C3AED`, `#059669`, `#0D9488`).

```jsx
export default function ScheduleCard({ item }) {
  return (
    <View style={[styles.card, { borderLeftColor: item.color }]}>
      <View style={styles.timeCol}>
        <Text style={[styles.startTime, { color: item.color }]}>
          {item.startTime}
        </Text>
        <Text style={styles.endTime}>{item.endTime}</Text>
        <View style={[styles.sessionBadge, { backgroundColor: `${item.color}15` }]}>
          <Text style={[styles.sessionText, { color: item.color }]}>
            {item.session}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.infoCol}>
        <View style={styles.topRow}>
          <Text style={styles.typeTag}>{item.type}</Text>
          <Text style={styles.roomText}>🏫 {item.room}</Text>
        </View>
        <Text style={styles.subject}>{item.subject}</Text>
        <Text style={styles.lecturer}>👨‍🏫 {item.lecturer}</Text>
      </View>
    </View>
  );
}
```
