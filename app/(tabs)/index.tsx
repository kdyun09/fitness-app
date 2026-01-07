import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const caloriesConsumed = 1450;
  const caloriesGoal = 1800;
  const caloriesProgress = Math.round((caloriesConsumed / caloriesGoal) * 100);
  const workoutMinutes = 45;
  const workoutGoal = 30;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>좋은 아침이에요!</Text>
            <Text style={styles.userName}>홍길동님</Text>
          </View>
          <TouchableOpacity style={styles.notificationBtn}>
            <Ionicons name="notifications-outline" size={24} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Calorie Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircle}>
              <Ionicons name="flame" size={22} color="#ff6b3d" />
            </View>
            <View>
              <Text style={styles.cardTitle}>오늘의 칼로리</Text>
              <Text style={styles.cardSubtitle}>섭취량 추적</Text>
            </View>
          </View>
          <View style={styles.calorieContent}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressText}>{caloriesProgress}%</Text>
              <Text style={styles.progressLabel}>달성</Text>
            </View>
            <View style={styles.calorieStats}>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>섭취</Text>
                <Text style={styles.statValue}>{caloriesConsumed.toLocaleString()} kcal</Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${Math.min(caloriesProgress, 100)}%` }]} />
              </View>
              <View style={styles.statRowSmall}>
                <View>
                  <Text style={styles.statLabelSmall}>남은 칼로리</Text>
                  <Text style={styles.statValueGreen}>{(caloriesGoal - caloriesConsumed).toLocaleString()} kcal</Text>
                </View>
                <View>
                  <Text style={styles.statLabelSmall}>목표</Text>
                  <Text style={styles.statValueSmall}>{caloriesGoal.toLocaleString()} kcal</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Workout Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconCircle, { backgroundColor: 'rgba(23, 177, 145, 0.2)' }]}>
              <Ionicons name="barbell" size={22} color="#17b191" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>오늘의 운동</Text>
              <Text style={styles.cardSubtitle}>활동량 추적</Text>
            </View>
            <View style={styles.achievedBadge}>
              <Ionicons name="checkmark-circle" size={16} color="#17b191" />
              <Text style={styles.achievedText}>목표 달성!</Text>
            </View>
          </View>
          <View style={styles.workoutStats}>
            <View>
              <Text style={styles.statLabel}>운동 시간</Text>
              <View style={styles.workoutTime}>
                <Text style={styles.workoutTimeValue}>{workoutMinutes}</Text>
                <Text style={styles.workoutTimeUnit}>분</Text>
              </View>
            </View>
            <View style={styles.caloriesBurned}>
              <Ionicons name="flame-outline" size={18} color="#ff6b3d" />
              <Text style={styles.caloriesBurnedValue}>380</Text>
              <Text style={styles.caloriesBurnedUnit}>kcal</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.addWorkoutBtn}>
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addWorkoutText}>운동 기록</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Stats */}
        <Text style={styles.sectionTitle}>오늘의 활동</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsScroll}>
          {[
            { icon: 'footsteps', label: '걸음 수', value: '7,842', color: '#3b82f6', progress: 78 },
            { icon: 'water', label: '수분 섭취', value: '1.5 L', color: '#06b6d4', progress: 75 },
            { icon: 'flash', label: '활동 에너지', value: '360 kcal', color: '#f59e0b', progress: 72 },
          ].map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: `${stat.color}20` }]}>
                <Ionicons name={stat.icon as any} size={18} color={stat.color} />
              </View>
              <Text style={styles.statCardLabel}>{stat.label}</Text>
              <Text style={styles.statCardValue}>{stat.value}</Text>
              <View style={styles.statCardProgress}>
                <View style={[styles.statCardProgressFill, { width: `${stat.progress}%`, backgroundColor: stat.color }]} />
              </View>
            </View>
          ))}
        </ScrollView>

        {/* AI Insight */}
        <TouchableOpacity style={styles.aiCard}>
          <View style={styles.aiCardContent}>
            <View style={styles.aiIcon}>
              <Ionicons name="sparkles" size={20} color="#ff6b3d" />
            </View>
            <View style={styles.aiTextContainer}>
              <Text style={styles.aiTitle}>AI 코치 인사이트</Text>
              <Text style={styles.aiText}>
                오늘 단백질 섭취가 목표의 57%예요. 저녁에 닭가슴살 150g을 추가하면 목표 달성이 가능해요! 💪
              </Text>
            </View>
          </View>
          <View style={styles.aiFooter}>
            <Text style={styles.aiFooterText}>AI 코치에게 물어보기</Text>
            <Ionicons name="arrow-forward" size={16} color="#ff8c6b" />
          </View>
        </TouchableOpacity>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1419' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 },
  greeting: { fontSize: 14, color: '#9ca3af' },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginTop: 4 },
  notificationBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#1c2536', borderRadius: 24, padding: 24, marginHorizontal: 24, marginBottom: 16 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 107, 61, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  cardSubtitle: { fontSize: 14, color: '#9ca3af', marginTop: 2 },
  calorieContent: { flexDirection: 'row', alignItems: 'center' },
  progressCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center', marginRight: 24 },
  progressText: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  progressLabel: { fontSize: 12, color: '#9ca3af' },
  calorieStats: { flex: 1 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 },
  statLabel: { fontSize: 14, color: '#9ca3af' },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  progressBar: { height: 8, backgroundColor: '#243044', borderRadius: 4, overflow: 'hidden', marginBottom: 16 },
  progressFill: { height: '100%', backgroundColor: '#ff6b3d', borderRadius: 4 },
  statRowSmall: { flexDirection: 'row', justifyContent: 'space-between' },
  statLabelSmall: { fontSize: 12, color: '#6b7280', marginBottom: 2 },
  statValueGreen: { fontSize: 16, fontWeight: 'bold', color: '#17b191' },
  statValueSmall: { fontSize: 16, fontWeight: 'bold', color: '#9ca3af' },
  achievedBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(23, 177, 145, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  achievedText: { fontSize: 12, fontWeight: 'bold', color: '#17b191', marginLeft: 4 },
  workoutStats: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 },
  workoutTime: { flexDirection: 'row', alignItems: 'baseline' },
  workoutTimeValue: { fontSize: 40, fontWeight: 'bold', color: '#fff' },
  workoutTimeUnit: { fontSize: 18, color: '#9ca3af', marginLeft: 4 },
  caloriesBurned: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 107, 61, 0.1)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 16 },
  caloriesBurnedValue: { fontSize: 16, fontWeight: 'bold', color: '#ff6b3d', marginLeft: 6 },
  caloriesBurnedUnit: { fontSize: 14, color: '#9ca3af', marginLeft: 2 },
  addWorkoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#17b191', paddingVertical: 16, borderRadius: 16 },
  addWorkoutText: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginLeft: 4 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', paddingHorizontal: 24, marginTop: 16, marginBottom: 16 },
  statsScroll: { paddingLeft: 24, marginBottom: 16 },
  statCard: { width: 140, backgroundColor: '#1c2536', borderRadius: 16, padding: 16, marginRight: 16 },
  statIcon: { width: 36, height: 36, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  statCardLabel: { fontSize: 12, color: '#9ca3af', marginBottom: 4 },
  statCardValue: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  statCardProgress: { height: 4, backgroundColor: '#243044', borderRadius: 2, overflow: 'hidden' },
  statCardProgressFill: { height: '100%', borderRadius: 2 },
  aiCard: { marginHorizontal: 24, padding: 24, borderRadius: 24, backgroundColor: 'rgba(255, 107, 61, 0.1)', borderWidth: 1, borderColor: 'rgba(255, 107, 61, 0.2)' },
  aiCardContent: { flexDirection: 'row', alignItems: 'flex-start' },
  aiIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 107, 61, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  aiTextContainer: { flex: 1 },
  aiTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  aiText: { fontSize: 14, color: '#9ca3af', lineHeight: 20 },
  aiFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', marginTop: 16 },
  aiFooterText: { fontSize: 14, fontWeight: '600', color: '#ff8c6b', marginRight: 4 },
});
