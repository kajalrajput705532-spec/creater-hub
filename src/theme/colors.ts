// Centralized color palette. One source of truth so the whole app stays consistent.
export const colors = {
  // Brand
  primary: '#4F46E5', // indigo
  primaryDark: '#4338CA',
  primarySoft: '#EEF2FF',

  // Surfaces
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  border: '#E2E8F0',

  // Text
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  // Status
  success: '#16A34A',
  danger: '#DC2626',
  warning: '#D97706',

  // Misc
  bubbleMine: '#4F46E5',
  bubbleTheirs: '#E2E8F0',
  overlay: 'rgba(15, 23, 42, 0.45)',
} as const;
