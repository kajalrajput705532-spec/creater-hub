import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors, radius, spacing, typography} from '../theme';
import {clockTime} from '../utils/format';
import {ChatMessage} from '../types';

interface Props {
  message: ChatMessage;
  isMine: boolean;
}

function MessageBubble({message, isMine}: Props) {
  return (
    <View style={[styles.row, isMine ? styles.rowMine : styles.rowTheirs]}>
      <View style={[styles.bubble, isMine ? styles.mine : styles.theirs]}>
        <Text style={[styles.text, isMine && styles.textMine]}>{message.text}</Text>
        <Text style={[styles.meta, isMine && styles.metaMine]}>
          {message.pending ? 'sending...' : clockTime(message.createdAt)}
        </Text>
      </View>
    </View>
  );
}

export default React.memo(MessageBubble);

const styles = StyleSheet.create({
  row: {marginVertical: spacing.xs, paddingHorizontal: spacing.md},
  rowMine: {alignItems: 'flex-end'},
  rowTheirs: {alignItems: 'flex-start'},
  bubble: {maxWidth: '78%', borderRadius: radius.lg, padding: spacing.md},
  mine: {backgroundColor: colors.bubbleMine, borderBottomRightRadius: spacing.xs},
  theirs: {backgroundColor: colors.bubbleTheirs, borderBottomLeftRadius: spacing.xs},
  text: {...typography.body, color: colors.textPrimary},
  textMine: {color: colors.textOnPrimary},
  meta: {...typography.tiny, color: colors.textMuted, marginTop: spacing.xs, alignSelf: 'flex-end'},
  metaMine: {color: 'rgba(255,255,255,0.7)'},
});
