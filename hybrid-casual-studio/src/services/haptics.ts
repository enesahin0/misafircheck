import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { save } from './save';

export type Buzz = 'tick' | 'light' | 'medium' | 'heavy' | 'success' | 'error';
const web: Record<Buzz, number | number[]> = { tick: 6, light: 10, medium: 22, heavy: 45, success: [18, 60, 30], error: [14, 40, 14] };

export function buzz(kind: Buzz): void {
  if (!save.settings.haptics) return;
  if (!Capacitor.isNativePlatform()) { try { navigator.vibrate?.(web[kind]); } catch { /* unsupported */ } return; }
  const run =
    kind === 'tick' ? Haptics.selectionStart().then(() => Haptics.selectionChanged()).then(() => Haptics.selectionEnd())
    : kind === 'success' ? Haptics.notification({ type: NotificationType.Success })
    : kind === 'error' ? Haptics.notification({ type: NotificationType.Warning })
    : Haptics.impact({ style: kind === 'light' ? ImpactStyle.Light : kind === 'medium' ? ImpactStyle.Medium : ImpactStyle.Heavy });
  run.catch(() => {});
}
