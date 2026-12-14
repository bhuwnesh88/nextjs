import { ICONS } from '@/lib/icons';

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg className="aph-icon" aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }} />
  );
}
