import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const user = { name: '홍길동', email: 'hong@example.com', weight: 72, targetWeight: 68, height: 175, goal: '체중 감량', dailyCalorieTarget: 1800 };

interface SettingItemProps { icon: string; iconColor: string; title: string; subtitle?: string; badge?: string; danger?: boolean; }

const SettingItem = ({ icon, iconColor, title, subtitle, badge, danger }: SettingItemProps) => (
  <TouchableOpacity style={styles.settingItem}>
    <View style={[styles.settingIcon, { backgroundColor: danger ? 'rgba(239, 68, 68, 0.1)' : `${iconColor}20` }]}>
      <Ionicons name={icon as any} size={22} color={danger ? '#ef4444' : iconColor} />
    </View>
    <View style={styles.settingContent}>
      <Text style={[styles.settingTitle, danger && { color: '#ef4444' }]}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {badge ? (
      <View style={styles.badge}><Text style={styles.badgeText}>{badge}</Text></View>
    ) : (
      <Ionicons name="chevron-forward" size={20} color="#6b7280" />
    )}
  </TouchableOpacity>
);

export default function ProfileScreen() {
  const bmi = (user.weight / Math.pow(user.height / 100, 2)).toFixed(1);
  const weightDiff = user.weight - user.targetWeight;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>프로필</Text>
          <TouchableOpacity style={styles.settingsBtn}>
            <Ionicons name="settings-outline" size={22} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarLarge}><Text style={styles.avatarText}>{user.name.charAt(0)}</Text></View>
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
              <View style={styles.goalBadge}><Text style={styles.goalBadgeText}>{user.goal}</Text></View>
            </View>
            <TouchableOpacity><Ionicons name="pencil" size={20} color="#6b7280" /></TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            {[{ label: '현재 체중', value: `${user.weight} kg` }, { label: '목표 체중', value: `${user.targetWeight} kg` }, { label: 'BMI', value: bmi }].map((stat, index) => (
              <React.Fragment key={stat.label}>
                {index > 0 && <View style={styles.statDivider} />}
                <View style={styles.statItem}>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>

          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>목표까지</Text>
              <Text style={styles.progressValue}>-{weightDiff} kg</Text>
            </View>
            <View style={styles.progressBar}><View style={[styles.progressFill, { width: '35%' }]} /></View>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>건강 데이터</Text>
          <View style={styles.settingsCard}>
            <SettingItem icon="heart" iconColor="#ef4444" title="Apple Health 연동" subtitle="걸음 수, 활동 에너지 자동 동기화" badge="연결됨" />
            <SettingItem icon="fitness" iconColor="#3b82f6" title="웨어러블 기기" subtitle="Apple Watch, Fitbit 등" />
            <SettingItem icon="sync" iconColor="#8b5cf6" title="데이터 동기화" subtitle="마지막 동기화: 5분 전" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>목표 설정</Text>
          <View style={styles.settingsCard}>
            <SettingItem icon="flame" iconColor="#f59e0b" title="일일 칼로리 목표" subtitle={`${user.dailyCalorieTarget} kcal`} />
            <SettingItem icon="barbell" iconColor="#22c55e" title="운동 목표" subtitle="주 5회, 일 30분 이상" />
            <SettingItem icon="water" iconColor="#06b6d4" title="수분 섭취 목표" subtitle="2,000 ml" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>앱 설정</Text>
          <View style={styles.settingsCard}>
            <SettingItem icon="notifications" iconColor="#ff6b3d" title="알림 설정" subtitle="식사, 운동 리마인더" />
            <SettingItem icon="moon" iconColor="#a78bfa" title="다크 모드" badge="켜짐" />
            <SettingItem icon="language" iconColor="#60a5fa" title="언어" subtitle="한국어" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>계정</Text>
          <View style={styles.settingsCard}>
            <SettingItem icon="log-out" iconColor="#ef4444" title="로그아웃" danger />
          </View>
        </View>

        <Text style={styles.version}>Fitness AI Coach v1.0.0</Text>
        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1419' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  settingsBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center' },
  profileCard: { backgroundColor: '#1c2536', borderRadius: 24, padding: 24, marginHorizontal: 24, marginTop: 16 },
  profileHeader: { flexDirection: 'row', alignItems: 'center' },
  avatarLarge: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#ff6b3d', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  profileInfo: { flex: 1, marginLeft: 16 },
  userName: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  userEmail: { fontSize: 14, color: '#9ca3af', marginTop: 4 },
  goalBadge: { backgroundColor: 'rgba(255, 107, 61, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start', marginTop: 8 },
  goalBadgeText: { fontSize: 12, fontWeight: '600', color: '#ff6b3d' },
  statsRow: { flexDirection: 'row', marginTop: 24, paddingTop: 24, borderTopWidth: 1, borderTopColor: '#374151' },
  statItem: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, backgroundColor: '#374151' },
  statLabel: { fontSize: 12, color: '#9ca3af', marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  progressCard: { backgroundColor: '#243044', borderRadius: 16, padding: 16, marginTop: 16 },
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  progressLabel: { fontSize: 14, color: '#9ca3af' },
  progressValue: { fontSize: 16, fontWeight: 'bold', color: '#ff6b3d' },
  progressBar: { height: 8, backgroundColor: '#0f1419', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#ff6b3d', borderRadius: 4 },
  section: { marginTop: 24 },
  sectionTitle: { fontSize: 12, fontWeight: '600', color: '#6b7280', textTransform: 'uppercase', letterSpacing: 1, paddingHorizontal: 24, marginBottom: 8 },
  settingsCard: { backgroundColor: '#1c2536', borderRadius: 16, marginHorizontal: 24, overflow: 'hidden' },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#374151' },
  settingIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  settingContent: { flex: 1 },
  settingTitle: { fontSize: 16, fontWeight: '500', color: '#fff' },
  settingSubtitle: { fontSize: 14, color: '#6b7280', marginTop: 2 },
  badge: { backgroundColor: 'rgba(34, 197, 94, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#22c55e' },
  version: { fontSize: 12, color: '#6b7280', textAlign: 'center', marginTop: 32 },
});
