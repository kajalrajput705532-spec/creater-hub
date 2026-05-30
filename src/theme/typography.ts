import {TextStyle} from 'react-native';

// Type scale. System font renders crisply on both platforms with zero bundling cost.
export const typography: Record<string, TextStyle> = {
  h1: {fontSize: 26, fontWeight: '700', letterSpacing: -0.5},
  h2: {fontSize: 20, fontWeight: '700', letterSpacing: -0.3},
  h3: {fontSize: 17, fontWeight: '600'},
  body: {fontSize: 15, fontWeight: '400', lineHeight: 21},
  bodyStrong: {fontSize: 15, fontWeight: '600'},
  caption: {fontSize: 13, fontWeight: '400'},
  tiny: {fontSize: 11, fontWeight: '500'},
};
