import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const workouts = [
  { id: '1', name: '상체 웨이트 트레이닝', duration: 45, caloriesBurned: 320, notes: '벤치프레스 5x5, 덤벨 숄더프레스 4x12' },
];

const workoutTypes = [
  { key: 'weight', label: '웨이트', icon: 'fitness' },
  { key: 'cardio', label: '유산소', icon: 'heart' },
  { key: 'hiit', label: 'HIIT', icon: 'flash' },
  { key: 'yoga', label: '요가', icon: 'body' },
  { key: 'running', label: '달리기', icon: 'walk' },
  { key: 'cycling', label: '사이클', icon: 'bicycle' },
];

export default function WorkoutScreen() {
  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);
  const totalCalories = workouts.reduce((sum, w) => sum + w.caloriesBurned, 0);
  const workoutGoal = 30;
  const progress = Math.min((totalDuration / workoutGoal) * 100, 100);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.dateText}>1월 7일 (화)</Text>
          <Text style={styles.title}>오늘의 운동</Text>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View>
              <Text style={styles.summaryLabel}>오늘의 운동량</Text>
              <View style={styles.durationRow}>
                <Text style={styles.durationValue}>{totalDuration}</Text>
                <Text style={styles.durationUnit}>분</Text>
                <Text style={styles.durationGoal}> / 목표 {workoutGoal}분</Text>
              </View>
            </View>
            <View style={styles.caloriesBadge}>
              <Text style={styles.caloriesBadgeValue}>{totalCalories} kcal</Text>
            </View>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>{Math.round(progress)}% 달성</Text>
        </View>

        {/* Quick Add */}
        <Text style={styles.sectionTitle}>빠른 기록</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickAddScroll}>
          {workoutTypes.map((type) => (
            <TouchableOpacity key={type.key} style={styles.quickAddItem}>
              <View style={styles.quickAddIcon}>
                <Ionicons name={type.icon as any} size={26} color="#9ca3af" />
              </View>
              <Text style={styles.quickAddLabel}>{type.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Workouts List */}
        <View style={styles.workoutsSection}>
          <View style={styles.workoutsHeader}>
            <Text style={styles.sectionTitle}>기록된 운동</Text>
            <TouchableOpacity style={styles.addBtn}>
              <Ionicons name="add" size={20} color="#fff" />
              <Text style={styles.addBtnText}>운동 추가</Text>
            </TouchableOpacity>
          </View>

          {workouts.map((workout) => (
            <View key={workout.id} style={styles.workoutCard}>
              <View style={styles.workoutIcon}>
                <Ionicons name="fitness" size={24} color="#17b191" />
              </View>
              <View style={styles.workoutContent}>
                <View style={styles.workoutHeader}>
                  <Text style={styles.workoutName}>{workout.name}</Text>
                  <TouchableOpacity style={styles.deleteBtn}>
                    <Ionicons name="trash-outline" size={16} color="#ef4444" />
                  </TouchableOpacity>
                </View>
                <View style={styles.workoutMeta}>
                  <View style={styles.intensityBadge}>
                    <Text style={styles.intensityText}>강하게</Text>
                  </View>
                  <Text style={styles.workoutType}>웨이트</Text>
                </View>
                <View style={styles.workoutStats}>
                  <View style={styles.workoutStat}>
                    <Ionicons name="time-outline" size={16} color="#9ca3af" />
                    <Text style={styles.workoutStatValue}>{workout.duration}분</Text>
                  </View>
                  <View style={styles.workoutStat}>
                    <Ionicons name="flame-outline" size={16} color="#ff6b3d" />
                    <Text style={[styles.workoutStatValue, { color: '#ff6b3d' }]}>{workout.caloriesBurned}</Text>
                    <Text style={styles.workoutStatUnit}>kcal</Text>
                  </View>
                </View>
                {workout.notes && <Text style={styles.workoutNotes}>{workout.notes}</Text>}
              </View>
            </View>
          ))}
        </View>

        {/* Weekly Summary */}
        <View style={styles.weeklyCard}>
          <Text style={styles.weeklyTitle}>이번 주 운동 현황</Text>
          <View style={styles.weekDays}>
            {['월', '화', '수', '목', '금', '토', '일'].map((day, index) => {
              const isToday = index === 1;
              const hasWorkout = index <= 2 || index === 4;
              return (
                <View key={day} style={styles.weekDay}>
                  <Text style={[styles.weekDayLabel, isToday && styles.weekDayLabelActive]}>{day}</Text>
                  <View style={[styles.weekDayDot, isToday && styles.weekDayDotToday, hasWorkout && !isToday && styles.weekDayDotDone]}>
                    {hasWorkout && !isToday && <Ionicons name="checkmark" size={16} color="#17b191" />}
                    {isToday && <View style={styles.todayDot} />}
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1419' },
  header: { paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  dateText: { fontSize: 14, color: '#9ca3af' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  summaryCard: { backgroundColor: '#1c2536', borderRadius: 24, padding: 24, marginHorizontal: 24, marginBottom: 24, borderWidth: 1, borderColor: 'rgba(23, 177, 145, 0.2)' },
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  summaryLabel: { fontSize: 14, color: '#9ca3af', marginBottom: 4 },
  durationRow: { flexDirection: 'row', alignItems: 'baseline' },
  durationValue: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  durationUnit: { fontSize: 18, color: '#9ca3af', marginLeft: 4 },
  durationGoal: { fontSize: 14, color: '#9ca3af' },
  caloriesBadge: { backgroundColor: 'rgba(23, 177, 145, 0.2)', paddingHorizontal: 16, paddingVertical: 4, borderRadius: 999 },
  caloriesBadgeValue: { fontSize: 14, fontWeight: 'bold', color: '#17b191' },
  progressBar: { height: 8, backgroundColor: '#243044', borderRadius: 4, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%', backgroundColor: '#17b191', borderRadius: 4 },
  progressText: { fontSize: 12, color: '#9ca3af', textAlign: 'right' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', paddingHorizontal: 24, marginBottom: 16 },
  quickAddScroll: { paddingLeft: 24, marginBottom: 24 },
  quickAddItem: { alignItems: 'center', marginRight: 16 },
  quickAddIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  quickAddLabel: { fontSize: 12, color: '#9ca3af', fontWeight: '500' },
  workoutsSection: { paddingHorizontal: 24 },
  workoutsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  addBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#ff6b3d', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  addBtnText: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginLeft: 4 },
  workoutCard: { backgroundColor: '#1c2536', borderRadius: 16, padding: 16, flexDirection: 'row', marginBottom: 16 },
  workoutIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(23, 177, 145, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  workoutContent: { flex: 1 },
  workoutHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  workoutName: { fontSize: 16, fontWeight: 'bold', color: '#fff', flex: 1 },
  deleteBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center' },
  workoutMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 4, marginBottom: 8 },
  intensityBadge: { backgroundColor: 'rgba(255, 107, 61, 0.2)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999, marginRight: 8 },
  intensityText: { fontSize: 12, fontWeight: '600', color: '#ff6b3d' },
  workoutType: { fontSize: 12, color: '#6b7280' },
  workoutStats: { flexDirection: 'row', alignItems: 'center', paddingTop: 8, borderTopWidth: 1, borderTopColor: '#374151' },
  workoutStat: { flexDirection: 'row', alignItems: 'center', marginRight: 24 },
  workoutStatValue: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginLeft: 6 },
  workoutStatUnit: { fontSize: 12, color: '#9ca3af', marginLeft: 2 },
  workoutNotes: { fontSize: 14, color: '#9ca3af', marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: '#374151' },
  weeklyCard: { backgroundColor: '#1c2536', borderRadius: 24, padding: 24, marginHorizontal: 24, marginTop: 24 },
  weeklyTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 16 },
  weekDays: { flexDirection: 'row', justifyContent: 'space-between' },
  weekDay: { alignItems: 'center' },
  weekDayLabel: { fontSize: 12, color: '#6b7280', marginBottom: 8 },
  weekDayLabelActive: { color: '#ff6b3d', fontWeight: 'bold' },
  weekDayDot: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center' },
  weekDayDotToday: { backgroundColor: '#ff6b3d' },
  weekDayDotDone: { backgroundColor: 'rgba(23, 177, 145, 0.3)' },
  todayDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' },
});
