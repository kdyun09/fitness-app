import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  { id: '1', role: 'assistant', content: '안녕하세요, 홍길동님! 저는 AI 핏코치예요 💪\n\n오늘도 건강한 하루를 위해 함께해요. 식단, 운동, 영양 관련 무엇이든 물어봐 주세요!', timestamp: new Date() },
];

const suggestions = ['오늘 식단 분석해줘', '운동 추천해줘', '단백질 부족한데 어떡해?', '살 빼는 팁 알려줘'];

export default function CoachScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  const handleSend = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: messageText, timestamp: new Date() };
    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const aiResponse: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: getAIResponse(messageText), timestamp: new Date() };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes('단백질')) return '💪 단백질 섭취에 대해 물어봐주셨네요!\n\n현재 섭취량을 보면 조금 부족한 것 같아요.\n\n추천 단백질 식품:\n• 닭가슴살 150g (약 45g)\n• 계란 3개 (약 18g)\n• 그릭요거트 200g (약 20g)\n\n간식으로 프로틴 쉐이크를 추가하는 것도 좋아요! 🥤';
    if (lower.includes('운동')) return '🏋️ 운동에 대해 물어봐주셨네요!\n\n오늘 운동 기록을 보니 정말 잘하고 계세요! 👏\n\n다음 단계로 넘어가려면:\n• 웨이트 운동 시 점진적 과부하 적용하기\n• 유산소는 주 3회, 30분 이상 유지\n• 충분한 휴식과 수면 확보\n\n무리하지 말고 꾸준히 해나가는 게 가장 중요해요! 💪';
    if (lower.includes('식단') || lower.includes('분석')) return '📊 오늘의 식단을 분석해봤어요!\n\n✅ 잘한 점:\n• 아침을 든든하게 드셨어요\n• 단백질 위주의 점심 선택 👍\n\n⚠️ 개선할 점:\n• 단백질이 목표의 57%예요\n• 저녁에 단백질 보충이 필요해요\n\n💡 추천:\n저녁으로 구운 닭가슴살 150g + 현미밥 + 채소를 드시면 완벽해요!';
    return '😊 좋은 질문이에요!\n\n더 구체적으로 말씀해주시면 맞춤 조언을 드릴 수 있어요.\n\n예를 들어:\n• "오늘 식단 분석해줘"\n• "운동 루틴 추천해줘"\n\n무엇이든 편하게 물어봐 주세요! 🙌';
  };

  const formatTime = (date: Date) => date.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.keyboardView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}><Text style={styles.avatarText}>🤖</Text></View>
            <View>
              <Text style={styles.headerTitle}>핏코치</Text>
              <View style={styles.statusRow}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>온라인</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.menuBtn}>
            <Ionicons name="ellipsis-vertical" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView ref={scrollViewRef} style={styles.messagesContainer} contentContainerStyle={styles.messagesContent} showsVerticalScrollIndicator={false} onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}>
          {messages.map((message) => (
            <View key={message.id} style={[styles.messageRow, message.role === 'user' && styles.messageRowUser]}>
              {message.role === 'assistant' && <View style={styles.messageAvatar}><Text style={styles.messageAvatarText}>🤖</Text></View>}
              <View style={styles.messageWrapper}>
                <View style={[styles.messageBubble, message.role === 'user' ? styles.userBubble : styles.assistantBubble]}>
                  <Text style={styles.messageText}>{message.content}</Text>
                </View>
                <Text style={[styles.messageTime, message.role === 'user' && styles.messageTimeUser]}>{formatTime(message.timestamp)}</Text>
              </View>
            </View>
          ))}
          {isLoading && (
            <View style={styles.messageRow}>
              <View style={styles.messageAvatar}><Text style={styles.messageAvatarText}>🤖</Text></View>
              <View style={styles.loadingBubble}><Text style={styles.loadingText}>생각 중...</Text></View>
            </View>
          )}
        </ScrollView>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <View style={styles.suggestionsContainer}>
            <View style={styles.suggestionsHeader}>
              <Ionicons name="bulb-outline" size={14} color="#6b7280" />
              <Text style={styles.suggestionsLabel}>추천 질문</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {suggestions.map((suggestion, index) => (
                <TouchableOpacity key={index} style={styles.suggestionChip} onPress={() => handleSend(suggestion)}>
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Input */}
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.attachBtn}><Ionicons name="add" size={24} color="#9ca3af" /></TouchableOpacity>
          <View style={styles.inputWrapper}>
            <TextInput style={styles.input} placeholder="메시지를 입력하세요..." placeholderTextColor="#6b7280" value={inputText} onChangeText={setInputText} multiline maxLength={1000} />
          </View>
          <TouchableOpacity style={[styles.sendBtn, inputText.trim() && styles.sendBtnActive]} onPress={() => handleSend()} disabled={!inputText.trim() || isLoading}>
            <Ionicons name="send" size={20} color={inputText.trim() ? '#fff' : '#6b7280'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f1419' },
  keyboardView: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#374151' },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ff6b3d', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { fontSize: 18 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  statusRow: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#22c55e', marginRight: 6 },
  statusText: { fontSize: 12, color: '#9ca3af' },
  menuBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center' },
  messagesContainer: { flex: 1 },
  messagesContent: { padding: 16 },
  messageRow: { flexDirection: 'row', marginBottom: 16 },
  messageRowUser: { justifyContent: 'flex-end' },
  messageAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255, 107, 61, 0.2)', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  messageAvatarText: { fontSize: 14 },
  messageWrapper: { maxWidth: '80%' },
  messageBubble: { padding: 16, borderRadius: 16 },
  userBubble: { backgroundColor: '#ff6b3d', borderBottomRightRadius: 4 },
  assistantBubble: { backgroundColor: '#1c2536', borderBottomLeftRadius: 4 },
  messageText: { fontSize: 16, color: '#fff', lineHeight: 22 },
  messageTime: { fontSize: 12, color: '#6b7280', marginTop: 4 },
  messageTimeUser: { textAlign: 'right' },
  loadingBubble: { backgroundColor: '#1c2536', padding: 16, borderRadius: 16, borderBottomLeftRadius: 4 },
  loadingText: { fontSize: 14, color: '#9ca3af' },
  suggestionsContainer: { borderTopWidth: 1, borderTopColor: '#374151', paddingTop: 8, paddingBottom: 8 },
  suggestionsHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, marginBottom: 8 },
  suggestionsLabel: { fontSize: 12, color: '#6b7280', marginLeft: 6 },
  suggestionChip: { backgroundColor: '#1c2536', borderWidth: 1, borderColor: '#374151', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, marginLeft: 8 },
  suggestionText: { fontSize: 14, color: '#9ca3af', fontWeight: '500' },
  inputContainer: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 16, paddingVertical: 16, borderTopWidth: 1, borderTopColor: '#374151' },
  attachBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  inputWrapper: { flex: 1, backgroundColor: '#1c2536', borderRadius: 24, paddingHorizontal: 16, paddingVertical: 8, minHeight: 44, maxHeight: 120, justifyContent: 'center' },
  input: { fontSize: 16, color: '#fff', maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1c2536', justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  sendBtnActive: { backgroundColor: '#ff6b3d' },
});
