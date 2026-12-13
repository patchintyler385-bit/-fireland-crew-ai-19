import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/chat';

export default function App() {
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'assistant', content: "What's up, Boss? 🔥 Fireland Crew AI 19 is here. What can I help you with?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { id: String(Date.now()), role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The AI service returned an error.');
      setMessages([...next, { id: String(Date.now() + 1), role: 'assistant', content: data.reply }]);
    } catch (error) {
      setMessages([...next, { id: String(Date.now() + 1), role: 'assistant', content: `I couldn't reach the AI service. Check the backend and app API URL. (${error.message})` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#09070f' }}>
      <StatusBar style="light" />
      <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: '#38204f' }}>
        <Text style={{ color: '#c084fc', fontSize: 12, letterSpacing: 3, fontWeight: '800' }}>FIRELAND CREW 19</Text>
        <Text style={{ color: '#fff', fontSize: 25, fontWeight: '900', marginTop: 5 }}>AI ASSISTANT 🔥</Text>
        <Text style={{ color: '#b7a9c5', marginTop: 4 }}>Your crew. Your rules, Boss.</Text>
      </View>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={{ alignSelf: item.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%', backgroundColor: item.role === 'user' ? '#542080' : '#191321', borderColor: item.role === 'user' ? '#a855f7' : '#392548', borderWidth: 1, borderRadius: 18, padding: 13 }}>
            <Text style={{ color: '#d8b4fe', fontSize: 11, fontWeight: '800', marginBottom: 5 }}>{item.role === 'user' ? 'BOSS' : 'FIRELAND CREW AI 19'}</Text>
            <Text style={{ color: '#fff', fontSize: 15, lineHeight: 22 }}>{item.content}</Text>
          </View>
        )}
      />
      {loading && <ActivityIndicator color="#c084fc" style={{ marginBottom: 8 }} />}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={{ flexDirection: 'row', padding: 12, gap: 8, borderTopWidth: 1, borderTopColor: '#38204f' }}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Message your AI, Boss..."
            placeholderTextColor="#8b7b98"
            multiline
            style={{ flex: 1, color: '#fff', backgroundColor: '#191321', borderColor: '#49305b', borderWidth: 1, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 11, maxHeight: 110 }}
          />
          <Pressable onPress={sendMessage} disabled={loading || !input.trim()} style={{ justifyContent: 'center', paddingHorizontal: 18, borderRadius: 16, backgroundColor: loading || !input.trim() ? '#49305b' : '#8b2be2' }}>
            <Text style={{ color: '#fff', fontWeight: '900' }}>SEND</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
