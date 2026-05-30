import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {colors, radius, spacing, typography} from '../theme';
import {timeAgo} from '../utils/format';
import {Post} from '../types';
import Avatar from './Avatar';

interface Props {
  post: Post;
  currentUid: string;
  onToggleLike: (post: Post) => void;
}

function PostCard({post, currentUid, onToggleLike}: Props) {
  const liked = post.likes.includes(currentUid);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Avatar name={post.authorName} uri={post.authorPhoto} size={38} />
        <View style={styles.headerText}>
          <Text style={styles.name}>{post.authorName}</Text>
          <Text style={styles.time}>{timeAgo(post.createdAt)}</Text>
        </View>
      </View>

      {post.text ? <Text style={styles.body}>{post.text}</Text> : null}

      {post.imageUrl ? (
        <Image source={{uri: post.imageUrl}} style={styles.image} resizeMode="cover" />
      ) : null}

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.likeBtn}
          onPress={() => onToggleLike(post)}
          activeOpacity={0.7}>
          <Text style={[styles.heart, liked && styles.heartActive]}>
            {liked ? '♥' : '♡'}
          </Text>
          <Text style={styles.likeCount}>{post.likeCount}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Memoized: the feed re-renders often, and a post only changes when its data changes.
export default React.memo(PostCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {flexDirection: 'row', alignItems: 'center'},
  headerText: {marginLeft: spacing.md},
  name: {...typography.bodyStrong, color: colors.textPrimary},
  time: {...typography.tiny, color: colors.textMuted},
  body: {...typography.body, color: colors.textPrimary, marginTop: spacing.md},
  image: {
    width: '100%',
    height: 220,
    borderRadius: radius.md,
    marginTop: spacing.md,
    backgroundColor: colors.surfaceAlt,
  },
  footer: {flexDirection: 'row', alignItems: 'center', marginTop: spacing.md},
  likeBtn: {flexDirection: 'row', alignItems: 'center'},
  heart: {fontSize: 18, color: colors.textMuted},
  heartActive: {color: colors.danger},
  likeCount: {...typography.caption, color: colors.textSecondary, marginLeft: spacing.xs},
});
