import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const meals = [
  { id: '1', type: 'breakfast', name: '그릭요거트 + 바나나 + 견과류', calories: 380, protein: 25, carbs: 42, fat: 14 },
  { id: '2', type: 'lunch', name: '닭가슴살 샐러드', calories: 450, protein: 42, carbs: 28, fat: 18 },
];

export default function DietScreen() {
  const totals = meals.reduce((acc, meal) => ({ calories: acc.calories + meal.calories, protein: acc.protein + meal.protein, carbs: acc.carbs + meal.carbs, fat: acc.fat + meal.fat }), { calories: 0, protein: 0, carbs: 0, fat: 0 });
  const calorieGoal = 1800;
  const remaining = calorieGoal - totals.calories;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.dateText}>1월 7일 (화)</Text>
          <Text style={styles.title}>오늘의 식단</Text>
        </View>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <View style={styles.summaryLeft}>
              <View style={styles.iconCircle}>
                <Ionicons name="flame" size={20} color="#ff6b3d" />
              </View>
              <View>
                <Text style={styles.summaryLabel}>섭취 칼로리</Text>
                <View style={styles.calorieRow}>
                  <Text style={styles.calorieValue}>{totals.calories.toLocaleString()}</Text>
                  <Text style={styles.calorieUnit}> / {calorieGoal.toLocaleString()} kcal</Text>
                </View>
              </View>
            </View>
            <View style={styles.summaryRight}>
              <Text style={styles.remainingLabel}>남은 칼로리</Text>
              <Text style={styles.remainingValue}>{remaining.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${Math.min((totals.calories / calorieGoal) * 100, 100)}%` }]} />
          </View>

          {/* Macros */}
          <View style={styles.macrosRow}>
            {[
              { label: '단백질', value: totals.protein, goal: 150, color: '#3b82f6' },
              { label: '탄수화물', value: totals.carbs, goal: 250, color: '#f59e0b' },
              { label: '지방', value: totals.fat, goal: 65, color: '#ec4899' },
            ].map((macro, index) => (
              <React.Fragment key={macro.label}>
                {index > 0 && <View style={styles.macroDivider} />}
                <View style={styles.macroItem}>
                  <Text style={styles.macroLabel}>{macro.label}</Text>
                  <Text style={styles.macroValue}>{macro.value}g / {macro.goal}g</Text>
                  <View style={styles.macroBar}>
                    <View style={[styles.macroFill, { width: `${(macro.value / macro.goal) * 100}%`, backgroundColor: macro.color }]} />
                  </View>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* Meals */}
        {[
          { type: 'breakfast', label: '아침', icon: 'sunny', time: '06:00 - 10:00' },
          { type: 'lunch', label: '점심', icon: 'partly-sunny', time: '11:00 - 14:00' },
          { type: 'dinner', label: '저녁', icon: 'moon', time: '17:00 - 21:00' },
          { type: 'snack', label: '간식', icon: 'cafe', time: '언제든지' },
        ].map((mealType) => {
          const mealItems = meals.filter((m) => m.type === mealType.type);
          return (
            <View key={mealType.type} style={styles.mealSection}>
              <View style={styles.mealHeader}>
                <View style={styles.mealHeaderLeft}>
                  <View style={[styles.mealIcon, mealItems.length > 0 && styles.mealIconActive]}>
                    <Ionicons name={mealType.icon as any} size={18} color={mealItems.length > 0 ? '#ff6b3d' : '#6b7280'} />
                  </View>
                  <View>
                    <Text style={styles.mealLabel}>{mealType.label}</Text>
                    <Text style={styles.mealTime}>{mealType.time}</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.addMealBtn}>
                  <Ionicons name="add" size={22} color="#ff6b3d" />
                </TouchableOpacity>
              </View>

              {mealItems.length > 0 ? (
                mealItems.map((meal) => (
                  <View key={meal.id} style={styles.mealCard}>
                    <View style={styles.mealCardContent}>
                      <Text style={styles.mealName}>{meal.name}</Text>
                      <View style={styles.mealNutrition}>
                        <View style={styles.nutritionItem}>
                          <Ionicons name="flame" size={14} color="#ff6b3d" />
                          <Text style={styles.nutritionValue}>{meal.calories}</Text>
                          <Text style={styles.nutritionUnit}>kcal</Text>
                        </View>
                        <View style={styles.nutritionItem}>
                          <View style={[styles.dot, { backgroundColor: '#3b82f6' }]} />
                          <Text style={styles.nutritionText}>단 {meal.protein}g</Text>
                        </View>
                        <View style={styles.nutritionItem}>
                          <View style={[styles.dot, { backgroundColor: '#f59e0b' }]} />
                          <Text style={styles.nutritionText}>탄 {meal.carbs}g</Text>
                        </View>
                        <View style={styles.nutritionItem}>
                          <View style={[styles.dot, { backgroundColor: '#ec4899' }]} />
                          <Text style={styles.nutritionText}>지 {meal.fat}g</Text>
                        </View>
                      </View>
                    </View>
                    <TouchableOpacity style={styles.deleteBtn}>
                      <Ionicons name="trash-outline" size={16} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                ))
              ) : (
                <TouchableOpacity style={styles.emptyMeal}>
                  <View style={styles.emptyIcon}>
                    <Ionicons name="add-circle-outline" size={28} color="#6b7280" />
                  </View>
                  <Text style={styles.emptyText}>{mealType.label} 기록하기</Text>
                  <Text style={styles.emptySubtext}>사진 또는 텍스트로 입력</Text>
                </TouchableOpacity>
              )}
            </View>
          );
        })}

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
  summaryCard: { backgroundColor: '#1c2536', borderRadius: 24, padding: 24, marginHorizontal: 24, marginBottom: 24 },
  summaryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 },
  summaryLeft: { flexDirection: 'row', alignItems: 'center' },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255, 107, 61, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  summaryLabel: { fontSize: 14, color: '#9ca3af' },
  calorieRow: { flexDirection: 'row', alignItems: 'baseline' },
  calorieValue: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  calorieUnit: { fontSize: 14, color: '#9ca3af' },
  summaryRight: { alignItems: 'flex-end' },
  remainingLabel: { fontSize: 12, color: '#9ca3af', marginBottom: 2 },
  remainingValue: { fontSize: 18, fontWeight: 'bold', color: '#17b191' },
  progressBar: { height: 12, backgroundColor: '#243044', borderRadius: 6, overflow: 'hidden', marginBottom: 24 },
  progressFill: { height: '100%', backgroundColor: '#ff6b3d', borderRadius: 6 },
  macrosRow: { flexDirection: 'row' },
  macroDivider: { width: 1, backgroundColor: '#374151', marginHorizontal: 8 },
  macroItem: { flex: 1, alignItems: 'center' },
  macroLabel: { fontSize: 12, color: '#9ca3af', marginBottom: 4 },
  macroValue: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginBottom: 4 },
  macroBar: { width: '100%', height: 4, backgroundColor: '#243044', borderRadius: 2, overflow: 'hidden' },
  macroFill: { height: '100%', borderRadius: 2 },
  mealSection: { paddingHorizontal: 24, marginBottom: 24 },
  mealHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  mealHeaderLeft: { flexDirection: 'row', alignItems: 'center' },
  mealIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  mealIconActive: { backgroundColor: 'rgba(255, 107, 61, 0.2)' },
  mealLabel: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  mealTime: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  addMealBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255, 107, 61, 0.2)', justifyContent: 'center', alignItems: 'center' },
  mealCard: { backgroundColor: '#1c2536', borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'flex-start' },
  mealCardContent: { flex: 1 },
  mealName: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  mealNutrition: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 },
  nutritionItem: { flexDirection: 'row', alignItems: 'center' },
  nutritionValue: { fontSize: 14, fontWeight: 'bold', color: '#ff6b3d', marginLeft: 4 },
  nutritionUnit: { fontSize: 12, color: '#9ca3af', marginLeft: 2 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 4 },
  nutritionText: { fontSize: 12, color: '#9ca3af' },
  deleteBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  emptyMeal: { backgroundColor: 'rgba(28, 37, 54, 0.5)', borderRadius: 16, padding: 24, alignItems: 'center', borderWidth: 1, borderStyle: 'dashed', borderColor: '#374151' },
  emptyIcon: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#243044', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  emptyText: { fontSize: 14, fontWeight: '600', color: '#9ca3af' },
  emptySubtext: { fontSize: 12, color: '#6b7280', marginTop: 4 },
});
