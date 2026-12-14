import Link from 'next/link';
import { Icon } from './Icon';
export function Btn({ href, children, kind = 'primary', icon }: { href: string; children: React.ReactNode; kind?: 'primary' | 'secondary' | 'quiet'; icon?: string }) {
  return <Link className={`aph-btn aph-btn--${kind}`} href={href}>{icon && <Icon name={icon} />}<span>{children}</span></Link>;
}
