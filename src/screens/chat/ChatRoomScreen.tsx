import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ChatStackParamList} from '../../navigation/types';
import {useAuthStore} from '../../store/authStore';
import {chatService} from '../../services/chatService';
import {colors, radius, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import MessageBubble from '../../components/MessageBubble';
import Loading from '../../components/Loading';
import EmptyState from '../../components/EmptyState';
import {ChatMessage} from '../../types';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatRoom'>;

export default function ChatRoomScreen({route}: Props) {
  const me = useAuthStore(s => s.user)!;
  const {other} = route.params;

  const [chatId, setChatId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList<ChatMessage>>(null);

  // Make sure the chat doc exists, then subscribe to its messages in real time.
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let active = true;

    (async () => {
      try {
        const id = await chatService.ensureChat(me, other);
        if (!active) return;
        setChatId(id);
        unsubscribe = chatService.subscribeToMessages(
          id,
          msgs => {
            setMessages(msgs);
            setLoading(false);
          },
          () => setLoading(false),
        );
      } catch {
        setLoading(false);
      }
    })();

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [me, other]);

  const onSend = async () => {
    const text = draft.trim();
    if (!text || !chatId || sending) return;
    setDraft('');
    setSending(true);
    try {
      await chatService.sendMessage(chatId, me.uid, text);
    } catch {
      // Restore the draft so the user doesn't lose their message on failure.
      setDraft(text);
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loading label="Opening chat..." />;

  return (
    <ScreenContainer>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}>
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({item}) => (
            <MessageBubble message={item} isMine={item.senderId === me.uid} />
          )}
          onContentSizeChange={() => listRef.current?.scrollToEnd({animated: true})}
          ListEmptyComponent={
            <EmptyState
              emoji="💬"
              title="Say hello"
              subtitle={`Start the conversation with ${other.displayName}.`}
            />
          }
        />

        <View style={styles.composer}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={colors.textMuted}
            value={draft}
            onChangeText={setDraft}
            multiline
          />
          <TouchableOpacity
            style={[styles.send, (!draft.trim() || sending) && styles.sendDisabled]}
            disabled={!draft.trim() || sending}
            onPress={onSend}>
            <Text style={styles.sendText}>{sending ? '...' : 'Send'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: {flex: 1},
  list: {paddingVertical: spacing.md, flexGrow: 1},
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  input: {
    flex: 1,
    maxHeight: 120,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...typography.body,
    color: colors.textPrimary,
  },
  send: {
    marginLeft: spacing.sm,
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendDisabled: {opacity: 0.5},
  sendText: {...typography.bodyStrong, color: colors.textOnPrimary},
});
