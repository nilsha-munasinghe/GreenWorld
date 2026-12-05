import '@/global.css';
import { Platform } from 'react-native';

export const Colors = {
 light: { text:'#45352F', background:'#F8F4EE', backgroundElement:'#FFFFFF', backgroundSelected:'#E8CFCB', textSecondary:'#9A8178', tint:'#8B2635', icon:'#A58D82', border:'#EADFD7' },
 dark: { text:'#F8F4EE', background:'#2C2421', backgroundElement:'#45352F', backgroundSelected:'#654A45', textSecondary:'#D2BDB4', tint:'#E8CFCB', icon:'#B89570', border:'#59443E' },
} as const;
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export const Fonts = Platform.select({ios:{sans:'system-ui',serif:'ui-serif',rounded:'ui-rounded',mono:'ui-monospace'},default:{sans:'normal',serif:'serif',rounded:'normal',mono:'monospace'},web:{sans:'var(--font-display)',serif:'var(--font-serif)',rounded:'var(--font-rounded)',mono:'var(--font-mono)'}});
export const Spacing = { half:2, one:4, two:8, three:16, four:24, five:32, six:64 } as const;
export const BottomTabInset = Platform.select({ios:50,android:80}) ?? 0;
export const MaxContentWidth = 800;