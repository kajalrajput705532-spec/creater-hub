import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {colors, radius, spacing, typography} from '../theme';
import {clockTime} from '../utils/format';
import {ChatMessage} from '../types';

interface Props {
  message: ChatMessage;
  isMine: boolean;
}

function MessageBubble({message, isMine}: Props) {
  const showDoubleTick = message.status === 'read' || message.status === 'sent';

  return (
    <View style={[styles.row, isMine ? styles.rowMine : styles.rowTheirs]}>
      <View style={[styles.bubble, isMine ? styles.mine : styles.theirs]}>
        <Text style={[styles.text, isMine && styles.textMine]}>{message.text}</Text>
        <View style={styles.metaRow}>
          <Text style={[styles.meta, isMine && styles.metaMine]}>
            {message.pending ? 'sending...' : clockTime(message.createdAt)}
          </Text>
          {isMine && !message.pending && (
            <Icon
              name={showDoubleTick ? "checkmark-done" : "checkmark"}
              size={16}
              color={message.status === 'read' ? '#34B7F1' : 'rgba(255,255,255,0.6)'}
              style={styles.tick}
            />
          )}
        </View>
      </View>
    </View>
  );
}

export default React.memo(MessageBubble);

const styles = StyleSheet.create({
  row: {marginVertical: spacing.xs, paddingHorizontal: spacing.md},
  rowMine: {alignItems: 'flex-end'},
  rowTheirs: {alignItems: 'flex-start'},
  bubble: {maxWidth: '78%', borderRadius: radius.lg, paddingHorizontal: spacing.md, paddingVertical: spacing.sm},
  mine: {backgroundColor: colors.bubbleMine, borderBottomRightRadius: spacing.xs},
  theirs: {backgroundColor: colors.bubbleTheirs, borderBottomLeftRadius: spacing.xs},
  text: {...typography.body, color: colors.textPrimary},
  textMine: {color: colors.textOnPrimary},
  metaRow: {flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-end', marginTop: 2},
  meta: {...typography.tiny, color: colors.textMuted},
  metaMine: {color: 'rgba(255,255,255,0.7)'},
  tick: {marginLeft: 4},
});
