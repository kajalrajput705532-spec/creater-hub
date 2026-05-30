import React, {useCallback, useEffect, useState} from 'react';
import {FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {ChatStackParamList} from '../../navigation/types';
import {useAuthStore} from '../../store/authStore';
import {authService} from '../../services/authService';
import {colors, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import Avatar from '../../components/Avatar';
import Loading from '../../components/Loading';
import ErrorView from '../../components/ErrorView';
import EmptyState from '../../components/EmptyState';
import {AppUser} from '../../types';

type Props = NativeStackScreenProps<ChatStackParamList, 'ChatList'>;

// Lists every other registered user; tapping one opens a 1:1 chat.
export default function ChatListScreen({navigation}: Props) {
  const me = useAuthStore(s => s.user)!;
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const others = await authService.fetchOtherUsers(me.uid);
      setUsers(others);
    } catch {
      setError('Could not load people to chat with.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [me.uid]);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = () => {
    setRefreshing(true);
    load();
  };

  if (loading) return <Loading label="Loading people..." />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  return (
    <ScreenContainer>
      <FlatList
        data={users}
        keyExtractor={item => item.uid}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.row}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('ChatRoom', {chatId: '', other: item})}>
            <Avatar name={item.displayName} uri={item.photoURL} size={48} />
            <View style={styles.rowText}>
              <Text style={styles.name}>{item.displayName}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <EmptyState
            emoji="👋"
            title="No one else here yet"
            subtitle="Register a second account to start chatting."
          />
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {padding: spacing.lg, flexGrow: 1},
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowText: {marginLeft: spacing.md},
  name: {...typography.bodyStrong, color: colors.textPrimary},
  email: {...typography.caption, color: colors.textMuted},
});
