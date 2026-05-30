import React, {useEffect} from 'react';
import {Alert, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {FeedStackParamList} from '../../navigation/types';
import {useFeedStore} from '../../store/feedStore';
import {useAuthStore} from '../../store/authStore';
import {colors, radius, spacing, typography} from '../../theme';
import ScreenContainer from '../../components/ScreenContainer';
import PostCard from '../../components/PostCard';
import Loading from '../../components/Loading';
import ErrorView from '../../components/ErrorView';
import EmptyState from '../../components/EmptyState';
import {Post} from '../../types';

type Props = NativeStackScreenProps<FeedStackParamList, 'Feed'>;

export default function FeedScreen({navigation}: Props) {
  const user = useAuthStore(s => s.user)!;
  const signOut = useAuthStore(s => s.signOut);
  const {posts, loading, error, start, stop, toggleLike} = useFeedStore();

  // Subscribe to the live feed while this screen is mounted.
  useEffect(() => {
    start();
    return stop;
  }, [start, stop]);

  const onToggleLike = (post: Post) => toggleLike(post, user.uid);

  const confirmSignOut = () =>
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      {text: 'Cancel', style: 'cancel'},
      {text: 'Log out', style: 'destructive', onPress: signOut},
    ]);

  if (loading) return <Loading label="Loading feed..." />;
  if (error) return <ErrorView message={error} onRetry={start} />;

  return (
    <ScreenContainer>
      <View style={styles.topBar}>
        <Text style={styles.greeting}>Hi, {user.displayName}</Text>
        <TouchableOpacity onPress={confirmSignOut}>
          <Text style={styles.signOut}>Log out</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({item}) => (
          <PostCard post={item} currentUid={user.uid} onToggleLike={onToggleLike} />
        )}
        ListEmptyComponent={
          <EmptyState
            title="No posts yet"
            subtitle="Be the first to share something with the community."
          />
        }
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('CreatePost')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  greeting: {...typography.h3, color: colors.textPrimary},
  signOut: {...typography.caption, color: colors.danger},
  list: {padding: spacing.lg, paddingBottom: 96, flexGrow: 1},
  fab: {
    position: 'absolute',
    right: spacing.xl,
    bottom: spacing.xl,
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: {width: 0, height: 4},
  },
  fabText: {color: colors.textOnPrimary, fontSize: 28, lineHeight: 30},
});
